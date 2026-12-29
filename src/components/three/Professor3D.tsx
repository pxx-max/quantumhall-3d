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

    const breathe = Math.sin(t * 2.1) * 0.013;
    if (torsoRef.current) {
      torsoRef.current.position.y = 1.03 + breathe;

      let targetTorsoY = 0.28;
      let targetTorsoX = 0;

      if (professorGesture === "POINTING_BOARD") {
        targetTorsoY = 0.62;
        targetTorsoX = -0.04;
      } else if (professorGesture === "SHOWING_DEMO") {
        targetTorsoY = 0.52;
        targetTorsoX = 0.05;
      } else if (professorGesture === "EXPLAINING") {
        targetTorsoY = 0.28 + Math.sin(t * 1.1) * 0.08;
        targetTorsoX = 0.05;
      } else if (professorGesture === "THINKING_DOUBT") {
        targetTorsoY = 0.18;
        targetTorsoX = 0.04;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        targetTorsoY = 0.26;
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

    if (headRef.current) {
      let hx = Math.sin(t * 1.5) * 0.03;
      let hy = Math.sin(t * 0.7) * 0.06;
      let hz = 0;

      if (professorGesture === "POINTING_BOARD") {
        hy = 0.36;
        hx = -0.07;
      } else if (professorGesture === "SHOWING_DEMO") {
        hy = 0.44;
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

    const blinkCycle = t % 4.3;
    const blinkScale = blinkCycle > 4.16 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = blinkScale;
      rightEyeRef.current.scale.y = blinkScale;
    }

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

  const skinColor = "#e2a77e";
  const blazerColor = "#243b5e";
  const lapelColor = "#1a2d4a";
  const trouserColor = "#1e293b";
  const shirtColor = "#f8fafc";
  const tieColor = "#e07a14";

  return (
    /* Positioned forward of Smartboard (z = -2.05 vs board z = -4.22) and left-of-center so professor never covers main text/equations */
    <group ref={rootRef} position={[-2.65, 0.36, -2.05]}>
      {/* Legs */}
      <mesh position={[-0.12, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.076, 0.062, 0.9, 14]} />
        <meshStandardMaterial color={trouserColor} roughness={0.72} />
      </mesh>
      <mesh position={[0.12, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.076, 0.062, 0.9, 14]} />
        <meshStandardMaterial color={trouserColor} roughness={0.72} />
      </mesh>
      {/* Dress Shoes */}
      <mesh position={[-0.12, 0.04, 0.05]} castShadow>
        <boxGeometry args={[0.11, 0.08, 0.23]} />
        <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0.12, 0.04, 0.05]} castShadow>
        <boxGeometry args={[0.11, 0.08, 0.23]} />
        <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Upper Body / Torso */}
      <group ref={torsoRef} position={[0, 1.03, 0]}>
        {/* Tailored Academic Blazer */}
        <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.6, 0.25]} />
          <meshStandardMaterial color={blazerColor} roughness={0.62} />
        </mesh>
        {/* Shoulder Caps for Cleaner Silhouette */}
        <mesh position={[-0.24, 0.44, 0]} castShadow>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color={blazerColor} roughness={0.62} />
        </mesh>
        <mesh position={[0.24, 0.44, 0]} castShadow>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color={blazerColor} roughness={0.62} />
        </mesh>

        {/* Crisp White Dress Shirt & Collar */}
        <mesh position={[0, 0.31, 0.126]}>
          <boxGeometry args={[0.15, 0.33, 0.015]} />
          <meshStandardMaterial color={shirtColor} roughness={0.45} />
        </mesh>
        {/* Amber-Gold Silk Tie & Knot */}
        <mesh position={[0, 0.42, 0.138]}>
          <boxGeometry args={[0.048, 0.042, 0.016]} />
          <meshStandardMaterial color={tieColor} roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.24, 0.136]}>
          <boxGeometry args={[0.052, 0.3, 0.012]} />
          <meshStandardMaterial color={tieColor} roughness={0.42} />
        </mesh>
        {/* Blazer Lapels & Buttons */}
        <mesh position={[-0.1, 0.32, 0.129]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[0.065, 0.31, 0.016]} />
          <meshStandardMaterial color={lapelColor} roughness={0.58} />
        </mesh>
        <mesh position={[0.1, 0.32, 0.129]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.065, 0.31, 0.016]} />
          <meshStandardMaterial color={lapelColor} roughness={0.58} />
        </mesh>
        <mesh position={[0.04, 0.06, 0.13]}>
          <cylinderGeometry args={[0.012, 0.012, 0.01, 10]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} />
        </mesh>
        {/* Pocket Square Accent */}
        <mesh position={[0.145, 0.34, 0.129]}>
          <boxGeometry args={[0.055, 0.018, 0.012]} />
          <meshStandardMaterial color="#fde68a" roughness={0.5} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.53, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.07, 0.13, 14]} />
          <meshStandardMaterial color={skinColor} roughness={0.55} />
        </mesh>

        {/* Head Assembly */}
        <group ref={headRef} position={[0, 0.74, 0]}>
          {/* Sculpted Head */}
          <mesh castShadow>
            <sphereGeometry args={[0.168, 24, 24]} />
            <meshStandardMaterial color={skinColor} roughness={0.52} />
          </mesh>
          {/* Ears */}
          <mesh position={[-0.164, 0, 0]}>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          <mesh position={[0.164, 0, 0]}>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          {/* Hair Cap */}
          <mesh position={[0, 0.058, -0.022]} castShadow>
            <sphereGeometry args={[0.176, 20, 18, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#334155" roughness={0.78} />
          </mesh>
          <mesh position={[-0.15, 0.022, -0.02]}>
            <boxGeometry args={[0.04, 0.09, 0.12]} />
            <meshStandardMaterial color="#64748b" roughness={0.78} />
          </mesh>
          <mesh position={[0.15, 0.022, -0.02]}>
            <boxGeometry args={[0.04, 0.09, 0.12]} />
            <meshStandardMaterial color="#64748b" roughness={0.78} />
          </mesh>

          {/* Eyes */}
          <mesh ref={leftEyeRef} position={[-0.056, 0.02, 0.15]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.18} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.056, 0.02, 0.15]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.18} />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.056, 0.056, 0.152]}>
            <boxGeometry args={[0.046, 0.012, 0.012]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0.056, 0.056, 0.152]}>
            <boxGeometry args={[0.046, 0.012, 0.012]} />
            <meshStandardMaterial color="#334155" />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.01, 0.168]}>
            <coneGeometry args={[0.018, 0.046, 10]} />
            <meshStandardMaterial color="#d4956b" roughness={0.55} />
          </mesh>

          {/* Animated Mouth / Jaw */}
          <mesh ref={jawRef} position={[0, -0.068, 0.148]}>
            <boxGeometry args={[0.062, 0.015, 0.02]} />
            <meshStandardMaterial color="#8c433b" roughness={0.48} />
          </mesh>

          {/* Glasses Frames + Subtle Specular Lenses */}
          <group position={[0, 0.02, 0.164]}>
            <mesh position={[-0.057, 0, 0]}>
              <torusGeometry args={[0.037, 0.0052, 10, 24]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
            </mesh>
            <mesh position={[0.057, 0, 0]}>
              <torusGeometry args={[0.037, 0.0052, 10, 24]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
            </mesh>
            <mesh position={[-0.057, 0, -0.002]}>
              <circleGeometry args={[0.034, 18]} />
              <meshStandardMaterial
                color="#e0f2fe"
                transparent
                opacity={0.18}
                metalness={0.2}
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0.057, 0, -0.002]}>
              <circleGeometry args={[0.034, 18]} />
              <meshStandardMaterial
                color="#e0f2fe"
                transparent
                opacity={0.18}
                metalness={0.2}
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0, 0.003, 0]}>
              <boxGeometry args={[0.042, 0.006, 0.006]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} />
            </mesh>
          </group>
        </group>

        {/* Right Arm (Articulated Shoulder -> Upper Arm -> Elbow -> Forearm -> Hand + Fingers) */}
        <group ref={rightShoulderRef} position={[0.28, 0.43, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.05, 0.3, 14]} />
            <meshStandardMaterial color={blazerColor} roughness={0.62} />
          </mesh>
          <group ref={rightElbowRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.13, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.042, 0.26, 14]} />
              <meshStandardMaterial color={blazerColor} roughness={0.62} />
            </mesh>
            <mesh position={[0, -0.265, 0]}>
              <cylinderGeometry args={[0.043, 0.043, 0.032, 12]} />
              <meshStandardMaterial color={shirtColor} />
            </mesh>
            <group position={[0, -0.32, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.075, 0.09, 0.032]} />
                <meshStandardMaterial color={skinColor} roughness={0.52} />
              </mesh>
              <mesh position={[0.02, -0.075, 0]}>
                <cylinderGeometry args={[0.009, 0.008, 0.072, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              <mesh position={[0, -0.068, 0]}>
                <cylinderGeometry args={[0.009, 0.008, 0.064, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              <mesh position={[-0.02, -0.06, 0]}>
                <cylinderGeometry args={[0.008, 0.007, 0.054, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
              <mesh position={[0.044, -0.02, 0.01]} rotation={[0, 0, -0.5]}>
                <cylinderGeometry args={[0.01, 0.009, 0.046, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Left Arm */}
        <group ref={leftShoulderRef} position={[-0.28, 0.43, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.05, 0.3, 14]} />
            <meshStandardMaterial color={blazerColor} roughness={0.62} />
          </mesh>
          <group ref={leftElbowRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.13, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.042, 0.26, 14]} />
              <meshStandardMaterial color={blazerColor} roughness={0.62} />
            </mesh>
            <mesh position={[0, -0.265, 0]}>
              <cylinderGeometry args={[0.043, 0.043, 0.032, 12]} />
              <meshStandardMaterial color={shirtColor} />
            </mesh>
            <group position={[0, -0.32, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.075, 0.09, 0.032]} />
                <meshStandardMaterial color={skinColor} roughness={0.52} />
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
