"use client";

import React from "react";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  X,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";
import { MathBlock } from "@/components/MathText";
import { SmartboardGraphs } from "@/components/SmartboardGraphs";

interface ExpandedBoardModalProps {
  onPlayCurrentSlide: () => void;
  onTogglePause: () => void;
  onStop: () => void;
}

export function ExpandedBoardModal({
  onPlayCurrentSlide,
  onTogglePause,
  onStop,
}: ExpandedBoardModalProps) {
  const boardModalOpen = useClassroomStore((s) => s.boardModalOpen);
  const setBoardModalOpen = useClassroomStore((s) => s.setBoardModalOpen);
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const activeGraph = useClassroomStore((s) => s.activeGraph);
  const activeBulletIndex = useClassroomStore((s) => s.activeBulletIndex);
  const isSpeaking = useClassroomStore((s) => s.isSpeaking);
  const isPaused = useClassroomStore((s) => s.isPaused);
  const labParams = useClassroomStore((s) => s.labParams);
  const prevSlide = useClassroomStore((s) => s.prevSlide);
  const nextSlide = useClassroomStore((s) => s.nextSlide);

  if (!boardModalOpen) return null;

  const topic = getTopicById(activeTopicId);
  const slide = topic.slides[activeSlideIndex] ?? topic.slides[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
      onClick={() => setBoardModalOpen(false)}
    >
      <div
        className="glass-panel flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#08101e] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/70 bg-slate-950/80 px-5 py-3.5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <span>PES UNIVERSITY • UE26PH151A/B</span>
              <span className="text-slate-500">•</span>
              <span className="text-cyan-300">
                {topic.unitLabel} ({topic.hoursLabel})
              </span>
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-white sm:text-2xl">
              {slide.title}
            </h2>
            <p className="text-xs text-slate-400">{slide.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              Slide {activeSlideIndex + 1} / {topic.slides.length}
            </span>
            <button
              type="button"
              onClick={() => setBoardModalOpen(false)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 hover:text-white"
            >
              <X className="h-4 w-4" />
              <span>Close (Esc)</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 lg:grid-cols-12">
          {/* Left: Bullet Points + LaTeX Equations */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <ul className="space-y-2.5">
              {slide.bulletPoints.map((pt, idx) => {
                const highlighted = isSpeaking && idx === activeBulletIndex;
                return (
                  <li
                    key={idx}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed transition ${
                      highlighted
                        ? "border-amber-400/75 bg-amber-500/15 text-amber-50 shadow-md"
                        : "border-slate-800 bg-slate-900/60 text-slate-100"
                    }`}
                  >
                    <span className="mr-2 font-mono text-xs font-bold text-cyan-400">
                      0{idx + 1}.
                    </span>
                    {pt}
                  </li>
                );
              })}
            </ul>

            <div className="rounded-xl border border-cyan-500/35 bg-slate-950/95 p-4">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                Key Equations &amp; Derivations
              </div>
              <div className="space-y-2.5 text-center text-base text-cyan-100 sm:text-lg">
                {slide.latex.map((eq, idx) => (
                  <div key={idx} className="overflow-x-auto py-0.5">
                    <MathBlock latex={eq} displayMode={false} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Live Smartboard Graph */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 lg:col-span-5">
            <div>
              <div className="mb-2.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-amber-300">
                <span>Interactive Smartboard Graph</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-cyan-300">
                  Live Lab Sync
                </span>
              </div>
              <SmartboardGraphs graphType={activeGraph} labParams={labParams} />
            </div>

            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
              <span className="font-semibold text-amber-300">
                Topic Context:{" "}
              </span>
              {topic.title} — {slide.subtitle}
            </div>
          </div>
        </div>

        {/* Modal Footer Playback Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/80 px-5 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onStop();
                prevSlide();
              }}
              disabled={activeSlideIndex === 0}
              className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-35"
            >
              <SkipBack className="h-3.5 w-3.5" />
              Prev Slide
            </button>

            {!isSpeaking ? (
              <button
                type="button"
                onClick={onPlayCurrentSlide}
                className="flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Play Slide Audio
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onTogglePause}
                  className="flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-200 ring-1 ring-amber-400/50"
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
                  className="rounded-xl bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                >
                  <Square className="h-3.5 w-3.5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                onStop();
                nextSlide();
              }}
              className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              Next Slide
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setBoardModalOpen(false)}
            className="rounded-xl bg-amber-400 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            Back to 3D Classroom
          </button>
        </div>
      </div>
    </div>
  );
}
