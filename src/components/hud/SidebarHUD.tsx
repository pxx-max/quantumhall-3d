"use client";

import React from "react";
import {
  BarChart3,
  BookOpen,
  FileSpreadsheet,
  GraduationCap,
  Hand,
  Sliders,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import type { HudTab } from "@/types/classroom";
import { LectureTab } from "./LectureTab";
import { SummaryTab } from "./SummaryTab";
import { ExamTab } from "./ExamTab";
import { DoubtTab } from "./DoubtTab";
import { VisualLabTab } from "./VisualLabTab";
import { ProgressTab } from "./ProgressTab";

interface SidebarHUDProps {
  onPlaySlide: (topicId: string, slideIndex: number) => void;
  onSpeakSummary: () => void;
  sttSupported: boolean;
  isListening: boolean;
  onStartVoice: (cb: (text: string) => void) => void;
  onStopVoice: () => void;
  onSpeakAnswer: (text: string) => void;
  onResumeLecture: () => void;
}

const TABS: { id: HudTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "lecture", label: "Lecture", icon: BookOpen },
  { id: "summary", label: "Sheet", icon: FileSpreadsheet },
  { id: "exam", label: "Exam", icon: GraduationCap },
  { id: "doubt", label: "Doubt", icon: Hand },
  { id: "lab", label: "3D Lab", icon: Sliders },
  { id: "progress", label: "Stats", icon: BarChart3 },
];

export function SidebarHUD({
  onPlaySlide,
  onSpeakSummary,
  sttSupported,
  isListening,
  onStartVoice,
  onStopVoice,
  onSpeakAnswer,
  onResumeLecture,
}: SidebarHUDProps) {
  const sidebarOpen = useClassroomStore((s) => s.sidebarOpen);
  const activeTab = useClassroomStore((s) => s.activeTab);
  const setActiveTab = useClassroomStore((s) => s.setActiveTab);

  if (!sidebarOpen) return null;

  return (
    <aside className="glass-panel fixed right-3 top-16 bottom-3 z-20 flex w-[calc(100vw-1.5rem)] max-w-[396px] flex-col overflow-hidden rounded-2xl">
      {/* 6-Tab Navigation Strip */}
      <nav className="no-print grid grid-cols-6 gap-1 border-b border-slate-800/90 bg-slate-950/60 p-1.5">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                active
                  ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Scrollable Active Tab Body */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {activeTab === "lecture" && <LectureTab onPlaySlide={onPlaySlide} />}
        {activeTab === "summary" && (
          <SummaryTab onSpeakSummary={onSpeakSummary} />
        )}
        {activeTab === "exam" && <ExamTab />}
        {activeTab === "doubt" && (
          <DoubtTab
            sttSupported={sttSupported}
            isListening={isListening}
            onStartVoice={onStartVoice}
            onStopVoice={onStopVoice}
            onSpeakAnswer={onSpeakAnswer}
            onResumeLecture={onResumeLecture}
          />
        )}
        {activeTab === "lab" && <VisualLabTab />}
        {activeTab === "progress" && <ProgressTab />}
      </div>
    </aside>
  );
}
