"use client";

import React from "react";
import type { GraphType, LabParameters } from "@/types/classroom";

interface SmartboardGraphsProps {
  graphType: GraphType;
  labParams: LabParameters;
  compact?: boolean;
}

export function SmartboardGraphs({
  graphType,
  labParams,
  compact = false,
}: SmartboardGraphsProps) {
  const heightClass = compact ? "h-36" : "h-44";

  if (graphType === "fermi-dirac") {
    const T = Math.max(10, labParams.temperatureK);
    const kT = (T / 3000) * 0.22;
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const eNorm = i / 80; // 0..1, EF at 0.5
      const f = 1 / (Math.exp((eNorm - 0.5) / Math.max(0.004, kT)) + 1);
      const x = 32 + eNorm * 238;
      const y = 132 - f * 102;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Fermi–Dirac f(E) vs E (T = {T} K)
        </text>
        {/* Axes */}
        <line x1="32" y1="24" x2="32" y2="134" stroke="#64748b" strokeWidth="1.2" />
        <line x1="30" y1="132" x2="275" y2="132" stroke="#64748b" strokeWidth="1.2" />
        {/* T=0K step reference */}
        <polyline
          points="32,30 151,30 151,132 270,132"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.4"
          strokeDasharray="4,3"
          opacity="0.7"
        />
        {/* Live T curve */}
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.4"
        />
        {/* EF marker */}
        <line
          x1="151"
          y1="26"
          x2="151"
          y2="132"
          stroke="#94a3b8"
          strokeWidth="0.9"
          strokeDasharray="2,2"
        />
        <circle cx="151" cy="81" r="4" fill="#fbbf24" />
        <text x="157" y="79" fill="#fde68a" fontSize="8.5">
          f(E_F) = 0.5
        </text>
        <text x="145" y="145" fill="#cbd5e1" fontSize="9">
          E_F
        </text>
        <text x="12" y="34" fill="#94a3b8" fontSize="8.5">
          1.0
        </text>
        <text x="12" y="84" fill="#94a3b8" fontSize="8.5">
          0.5
        </text>
        <text x="242" y="146" fill="#94a3b8" fontSize="8.5">
          Energy E →
        </text>
      </svg>
    );
  }

  if (graphType === "kronig-penney") {
    const P = labParams.barrierP;
    const pts: string[] = [];
    for (let i = 1; i <= 140; i++) {
      const ka = (i / 140) * 3.1 * Math.PI;
      const val = (P * Math.sin(ka)) / ka + Math.cos(ka);
      const clamped = Math.max(-2.6, Math.min(2.6, val));
      const x = 28 + (i / 140) * 246;
      const y = 84 - clamped * 22;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Kronig–Penney: P sin(Ka)/Ka + cos(Ka) (P = {P.toFixed(1)})
        </text>
        {/* Allowed [-1, +1] shaded band */}
        <rect
          x="28"
          y="62"
          width="246"
          height="44"
          fill="#10b981"
          fillOpacity="0.18"
        />
        <line x1="28" y1="62" x2="274" y2="62" stroke="#34d399" strokeWidth="1" strokeDasharray="3,2" />
        <line x1="28" y1="106" x2="274" y2="106" stroke="#34d399" strokeWidth="1" strokeDasharray="3,2" />
        <line x1="28" y1="84" x2="274" y2="84" stroke="#475569" strokeWidth="1" />
        <line x1="28" y1="24" x2="28" y2="142" stroke="#64748b" strokeWidth="1.2" />
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.1"
        />
        <text x="10" y="65" fill="#6ee7b7" fontSize="8">
          +1
        </text>
        <text x="10" y="109" fill="#6ee7b7" fontSize="8">
          -1
        </text>
        <text x="180" y="34" fill="#fbbf24" fontSize="8">
          Forbidden Gap (|RHS| &gt; 1)
        </text>
        <text x="186" y="146" fill="#94a3b8" fontSize="8.5">
          Ka (0 → 3π) →
        </text>
      </svg>
    );
  }

  if (graphType === "ek-effective-mass") {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const k = -Math.PI + (i / 80) * 2 * Math.PI;
      const e = 0.5 * (1 - Math.cos(k));
      const x = 34 + (i / 80) * 226;
      const y = 128 - e * 86;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          1st Brillouin Zone E(k) &amp; Effective Mass m*
        </text>
        <line x1="147" y1="26" x2="147" y2="136" stroke="#64748b" strokeWidth="1.1" />
        <line x1="28" y1="130" x2="268" y2="130" stroke="#64748b" strokeWidth="1.1" />
        {/* Zone boundaries */}
        <line x1="34" y1="30" x2="34" y2="132" stroke="#f59e0b" strokeDasharray="3,2" strokeWidth="1" />
        <line x1="260" y1="30" x2="260" y2="132" stroke="#f59e0b" strokeDasharray="3,2" strokeWidth="1" />
        <polyline points={pts.join(" ")} fill="none" stroke="#38bdf8" strokeWidth="2.4" />
        <circle cx="147" cy="128" r="4" fill="#34d399" />
        <text x="155" y="123" fill="#6ee7b7" fontSize="8">
          +m* (electron)
        </text>
        <circle cx="260" cy="42" r="4" fill="#fb923c" />
        <text x="172" y="39" fill="#fdba74" fontSize="8">
          -m* (hole, d²E/dk² &lt; 0)
        </text>
        <text x="24" y="145" fill="#fbbf24" fontSize="8">
          -π/a
        </text>
        <text x="144" y="145" fill="#cbd5e1" fontSize="8">
          0
        </text>
        <text x="248" y="145" fill="#fbbf24" fontSize="8">
          +π/a
        </text>
      </svg>
    );
  }

  if (graphType === "bh-hysteresis") {
    const bNorm = Math.min(1, labParams.magneticFieldB / 5);
    const markerX = 145 + bNorm * 78;
    const markerY = 84 - Math.tanh(bNorm * 2.4) * 44;
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Ferromagnetic B–H Hysteresis (B = {labParams.magneticFieldB.toFixed(1)} T)
        </text>
        <line x1="145" y1="24" x2="145" y2="142" stroke="#64748b" strokeWidth="1" />
        <line x1="26" y1="84" x2="266" y2="84" stroke="#64748b" strokeWidth="1" />
        {/* Hard magnet wide loop */}
        <path
          d="M 55 128 C 95 128, 125 124, 155 112 C 185 96, 195 54, 235 40 C 195 40, 165 44, 135 56 C 105 72, 95 114, 55 128 Z"
          fill="#f59e0b"
          fillOpacity="0.12"
          stroke="#f59e0b"
          strokeWidth="1.7"
        />
        {/* Soft magnet narrow loop */}
        <path
          d="M 62 126 C 122 124, 140 108, 149 84 C 158 60, 175 42, 228 42 C 170 44, 152 60, 142 84 C 132 108, 114 124, 62 126 Z"
          fill="#38bdf8"
          fillOpacity="0.15"
          stroke="#38bdf8"
          strokeWidth="1.8"
        />
        <circle cx={markerX} cy={markerY} r="4.5" fill="#fde047" />
        <text x="150" y="34" fill="#cbd5e1" fontSize="8">
          B (Tesla)
        </text>
        <text x="248" y="96" fill="#cbd5e1" fontSize="8">
          H →
        </text>
        <text x="20" y="42" fill="#fbbf24" fontSize="8">
          Hard (wide)
        </text>
        <text x="20" y="54" fill="#7dd3fc" fontSize="8">
          Soft (narrow)
        </text>
      </svg>
    );
  }

  if (graphType === "meissner-hc") {
    const ratio = labParams.superconductorTempRatio;
    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const tr = i / 50;
      const hc = 1 - tr * tr;
      const x = 36 + tr * 185;
      const y = 132 - hc * 96;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const dotX = 36 + Math.min(1.18, ratio) * 185;
    const dotY =
      ratio <= 1 ? 132 - (1 - ratio * ratio) * 96 : 132;
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Critical Field H_c(T) = H_c(0)[1 - (T/T_c)²]
        </text>
        <line x1="36" y1="24" x2="36" y2="134" stroke="#64748b" strokeWidth="1.2" />
        <line x1="34" y1="132" x2="270" y2="132" stroke="#64748b" strokeWidth="1.2" />
        <polygon
          points={`36,132 ${pts.join(" ")} 221,132`}
          fill="#06b6d4"
          fillOpacity="0.2"
        />
        <polyline points={pts.join(" ")} fill="none" stroke="#22d3ee" strokeWidth="2.4" />
        <circle
          cx={dotX}
          cy={dotY}
          r="5"
          fill={ratio < 1 ? "#34d399" : "#f87171"}
        />
        <text x="58" y="108" fill="#67e8f9" fontSize="8.5" fontWeight="600">
          Superconducting (B = 0)
        </text>
        <text x="172" y="54" fill="#fca5a5" fontSize="8.5">
          Normal State
        </text>
        <text x="214" y="145" fill="#fbbf24" fontSize="8.5">
          T_c
        </text>
        <text x="12" y="39" fill="#94a3b8" fontSize="8">
          H_c(0)
        </text>
      </svg>
    );
  }

  if (graphType === "laser-gain") {
    const L = labParams.cavityLengthCm; // 10..100
    const R2 = labParams.reflectivityR2; // 0.5..0.99
    const alpha = 0.002;
    const gTh = alpha + (1 / (2 * L)) * Math.log(1 / (0.99 * R2));
    const gThY = Math.max(38, Math.min(122, 130 - gTh * 8500));
    const numModes = Math.max(4, Math.min(11, Math.round(L / 8)));
    const gainPts: string[] = [];
    for (let i = 0; i <= 70; i++) {
      const u = (i / 70 - 0.5) * 2.5;
      const g = Math.exp(-u * u * 1.4);
      const x = 34 + (i / 70) * 232;
      const y = 132 - g * 92;
      gainPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.2" fontWeight="600">
          Laser Gain &amp; Cavity Modes (g_th = {(gTh * 100).toFixed(2)} m⁻¹)
        </text>
        <line x1="34" y1="26" x2="34" y2="134" stroke="#64748b" strokeWidth="1.1" />
        <line x1="32" y1="132" x2="270" y2="132" stroke="#64748b" strokeWidth="1.1" />
        {/* Gain envelope */}
        <polyline points={gainPts.join(" ")} fill="none" stroke="#38bdf8" strokeWidth="2.2" />
        {/* Threshold line */}
        <line
          x1="34"
          y1={gThY}
          x2="268"
          y2={gThY}
          stroke="#f59e0b"
          strokeWidth="1.6"
          strokeDasharray="4,3"
        />
        {/* Longitudinal cavity modes */}
        {Array.from({ length: numModes }).map((_, idx) => {
          const frac = (idx + 1) / (numModes + 1);
          const x = 52 + frac * 196;
          const u = (frac - 0.5) * 2.2;
          const topY = 132 - Math.exp(-u * u * 1.4) * 90;
          const active = topY < gThY;
          return (
            <line
              key={idx}
              x1={x}
              y1="132"
              x2={x}
              y2={active ? topY : Math.max(topY, 108)}
              stroke={active ? "#f43f5e" : "#475569"}
              strokeWidth={active ? "2.4" : "1.2"}
            />
          );
        })}
        <text x="206" y={gThY - 5} fill="#fbbf24" fontSize="8">
          g_th (R₂={R2.toFixed(2)})
        </text>
        <text x="192" y="146" fill="#94a3b8" fontSize="8">
          Δν = {(15000 / L).toFixed(0)} MHz
        </text>
      </svg>
    );
  }

  if (graphType === "dielectric-dispersion") {
    return (
      <svg
        viewBox="0 0 290 155"
        className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
      >
        <text x="12" y="16" fill="#7dd3fc" fontSize="9.5" fontWeight="600">
          Dielectric Polarization Frequency Response ε_r(ω)
        </text>
        <line x1="30" y1="24" x2="30" y2="132" stroke="#64748b" strokeWidth="1.2" />
        <line x1="28" y1="132" x2="274" y2="132" stroke="#64748b" strokeWidth="1.2" />
        <path
          d="M 32 36 L 78 36 C 88 36, 92 60, 104 60 L 142 60 C 152 60, 156 84, 168 84 L 204 84 C 214 84, 218 106, 232 106 L 266 118"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.4"
        />
        <text x="36" y="32" fill="#fde68a" fontSize="7.5">
          Space-Chg
        </text>
        <text x="100" y="55" fill="#fde68a" fontSize="7.5">
          Orientational
        </text>
        <text x="166" y="79" fill="#fde68a" fontSize="7.5">
          Ionic (IR)
        </text>
        <text x="216" y="101" fill="#6ee7b7" fontSize="7.5">
          Electronic (UV)
        </text>
        <text x="46" y="145" fill="#94a3b8" fontSize="7.5">
          10³
        </text>
        <text x="112" y="145" fill="#94a3b8" fontSize="7.5">
          10¹⁰ Hz
        </text>
        <text x="176" y="145" fill="#94a3b8" fontSize="7.5">
          10¹³ Hz
        </text>
        <text x="235" y="145" fill="#94a3b8" fontSize="7.5">
          10¹⁵ Hz
        </text>
      </svg>
    );
  }

  // batio3-phase
  const tempC = labParams.batio3TempC; // -100..180
  const isFerro = tempC < 120;
  const xPos = 32 + ((tempC + 100) / 280) * 230;
  const psVal = isFerro ? Math.sqrt(Math.max(0, (120 - tempC) / 220)) : 0;
  const yPos = 128 - psVal * 82;

  return (
    <svg
      viewBox="0 0 290 155"
      className={`w-full ${heightClass} rounded-lg bg-slate-950/70 border border-cyan-500/20`}
    >
      <text x="12" y="16" fill="#7dd3fc" fontSize="9.2" fontWeight="600">
        BaTiO₃ Transition (T = {tempC}°C • {isFerro ? "Ferroelectric" : "Paraelectric"})
      </text>
      <line x1="32" y1="26" x2="32" y2="132" stroke="#64748b" strokeWidth="1.1" />
      <line x1="30" y1="128" x2="270" y2="128" stroke="#64748b" strokeWidth="1.1" />
      {/* Tc = 120 C line */}
      <line x1="212" y1="28" x2="212" y2="128" stroke="#f59e0b" strokeDasharray="3,2" strokeWidth="1.3" />
      <path
        d="M 34 46 Q 150 56, 212 128 L 266 128"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.4"
      />
      <circle
        cx={xPos}
        cy={yPos}
        r="5"
        fill={isFerro ? "#34d399" : "#fbbf24"}
      />
      <text x="52" y="42" fill="#6ee7b7" fontSize="8">
        Tetragonal (Ti⁴⁺ off-center, P–E loop)
      </text>
      <text x="218" y="88" fill="#fde68a" fontSize="8">
        Cubic
      </text>
      <text x="218" y="99" fill="#fde68a" fontSize="8">
        (P_s=0)
      </text>
      <text x="194" y="144" fill="#fbbf24" fontSize="8">
        T_c=120°C
      </text>
    </svg>
  );
}
