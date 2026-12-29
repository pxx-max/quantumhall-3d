"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";
import { MathBlock } from "@/components/MathText";
import { SmartboardGraphs } from "@/components/SmartboardGraphs";

export function Smartboard3D() {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const activeGraph = useClassroomStore((s) => s.activeGraph);
  const activeBulletIndex = useClassroomStore((s) => s.activeBulletIndex);
  const isSpeaking = useClassroomStore((s) => s.isSpeaking);
  const labParams = useClassroomStore((s) => s.labParams);

  const topic = getTopicById(activeTopicId);
  const slide = topic.slides[activeSlideIndex] ?? topic.slides[0];

  return (
    <group position={[0.2, 2.52, -4.18]}>
      {/* Outer Brushed Metallic Bezel */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6.5, 3.35, 0.12]} />
        <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Chalkboard Dark Slate Screen Surface */}
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[6.28, 3.12]} />
        <meshStandardMaterial
          color="#0a1220"
          roughness={0.55}
          metalness={0.12}
          emissive="#071224"
          emissiveIntensity={0.45}
        />
      </mesh>
      {/* Subtle Top Cyan Glow Strip */}
      <mesh position={[0, 1.69, 0.06]}>
        <boxGeometry args={[6.4, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.25}
        />
      </mesh>
      {/* Chalk / Stylus Tray */}
      <mesh position={[0, -1.72, 0.12]} castShadow>
        <boxGeometry args={[5.8, 0.07, 0.16]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Crisp Interactive Smartboard Display */}
      <Html
        transform
        position={[0, 0, 0.08]}
        distanceFactor={2.62}
        occlude={false}
        zIndexRange={[10, 0]}
      >
        <div
          className="select-none rounded-xl border border-cyan-400/30 bg-[#08101e]/95 p-4 text-slate-100 shadow-2xl"
          style={{ width: "920px", height: "458px" }}
        >
          {/* Smartboard Header */}
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-700/70 pb-2">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                <span>PES UNIVERSITY • UE26PH151A/B</span>
                <span className="text-slate-500">•</span>
                <span className="text-cyan-300">
                  {topic.unitLabel} ({topic.hoursLabel})
                </span>
              </div>
              <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white">
                {slide.title}
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <span
                className={`h-2 w-2 rounded-full ${
                  isSpeaking
                    ? "animate-pulse bg-emerald-400"
                    : "bg-amber-400"
                }`}
              />
              Slide {activeSlideIndex + 1} / {topic.slides.length}
            </div>
          </div>

          {/* 2-Column Smartboard Content */}
          <div className="grid h-[372px] grid-cols-12 gap-3.5">
            {/* Left: Synchronized Bullet Points & Derivations */}
            <div className="col-span-7 flex flex-col justify-between overflow-hidden pr-1">
              <ul className="space-y-1.5">
                {slide.bulletPoints.map((pt, idx) => {
                  const highlighted = isSpeaking && idx === activeBulletIndex;
                  return (
                    <li
                      key={idx}
                      className={`rounded-lg border px-2.5 py-1.5 text-[12.5px] leading-snug transition-all duration-300 ${
                        highlighted
                          ? "border-amber-400/70 bg-amber-500/15 text-amber-50 shadow-md"
                          : "border-slate-800/80 bg-slate-900/55 text-slate-200"
                      }`}
                    >
                      <span className="mr-1.5 font-mono text-[11px] font-bold text-cyan-400">
                        0{idx + 1}.
                      </span>
                      {pt}
                    </li>
                  );
                })}
              </ul>

              {/* Key LaTeX Formula Strip */}
              <div className="mt-2 rounded-lg border border-cyan-500/30 bg-slate-950/85 px-3 py-2">
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
                  Key Equations &amp; Derivations
                </div>
                <div className="space-y-1 text-center text-[13px] text-cyan-100">
                  {slide.latex.map((eq, idx) => (
                    <div key={idx} className="overflow-hidden">
                      <MathBlock latex={eq} displayMode={false} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Parameter-Reactive Physics Graph */}
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-slate-700/60 bg-slate-900/55 p-2.5">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  <span>Live Smartboard Graph</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-cyan-300">
                    Synced with Lab
                  </span>
                </div>
                <SmartboardGraphs graphType={activeGraph} labParams={labParams} />
              </div>

              <div className="mt-2 rounded-lg border border-amber-500/25 bg-amber-500/10 p-2 text-[11px] leading-snug text-amber-100">
                <span className="font-semibold text-amber-300">
                  Sub-topic Focus:{" "}
                </span>
                {slide.subtitle}
              </div>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}
