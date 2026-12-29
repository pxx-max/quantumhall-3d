"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { ClassroomRoom } from "./ClassroomRoom";
import { Smartboard3D } from "./Smartboard3D";
import { Professor3D } from "./Professor3D";
import { HolographicDemoTable } from "./HolographicDemoTable";
import { CameraRig } from "./CameraRig";

export default function ClassroomCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0.35, 2.35, 4.45], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <color attach="background" args={["#090e1a"]} />
      <fog attach="fog" args={["#090e1a", 12, 26]} />

      {/* Procedural Environment Lighting (zero external HDR downloads) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#fef3c7"
          scale={[10, 4, 1]}
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#fde68a"
          scale={[6, 3, 1]}
          position={[-8, 3, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#38bdf8"
          scale={4}
          position={[4, 3, -2]}
          rotation={[0, -Math.PI / 4, 0]}
        />
      </Environment>

      {/* Warm University Lecture Hall Lighting */}
      <ambientLight intensity={0.48} color="#dbeafe" />
      <hemisphereLight args={["#fef3c7", "#1e293b", 0.55]} />
      <directionalLight
        position={[-6, 6.2, 3.5]}
        intensity={1.25}
        color="#ffedd5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight
        position={[3.15, 2.4, -1.75]}
        intensity={1.1}
        distance={5}
        color="#38bdf8"
      />
      <pointLight
        position={[-2.05, 3.2, -1.8]}
        intensity={0.85}
        distance={5}
        color="#fde68a"
      />

      {/* Complete 3D Classroom Scene */}
      <ClassroomRoom />
      <Smartboard3D />
      <Professor3D />
      <HolographicDemoTable />
      <CameraRig />

      {/* Subtle Bloom for Lasers, Smartboard Accent & Holograms */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.42}
          luminanceThreshold={0.88}
          luminanceSmoothing={0.28}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
