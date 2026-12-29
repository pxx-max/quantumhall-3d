"use client";

import React from "react";
import {
  AlertCircle,
  Award,
  Bookmark,
  Flame,
  RotateCcw,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  CURRICULUM_TOPICS,
  DERIVATION_NUMERICAL_BANK,
  MCQ_BANK,
  getTopicById,
} from "@/data/curriculum";
import { useClassroomStore } from "@/store/useClassroomStore";

export function ProgressTab() {
  const progress = useClassroomStore((s) => s.progress);
  const resetProgress = useClassroomStore((s) => s.resetProgress);
  const selectTopic = useClassroomStore((s) => s.selectTopic);

  const mcqKeys = Object.keys(progress.mcqAttempted);
  const mcqCorrect = mcqKeys.filter(
    (k) => progress.mcqAttempted[k]?.correct
  ).length;
  const mcqAccuracy =
    mcqKeys.length > 0 ? Math.round((mcqCorrect / mcqKeys.length) * 100) : 0;

  const topicCompletionPct = Math.round(
    (progress.completedTopicIds.length / CURRICULUM_TOPICS.length) * 100
  );

  // Detect weak areas from missed MCQs + mock tests
  const weakTopicIds = new Set<string>();
  for (const id of mcqKeys) {
    if (!progress.mcqAttempted[id]?.correct) {
      const q = MCQ_BANK.find((m) => m.id === id);
      if (q) weakTopicIds.add(q.topicId);
    }
  }
  const weakTopics = Array.from(weakTopicIds).map((id) => getTopicById(id));

  const bookmarkedDerivations = DERIVATION_NUMERICAL_BANK.filter((d) =>
    progress.bookmarkedIds.includes(d.id)
  );
  const bookmarkedTopics = CURRICULUM_TOPICS.filter((t) =>
    progress.bookmarkedIds.includes(t.id)
  );

  return (
    <div className="space-y-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase text-cyan-300">
            <Award className="h-3.5 w-3.5" />
            Total XP
          </div>
          <div className="mt-1 text-xl font-bold text-white">
            {progress.xp}
          </div>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            Study Streak
          </div>
          <div className="mt-1 text-xl font-bold text-white">
            {progress.streakDays} day{progress.streakDays === 1 ? "" : "s"}
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase text-emerald-300">
            <Target className="h-3.5 w-3.5" />
            MCQ Accuracy
          </div>
          <div className="mt-1 text-lg font-bold text-white">
            {mcqAccuracy}%{" "}
            <span className="text-xs font-normal text-slate-400">
              ({mcqCorrect}/{mcqKeys.length})
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase text-cyan-300">
            <TrendingUp className="h-3.5 w-3.5" />
            Topics Done
          </div>
          <div className="mt-1 text-lg font-bold text-white">
            {progress.completedTopicIds.length} / {CURRICULUM_TOPICS.length}
          </div>
        </div>
      </div>

      {/* Syllabus Progress Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="font-semibold text-slate-200">
            UE26PH151A/B Syllabus Readiness
          </span>
          <span className="font-mono text-cyan-300">{topicCompletionPct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
            style={{ width: `${topicCompletionPct}%` }}
          />
        </div>
      </div>

      {/* Weak Area Spotlight */}
      <div className="rounded-xl border border-rose-500/25 bg-rose-950/20 p-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-rose-300">
          <AlertCircle className="h-4 w-4" />
          Weak Areas to Revise
        </div>
        {weakTopics.length === 0 ? (
          <p className="text-xs text-slate-400">
            No weak topics flagged yet! Attempt MCQs or a Mock Test to surface
            targeted revision topics.
          </p>
        ) : (
          <div className="space-y-1.5">
            {weakTopics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTopic(t.id, 0)}
                className="flex w-full items-center justify-between rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-left text-xs text-rose-100 hover:bg-slate-900"
              >
                <span>{t.title}</span>
                <span className="text-[10px] text-cyan-300">Review →</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mock Test History */}
      {progress.mockTestScores.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="mb-2 text-xs font-bold text-amber-300">
            Recent Mock Test Scores
          </div>
          <div className="space-y-1.5">
            {progress.mockTestScores.map((m, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-xs"
              >
                <span className="text-slate-300">{m.date}</span>
                <span className="font-mono font-semibold text-emerald-300">
                  {m.score}/{m.total} ({Math.round((m.score / m.total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookmarks */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
          <Bookmark className="h-3.5 w-3.5" />
          Bookmarked Topics &amp; Derivations ({progress.bookmarkedIds.length})
        </div>
        {bookmarkedTopics.length === 0 && bookmarkedDerivations.length === 0 ? (
          <p className="text-xs text-slate-400">
            Tap the bookmark icon on any topic, formula, or 4-mark derivation to
            pin it here for last-minute revision.
          </p>
        ) : (
          <ul className="space-y-1 text-xs text-slate-200">
            {bookmarkedTopics.map((t) => (
              <li
                key={t.id}
                className="rounded bg-slate-950/70 px-2.5 py-1.5"
              >
                Topic: {t.title}
              </li>
            ))}
            {bookmarkedDerivations.map((d) => (
              <li
                key={d.id}
                className="rounded bg-slate-950/70 px-2.5 py-1.5"
              >
                4M {d.kind}: {d.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Reset local progress */}
      <button
        type="button"
        onClick={resetProgress}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/60 py-2 text-xs text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset Local Study Progress
      </button>
    </div>
  );
}
