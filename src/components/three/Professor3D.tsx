"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useClassroomStore } from "@/store/useClassroomStore";

export function Professor3D() {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const jawRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { professorGesture, isSpeaking, speechEnergy } =
      useClassroomStore.getState();

    const lerpFactor = Math.min(1, delta * 6.5);

    // Breathing & subtle body motion
    const breathe = Math.sin(t * 2.1) * 0.014;
    if (torsoRef.current) {
      torsoRef.current.position.y = 1.02 + breathe;

      let targetTorsoY = 0.22; // gently angled toward class center
      let targetTorsoX = 0;

      if (professorGesture === "POINTING_BOARD") {
        targetTorsoY = 0.58;
        targetTorsoX = -0.04;
      } else if (professorGesture === "SHOWING_DEMO") {
        targetTorsoY = 0.45;
        targetTorsoX = 0.05;
      } else if (professorGesture === "EXPLAINING") {
        targetTorsoY = 0.24 + Math.sin(t * 1.1) * 0.08;
        targetTorsoX = 0.05;
      } else if (professorGesture === "THINKING_DOUBT") {
        targetTorsoY = 0.14;
        targetTorsoX = 0.04;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        targetTorsoY = 0.22;
        targetTorsoX = 0.04 + Math.sin(t * 5) * 0.03;
      }

      torsoRef.current.rotation.y = THREE.MathUtils.lerp(
        torsoRef.current.rotation.y,
        targetTorsoY,
        lerpFactor
      );
      torsoRef.current.rotation.x = THREE.MathUtils.lerp(
        torsoRef.current.rotation.x,
        targetTorsoX,
        lerpFactor
      );
    }

    // Head animation (nodding, looking at board/demo, thinking tilt, quiz shake)
    if (headRef.current) {
      let hx = Math.sin(t * 1.5) * 0.03;
      let hy = Math.sin(t * 0.7) * 0.06;
      let hz = 0;

      if (professorGesture === "POINTING_BOARD") {
        hy = 0.35;
        hx = -0.08;
      } else if (professorGesture === "SHOWING_DEMO") {
        hy = 0.42;
        hx = 0.04;
      } else if (professorGesture === "EXPLAINING") {
        hx = Math.sin(t * 3.4) * 0.06;
        hy = Math.sin(t * 1.4) * 0.12;
      } else if (professorGesture === "THINKING_DOUBT") {
        hx = -0.05;
        hz = 0.12;
        hy = 0.08;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        hx = Math.sin(t * 6.5) * 0.12;
      } else if (professorGesture === "QUIZ_RETRY") {
        hy = Math.sin(t * 7.5) * 0.18;
        hz = 0.05;
      }

      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        hx,
        lerpFactor
      );
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        hy,
        lerpFactor
      );
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        hz,
        lerpFactor
      );
    }

    // Natural eye blinking
    const blinkCycle = t % 4.3;
    const blinkScale = blinkCycle > 4.16 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = blinkScale;
      rightEyeRef.current.scale.y = blinkScale;
    }

    // Jaw / mouth speech synchronization
    if (jawRef.current) {
      const talkAmt = isSpeaking
        ? Math.max(0.15, speechEnergy) * (0.55 + 0.45 * Math.abs(Math.sin(t * 17)))
        : 0;
      jawRef.current.scale.y = THREE.MathUtils.lerp(
        jawRef.current.scale.y,
        1 + talkAmt * 2.1,
        Math.min(1, delta * 22)
      );
    }

    // Right arm & elbow state machine
    if (rightShoulderRef.current && rightElbowRef.current) {
      let rsx = -0.1;
      let rsy = 0;
      let rsz = -0.12;
      let rex = -0.25;

      if (professorGesture === "EXPLAINING") {
        rsx = -0.58 + Math.sin(t * 2.8) * 0.18;
        rsz = -0.22 - Math.cos(t * 2.2) * 0.12;
        rex = -0.85 + Math.sin(t * 3.1) * 0.2;
      } else if (professorGesture === "POINTING_BOARD") {
        rsx = -1.25;
        rsy = 0.28;
        rsz = -0.52;
        rex = -0.18;
      } else if (professorGesture === "SHOWING_DEMO") {
        rsx = -0.78;
        rsy = 0.48;
        rsz = -0.45;
        rex = -0.28;
      } else if (professorGesture === "THINKING_DOUBT") {
        rsx = -1.05;
        rsz = 0.24;
        rex = -1.72;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        rsx = -1.55;
        rsz = -0.48 + Math.sin(t * 7.5) * 0.22;
        rex = -0.75;
      } else if (professorGesture === "QUIZ_RETRY") {
        rsx = -0.45;
        rsz = -0.42;
        rex = -0.95;
      }

      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.x,
        rsx,
        lerpFactor
      );
      rightShoulderRef.current.rotation.y = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.y,
        rsy,
        lerpFactor
      );
      rightShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.z,
        rsz,
        lerpFactor
      );
      rightElbowRef.current.rotation.x = THREE.MathUtils.lerp(
        rightElbowRef.current.rotation.x,
        rex,
        lerpFactor
      );
    }

    // Left arm & elbow state machine
    if (leftShoulderRef.current && leftElbowRef.current) {
      let lsx = -0.14;
      let lsz = 0.12;
      let lex = -0.3;

      if (professorGesture === "EXPLAINING") {
        lsx = -0.52 + Math.cos(t * 2.5) * 0.16;
        lsz = 0.22 + Math.sin(t * 2.0) * 0.1;
        lex = -0.88 + Math.cos(t * 2.8) * 0.18;
      } else if (professorGesture === "POINTING_BOARD") {
        lsx = -0.35;
        lsz = 0.15;
        lex = -0.65;
      } else if (professorGesture === "SHOWING_DEMO") {
        lsx = -0.42;
        lsz = 0.18;
        lex = -0.72;
      } else if (professorGesture === "THINKING_DOUBT") {
        lsx = -0.55;
        lsz = -0.22;
        lex = -1.15;
      } else if (professorGesture === "QUIZ_RETRY") {
        lsx = -0.45;
        lsz = 0.42;
        lex = -0.95;
      }

      leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.x,
        lsx,
        lerpFactor
      );
      leftShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.z,
        lsz,
        lerpFactor
      );
      leftElbowRef.current.rotation.x = THREE.MathUtils.lerp(
        leftElbowRef.current.rotation.x,
        lex,
        lerpFactor
      );
    }
  });

  const skinColor = "#d99b72";
  const blazerColor = "#1e304c";
  const trouserColor = "#172030";
  const shirtColor = "#e2e8f0";
  const tieColor = "#d97706";

  return (
    <group ref={rootRef} position={[-2.05, 0.36, -2.52]}>
      {/* Legs */}
      <mesh position={[-0.12, 0.44, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.062, 0.88, 12]} />
        <meshStandardMaterial color={trouserColor} roughness={0.75} />
      </mesh>
      <mesh position={[0.12, 0.44, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.062, 0.88, 12]} />
        <meshStandardMaterial color={trouserColor} roughness={0.75} />
      </mesh>
      {/* Shoes */}
      <mesh position={[-0.12, 0.04, 0.05]} castShadow>
        <boxGeometry args={[0.11, 0.08, 0.22]} />
        <meshStandardMaterial color="#111827" roughness={0.4} />
      </mesh>
      <mesh position={[0.12, 0.04, 0.05]} castShadow>
        <boxGeometry args={[0.11, 0.08, 0.22]} />
        <meshStandardMaterial color="#111827" roughness={0.4} />
      </mesh>

      {/* Upper Body / Torso Group */}
      <group ref={torsoRef} position={[0, 1.02, 0]}>
        {/* Blazer Jacket Torso */}
        <mesh position={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.46, 0.58, 0.24]} />
          <meshStandardMaterial color={blazerColor} roughness={0.68} />
        </mesh>
        {/* Crisp Shirt V-panel */}
        <mesh position={[0, 0.3, 0.122]}>
          <boxGeometry args={[0.14, 0.32, 0.015]} />
          <meshStandardMaterial color={shirtColor} roughness={0.5} />
        </mesh>
        {/* Amber-Gold Tie */}
        <mesh position={[0, 0.24, 0.132]}>
          <boxGeometry args={[0.05, 0.3, 0.012]} />
          <meshStandardMaterial color={tieColor} roughness={0.45} />
        </mesh>
        {/* Blazer Lapels */}
        <mesh position={[-0.095, 0.31, 0.124]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[0.06, 0.3, 0.016]} />
          <meshStandardMaterial color="#15233a" roughness={0.6} />
        </mesh>
        <mesh position={[0.095, 0.31, 0.124]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.06, 0.3, 0.016]} />
          <meshStandardMaterial color="#15233a" roughness={0.6} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.068, 0.12, 12]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>

        {/* Head Assembly */}
        <group ref={headRef} position={[0, 0.72, 0]}>
          {/* Skull */}
          <mesh castShadow>
            <sphereGeometry args={[0.165, 20, 20]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          {/* Hair Cap (distinguished academic salt-and-pepper charcoal) */}
          <mesh position={[0, 0.055, -0.025]} castShadow>
            <sphereGeometry args={[0.172, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#2c3444" roughness={0.8} />
          </mesh>
          {/* Side hair temples */}
          <mesh position={[-0.148, 0.02, -0.02]}>
            <boxGeometry args={[0.04, 0.09, 0.12]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
          <mesh position={[0.148, 0.02, -0.02]}>
            <boxGeometry args={[0.04, 0.09, 0.12]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>

          {/* Eyes */}
          <mesh ref={leftEyeRef} position={[-0.055, 0.02, 0.148]}>
            <sphereGeometry args={[0.018, 10, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.055, 0.02, 0.148]}>
            <sphereGeometry args={[0.018, 10, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.055, 0.055, 0.15]}>
            <boxGeometry args={[0.045, 0.012, 0.012]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0.055, 0.055, 0.15]}>
            <boxGeometry args={[0.045, 0.012, 0.012]} />
            <meshStandardMaterial color="#334155" />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.01, 0.165]}>
            <coneGeometry args={[0.018, 0.045, 8]} />
            <meshStandardMaterial color="#cf8e63" roughness={0.6} />
          </mesh>

          {/* Animated Mouth / Jaw */}
          <mesh ref={jawRef} position={[0, -0.068, 0.146]}>
            <boxGeometry args={[0.06, 0.014, 0.02]} />
            <meshStandardMaterial color="#7f3d36" roughness={0.5} />
          </mesh>

          {/* Glasses Frames */}
          <group position={[0, 0.02, 0.162]}>
            <mesh position={[-0.056, 0, 0]}>
              <torusGeometry args={[0.036, 0.005, 8, 20]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0.056, 0, 0]}>
              <torusGeometry args={[0.036, 0.005, 8, 20]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.003, 0]}>
              <boxGeometry args={[0.042, 0.006, 0.006]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} />
            </mesh>
          </group>
        </group>

        {/* Right Arm (Articulated Shoulder -> Upper Arm -> Elbow -> Forearm -> Hand + Fingers) */}
        <group ref={rightShoulderRef} position={[0.27, 0.42, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.05, 0.3, 12]} />
            <meshStandardMaterial color={blazerColor} roughness={0.68} />
          </mesh>
          <group ref={rightElbowRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.13, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.042, 0.26, 12]} />
              <meshStandardMaterial color={blazerColor} roughness={0.68} />
            </mesh>
            {/* White Cuff */}
            <mesh position={[0, -0.265, 0]}>
              <cylinderGeometry args={[0.043, 0.043, 0.03, 10]} />
              <meshStandardMaterial color={shirtColor} />
            </mesh>
            {/* Articulated Right Hand + Fingers */}
            <group position={[0, -0.32, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.075, 0.09, 0.032]} />
                <meshStandardMaterial color={skinColor} roughness={0.55} />
              </mesh>
              {/* Index Finger (extended for pointing!) */}
              <mesh position={[0.02, -0.075, 0]}>
                <cylinderGeometry args={[0.009, 0.008, 0.07, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              {/* Middle / Ring / Pinky Fingers */}
              <mesh position={[0, -0.068, 0]}>
                <cylinderGeometry args={[0.009, 0.008, 0.062, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              <mesh position={[-0.02, -0.06, 0]}>
                <cylinderGeometry args={[0.008, 0.007, 0.052, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              {/* Thumb */}
              <mesh position={[0.044, -0.02, 0.01]} rotation={[0, 0, -0.5]}>
                <cylinderGeometry args={[0.01, 0.009, 0.045, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Left Arm */}
        <group ref={leftShoulderRef} position={[-0.27, 0.42, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.05, 0.3, 12]} />
            <meshStandardMaterial color={blazerColor} roughness={0.68} />
          </mesh>
          <group ref={leftElbowRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.13, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.042, 0.26, 12]} />
              <meshStandardMaterial color={blazerColor} roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.265, 0]}>
              <cylinderGeometry args={[0.043, 0.043, 0.03, 10]} />
              <meshStandardMaterial color={shirtColor} />
            </mesh>
            <group position={[0, -0.32, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.075, 0.09, 0.032]} />
                <meshStandardMaterial color={skinColor} roughness={0.55} />
              </mesh>
              {[-0.02, 0, 0.02].map((fx, i) => (
                <mesh key={i} position={[fx, -0.065, 0]}>
                  <cylinderGeometry args={[0.009, 0.008, 0.058, 8]} />
                  <meshStandardMaterial color={skinColor} />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
