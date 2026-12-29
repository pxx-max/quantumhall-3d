"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useClassroomStore } from "@/store/useClassroomStore";
import { DEMO_CATALOG } from "@/data/curriculum";
import {
  createBrushedMetalTextures,
  createPedestalBadgeTexture,
} from "./proceduralTextures";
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

  const metalTextures = useMemo(() => createBrushedMetalTextures(), []);
  const badgeTexture = useMemo(
    () => createPedestalBadgeTexture(meta.unit, meta.label),
    [meta.unit, meta.label]
  );

  useEffect(() => {
    return () => {
      metalTextures?.map.dispose();
      metalTextures?.bumpMap.dispose();
      metalTextures?.roughnessMap.dispose();
    };
  }, [metalTextures]);

  useEffect(() => {
    return () => {
      badgeTexture?.dispose();
    };
  }, [badgeTexture]);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    /* Repositioned stage right & forward with breathing room from Smartboard */
    <group
      position={[3.45, 0.36, -1.35]}
      onClick={(e) => {
        e.stopPropagation();
        setCameraPreset("demo");
      }}
    >
      {/* Heavy Brushed Aluminum Lower Foot Ring */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.94, 0.98, 0.1, 32]} />
        <meshStandardMaterial
          color="#cbd5e1"
          map={metalTextures?.map ?? null}
          bumpMap={metalTextures?.bumpMap ?? null}
          bumpScale={0.006}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>
      {/* Sculpted Pedestal Column */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.74, 0.88, 0.78, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.36} />
      </mesh>
      {/* Upper Brushed Aluminum Collar */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.86, 0.8, 0.06, 32]} />
        <meshStandardMaterial
          color="#d8e1ec"
          map={metalTextures?.map ?? null}
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>
      {/* Dark Optical Glass Emitter Deck */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.76, 0.76, 0.03, 32]} />
        <meshStandardMaterial color="#0b1324" metalness={0.65} roughness={0.18} />
      </mesh>

      {/* Glowing Holographic Emitter Ring (Selective Bloom target) */}
      <mesh ref={ringRef} position={[0, 0.945, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.02, 12, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={2.0}
          toneMapped={false}
        />
      </mesh>

      {/* Subtle Holographic Beam Cone */}
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.82, 0.58, 0.88, 28, 1, true]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.45}
          transparent
          opacity={0.08}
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

      {/* Subtle 3D Nameplate Mounted Cleanly Below Pedestal Base (never covers the 3D hologram, zero Html z-index conflict) */}
      <group position={[-0.12, 0.24, 0.94]} rotation={[-0.22, -0.24, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.18, 0.31, 0.035]} />
          <meshStandardMaterial
            color="#94a3b8"
            map={metalTextures?.map ?? null}
            metalness={0.75}
            roughness={0.3}
          />
        </mesh>
        {badgeTexture && (
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.14, 0.28]} />
            <meshBasicMaterial map={badgeTexture} />
          </mesh>
        )}
      </group>
    </group>
  );
}
