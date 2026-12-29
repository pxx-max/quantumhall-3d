"use client";

import React from "react";
import {
  AlertTriangle,
  Bookmark,
  FileText,
  Printer,
  Volume2,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";
import { MathBlock } from "@/components/MathText";

interface SummaryTabProps {
  onSpeakSummary: () => void;
}

export function SummaryTab({ onSpeakSummary }: SummaryTabProps) {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const progress = useClassroomStore((s) => s.progress);
  const toggleBookmark = useClassroomStore((s) => s.toggleBookmark);
  const topic = getTopicById(activeTopicId);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="print-only-sheet space-y-4">
      {/* One-Click 60-Second Exam Recap */}
      <div className="rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-500/15 to-cyan-500/10 p-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Exam-Focused 60s Recap
            </span>
            <h3 className="text-sm font-bold text-white">{topic.title}</h3>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            title="Print Formula Cheat Sheet"
            className="no-print rounded-lg bg-slate-900/80 p-1.5 text-slate-300 ring-1 ring-slate-700 hover:text-white"
          >
            <Printer className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onSpeakSummary}
          className="no-print mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-300"
        >
          <Volume2 className="h-4 w-4" />
          Summarize Current Topic (Professor Recap)
        </button>

        <ul className="space-y-1.5 text-xs text-slate-200">
          {topic.summaryPoints.map((pt, i) => (
            <li
              key={i}
              className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 leading-snug"
            >
              <span className="mr-1.5 font-bold text-cyan-400">•</span>
              {pt}
            </li>
          ))}
        </ul>
      </div>

      {/* Where Students Lose Marks */}
      <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="h-4 w-4" />
          Where Students Lose Marks (PES Exam Traps)
        </div>
        <ul className="space-y-1.5 text-xs text-rose-100/90">
          {topic.loseMarksTips.map((tip, i) => (
            <li
              key={i}
              className="rounded-lg border border-rose-500/20 bg-slate-950/50 px-2.5 py-1.5 leading-snug"
            >
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Printable Formula Cheat Sheet */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
          <FileText className="h-4 w-4" />
          Formula Cheat Sheet
        </div>
        <div className="space-y-2.5">
          {topic.formulas.map((f) => {
            const bookmarked = progress.bookmarkedIds.includes(f.id);
            return (
              <div
                key={f.id}
                className="rounded-lg border border-slate-800 bg-slate-950/75 p-2.5"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-200">
                    {f.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(f.id)}
                    className={`no-print rounded p-1 ${
                      bookmarked
                        ? "text-amber-300"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="overflow-x-auto py-1 text-center text-cyan-100">
                  <MathBlock latex={f.latex} displayMode={false} />
                </div>
                <p className="mt-1 text-[11px] text-slate-400">{f.meaning}</p>
                {f.examTip && (
                  <p className="mt-1 text-[11px] font-medium text-emerald-300">
                    Tip: {f.examTip}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
