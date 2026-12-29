"use client";

import React from "react";
import {
  ArrowLeft,
  Hand,
  Maximize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";

interface SubtitleBarProps {
  onPlayCurrentSlide: () => void;
  onTogglePause: () => void;
  onStop: () => void;
  onRaiseHand: () => void;
}

const RATES = [0.75, 1, 1.25, 1.5];

export function SubtitleBar({
  onPlayCurrentSlide,
  onTogglePause,
  onStop,
  onRaiseHand,
}: SubtitleBarProps) {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const prevSlide = useClassroomStore((s) => s.prevSlide);
  const nextSlide = useClassroomStore((s) => s.nextSlide);
  const isSpeaking = useClassroomStore((s) => s.isSpeaking);
  const isPaused = useClassroomStore((s) => s.isPaused);
  const speechRate = useClassroomStore((s) => s.speechRate);
  const setSpeechRate = useClassroomStore((s) => s.setSpeechRate);
  const showSubtitles = useClassroomStore((s) => s.showSubtitles);
  const subtitleText = useClassroomStore((s) => s.subtitleText);
  const professorGesture = useClassroomStore((s) => s.professorGesture);
  const sidebarOpen = useClassroomStore((s) => s.sidebarOpen);
  const boardFocused = useClassroomStore((s) => s.boardFocused);
  const exitFocusBoard = useClassroomStore((s) => s.exitFocusBoard);
  const setBoardModalOpen = useClassroomStore((s) => s.setBoardModalOpen);

  const topic = getTopicById(activeTopicId);

  return (
    <div
      className={`no-print pointer-events-none fixed bottom-2.5 left-3 z-20 flex flex-col gap-1.5 transition-all duration-300 ${
        sidebarOpen ? "right-3 lg:right-[418px]" : "right-3"
      }`}
    >
      {/* Hide overlapping subtitle card in Focus Board mode so equations/graphs at bottom of smartboard are 100% unobstructed */}
      {!boardFocused && showSubtitles && subtitleText && (
        <div className="glass-panel pointer-events-auto mx-auto max-w-2xl rounded-xl px-3.5 py-2 text-center">
          <div className="mb-0.5 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-amber-300">
            <span>Prof. Quantum</span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-300">
              {professorGesture.replace("_", " ")}
            </span>
          </div>
          <p className="line-clamp-2 text-xs leading-snug text-slate-100">
            {subtitleText}
          </p>
        </div>
      )}

      {/* Playback & Raise Hand Controls */}
      <div className="glass-panel pointer-events-auto mx-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl px-2.5 py-1.5">
        {boardFocused && (
          <>
            <button
              type="button"
              onClick={exitFocusBoard}
              className="flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Class</span>
            </button>
            <button
              type="button"
              onClick={() => setBoardModalOpen(true)}
              className="flex items-center gap-1 rounded-xl bg-cyan-500/20 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-500/30"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Expand 2D</span>
            </button>
            <div className="hidden h-5 w-px bg-slate-700/70 sm:block" />
          </>
        )}

        <button
          type="button"
          onClick={() => {
            onStop();
            prevSlide();
          }}
          disabled={activeSlideIndex === 0}
          className="rounded-xl p-1.5 text-slate-300 hover:bg-slate-800 disabled:opacity-35"
          title="Previous Slide"
        >
          <SkipBack className="h-4 w-4" />
        </button>

        {!isSpeaking ? (
          <button
            type="button"
            onClick={onPlayCurrentSlide}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:brightness-110"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Play Lecture</span>
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onTogglePause}
              className="flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/50 hover:bg-amber-500/30"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onStop}
              title="Stop Speaking"
              className="rounded-xl bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            onStop();
            nextSlide();
          }}
          className="rounded-xl p-1.5 text-slate-300 hover:bg-slate-800"
          title="Next Slide"
        >
          <SkipForward className="h-4 w-4" />
        </button>

        <div className="hidden h-5 w-px bg-slate-700/70 sm:block" />

        {/* Voice Speed Pills */}
        <div className="flex items-center gap-0.5 rounded-xl bg-slate-900/80 p-0.5">
          {RATES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setSpeechRate(r)}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                speechRate === r
                  ? "bg-cyan-500/25 text-cyan-200"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {r}x
            </button>
          ))}
        </div>

        {!boardFocused && (
          <>
            <div className="hidden h-5 w-px bg-slate-700/70 sm:block" />
            <button
              type="button"
              onClick={onRaiseHand}
              className="flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/40 hover:bg-amber-500/30"
              title="Pause lecture & ask the professor a doubt (Space)"
            >
              <Hand className="h-3.5 w-3.5" />
              <span>Raise Hand</span>
              <span className="hidden rounded bg-slate-900/80 px-1 text-[10px] text-amber-300/80 sm:inline">
                Space
              </span>
            </button>
          </>
        )}

        <span className="hidden text-[11px] text-slate-400 xl:inline">
          {topic.shortTitle} ({activeSlideIndex + 1}/{topic.slides.length})
        </span>
      </div>
    </div>
  );
}
