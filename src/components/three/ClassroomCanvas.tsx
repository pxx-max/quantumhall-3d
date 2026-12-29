"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { ClassroomRoom } from "./ClassroomRoom";
import { Smartboard3D } from "./Smartboard3D";
import { Professor3D } from "./Professor3D";
import { HolographicDemoTable } from "./HolographicDemoTable";
import { CameraRig } from "./CameraRig";

export default function ClassroomCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.45, 2.38, 4.95], fov: 46, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      className="h-full w-full"
    >
      {/* Procedural Environment with soft warm overhead Lightformer strips & cool side window fill (zero external HDR) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#fff7e6"
          scale={[12, 3.2, 1]}
          position={[0, 6.2, -1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#fff5e0"
          scale={[10, 2.8, 1]}
          position={[0, 6.2, 3.5]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.45}
          color="#e0f2fe"
          scale={[7, 3.2, 1]}
          position={[-8, 3.2, 1.5]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.8}
          color="#bae6fd"
          scale={3.5}
          position={[5, 3, -1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      {/* Bright, Welcoming Modern University Lecture Hall Lighting */}
      <ambientLight intensity={0.78} color="#fff9f0" />
      <hemisphereLight args={["#fff6e8", "#4a5568", 0.92]} />

      {/* Cool Daylight Fill from Left Sunlit Windows (warm-vs-cool depth across acoustic slats & podium) */}
      <directionalLight
        position={[-7.2, 5.8, 3.4]}
        intensity={1.38}
        color="#e0f2fe"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-6}
      />

      {/* 4 Warm Overhead Recessed Ceiling Light Fixtures illuminating Podium, Board Wall, Hologram & Student Desks */}
      <pointLight
        position={[-2.8, 5.7, -1.6]}
        intensity={2.6}
        distance={13}
        decay={1.4}
        color="#fff3d6"
      />
      <pointLight
        position={[0.4, 5.7, -2.0]}
        intensity={2.4}
        distance={13}
        decay={1.4}
        color="#fff5de"
      />
      <pointLight
        position={[3.4, 5.7, -1.4]}
        intensity={2.2}
        distance={12}
        decay={1.4}
        color="#fff3d6"
      />
      <pointLight
        position={[0, 5.8, 3.2]}
        intensity={2.8}
        distance={15}
        decay={1.4}
        color="#fff6e3"
      />

      {/* Dedicated Subtle Warm Front Key + Cool Rim Separation on Professor */}
      <pointLight
        position={[-1.9, 2.75, -0.5]}
        intensity={1.15}
        distance={5.5}
        decay={1.6}
        color="#ffedd5"
      />
      <pointLight
        position={[-3.3, 2.6, -2.9]}
        intensity={0.85}
        distance={4.5}
        decay={1.6}
        color="#bae6fd"
      />

      {/* Local Cyan Accent Glow strictly around Hologram Pedestal */}
      <pointLight
        position={[3.45, 2.15, -1.35]}
        intensity={1.1}
        distance={4.2}
        decay={1.8}
        color="#38bdf8"
      />

      {/* Soft Contact Shadows Grounding Stage, Professor, Podium & Hologram Pedestal */}
      <ContactShadows
        position={[0, 0.365, -2.0]}
        opacity={0.42}
        scale={13}
        blur={2.1}
        far={3.2}
        resolution={512}
        color="#0f172a"
      />

      {/* Complete 3D Classroom Scene */}
      <ClassroomRoom />
      <Smartboard3D />
      <Professor3D />
      <HolographicDemoTable />
      <CameraRig />

      {/* Restrained Selective Bloom ONLY for high-emissive Holograms & Lasers + ACES Filmic Tone Mapping */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.28}
          luminanceThreshold={1.25}
          luminanceSmoothing={0.22}
          mipmapBlur
        />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </Canvas>
  );
}
