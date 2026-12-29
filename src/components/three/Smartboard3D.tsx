"use client";

import React, { useEffect, useMemo } from "react";
import { Html } from "@react-three/drei";
import { Maximize2 } from "lucide-react";
import { useClassroomStore } from "@/store/useClassroomStore";
import { getTopicById } from "@/data/curriculum";
import { MathBlock } from "@/components/MathText";
import { SmartboardGraphs } from "@/components/SmartboardGraphs";
import { createBrushedMetalTextures } from "./proceduralTextures";

export function Smartboard3D() {
  const activeTopicId = useClassroomStore((s) => s.activeTopicId);
  const activeSlideIndex = useClassroomStore((s) => s.activeSlideIndex);
  const activeGraph = useClassroomStore((s) => s.activeGraph);
  const activeBulletIndex = useClassroomStore((s) => s.activeBulletIndex);
  const isSpeaking = useClassroomStore((s) => s.isSpeaking);
  const labParams = useClassroomStore((s) => s.labParams);
  const setBoardModalOpen = useClassroomStore((s) => s.setBoardModalOpen);

  const topic = getTopicById(activeTopicId);
  const slide = topic.slides[activeSlideIndex] ?? topic.slides[0];

  const metalTextures = useMemo(() => createBrushedMetalTextures(), []);

  useEffect(() => {
    return () => {
      metalTextures?.map.dispose();
      metalTextures?.bumpMap.dispose();
      metalTextures?.roughnessMap.dispose();
    };
  }, [metalTextures]);

  return (
    /* Mounted firmly flush against the front wall (z = -4.24), strictly behind the professor (-2.05), podium (-1.36), and hologram pedestal (-1.35) */
    <group position={[0.22, 2.62, -4.24]}>
      {/* Outer Brushed Aluminum Frame Bezel */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6.68, 3.48, 0.12]} />
        <meshStandardMaterial
          color="#cbd5e1"
          map={metalTextures?.map ?? null}
          bumpMap={metalTextures?.bumpMap ?? null}
          bumpScale={0.005}
          roughnessMap={metalTextures?.roughnessMap ?? null}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>
      {/* Inner Dark Slate Recessed Trim */}
      <mesh position={[0, 0, 0.055]}>
        <boxGeometry args={[6.46, 3.26, 0.025]} />
        <meshStandardMaterial color="#1e293b" metalness={0.45} roughness={0.4} />
      </mesh>
      {/* Backing Screen Plane */}
      <mesh position={[0, 0, 0.072]}>
        <planeGeometry args={[6.28, 3.12]} />
        <meshStandardMaterial color="#08101e" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Subtle Top Cyan Architectural Trim */}
      <mesh position={[0, 1.755, 0.055]}>
        <boxGeometry args={[6.52, 0.03, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.95}
        />
      </mesh>
      {/* Brushed Aluminum Stylus & Marker Tray */}
      <mesh position={[0, -1.78, 0.14]} castShadow receiveShadow>
        <boxGeometry args={[5.9, 0.065, 0.18]} />
        <meshStandardMaterial
          color="#cbd5e1"
          map={metalTextures?.map ?? null}
          metalness={0.78}
          roughness={0.3}
        />
      </mesh>
      {/* Stylus / Dry-Erase Marker Props */}
      <mesh position={[-1.2, -1.73, 0.16]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.22, 10]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.3} />
      </mesh>
      <mesh position={[-0.85, -1.73, 0.16]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.22, 10]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.3} />
      </mesh>

      {/* Crisp Interactive Smartboard Display with occlude="blending" so Professor, Podium & Hologram ALWAYS render cleanly in front in true 3D Z-depth */}
      <Html
        transform
        occlude="blending"
        position={[0, 0, 0.088]}
        distanceFactor={2.62}
        zIndexRange={[20, 0]}
      >
        <div
          className="select-none rounded-xl border border-cyan-400/35 bg-[#08101e] p-4 text-slate-100 shadow-2xl"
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

            <div className="flex items-center gap-2">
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
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setBoardModalOpen(true);
                }}
                title="Expand 2D Full-Screen View"
                className="flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-500/30"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>2D View</span>
              </button>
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
              <div className="mt-2 rounded-lg border border-cyan-500/30 bg-slate-950/90 px-3 py-2">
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
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-slate-700/60 bg-slate-900/60 p-2.5">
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
