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
  student: {
    pos: [0.35, 2.35, 4.45],
    target: [0.2, 1.85, -3.2],
  },
  smartboard: {
    pos: [0.2, 2.48, 0.95],
    target: [0.2, 2.48, -4.15],
  },
  professor: {
    pos: [-1.15, 2.05, 0.55],
    target: [-2.05, 1.78, -2.5],
  },
  demo: {
    pos: [2.55, 2.25, 0.95],
    target: [3.15, 1.62, -1.75],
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
    const step = 1 - Math.exp(-delta * 5.2);
    camera.position.lerp(desiredPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, step);
      controlsRef.current.update();
    }
    if (
      camera.position.distanceTo(desiredPos.current) < 0.025 &&
      (!controlsRef.current ||
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025)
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
      maxDistance={9.5}
      maxPolarAngle={Math.PI / 2 - 0.04}
      minPolarAngle={0.28}
      target={[0.2, 1.85, -3.2]}
      onStart={() => {
        if (useClassroomStore.getState().cameraPreset !== "orbit") {
          setCameraPreset("orbit");
        }
      }}
    />
  );
}
