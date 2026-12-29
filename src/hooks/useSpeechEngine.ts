"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useClassroomStore } from "@/store/useClassroomStore";
import type { ProfessorGesture } from "@/types/classroom";

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

export function useSpeechEngine() {
  const speechRate = useClassroomStore((s) => s.speechRate);
  const isMuted = useClassroomStore((s) => s.isMuted);
  const setSpeechState = useClassroomStore((s) => s.setSpeechState);
  const setProfessorGesture = useClassroomStore((s) => s.setProfessorGesture);

  const [ttsSupported, setTtsSupported] = useState(false);
  const [sttSupported, setSttSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const pulseIntervalRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setTtsSupported("speechSynthesis" in window);
    setSttSupported(
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }, []);

  const clearPulse = useCallback(() => {
    if (pulseIntervalRef.current !== null && typeof window !== "undefined") {
      window.clearInterval(pulseIntervalRef.current);
      pulseIntervalRef.current = null;
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    clearPulse();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech errors
      }
    }
    setSpeechState({
      isSpeaking: false,
      isPaused: false,
      speechEnergy: 0,
    });
  }, [clearPulse, setSpeechState]);

  const speak = useCallback(
    (
      text: string,
      options?: {
        gesture?: ProfessorGesture;
        bulletCount?: number;
        onEnd?: () => void;
      }
    ) => {
      stopSpeaking();
      const cleanText = text.replace(/\$\$?[^$]+\$\$?/g, "the formula").trim();
      setSpeechState({
        subtitleText: text,
        isSpeaking: true,
        isPaused: false,
        activeBulletIndex: 0,
      });
      if (options?.gesture) {
        setProfessorGesture(options.gesture);
      }

      const bulletCount = Math.max(1, options?.bulletCount ?? 4);
      let tick = 0;

      // Simulated mouth energy + bullet synchronization fallback if muted or no TTS
      if (
        isMuted ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        const estimatedMs = Math.max(
          3500,
          Math.min(18000, (cleanText.length * 48) / speechRate)
        );
        const start = Date.now();
        pulseIntervalRef.current = window.setInterval(() => {
          const elapsed = Date.now() - start;
          const progress = Math.min(1, elapsed / estimatedMs);
          tick += 1;
          setSpeechState({
            speechEnergy: 0.35 + 0.55 * Math.abs(Math.sin(tick * 0.85)),
            activeBulletIndex: Math.min(
              bulletCount - 1,
              Math.floor(progress * bulletCount)
            ),
          });
          if (progress >= 1) {
            clearPulse();
            setSpeechState({
              isSpeaking: false,
              isPaused: false,
              speechEnergy: 0,
            });
            setProfessorGesture("IDLE");
            options?.onEnd?.();
          }
        }, 120);
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = speechRate;
        utterance.pitch = 0.96;
        utterance.lang = "en-US";

        const voices = window.speechSynthesis.getVoices();
        const preferred =
          voices.find(
            (v) =>
              v.lang.startsWith("en") &&
              /google|natural|daniel|alex|microsoft|samantha/i.test(v.name)
          ) ?? voices.find((v) => v.lang.startsWith("en"));
        if (preferred) {
          utterance.voice = preferred;
        }

        utterance.onboundary = (event) => {
          if (cleanText.length > 0) {
            const ratio = Math.min(1, event.charIndex / cleanText.length);
            setSpeechState({
              activeBulletIndex: Math.min(
                bulletCount - 1,
                Math.floor(ratio * bulletCount)
              ),
              speechEnergy: 0.85,
            });
          }
        };

        utterance.onend = () => {
          clearPulse();
          setSpeechState({
            isSpeaking: false,
            isPaused: false,
            speechEnergy: 0,
          });
          setProfessorGesture("IDLE");
          options?.onEnd?.();
        };

        utterance.onerror = () => {
          clearPulse();
          setSpeechState({
            isSpeaking: false,
            isPaused: false,
            speechEnergy: 0,
          });
          setProfessorGesture("IDLE");
        };

        pulseIntervalRef.current = window.setInterval(() => {
          tick += 1;
          const paused = window.speechSynthesis.paused;
          setSpeechState({
            speechEnergy: paused
              ? 0
              : 0.3 + 0.65 * Math.abs(Math.sin(tick * 0.95)),
          });
        }, 90);

        window.speechSynthesis.speak(utterance);
      } catch {
        clearPulse();
        setSpeechState({ isSpeaking: false, speechEnergy: 0 });
      }
    },
    [
      clearPulse,
      isMuted,
      setProfessorGesture,
      setSpeechState,
      speechRate,
      stopSpeaking,
    ]
  );

  const togglePause = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const state = useClassroomStore.getState();
    if (!state.isSpeaking) return;
    if (state.isPaused) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // Ignore
      }
      setSpeechState({ isPaused: false });
    } else {
      try {
        window.speechSynthesis.pause();
      } catch {
        // Ignore
      }
      setSpeechState({ isPaused: true, speechEnergy: 0 });
    }
  }, [setSpeechState]);

  const startVoiceDoubt = useCallback(
    (onTranscript: (text: string) => void) => {
      if (typeof window === "undefined") return;
      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Ctor) return;
      try {
        const rec = new Ctor();
        rec.lang = "en-US";
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onresult = (event) => {
          const transcript = event.results[0]?.[0]?.transcript?.trim();
          if (transcript) {
            onTranscript(transcript);
          }
        };
        rec.onerror = () => setIsListening(false);
        rec.onend = () => setIsListening(false);
        recognitionRef.current = rec;
        setIsListening(true);
        rec.start();
      } catch {
        setIsListening(false);
      }
    },
    []
  );

  const stopVoiceDoubt = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      clearPulse();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [clearPulse]);

  return {
    speak,
    stopSpeaking,
    togglePause,
    ttsSupported,
    sttSupported,
    isListening,
    startVoiceDoubt,
    stopVoiceDoubt,
  };
}
