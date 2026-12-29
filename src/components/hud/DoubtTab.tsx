"use client";

import React, { useState } from "react";
import {
  Hand,
  Lightbulb,
  Mic,
  MicOff,
  Play,
  Send,
  Sparkles,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { askProfessorDoubt } from "@/utils/doubtEngine";
import { MathBlock, MathText } from "@/components/MathText";

interface DoubtTabProps {
  sttSupported: boolean;
  isListening: boolean;
  onStartVoice: (cb: (text: string) => void) => void;
  onStopVoice: () => void;
  onSpeakAnswer: (text: string) => void;
  onResumeLecture: () => void;
}

const QUICK_DOUBTS = [
  "Why is electronic specific heat linear in T?",
  "How can effective mass m* be negative?",
  "Why did the MASER come before the LASER?",
  "Why do Transmon qubits need a Josephson Junction?",
  "Why is phase matching Δk = 0 needed for 532 nm SHG?",
];

export function DoubtTab({
  sttSupported,
  isListening,
  onStartVoice,
  onStopVoice,
  onSpeakAnswer,
  onResumeLecture,
}: DoubtTabProps) {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const progress = useClassroomStore((s) => s.progress);
  const addDoubtEntry = useClassroomStore((s) => s.addDoubtEntry);
  const setProfessorGesture = useClassroomStore((s) => s.setProfessorGesture);
  const setHandRaised = useClassroomStore((s) => s.setHandRaised);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const submitDoubt = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setProfessorGesture("THINKING_DOUBT");
    try {
      const entry = await askProfessorDoubt(trimmed, activeTopicId);
      addDoubtEntry(entry);
      setInput("");
      onSpeakAnswer(entry.answer);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Ask Professor Box */}
      <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200">
            <Hand className="h-4 w-4" />
            Raise Hand • Ask Prof. Quantum
          </div>
          <button
            type="button"
            onClick={() => {
              setHandRaised(false);
              onResumeLecture();
            }}
            className="flex items-center gap-1 rounded-lg bg-cyan-500/20 px-2 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30"
          >
            <Play className="h-3 w-3 fill-current" />
            Resume Lecture
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitDoubt(input);
          }}
          className="flex items-center gap-1.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask any Unit III or IV physics doubt..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
          {sttSupported && (
            <button
              type="button"
              onClick={() => {
                if (isListening) {
                  onStopVoice();
                } else {
                  onStartVoice((transcript) => {
                    setInput(transcript);
                    void submitDoubt(transcript);
                  });
                }
              }}
              title="Ask with Voice"
              className={`rounded-xl p-2 transition ${
                isListening
                  ? "animate-pulse bg-rose-500/30 text-rose-200 ring-1 ring-rose-400"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {isListening ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>
          )}
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-xl bg-cyan-500 p-2 text-slate-950 hover:bg-cyan-400 disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        {/* Quick Doubt Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {QUICK_DOUBTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void submitDoubt(q)}
              className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2 py-1 text-left text-[10.5px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Doubt Conversation History */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Answered Doubts ({progress.doubts.length})
        </div>
        {progress.doubts.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/45 p-4 text-center text-xs text-slate-400">
            Click a quick question above or type/speak your doubt. Prof. Quantum
            answers from the UE26PH151A/B knowledge base (or Gemini/OpenAI if
            configured on Vercel).
          </div>
        ) : (
          progress.doubts.map((d) => (
            <div
              key={d.id}
              className="rounded-xl border border-slate-800 bg-slate-900/75 p-3"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-200">
                  Q: {d.question}
                </span>
                <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[9.5px] text-cyan-300">
                  {d.source === "cloud-ai" ? "Cloud AI" : "PES KB"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                <MathText text={d.answer} />
              </p>
              {d.latex && (
                <div className="mt-2 overflow-x-auto rounded-lg bg-slate-950/80 px-2.5 py-1.5 text-center text-cyan-100">
                  <MathBlock latex={d.latex} displayMode={false} />
                </div>
              )}
              {d.analogy && (
                <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-cyan-500/10 px-2.5 py-1.5 text-[11px] text-cyan-200">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{d.analogy}</span>
                </div>
              )}
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500">
                <span>{d.topicTitle}</span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-cyan-400" />
                  {d.timestamp}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
