"use client";

import React from "react";
import {
  ArrowLeft,
  Atom,
  Camera,
  Captions,
  Flame,
  Maximize2,
  Monitor,
  PanelRightClose,
  PanelRightOpen,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import type { CameraPreset } from "@/types/classroom";

const CAMERA_PRESETS: { id: CameraPreset; label: string; keyHint: string }[] = [
  { id: "student", label: "Student", keyHint: "1" },
  { id: "professor", label: "Prof", keyHint: "3" },
  { id: "demo", label: "3D Demo", keyHint: "4" },
  { id: "orbit", label: "Orbit", keyHint: "5" },
];

export function TopBar() {
  const cameraPreset = useClassroomStore((s) => s.cameraPreset);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);
  const boardFocused = useClassroomStore((s) => s.boardFocused);
  const toggleFocusBoard = useClassroomStore((s) => s.toggleFocusBoard);
  const setBoardModalOpen = useClassroomStore((s) => s.setBoardModalOpen);
  const isMuted = useClassroomStore((s) => s.isMuted);
  const toggleMute = useClassroomStore((s) => s.toggleMute);
  const showSubtitles = useClassroomStore((s) => s.showSubtitles);
  const toggleSubtitles = useClassroomStore((s) => s.toggleSubtitles);
  const sidebarOpen = useClassroomStore((s) => s.sidebarOpen);
  const setSidebarOpen = useClassroomStore((s) => s.setSidebarOpen);
  const progress = useClassroomStore((s) => s.progress);

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
      {/* Brand Badge */}
      <div className="glass-panel pointer-events-auto flex items-center gap-2.5 rounded-2xl px-3 py-1.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-amber-500/30 text-cyan-300 ring-1 ring-cyan-400/40">
          <Atom className="h-4.5 w-4.5" />
        </div>
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold tracking-tight text-white">
              QuantumHall <span className="text-cyan-400">3D</span>
            </span>
            <span className="hidden rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 ring-1 ring-amber-400/30 sm:inline-block">
              UE26PH151A/B
            </span>
          </div>
          <p className="hidden text-[10px] text-slate-400 xl:block">
            PES University • Engineering Physics • Unit III &amp; IV
          </p>
        </div>
      </div>

      {/* Camera Presets + Dedicated Focus Board & 2D Expand Buttons */}
      <div className="glass-pill pointer-events-auto flex items-center gap-1 rounded-full p-1">
        <Camera className="ml-2 mr-1 hidden h-3.5 w-3.5 text-slate-400 lg:block" />

        {/* Dedicated Prominent One-Click Focus Board / Back to Class Toggle */}
        <button
          type="button"
          onClick={toggleFocusBoard}
          title={
            boardFocused
              ? "Return to Classroom View (F or Esc)"
              : "Focus Smartboard Edge-to-Edge (F)"
          }
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
            boardFocused
              ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-500/30 hover:bg-amber-300"
              : "bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/60 hover:bg-cyan-500/35"
          }`}
        >
          {boardFocused ? (
            <>
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Class</span>
            </>
          ) : (
            <>
              <Monitor className="h-3.5 w-3.5" />
              <span>Focus Board</span>
              <span className="hidden rounded bg-slate-950/60 px-1 text-[10px] text-cyan-200 sm:inline">
                F
              </span>
            </>
          )}
        </button>

        {/* Expand 2D Modal Button */}
        <button
          type="button"
          onClick={() => setBoardModalOpen(true)}
          title="Open Full-Screen 2D Smartboard Modal"
          className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">2D View</span>
        </button>

        <div className="hidden h-4 w-px bg-slate-700/80 lg:block" />

        {/* Classroom Camera Presets */}
        <div className="hidden items-center gap-1 lg:flex">
          {CAMERA_PRESETS.map((preset) => {
            const active = !boardFocused && cameraPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setCameraPreset(preset.id)}
                title={`Switch camera to ${preset.label} (Key ${preset.keyHint})`}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <span>{preset.label}</span>
                <span className="text-[10px] text-slate-400">
                  {preset.keyHint}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Quick Controls */}
      <div className="glass-panel pointer-events-auto flex items-center gap-1.5 rounded-2xl px-2 py-1.5">
        <div className="hidden items-center gap-2 border-r border-slate-700/70 pr-2.5 text-xs md:flex">
          <span className="flex items-center gap-1 font-semibold text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            {progress.streakDays}d
          </span>
          <span className="flex items-center gap-1 font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            {progress.xp} XP
          </span>
        </div>

        <button
          type="button"
          onClick={toggleSubtitles}
          title="Toggle Subtitles"
          className={`rounded-xl p-1.5 transition ${
            showSubtitles
              ? "bg-cyan-500/20 text-cyan-300"
              : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          }`}
        >
          <Captions className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={toggleMute}
          title={isMuted ? "Unmute Professor Voice" : "Mute Professor Voice"}
          className={`rounded-xl p-1.5 transition ${
            !isMuted
              ? "bg-amber-500/15 text-amber-300"
              : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          }`}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title={sidebarOpen ? "Collapse Study HUD" : "Expand Study HUD"}
          className="flex items-center gap-1.5 rounded-xl bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700"
        >
          {sidebarOpen ? (
            <>
              <PanelRightClose className="h-4 w-4 text-cyan-300" />
              <span className="hidden sm:inline">Hide HUD</span>
            </>
          ) : (
            <>
              <PanelRightOpen className="h-4 w-4 text-cyan-300" />
              <span className="hidden sm:inline">Study HUD</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
