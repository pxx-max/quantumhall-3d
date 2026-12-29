"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Eye,
  GraduationCap,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  DERIVATION_NUMERICAL_BANK,
  MCQ_BANK,
  SHORT_ANSWER_BANK,
  getTopicById,
} from "@/data/curriculum";
import { useClassroomStore } from "@/store/useClassroomStore";
import { MathBlock, MathText } from "@/components/MathText";

type ExamMode = "mcq" | "short" | "derivation" | "mock";

export function ExamTab() {
  const [mode, setMode] = useState<ExamMode>("mcq");
  const [unitFilter, setUnitFilter] = useState<"all" | "unit-3" | "unit-4">(
    "all"
  );

  // Short Answer local reveal state
  const [revealedShort, setRevealedShort] = useState<Record<string, boolean>>(
    {}
  );
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean>>({});

  // Derivation / Numerical step reveal count
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>(
    {}
  );

  // Timed Mock Test state (5 MCQs + 3x2M + 2x4M = 19 marks)
  const [mockActive, setMockActive] = useState(false);
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [mockMcqIds, setMockMcqIds] = useState<string[]>([]);
  const [mockShortIds, setMockShortIds] = useState<string[]>([]);
  const [mockDerIds, setMockDerIds] = useState<string[]>([]);
  const [mockMcqChoices, setMockMcqChoices] = useState<Record<string, number>>(
    {}
  );
  const [mockSelfShort, setMockSelfShort] = useState<Record<string, number>>(
    {}
  );
  const [mockSelfDer, setMockSelfDer] = useState<Record<string, number>>({});

  const progress = useClassroomStore((s) => s.progress);
  const recordMcqAnswer = useClassroomStore((s) => s.recordMcqAnswer);
  const markShortAnswerChecked = useClassroomStore(
    (s) => s.markShortAnswerChecked
  );
  const markDerivationCompleted = useClassroomStore(
    (s) => s.markDerivationCompleted
  );
  const recordMockTest = useClassroomStore((s) => s.recordMockTest);
  const toggleBookmark = useClassroomStore((s) => s.toggleBookmark);

  const filteredMcqs = useMemo(
    () =>
      MCQ_BANK.filter((q) => unitFilter === "all" || q.unitId === unitFilter),
    [unitFilter]
  );
  const filteredShorts = useMemo(
    () =>
      SHORT_ANSWER_BANK.filter(
        (q) => unitFilter === "all" || q.unitId === unitFilter
      ),
    [unitFilter]
  );
  const filteredDers = useMemo(
    () =>
      DERIVATION_NUMERICAL_BANK.filter(
        (q) => unitFilter === "all" || q.unitId === unitFilter
      ),
    [unitFilter]
  );

  useEffect(() => {
    if (!mockActive || mockSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mockActive, mockSubmitted]);

  const startMockPaper = () => {
    const shuffle = <T,>(arr: T[]): T[] =>
      [...arr].sort(() => Math.random() - 0.5);
    setMockMcqIds(shuffle(MCQ_BANK).slice(0, 5).map((q) => q.id));
    setMockShortIds(shuffle(SHORT_ANSWER_BANK).slice(0, 3).map((q) => q.id));
    setMockDerIds(
      shuffle(DERIVATION_NUMERICAL_BANK).slice(0, 2).map((q) => q.id)
    );
    setMockMcqChoices({});
    setMockSelfShort({});
    setMockSelfDer({});
    setSecondsLeft(15 * 60);
    setMockSubmitted(false);
    setMockActive(true);
  };

  const submitMockPaper = () => {
    let score = 0;
    const weakSet = new Set<string>();
    for (const id of mockMcqIds) {
      const q = MCQ_BANK.find((m) => m.id === id);
      if (!q) continue;
      if (mockMcqChoices[id] === q.correctIndex) {
        score += 1;
      } else {
        weakSet.add(getTopicById(q.topicId).shortTitle);
      }
    }
    for (const id of mockShortIds) {
      const pts = mockSelfShort[id] ?? 0;
      score += pts;
      if (pts < 2) {
        const q = SHORT_ANSWER_BANK.find((s) => s.id === id);
        if (q) weakSet.add(getTopicById(q.topicId).shortTitle);
      }
    }
    for (const id of mockDerIds) {
      const pts = mockSelfDer[id] ?? 0;
      score += pts;
      if (pts < 3) {
        const q = DERIVATION_NUMERICAL_BANK.find((d) => d.id === id);
        if (q) weakSet.add(getTopicById(q.topicId).shortTitle);
      }
    }
    recordMockTest(score, 19, Array.from(weakSet));
    setMockSubmitted(true);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-3.5">
      {/* Sub-mode Selector */}
      <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-950/80 p-1">
        {[
          { id: "mcq" as const, label: "1M MCQ" },
          { id: "short" as const, label: "2M Short" },
          { id: "derivation" as const, label: "4M Solve" },
          { id: "mock" as const, label: "Mock Test" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
              mode === item.id
                ? "bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Unit Filter (for practice modes) */}
      {mode !== "mock" && (
        <div className="flex items-center gap-1.5 text-[11px]">
          {(["all", "unit-3", "unit-4"] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`rounded-full px-2.5 py-1 font-medium transition ${
                unitFilter === u
                  ? "bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              {u === "all" ? "All Units" : u === "unit-3" ? "Unit III" : "Unit IV"}
            </button>
          ))}
        </div>
      )}

      {/* 1-MARK MCQs */}
      {mode === "mcq" && (
        <div className="space-y-3">
          {filteredMcqs.map((q, idx) => {
            const attempt = progress.mcqAttempted[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
              >
                <div className="mb-1.5 flex items-center justify-between text-[10px]">
                  <span className="font-semibold uppercase tracking-wider text-cyan-300">
                    Q{idx + 1} • {getTopicById(q.topicId).shortTitle}
                  </span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-amber-300">
                    1 Mark
                  </span>
                </div>
                <p className="mb-2.5 text-xs font-medium leading-snug text-slate-100">
                  {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = attempt?.selected === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls =
                      "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-cyan-400/50";
                    if (attempt) {
                      if (isCorrect) {
                        cls =
                          "border-emerald-400/70 bg-emerald-500/15 text-emerald-100";
                      } else if (isSelected && !isCorrect) {
                        cls = "border-rose-400/70 bg-rose-500/15 text-rose-100";
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          recordMcqAnswer(q.id, oIdx, oIdx === q.correctIndex)
                        }
                        className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${cls}`}
                      >
                        <span>
                          <strong className="mr-1.5 text-slate-400">
                            {String.fromCharCode(65 + oIdx)}.
                          </strong>
                          {opt}
                        </span>
                        {attempt && isCorrect && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        )}
                        {attempt && isSelected && !isCorrect && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {attempt && (
                  <div className="mt-2.5 rounded-lg border border-cyan-500/25 bg-slate-950/80 p-2 text-[11px] leading-relaxed text-slate-200">
                    <span className="font-semibold text-cyan-300">
                      Explanation:{" "}
                    </span>
                    <MathText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 2-MARK SHORT ANSWERS */}
      {mode === "short" && (
        <div className="space-y-3">
          {filteredShorts.map((q, idx) => {
            const shown = Boolean(revealedShort[q.id]);
            const checkedDone = progress.shortCheckedIds.includes(q.id);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
              >
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="font-semibold uppercase text-cyan-300">
                    SA {idx + 1} • {getTopicById(q.topicId).shortTitle}
                  </span>
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-300">
                    2 Marks
                  </span>
                </div>
                <p className="text-xs font-medium leading-snug text-slate-100">
                  {q.question}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedShort((prev) => ({
                      ...prev,
                      [q.id]: !prev[q.id],
                    }))
                  }
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-slate-700"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {shown ? "Hide Model Answer" : "Reveal Model Answer & Rubric"}
                </button>

                {shown && (
                  <div className="mt-2.5 space-y-2 rounded-lg border border-slate-700/70 bg-slate-950/80 p-2.5 text-xs">
                    {q.keyFormula && (
                      <div className="overflow-x-auto rounded bg-slate-900 py-1 text-center text-cyan-200">
                        <MathBlock latex={q.keyFormula} displayMode={false} />
                      </div>
                    )}
                    <p className="leading-relaxed text-slate-200">
                      <MathText text={q.modelAnswer} />
                    </p>
                    <div className="border-t border-slate-800 pt-2">
                      <div className="mb-1 text-[10px] font-bold uppercase text-amber-300">
                        Self-Check Rubric:
                      </div>
                      {q.rubricChecklist.map((r, rIdx) => {
                        const key = `${q.id}-${rIdx}`;
                        return (
                          <label
                            key={key}
                            className="flex cursor-pointer items-start gap-2 py-0.5 text-[11px] text-slate-300"
                          >
                            <input
                              type="checkbox"
                              checked={Boolean(rubricChecks[key])}
                              onChange={(e) =>
                                setRubricChecks((prev) => ({
                                  ...prev,
                                  [key]: e.target.checked,
                                }))
                              }
                              className="mt-0.5 accent-cyan-400"
                            />
                            <span>{r}</span>
                          </label>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => markShortAnswerChecked(q.id)}
                      disabled={checkedDone}
                      className="w-full rounded-lg bg-emerald-500/20 py-1.5 text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-400/40 hover:bg-emerald-500/30 disabled:opacity-60"
                    >
                      {checkedDone
                        ? "Self-Checked (+25 XP)"
                        : "Mark Self-Checked (+25 XP)"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 4-MARK DERIVATIONS & NUMERICALS */}
      {mode === "derivation" && (
        <div className="space-y-3">
          {filteredDers.map((q) => {
            const shownCount = revealedSteps[q.id] ?? 0;
            const bookmarked = progress.bookmarkedIds.includes(q.id);
            const completed = progress.derivationCompletedIds.includes(q.id);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-slate-900/75 p-3"
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-cyan-300">
                      {q.kind} • 4 Marks
                    </span>
                    <h4 className="mt-1 text-xs font-bold text-white">
                      {q.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q.id)}
                    className={`rounded p-1 ${
                      bookmarked ? "text-amber-300" : "text-slate-500"
                    }`}
                    title="Bookmark Derivation/Numerical"
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-xs leading-snug text-slate-300">
                  {q.prompt}
                </p>

                {q.givenData && (
                  <div className="mt-2 rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-[11px] text-amber-200/90">
                    <span className="font-semibold text-amber-300">Given: </span>
                    {q.givenData.join(" | ")}
                  </div>
                )}

                {/* Step-by-step interactive reveal */}
                <div className="mt-2.5 space-y-2">
                  {q.steps.slice(0, shownCount).map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-cyan-500/25 bg-slate-950/85 p-2.5"
                    >
                      <div className="text-[11px] font-bold text-cyan-300">
                        {st.stepTitle}
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        <MathText text={st.explanation} />
                      </p>
                      <div className="mt-1.5 overflow-x-auto text-center text-cyan-100">
                        <MathBlock latex={st.latex} displayMode={false} />
                      </div>
                    </div>
                  ))}

                  {shownCount >= q.steps.length && (
                    <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 p-2 text-xs font-semibold text-emerald-200">
                      Final Answer: {q.finalAnswer}
                    </div>
                  )}
                </div>

                <div className="mt-2.5 flex gap-2">
                  {shownCount < q.steps.length ? (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSteps((prev) => ({
                          ...prev,
                          [q.id]: shownCount + 1,
                        }))
                      }
                      className="flex-1 rounded-lg bg-cyan-500/20 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-500/30"
                    >
                      Reveal Step {shownCount + 1} / {q.steps.length}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => markDerivationCompleted(q.id)}
                      disabled={completed}
                      className="flex-1 rounded-lg bg-emerald-500/20 py-1.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/40 disabled:opacity-65"
                    >
                      {completed ? "Mastered (+40 XP)" : "Mark Mastered (+40 XP)"}
                    </button>
                  )}
                  {shownCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSteps((prev) => ({ ...prev, [q.id]: 0 }))
                      }
                      className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TIMED MOCK TEST MODE */}
      {mode === "mock" && (
        <div className="space-y-3">
          {!mockActive ? (
            <div className="rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-500/15 to-cyan-500/10 p-4 text-center">
              <GraduationCap className="mx-auto mb-2 h-8 w-8 text-amber-300" />
              <h4 className="text-sm font-bold text-white">
                Timed PES UE26PH151A/B Mock Paper
              </h4>
              <p className="mt-1 text-xs text-slate-300">
                Mixed university paper: <strong>5 MCQs (5M)</strong> +{" "}
                <strong>3 Short Answers (6M)</strong> +{" "}
                <strong>2 Derivations/Numericals (8M)</strong> = 19 Marks • 15
                Minutes.
              </p>
              <button
                type="button"
                onClick={startMockPaper}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Generate &amp; Start Mock Paper
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Mock Header Timer */}
              <div className="flex items-center justify-between rounded-xl border border-cyan-500/30 bg-slate-950/85 px-3 py-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Clock className="h-4 w-4" />
                  {formatTimer(secondsLeft)}
                </span>
                <span className="text-[11px] text-slate-400">
                  19 Marks • Mixed Unit III &amp; IV
                </span>
                <button
                  type="button"
                  onClick={startMockPaper}
                  title="Restart Paper"
                  className="rounded-lg bg-slate-800 p-1 text-slate-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Section A: 5 MCQs */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase text-cyan-300">
                  Section A: 5 MCQs (5 Marks)
                </div>
                {mockMcqIds.map((id, i) => {
                  const q = MCQ_BANK.find((m) => m.id === id);
                  if (!q) return null;
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-xs"
                    >
                      <p className="mb-1.5 font-medium text-slate-100">
                        {i + 1}. {q.question}
                      </p>
                      <div className="grid grid-cols-1 gap-1">
                        {q.options.map((opt, oi) => {
                          const chosen = mockMcqChoices[id] === oi;
                          const correct = mockSubmitted && oi === q.correctIndex;
                          return (
                            <button
                              key={oi}
                              type="button"
                              disabled={mockSubmitted}
                              onClick={() =>
                                setMockMcqChoices((p) => ({ ...p, [id]: oi }))
                              }
                              className={`rounded border px-2 py-1 text-left text-[11px] ${
                                correct
                                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                                  : chosen
                                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                                  : "border-slate-800 bg-slate-950/60 text-slate-300"
                              }`}
                            >
                              {String.fromCharCode(65 + oi)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Section B: 3 Short Answers (Self-Score 0/1/2) */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase text-amber-300">
                  Section B: 3 Short Answers (6 Marks — Self-Evaluate)
                </div>
                {mockShortIds.map((id, i) => {
                  const q = SHORT_ANSWER_BANK.find((s) => s.id === id);
                  if (!q) return null;
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-xs"
                    >
                      <p className="font-medium text-slate-100">
                        {i + 1}. {q.question}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px]">
                        <span className="text-slate-400">Self-score:</span>
                        {[0, 1, 2].map((pts) => (
                          <button
                            key={pts}
                            type="button"
                            disabled={mockSubmitted}
                            onClick={() =>
                              setMockSelfShort((p) => ({ ...p, [id]: pts }))
                            }
                            className={`rounded px-2 py-0.5 font-semibold ${
                              (mockSelfShort[id] ?? -1) === pts
                                ? "bg-amber-400 text-slate-950"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            {pts}/2
                          </button>
                        ))}
                      </div>
                      {mockSubmitted && (
                        <p className="mt-1.5 text-[11px] text-cyan-200">
                          <MathText text={q.modelAnswer} />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Section C: 2 Derivations / Numericals (Self-Score 0..4) */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase text-emerald-300">
                  Section C: 2 Derivations / Numericals (8 Marks)
                </div>
                {mockDerIds.map((id, i) => {
                  const q = DERIVATION_NUMERICAL_BANK.find((d) => d.id === id);
                  if (!q) return null;
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-xs"
                    >
                      <p className="font-medium text-slate-100">
                        {i + 1}. {q.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {q.prompt}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1 text-[11px]">
                        <span className="text-slate-400">Self-score:</span>
                        {[0, 2, 3, 4].map((pts) => (
                          <button
                            key={pts}
                            type="button"
                            disabled={mockSubmitted}
                            onClick={() =>
                              setMockSelfDer((p) => ({ ...p, [id]: pts }))
                            }
                            className={`rounded px-2 py-0.5 font-semibold ${
                              (mockSelfDer[id] ?? -1) === pts
                                ? "bg-emerald-400 text-slate-950"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            {pts}/4
                          </button>
                        ))}
                      </div>
                      {mockSubmitted && (
                        <p className="mt-1.5 text-[11px] font-semibold text-emerald-300">
                          Key Answer: {q.finalAnswer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {!mockSubmitted ? (
                <button
                  type="button"
                  onClick={submitMockPaper}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-2 text-xs font-bold text-slate-950"
                >
                  Submit &amp; Grade Mock Paper
                </button>
              ) : (
                progress.mockTestScores[0] && (
                  <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-3 text-center">
                    <div className="text-sm font-bold text-white">
                      Score: {progress.mockTestScores[0].score} /{" "}
                      {progress.mockTestScores[0].total} (
                      {Math.round(
                        (progress.mockTestScores[0].score /
                          progress.mockTestScores[0].total) *
                          100
                      )}
                      % Readiness)
                    </div>
                    {progress.mockTestScores[0].weakTopics.length > 0 && (
                      <p className="mt-1 text-[11px] text-amber-200">
                        Revise:{" "}
                        {progress.mockTestScores[0].weakTopics.join(", ")}
                      </p>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
