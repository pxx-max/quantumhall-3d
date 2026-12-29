"use client";

import React from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Play,
  Sparkles,
} from "lucide-react";
import { UNITS, getTopicById } from "@/data/curriculum";
import { useClassroomStore } from "@/store/useClassroomStore";

interface LectureTabProps {
  onPlaySlide: (topicId: string, slideIndex: number) => void;
}

export function LectureTab({ onPlaySlide }: LectureTabProps) {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const selectTopic = useClassroomStore((s) => s.selectTopic);
  const progress = useClassroomStore((s) => s.progress);
  const markTopicCompleted = useClassroomStore((s) => s.markTopicCompleted);
  const toggleBookmark = useClassroomStore((s) => s.toggleBookmark);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);

  const activeTopic = getTopicById(activeTopicId);
  const isCompleted = progress.completedTopicIds.includes(activeTopic.id);
  const isBookmarked = progress.bookmarkedIds.includes(activeTopic.id);

  return (
    <div className="space-y-4">
      {/* Syllabus Unit III & IV Selector */}
      {UNITS.map((unit) => (
        <div
          key={unit.id}
          className="rounded-xl border border-slate-800 bg-slate-900/55 p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                {unit.code} • {unit.hours}
              </span>
              <h3 className="text-xs font-semibold text-slate-100">
                {unit.title}
              </h3>
            </div>
          </div>

          <div className="space-y-1.5">
            {unit.topics.map((topic) => {
              const selected = topic.id === activeTopicId;
              const done = progress.completedTopicIds.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => selectTopic(topic.id, 0)}
                  className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left transition ${
                    selected
                      ? "border-cyan-400/60 bg-cyan-500/15 text-white"
                      : "border-slate-800/90 bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      {done && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      )}
                      <span className="truncate text-xs font-semibold">
                        {topic.shortTitle}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      {topic.hoursLabel} • {topic.slides.length} slides
                    </p>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      selected ? "text-cyan-300" : "text-slate-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Current Topic Slide Stepper */}
      <div className="rounded-xl border border-cyan-500/30 bg-slate-900/75 p-3">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
              Active Lecture Slides
            </span>
            <h4 className="text-sm font-bold text-white">{activeTopic.title}</h4>
          </div>
          <button
            type="button"
            onClick={() => toggleBookmark(activeTopic.id)}
            title="Bookmark Topic"
            className={`rounded-lg p-1.5 ${
              isBookmarked
                ? "bg-amber-500/20 text-amber-300"
                : "text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Bookmark className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          {activeTopic.slides.map((slide, idx) => {
            const active = idx === activeSlideIndex;
            return (
              <div
                key={slide.id}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-2 ${
                  active
                    ? "border-amber-400/60 bg-amber-500/10"
                    : "border-slate-800 bg-slate-950/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectTopic(activeTopic.id, idx)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="truncate text-xs font-medium text-slate-100">
                    {idx + 1}. {slide.title}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    3D Demo: {slide.demoType.replace("-", " ")}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaySlide(activeTopic.id, idx)}
                  className="ml-2 flex items-center gap-1 rounded-lg bg-cyan-500/20 px-2 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Teach
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => markTopicCompleted(activeTopic.id)}
            disabled={isCompleted}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isCompleted
                ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                : "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40 hover:bg-emerald-500/30"
            }`}
          >
            {isCompleted ? "Mastered (+50 XP)" : "Mark Topic Mastered"}
          </button>
          <button
            type="button"
            onClick={() => setCameraPreset("demo")}
            className="flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:bg-slate-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Focus 3D Demo
          </button>
        </div>
      </div>
    </div>
  );
}
