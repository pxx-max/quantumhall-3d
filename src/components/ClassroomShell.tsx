"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Atom } from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";
import { useSpeechEngine } from "@/hooks/useSpeechEngine";
import {
  ErrorBoundary,
  WebGLFallbackView,
  detectWebGLSupport,
} from "@/components/ErrorBoundary";
import { MathBlock } from "@/components/MathText";
import { SmartboardGraphs } from "@/components/SmartboardGraphs";
import { TopBar } from "@/components/hud/TopBar";
import { SubtitleBar } from "@/components/hud/SubtitleBar";
import { SidebarHUD } from "@/components/hud/SidebarHUD";
import { ExpandedBoardModal } from "@/components/hud/ExpandedBoardModal";

// Strictly disable SSR for the Three.js WebGL Canvas so Vercel static generation never touches window/WebGL
const ClassroomCanvas = dynamic(
  () => import("@/components/three/ClassroomCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 text-slate-200">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/40">
          <Atom className="h-7 w-7 animate-spin" />
        </div>
        <p className="text-sm font-semibold text-white">
          Initializing QuantumHall 3D Lecture Hall…
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Loading PES University UE26PH151A/B Smartboard, Professor &amp;
          Holographic Lab
        </p>
      </div>
    ),
  }
);

export function ClassroomShell() {
  const [webglAvailable, setWebglAvailable] = useState(true);

  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const activeGraph = useClassroomStore((s) => s.activeGraph);
  const labParams = useClassroomStore((s) => s.labParams);
  const hydrateProgress = useClassroomStore((s) => s.hydrateProgress);
  const selectTopic = useClassroomStore((s) => s.selectTopic);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);
  const enterFocusBoard = useClassroomStore((s) => s.enterFocusBoard);
  const exitFocusBoard = useClassroomStore((s) => s.exitFocusBoard);
  const toggleFocusBoard = useClassroomStore((s) => s.toggleFocusBoard);
  const setBoardModalOpen = useClassroomStore((s) => s.setBoardModalOpen);
  const setHandRaised = useClassroomStore((s) => s.setHandRaised);

  const {
    speak,
    stopSpeaking,
    togglePause,
    sttSupported,
    isListening,
    startVoiceDoubt,
    stopVoiceDoubt,
  } = useSpeechEngine();

  useEffect(() => {
    hydrateProgress();
    setWebglAvailable(detectWebGLSupport());
  }, [hydrateProgress]);

  const playCurrentSlide = useCallback(() => {
    const state = useClassroomStore.getState();
    const topic = getTopicById(state.activeTopicId);
    const slide = topic.slides[state.activeSlideIndex] ?? topic.slides[0];
    speak(slide.speechScript, {
      gesture: slide.professorGesture,
      bulletCount: slide.bulletPoints.length,
    });
  }, [speak]);

  const handlePlaySlide = useCallback(
    (topicId: string, slideIndex: number) => {
      selectTopic(topicId, slideIndex);
      const topic = getTopicById(topicId);
      const slide = topic.slides[slideIndex] ?? topic.slides[0];
      speak(slide.speechScript, {
        gesture: slide.professorGesture,
        bulletCount: slide.bulletPoints.length,
      });
    },
    [selectTopic, speak]
  );

  const handleSpeakSummary = useCallback(() => {
    const topic = getTopicById(useClassroomStore.getState().activeTopicId);
    setCameraPreset("smartboard");
    speak(topic.summaryScript, {
      gesture: "POINTING_BOARD",
      bulletCount: topic.summaryPoints.length,
    });
  }, [setCameraPreset, speak]);

  const handleRaiseHand = useCallback(() => {
    stopSpeaking();
    setHandRaised(true);
    setCameraPreset("professor");
  }, [setCameraPreset, setHandRaised, stopSpeaking]);

  // Global keyboard shortcuts: 1-5 camera presets, F = Focus Board, Esc = Back/Close, Space = Raise Hand
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "1") setCameraPreset("student");
      else if (e.key === "2") enterFocusBoard();
      else if (e.key === "3") setCameraPreset("professor");
      else if (e.key === "4") setCameraPreset("demo");
      else if (e.key === "5") setCameraPreset("orbit");
      else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFocusBoard();
      } else if (e.key === "Escape") {
        const state = useClassroomStore.getState();
        if (state.boardModalOpen) {
          setBoardModalOpen(false);
        } else if (state.boardFocused) {
          exitFocusBoard();
        }
      } else if (e.code === "Space") {
        e.preventDefault();
        handleRaiseHand();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    enterFocusBoard,
    exitFocusBoard,
    handleRaiseHand,
    setBoardModalOpen,
    setCameraPreset,
    toggleFocusBoard,
  ]);

  const activeTopic = getTopicById(activeTopicId);
  const activeSlide =
    activeTopic.slides[activeSlideIndex] ?? activeTopic.slides[0];

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-900">
      {/* 3D Virtual Classroom Viewport or Low-Power 2D Fallback */}
      <div className="no-print absolute inset-0 z-0">
        {webglAvailable ? (
          <ErrorBoundary>
            <ClassroomCanvas />
          </ErrorBoundary>
        ) : (
          <WebGLFallbackView
            slideTitle={activeSlide.title}
            subtitle={activeSlide.subtitle}
          >
            <ul className="mb-3 space-y-1.5 text-xs text-slate-200">
              {activeSlide.bulletPoints.map((pt, i) => (
                <li key={i} className="rounded-lg bg-slate-900/70 px-3 py-1.5">
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mb-3 rounded-lg bg-slate-950/90 p-2.5 text-center text-cyan-100">
              {activeSlide.latex.map((eq, idx) => (
                <div key={idx}>
                  <MathBlock latex={eq} displayMode={false} />
                </div>
              ))}
            </div>
            <SmartboardGraphs graphType={activeGraph} labParams={labParams} />
          </WebGLFallbackView>
        )}
      </div>

      {/* Top Navigation, Camera Presets & Focus Board Controls */}
      <TopBar />

      {/* Collapsible 6-Tab Study HUD */}
      <SidebarHUD
        onPlaySlide={handlePlaySlide}
        onSpeakSummary={handleSpeakSummary}
        sttSupported={sttSupported}
        isListening={isListening}
        onStartVoice={startVoiceDoubt}
        onStopVoice={stopVoiceDoubt}
        onSpeakAnswer={(answerText) =>
          speak(answerText, { gesture: "EXPLAINING" })
        }
        onResumeLecture={playCurrentSlide}
      />

      {/* Bottom Cinematic Subtitle & Lecture Playback Bar */}
      <SubtitleBar
        onPlayCurrentSlide={playCurrentSlide}
        onTogglePause={togglePause}
        onStop={stopSpeaking}
        onRaiseHand={handleRaiseHand}
      />

      {/* Full-Screen 2D Smartboard Modal for Effortless Reading */}
      <ExpandedBoardModal
        onPlayCurrentSlide={playCurrentSlide}
        onTogglePause={togglePause}
        onStop={stopSpeaking}
      />
    </main>
  );
}
