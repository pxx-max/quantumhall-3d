"use client";

import React from "react";
import { RotateCcw, Sliders, Sparkles } from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { DEMO_CATALOG } from "@/data/curriculum";

export function VisualLabTab() {
  const activeDemo = useClassroomStore((s) => s.activeDemo);
  const setActiveDemo = useClassroomStore((s) => s.setActiveDemo);
  const setActiveGraph = useClassroomStore((s) => s.setActiveGraph);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);
  const labParams = useClassroomStore((s) => s.labParams);
  const updateLabParam = useClassroomStore((s) => s.updateLabParam);
  const resetLabParams = useClassroomStore((s) => s.resetLabParams);

  // Live computed physics readouts
  const alphaLoss = 0.002; // cm^-1
  const gThCm =
    alphaLoss +
    (1 / (2 * labParams.cavityLengthCm)) *
      Math.log(1 / (0.99 * labParams.reflectivityR2));
  const modeSpacingMHz = 15000 / labParams.cavityLengthCm;
  const esrGHz = (28 * labParams.magneticFieldB).toFixed(1);
  const nmrMHz = (42.6 * labParams.magneticFieldB).toFixed(1);
  const hcRatio =
    labParams.superconductorTempRatio < 1
      ? Math.max(
          0,
          1 - labParams.superconductorTempRatio * labParams.superconductorTempRatio
        ).toFixed(2)
      : "0.00 (Normal)";

  return (
    <div className="space-y-4">
      {/* Parameter Controls */}
      <div className="rounded-xl border border-cyan-500/30 bg-slate-900/75 p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-200">
            <Sliders className="h-4 w-4" />
            Live 3D &amp; Smartboard Sliders
          </div>
          <button
            type="button"
            onClick={resetLabParams}
            className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-[10.5px] text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <div className="space-y-3.5 text-xs">
          {/* 1. Fermi-Dirac Temperature T */}
          <div>
            <div className="mb-1 flex justify-between">
              <span className="font-medium text-slate-200">
                Fermi–Dirac Temperature (T)
              </span>
              <span className="font-mono text-cyan-300">
                {labParams.temperatureK} K
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={5000}
              step={10}
              value={labParams.temperatureK}
              onChange={(e) => {
                updateLabParam("temperatureK", Number(e.target.value));
                setActiveGraph("fermi-dirac");
              }}
              className="lab-slider w-full"
            />
          </div>

          {/* 2. Kronig-Penney Barrier Strength P */}
          <div>
            <div className="mb-1 flex justify-between">
              <span className="font-medium text-slate-200">
                Kronig–Penney Barrier Strength (P)
              </span>
              <span className="font-mono text-amber-300">
                P = {labParams.barrierP.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={10}
              step={0.5}
              value={labParams.barrierP}
              onChange={(e) => {
                updateLabParam("barrierP", Number(e.target.value));
                setActiveGraph("kronig-penney");
                setActiveDemo("kronig-penney");
              }}
              className="lab-slider w-full"
            />
          </div>

          {/* 3. Magnetic Field B (Larmor & Ferro Domains) */}
          <div>
            <div className="mb-1 flex justify-between">
              <span className="font-medium text-slate-200">
                Magnetic Field (B) — Larmor / Domains
              </span>
              <span className="font-mono text-cyan-300">
                {labParams.magneticFieldB.toFixed(1)} T
              </span>
            </div>
            <input
              type="range"
              min={0.2}
              max={5.0}
              step={0.1}
              value={labParams.magneticFieldB}
              onChange={(e) => {
                updateLabParam("magneticFieldB", Number(e.target.value));
                setActiveGraph("bh-hysteresis");
                if (
                  activeDemo !== "larmor-precession" &&
                  activeDemo !== "ferro-domains"
                ) {
                  setActiveDemo("larmor-precession");
                }
              }}
              className="lab-slider w-full"
            />
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
              <span>ESR: {esrGHz} GHz</span>
              <span>Proton NMR: {nmrMHz} MHz</span>
            </div>
          </div>

          {/* 4. Superconductor T / Tc */}
          <div>
            <div className="mb-1 flex justify-between">
              <span className="font-medium text-slate-200">
                Superconductor Temp (T / T_c)
              </span>
              <span className="font-mono text-emerald-300">
                {labParams.superconductorTempRatio.toFixed(2)} • H_c/H_c0 ={" "}
                {hcRatio}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1.2}
              step={0.05}
              value={labParams.superconductorTempRatio}
              onChange={(e) => {
                updateLabParam(
                  "superconductorTempRatio",
                  Number(e.target.value)
                );
                setActiveGraph("meissner-hc");
                setActiveDemo("meissner-effect");
              }}
              className="lab-slider w-full"
            />
          </div>

          {/* 5. Laser Cavity L & R2 */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
            <div className="mb-1.5 flex justify-between">
              <span className="font-medium text-rose-200">
                Laser Cavity Length (L)
              </span>
              <span className="font-mono text-rose-300">
                {labParams.cavityLengthCm} cm
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={labParams.cavityLengthCm}
              onChange={(e) => {
                updateLabParam("cavityLengthCm", Number(e.target.value));
                setActiveGraph("laser-gain");
                setActiveDemo("optical-cavity");
              }}
              className="lab-slider w-full"
            />

            <div className="mt-2.5 mb-1 flex justify-between">
              <span className="font-medium text-rose-200">
                Output Coupler Reflectivity (R₂)
              </span>
              <span className="font-mono text-rose-300">
                {(labParams.reflectivityR2 * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={0.99}
              step={0.01}
              value={labParams.reflectivityR2}
              onChange={(e) => {
                updateLabParam("reflectivityR2", Number(e.target.value));
                setActiveGraph("laser-gain");
                setActiveDemo("optical-cavity");
              }}
              className="lab-slider w-full"
            />
            <div className="mt-1.5 flex justify-between text-[10.5px] text-amber-200">
              <span>Δν = {modeSpacingMHz.toFixed(0)} MHz</span>
              <span>g_th = {(gThCm * 100).toFixed(2)} m⁻¹</span>
            </div>
          </div>

          {/* 6. BaTiO3 Phase Transition Temp */}
          <div>
            <div className="mb-1 flex justify-between">
              <span className="font-medium text-slate-200">
                BaTiO₃ Temperature (T_c = 120°C)
              </span>
              <span
                className={`font-mono ${
                  labParams.batio3TempC < 120
                    ? "text-emerald-300"
                    : "text-amber-300"
                }`}
              >
                {labParams.batio3TempC}°C (
                {labParams.batio3TempC < 120 ? "Tetragonal" : "Cubic"})
              </span>
            </div>
            <input
              type="range"
              min={-100}
              max={180}
              step={5}
              value={labParams.batio3TempC}
              onChange={(e) => {
                updateLabParam("batio3TempC", Number(e.target.value));
                setActiveGraph("batio3-phase");
                setActiveDemo("batio3-cell");
              }}
              className="lab-slider w-full"
            />
          </div>
        </div>
      </div>

      {/* 12 Holographic 3D Demo Launcher */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Spawn 3D Hologram (12 Demos)
          </span>
          <button
            type="button"
            onClick={() => setCameraPreset("demo")}
            className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-200"
          >
            Zoom Table
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {DEMO_CATALOG.map((demo) => {
            const selected = activeDemo === demo.id;
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => {
                  setActiveDemo(demo.id);
                  setCameraPreset("demo");
                }}
                className={`rounded-lg border p-2 text-left transition ${
                  selected
                    ? "border-cyan-400/70 bg-cyan-500/15 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="text-[9.5px] font-bold uppercase text-amber-300">
                  {demo.unit}
                </div>
                <div className="truncate text-[11px] font-semibold">
                  {demo.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
