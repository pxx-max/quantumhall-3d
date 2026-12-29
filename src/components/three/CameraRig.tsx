"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { useClassroomStore } from "@/store/useClassroomStore";
import type { CameraPreset } from "@/types/classroom";

const PRESET_VIEWS: Record<
  Exclude<CameraPreset, "orbit">,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  // Balanced wide student view: Professor left, Smartboard centered in back, 3D Hologram Pedestal right
  student: {
    pos: [0.45, 2.38, 4.95],
    target: [0.3, 1.98, -2.9],
  },
  // Crisp straight-on edge-to-edge Smartboard focus
  smartboard: {
    pos: [0.22, 2.62, 0.35],
    target: [0.22, 2.62, -4.24],
  },
  // Expressive Professor close-up
  professor: {
    pos: [-1.45, 2.08, 0.85],
    target: [-2.65, 1.8, -2.05],
  },
  // Stage-right 3D Holographic Demo Table focus
  demo: {
    pos: [2.6, 2.22, 1.25],
    target: [3.45, 1.65, -1.35],
  },
};

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const cameraPreset = useClassroomStore((s) => s.cameraPreset);
  const setCameraPreset = useClassroomStore((s) => s.setCameraPreset);

  const desiredPos = useRef(new THREE.Vector3(...PRESET_VIEWS.student.pos));
  const desiredTarget = useRef(
    new THREE.Vector3(...PRESET_VIEWS.student.target)
  );
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (cameraPreset === "orbit") {
      isTransitioning.current = false;
      return;
    }
    const view = PRESET_VIEWS[cameraPreset];
    desiredPos.current.set(...view.pos);
    desiredTarget.current.set(...view.target);
    isTransitioning.current = true;
  }, [cameraPreset]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || cameraPreset === "orbit") return;
    const step = 1 - Math.exp(-delta * 5.6);
    camera.position.lerp(desiredPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, step);
      controlsRef.current.update();
    }
    if (
      camera.position.distanceTo(desiredPos.current) < 0.02 &&
      (!controlsRef.current ||
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.02)
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={1.5}
      maxDistance={9.2}
      maxPolarAngle={Math.PI / 2 - 0.04}
      minPolarAngle={0.28}
      target={[0.3, 1.98, -2.9]}
      onStart={() => {
        if (useClassroomStore.getState().cameraPreset !== "orbit") {
          setCameraPreset("orbit");
        }
      }}
    />
  );
}
