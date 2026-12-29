"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useClassroomStore } from "@/store/useClassroomStore";
import { DEMO_CATALOG } from "@/data/curriculum";
import {
  CooperPairsDemo,
  EkEffectiveMassDemo,
  FerroDomainsDemo,
  KronigPenneyDemo,
  LarmorPrecessionDemo,
  MeissnerEffectDemo,
} from "./demos/Unit3Demos";
import {
  BaTiO3CellDemo,
  DielectricCapacitorDemo,
  LaserLevelsDemo,
  MolecularModesDemo,
  OpticalCavityDemo,
  ShgCrystalDemo,
} from "./demos/Unit4Demos";

export function HolographicDemoTable() {
  const activeDemo = useClassroomStore((s) => s.activeDemo);
  const labParams = useClassroomStore((s) => s.labParams);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);
  const ringRef = useRef<THREE.Mesh>(null);

  const meta =
    DEMO_CATALOG.find((d) => d.id === activeDemo) ?? DEMO_CATALOG[0];

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group
      position={[3.15, 0.36, -1.75]}
      onClick={(e) => {
        e.stopPropagation();
        setCameraPreset("demo");
      }}
    >
      {/* Sleek Pedestal Base */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.9, 0.88, 28]} />
        <meshStandardMaterial color="#182234" metalness={0.55} roughness={0.38} />
      </mesh>
      {/* Top Brushed Deck */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.84, 0.82, 0.06, 28]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Glowing Holographic Emitter Ring */}
      <mesh ref={ringRef} position={[0, 0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.02, 12, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={2.0}
        />
      </mesh>
      {/* Subtle Holographic Beam Cone */}
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.82, 0.58, 0.88, 28, 1, true]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.4}
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Active 3D Physics Hologram */}
      <group position={[0, 1.04, 0]}>
        {activeDemo === "kronig-penney" && (
          <KronigPenneyDemo labParams={labParams} />
        )}
        {activeDemo === "ek-effective-mass" && <EkEffectiveMassDemo />}
        {activeDemo === "larmor-precession" && (
          <LarmorPrecessionDemo labParams={labParams} />
        )}
        {activeDemo === "ferro-domains" && (
          <FerroDomainsDemo labParams={labParams} />
        )}
        {activeDemo === "cooper-pairs" && <CooperPairsDemo />}
        {activeDemo === "meissner-effect" && (
          <MeissnerEffectDemo labParams={labParams} />
        )}
        {activeDemo === "laser-levels" && (
          <LaserLevelsDemo labParams={labParams} />
        )}
        {activeDemo === "optical-cavity" && (
          <OpticalCavityDemo labParams={labParams} />
        )}
        {activeDemo === "molecular-modes" && <MolecularModesDemo />}
        {activeDemo === "dielectric-capacitor" && (
          <DielectricCapacitorDemo labParams={labParams} />
        )}
        {activeDemo === "batio3-cell" && (
          <BaTiO3CellDemo labParams={labParams} />
        )}
        {activeDemo === "shg-crystal" && <ShgCrystalDemo />}
      </group>

      {/* Floating Pedestal Label */}
      <Html position={[0, 0.65, 0.9]} center distanceFactor={6} zIndexRange={[5, 0]}>
        <div className="pointer-events-none whitespace-nowrap rounded-full border border-cyan-400/40 bg-slate-950/85 px-3 py-1 text-center shadow-lg">
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
            3D Hologram • {meta.unit}
          </div>
          <div className="text-xs font-semibold text-cyan-100">
            {meta.label}
          </div>
        </div>
      </Html>
    </group>
  );
}
