"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useClassroomStore } from "@/store/useClassroomStore";
import { useOptionalProfGLB } from "@/hooks/useOptionalProfGLB";

class GLBErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function OptionalGLBProfessor({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const { professorGesture } = useClassroomStore.getState();
    const lerp = Math.min(1, delta * 5);

    let targetRotY = 0.24;
    if (professorGesture === "POINTING_BOARD") targetRotY = 0.72;
    else if (professorGesture === "SHOWING_DEMO") targetRotY = 0.56;
    else if (professorGesture === "QUIZ_ENCOURAGING") targetRotY = 0.14;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      lerp
    );
    groupRef.current.position.y = Math.sin(t * 2.0) * 0.008;
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

/**
 * Realistic stylized 3D Professor (~1.75 m tall) with full articulated hierarchy:
 * root -> hips -> spine -> chest -> neck -> head
 * left/right shoulder -> upperArm -> forearm -> wrist -> articulated hand (thumb + 4 fingers)
 * left/right hip -> thigh -> calf -> foot
 */
function ProceduralProfessor() {
  const hipsRef = useRef<THREE.Group>(null);
  const spineRef = useRef<THREE.Group>(null);
  const chestRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const mouthOpenRef = useRef<THREE.Mesh>(null);

  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const rightWristRef = useRef<THREE.Group>(null);
  const rightIndexFingerRef = useRef<THREE.Group>(null);
  const rightOtherFingersRef = useRef<THREE.Group>(null);

  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const leftWristRef = useRef<THREE.Group>(null);

  const leftHipRef = useRef<THREE.Group>(null);
  const rightHipRef = useRef<THREE.Group>(null);

  // Curved lavalier microphone cable from upper chest placket down to right waistband
  const micCableGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.018, 0.25, 0.114),
      new THREE.Vector3(0.042, 0.16, 0.116),
      new THREE.Vector3(0.095, 0.05, 0.112),
      new THREE.Vector3(0.145, -0.07, 0.098),
      new THREE.Vector3(0.178, -0.17, 0.06),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.0042, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      micCableGeometry.dispose();
    };
  }, [micCableGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { professorGesture, isSpeaking, speechEnergy } =
      useClassroomStore.getState();

    const k = Math.min(1, delta * 6.8);
    const breathe = Math.sin(t * 2.15) * 0.009;

    // 1. Hips, Spine & Chest Posture
    if (hipsRef.current) {
      hipsRef.current.position.y = 0.88 + breathe * 0.5;
      const targetHipY =
        professorGesture === "POINTING_BOARD"
          ? 0.45
          : professorGesture === "SHOWING_DEMO"
          ? 0.34
          : professorGesture === "QUIZ_ENCOURAGING"
          ? 0.12
          : 0.2;
      hipsRef.current.rotation.y = THREE.MathUtils.lerp(
        hipsRef.current.rotation.y,
        targetHipY,
        k
      );
    }

    if (spineRef.current) {
      let spineX = 0.01;
      let spineY = 0.04;
      let spineZ = 0;

      if (professorGesture === "EXPLAINING") {
        spineX = 0.065;
        spineY = Math.sin(t * 1.15) * 0.07;
      } else if (professorGesture === "POINTING_BOARD") {
        spineX = -0.03;
        spineY = 0.42;
      } else if (professorGesture === "SHOWING_DEMO") {
        spineX = 0.05;
        spineY = 0.32;
      } else if (professorGesture === "THINKING_DOUBT") {
        spineX = 0.04;
        spineY = -0.04;
        spineZ = 0.025;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        spineX = 0.085;
        spineY = 0.02;
      } else if (professorGesture === "QUIZ_RETRY") {
        spineX = 0.03;
        spineZ = Math.sin(t * 2.4) * 0.02;
      }

      spineRef.current.rotation.x = THREE.MathUtils.lerp(
        spineRef.current.rotation.x,
        spineX,
        k
      );
      spineRef.current.rotation.y = THREE.MathUtils.lerp(
        spineRef.current.rotation.y,
        spineY,
        k
      );
      spineRef.current.rotation.z = THREE.MathUtils.lerp(
        spineRef.current.rotation.z,
        spineZ,
        k
      );
    }

    if (chestRef.current) {
      chestRef.current.position.y = 0.21 + breathe;
    }

    // 2. Neck & Expressive Head
    if (neckRef.current && headRef.current) {
      let hx = Math.sin(t * 1.45) * 0.025;
      let hy = Math.sin(t * 0.72) * 0.05;
      let hz = 0;

      if (professorGesture === "EXPLAINING") {
        hx = Math.sin(t * 3.1) * 0.055;
        hy = Math.sin(t * 1.35) * 0.11;
      } else if (professorGesture === "POINTING_BOARD") {
        hx = -0.08;
        hy = 0.44;
      } else if (professorGesture === "SHOWING_DEMO") {
        hx = 0.05;
        hy = 0.36;
      } else if (professorGesture === "THINKING_DOUBT") {
        hx = -0.03 + Math.sin(t * 2.4) * 0.04;
        hy = 0.06;
        hz = 0.11;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        hx = 0.03 + Math.sin(t * 6.2) * 0.095;
        hy = -0.04;
      } else if (professorGesture === "QUIZ_RETRY") {
        hy = Math.sin(t * 5.8) * 0.12;
        hz = 0.07;
      }

      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        hx,
        k
      );
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        hy,
        k
      );
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        hz,
        k
      );
    }

    // 3. Eyebrows, Natural Blinking & Speech-Synced Mouth
    const blinkCycle = t % 4.1;
    const blinkScaleY = blinkCycle > 3.97 ? 0.1 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = blinkScaleY;
      rightEyeRef.current.scale.y = blinkScaleY;
    }

    if (leftBrowRef.current && rightBrowRef.current) {
      const browLift =
        professorGesture === "QUIZ_ENCOURAGING"
          ? 0.008
          : professorGesture === "EXPLAINING"
          ? 0.004 + Math.sin(t * 2.6) * 0.003
          : professorGesture === "THINKING_DOUBT"
          ? -0.003
          : 0;
      leftBrowRef.current.position.y = THREE.MathUtils.lerp(
        leftBrowRef.current.position.y,
        0.042 + browLift,
        k
      );
      rightBrowRef.current.position.y = THREE.MathUtils.lerp(
        rightBrowRef.current.position.y,
        0.042 + browLift,
        k
      );
    }

    if (mouthOpenRef.current) {
      const talk = isSpeaking
        ? Math.max(0.18, speechEnergy) * (0.5 + 0.5 * Math.abs(Math.sin(t * 16.5)))
        : 0;
      mouthOpenRef.current.scale.y = THREE.MathUtils.lerp(
        mouthOpenRef.current.scale.y,
        0.35 + talk * 1.9,
        Math.min(1, delta * 24)
      );
    }

    // 4. Right Arm (Primary Teaching / Pointing / Signature Forward-Point Arm)
    if (
      rightShoulderRef.current &&
      rightForearmRef.current &&
      rightWristRef.current
    ) {
      let rsx = -0.1;
      let rsy = 0.02;
      let rsz = -0.08;
      let rfx = -0.24;
      let rwx = 0;
      let rwz = 0;
      let curlOtherFingers = 0.15;

      if (professorGesture === "EXPLAINING") {
        rsx = -0.58 + Math.sin(t * 2.9) * 0.17;
        rsy = 0.12 + Math.cos(t * 2.1) * 0.1;
        rsz = -0.2 - Math.cos(t * 2.3) * 0.11;
        rfx = -0.92 + Math.sin(t * 3.0) * 0.18;
        rwx = 0.22;
      } else if (professorGesture === "POINTING_BOARD") {
        // Points cleanly back-right toward the smartboard equations
        rsx = -1.32;
        rsy = 0.42;
        rsz = -0.58;
        rfx = -0.14;
        curlOtherFingers = 1.05;
      } else if (professorGesture === "SHOWING_DEMO") {
        // Presents stage-right holographic demo pedestal
        rsx = -0.82;
        rsy = 0.55;
        rsz = -0.38;
        rfx = -0.26;
        rwx = 0.18;
      } else if (professorGesture === "THINKING_DOUBT") {
        // Brings hand thoughtfully up to beard / chin
        rsx = -1.16;
        rsy = -0.18;
        rsz = 0.26;
        rfx = -1.78;
        rwx = -0.25;
        curlOtherFingers = 0.65;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        // Signature enthusiastic forward-pointing right arm toward students!
        rsx = -1.36 + Math.sin(t * 5.2) * 0.06;
        rsy = -0.06;
        rsz = -0.08;
        rfx = -0.14;
        rwz = 0.08;
        curlOtherFingers = 1.15;
      } else if (professorGesture === "QUIZ_RETRY") {
        // Gentle encouraging open-palm shrug
        rsx = -0.46;
        rsy = 0.18;
        rsz = -0.38;
        rfx = -1.02;
        rwx = 0.35;
      }

      rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.x,
        rsx,
        k
      );
      rightShoulderRef.current.rotation.y = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.y,
        rsy,
        k
      );
      rightShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
        rightShoulderRef.current.rotation.z,
        rsz,
        k
      );
      rightForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightForearmRef.current.rotation.x,
        rfx,
        k
      );
      rightWristRef.current.rotation.x = THREE.MathUtils.lerp(
        rightWristRef.current.rotation.x,
        rwx,
        k
      );
      rightWristRef.current.rotation.z = THREE.MathUtils.lerp(
        rightWristRef.current.rotation.z,
        rwz,
        k
      );

      if (rightOtherFingersRef.current && rightIndexFingerRef.current) {
        rightOtherFingersRef.current.rotation.x = THREE.MathUtils.lerp(
          rightOtherFingersRef.current.rotation.x,
          curlOtherFingers,
          k
        );
        rightIndexFingerRef.current.rotation.x = THREE.MathUtils.lerp(
          rightIndexFingerRef.current.rotation.x,
          0.04,
          k
        );
      }
    }

    // 5. Left Arm
    if (
      leftShoulderRef.current &&
      leftForearmRef.current &&
      leftWristRef.current
    ) {
      let lsx = -0.12;
      let lsy = -0.02;
      let lsz = 0.08;
      let lfx = -0.26;
      let lwx = 0;

      if (professorGesture === "EXPLAINING") {
        lsx = -0.52 + Math.cos(t * 2.6) * 0.16;
        lsy = -0.12;
        lsz = 0.2 + Math.sin(t * 2.1) * 0.09;
        lfx = -0.9 + Math.cos(t * 2.7) * 0.16;
        lwx = 0.22;
      } else if (professorGesture === "POINTING_BOARD") {
        lsx = -0.34;
        lsz = 0.14;
        lfx = -0.68;
      } else if (professorGesture === "SHOWING_DEMO") {
        lsx = -0.4;
        lsz = 0.16;
        lfx = -0.72;
      } else if (professorGesture === "THINKING_DOUBT") {
        lsx = -0.56;
        lsy = 0.28;
        lsz = -0.16;
        lfx = -1.24;
      } else if (professorGesture === "QUIZ_ENCOURAGING") {
        lsx = -0.42;
        lsz = 0.18;
        lfx = -0.82;
      } else if (professorGesture === "QUIZ_RETRY") {
        lsx = -0.46;
        lsy = -0.18;
        lsz = 0.38;
        lfx = -1.02;
        lwx = 0.35;
      }

      leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.x,
        lsx,
        k
      );
      leftShoulderRef.current.rotation.y = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.y,
        lsy,
        k
      );
      leftShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
        leftShoulderRef.current.rotation.z,
        lsz,
        k
      );
      leftForearmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftForearmRef.current.rotation.x,
        lfx,
        k
      );
      leftWristRef.current.rotation.x = THREE.MathUtils.lerp(
        leftWristRef.current.rotation.x,
        lwx,
        k
      );
    }

    // Subtle natural stance weight shift in hips/legs
    if (leftHipRef.current && rightHipRef.current) {
      const sway = Math.sin(t * 0.9) * 0.012;
      leftHipRef.current.rotation.z = sway;
      rightHipRef.current.rotation.z = sway;
    }
  });

  // Exact Requested Color & PBR Palette
  const skinColor = "#b57c52";
  const skinShade = "#a36d45";
  const hairColor = "#18181b";
  const fadeHairColor = "#25252b";
  const beardColor = "#1f1f23";
  const glassesFrameColor = "#111318";
  const shirtColor = "#f3f1ea";
  const shirtPlacketColor = "#eae7de";
  const trouserColor = "#1c2233";
  const beltColor = "#141416";
  const buckleColor = "#b8bec7";
  const shoeColor = "#161618";

  return (
    <group>
      {/* Articulated Legs: Left & Right Hip -> Thigh -> Calf -> Formal Leather Shoe (Grounded cleanly at y = 0) */}
      <group ref={leftHipRef} position={[-0.105, 0.88, 0]}>
        {/* Thigh */}
        <mesh position={[0, -0.21, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.078, 0.066, 0.42, 16]} />
          <meshStandardMaterial color={trouserColor} roughness={0.78} />
        </mesh>
        {/* Calf */}
        <mesh position={[0, -0.61, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.064, 0.056, 0.42, 16]} />
          <meshStandardMaterial color={trouserColor} roughness={0.78} />
        </mesh>
        {/* Classic Formal Leather Shoe */}
        <group position={[0, -0.84, 0.03]}>
          <mesh position={[0, 0.002, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.095, 0.068, 0.22]} />
            <meshStandardMaterial color={shoeColor} roughness={0.32} metalness={0.14} />
          </mesh>
          <mesh position={[0, -0.006, 0.115]} castShadow>
            <sphereGeometry args={[0.046, 12, 10]} />
            <meshStandardMaterial color={shoeColor} roughness={0.3} metalness={0.15} />
          </mesh>
        </group>
      </group>

      <group ref={rightHipRef} position={[0.105, 0.88, 0]}>
        {/* Thigh */}
        <mesh position={[0, -0.21, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.078, 0.066, 0.42, 16]} />
          <meshStandardMaterial color={trouserColor} roughness={0.78} />
        </mesh>
        {/* Calf */}
        <mesh position={[0, -0.61, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.064, 0.056, 0.42, 16]} />
          <meshStandardMaterial color={trouserColor} roughness={0.78} />
        </mesh>
        {/* Classic Formal Leather Shoe */}
        <group position={[0, -0.84, 0.03]}>
          <mesh position={[0, 0.002, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.095, 0.068, 0.22]} />
            <meshStandardMaterial color={shoeColor} roughness={0.32} metalness={0.14} />
          </mesh>
          <mesh position={[0, -0.006, 0.115]} castShadow>
            <sphereGeometry args={[0.046, 12, 10]} />
            <meshStandardMaterial color={shoeColor} roughness={0.3} metalness={0.15} />
          </mesh>
        </group>
      </group>

      {/* Hips & Waist Assembly */}
      <group ref={hipsRef} position={[0, 0.88, 0]}>
        {/* Tailored Trouser Pelvis / Waistband */}
        <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.35, 0.14, 0.2]} />
          <meshStandardMaterial color={trouserColor} roughness={0.78} />
        </mesh>

        {/* Black Leather Belt */}
        <mesh position={[0, 0.092, 0]} castShadow>
          <boxGeometry args={[0.365, 0.034, 0.214]} />
          <meshStandardMaterial color={beltColor} roughness={0.42} metalness={0.08} />
        </mesh>
        {/* Rectangular Brushed-Silver Metallic Belt Buckle */}
        <group position={[0, 0.092, 0.112]}>
          <mesh>
            <boxGeometry args={[0.058, 0.04, 0.012]} />
            <meshStandardMaterial
              color={buckleColor}
              metalness={0.8}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0, 0.005]}>
            <boxGeometry args={[0.038, 0.022, 0.006]} />
            <meshStandardMaterial color={beltColor} roughness={0.45} />
          </mesh>
          <mesh position={[-0.008, 0, 0.008]}>
            <boxGeometry args={[0.006, 0.034, 0.006]} />
            <meshStandardMaterial
              color={buckleColor}
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>
        </group>

        {/* Small Black Wireless Mic Transmitter / Pocket Clip on Right Hip Pocket */}
        <group position={[0.186, 0.035, 0.032]}>
          <mesh castShadow>
            <boxGeometry args={[0.028, 0.075, 0.054]} />
            <meshStandardMaterial color="#121317" roughness={0.42} metalness={0.22} />
          </mesh>
          {/* Transmitter stub antenna */}
          <mesh position={[0.004, 0.052, -0.012]}>
            <cylinderGeometry args={[0.0025, 0.003, 0.04, 8]} />
            <meshStandardMaterial color="#18181b" roughness={0.4} />
          </mesh>
          {/* Subtle green active power LED */}
          <mesh position={[0.015, 0.022, 0.012]}>
            <sphereGeometry args={[0.0035, 8, 8]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={1.1}
            />
          </mesh>
        </group>

        {/* Spine -> Chest -> Neck -> Head Hierarchy */}
        <group ref={spineRef} position={[0, 0.105, 0]}>
          {/* Lower Tucked Shirt Abdomen */}
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.35, 0.22, 0.195]} />
            <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
          </mesh>

          {/* Upper Chest Group */}
          <group ref={chestRef} position={[0, 0.21, 0]}>
            {/* Crisp Off-White Button-Down Shirt Chest */}
            <mesh position={[0, 0.145, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.41, 0.31, 0.215]} />
              <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
            </mesh>
            {/* Soft Rounded Shoulder Caps */}
            <mesh position={[-0.205, 0.255, 0]} castShadow>
              <sphereGeometry args={[0.072, 14, 14]} />
              <meshStandardMaterial color={shirtColor} roughness={0.85} />
            </mesh>
            <mesh position={[0.205, 0.255, 0]} castShadow>
              <sphereGeometry args={[0.072, 14, 14]} />
              <meshStandardMaterial color={shirtColor} roughness={0.85} />
            </mesh>

            {/* Modeled Center Button Placket + 5 Shirt Buttons */}
            <mesh position={[0, 0.08, 0.11]}>
              <boxGeometry args={[0.036, 0.44, 0.008]} />
              <meshStandardMaterial color={shirtPlacketColor} roughness={0.86} />
            </mesh>
            {[0.21, 0.13, 0.05, -0.03, -0.11].map((by, idx) => (
              <mesh key={idx} position={[0, by, 0.116]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.006, 0.006, 0.004, 10]} />
                <meshStandardMaterial color="#d6d1c4" roughness={0.5} />
              </mesh>
            ))}

            {/* Subtle Left Chest Pocket */}
            <mesh position={[-0.105, 0.155, 0.109]}>
              <boxGeometry args={[0.078, 0.082, 0.006]} />
              <meshStandardMaterial color={shirtPlacketColor} roughness={0.88} />
            </mesh>

            {/* Modeled Spread Shirt Collar with Top Button Relaxed/Open */}
            <group position={[0, 0.295, 0.015]}>
              {/* Exposed warm-skin collarbone V opening */}
              <mesh position={[0, -0.024, 0.095]}>
                <boxGeometry args={[0.072, 0.068, 0.012]} />
                <meshStandardMaterial color={skinColor} roughness={0.65} />
              </mesh>
              {/* Back Collar Band */}
              <mesh position={[0, 0.018, -0.025]}>
                <cylinderGeometry args={[0.075, 0.08, 0.048, 16, 1, false, Math.PI * 0.25, Math.PI * 1.5]} />
                <meshStandardMaterial color={shirtColor} roughness={0.82} />
              </mesh>
              {/* Left & Right Spread Collar Flaps */}
              <mesh position={[-0.058, 0.002, 0.074]} rotation={[0.22, -0.35, 0.36]}>
                <boxGeometry args={[0.066, 0.048, 0.014]} />
                <meshStandardMaterial color={shirtColor} roughness={0.82} />
              </mesh>
              <mesh position={[0.058, 0.002, 0.074]} rotation={[0.22, 0.35, -0.36]}>
                <boxGeometry args={[0.066, 0.048, 0.014]} />
                <meshStandardMaterial color={shirtColor} roughness={0.82} />
              </mesh>
            </group>

            {/* Black Lavalier Clip-On Microphone on Upper-Middle Chest Placket + Curved Cable */}
            <group>
              {/* Clip base */}
              <mesh position={[0.016, 0.245, 0.118]}>
                <boxGeometry args={[0.018, 0.026, 0.014]} />
                <meshStandardMaterial color="#111216" roughness={0.4} metalness={0.35} />
              </mesh>
              {/* Foam mic head capsule */}
              <mesh position={[0.016, 0.264, 0.123]}>
                <sphereGeometry args={[0.012, 12, 12]} />
                <meshStandardMaterial color="#18181b" roughness={0.9} />
              </mesh>
              {/* Thin dark cable curving down into right waistband */}
              <mesh geometry={micCableGeometry}>
                <meshStandardMaterial color="#141418" roughness={0.6} />
              </mesh>
            </group>

            {/* Neck & Head Assembly */}
            <group ref={neckRef} position={[0, 0.315, 0]}>
              <mesh position={[0, 0.045, 0]} castShadow>
                <cylinderGeometry args={[0.054, 0.06, 0.11, 16]} />
                <meshStandardMaterial color={skinColor} roughness={0.65} metalness={0} />
              </mesh>

              {/* Sculpted Head (~1.75m top height) */}
              <group ref={headRef} position={[0, 0.195, 0.005]}>
                {/* Base Cranium & Jaw (realistic oval adult male proportions) */}
                <mesh scale={[0.92, 1.08, 0.96]} castShadow receiveShadow>
                  <sphereGeometry args={[0.122, 28, 28]} />
                  <meshStandardMaterial color={skinColor} roughness={0.65} metalness={0} />
                </mesh>

                {/* Ears */}
                <mesh position={[-0.114, -0.005, -0.005]} scale={[0.55, 1.15, 0.7]}>
                  <sphereGeometry args={[0.024, 12, 12]} />
                  <meshStandardMaterial color={skinShade} roughness={0.65} />
                </mesh>
                <mesh position={[0.114, -0.005, -0.005]} scale={[0.55, 1.15, 0.7]}>
                  <sphereGeometry args={[0.024, 12, 12]} />
                  <meshStandardMaterial color={skinShade} roughness={0.65} />
                </mesh>

                {/* Short, Neatly Cropped Black Hair with Tapered / Faded Sides */}
                <group>
                  {/* Main Top Cropped Hair Crown */}
                  <mesh position={[0, 0.048, -0.014]} scale={[0.95, 0.96, 1.01]} castShadow>
                    <sphereGeometry args={[0.124, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                    <meshStandardMaterial color={hairColor} roughness={0.82} />
                  </mesh>
                  {/* Textured Neatly Styled Front Hairline */}
                  <mesh position={[0, 0.108, 0.036]} rotation={[0.18, 0, 0]} castShadow>
                    <boxGeometry args={[0.165, 0.038, 0.095]} />
                    <meshStandardMaterial color={hairColor} roughness={0.82} />
                  </mesh>
                  {/* Closely Tapered / Faded Left & Right Sides */}
                  <mesh position={[-0.106, 0.035, -0.018]}>
                    <boxGeometry args={[0.024, 0.072, 0.098]} />
                    <meshStandardMaterial color={fadeHairColor} roughness={0.86} />
                  </mesh>
                  <mesh position={[0.106, 0.035, -0.018]}>
                    <boxGeometry args={[0.024, 0.072, 0.098]} />
                    <meshStandardMaterial color={fadeHairColor} roughness={0.86} />
                  </mesh>
                  {/* Tapered Back Hair */}
                  <mesh position={[0, 0.02, -0.088]}>
                    <boxGeometry args={[0.17, 0.11, 0.056]} />
                    <meshStandardMaterial color={fadeHairColor} roughness={0.86} />
                  </mesh>
                </group>

                {/* Neatly Trimmed Full Dark Beard & Mustache */}
                <group>
                  {/* Lower Chin & Jawline Wrap */}
                  <mesh position={[0, -0.056, 0.024]} scale={[0.93, 0.85, 0.96]}>
                    <sphereGeometry
                      args={[0.116, 22, 16, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55]}
                    />
                    <meshStandardMaterial color={beardColor} roughness={0.86} />
                  </mesh>
                  {/* Left & Right Cheek Beard Sideburns */}
                  <mesh position={[-0.092, -0.032, 0.032]} rotation={[0, 0.25, 0.14]}>
                    <boxGeometry args={[0.032, 0.078, 0.092]} />
                    <meshStandardMaterial color={beardColor} roughness={0.86} />
                  </mesh>
                  <mesh position={[0.092, -0.032, 0.032]} rotation={[0, -0.25, -0.14]}>
                    <boxGeometry args={[0.032, 0.078, 0.092]} />
                    <meshStandardMaterial color={beardColor} roughness={0.86} />
                  </mesh>
                  {/* Chin Beard Contour */}
                  <mesh position={[0, -0.098, 0.072]} scale={[1.15, 0.82, 0.85]}>
                    <sphereGeometry args={[0.048, 16, 14]} />
                    <meshStandardMaterial color={beardColor} roughness={0.86} />
                  </mesh>
                  {/* Neatly Trimmed Mustache */}
                  <mesh position={[0, -0.036, 0.116]} rotation={[0.08, 0, 0]}>
                    <boxGeometry args={[0.072, 0.017, 0.018]} />
                    <meshStandardMaterial color={beardColor} roughness={0.84} />
                  </mesh>
                  <mesh position={[-0.036, -0.045, 0.106]} rotation={[0, 0.35, -0.45]}>
                    <boxGeometry args={[0.024, 0.014, 0.016]} />
                    <meshStandardMaterial color={beardColor} roughness={0.84} />
                  </mesh>
                  <mesh position={[0.036, -0.045, 0.106]} rotation={[0, -0.35, 0.45]}>
                    <boxGeometry args={[0.024, 0.014, 0.016]} />
                    <meshStandardMaterial color={beardColor} roughness={0.84} />
                  </mesh>
                </group>

                {/* Expressive Eyes (Blinking) */}
                <group ref={leftEyeRef} position={[-0.042, 0.014, 0.108]}>
                  <mesh>
                    <sphereGeometry args={[0.015, 12, 12]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.25} />
                  </mesh>
                  <mesh position={[0, 0, 0.011]}>
                    <sphereGeometry args={[0.0085, 10, 10]} />
                    <meshStandardMaterial color="#1f1612" roughness={0.18} />
                  </mesh>
                </group>
                <group ref={rightEyeRef} position={[0.042, 0.014, 0.108]}>
                  <mesh>
                    <sphereGeometry args={[0.015, 12, 12]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.25} />
                  </mesh>
                  <mesh position={[0, 0, 0.011]}>
                    <sphereGeometry args={[0.0085, 10, 10]} />
                    <meshStandardMaterial color="#1f1612" roughness={0.18} />
                  </mesh>
                </group>

                {/* Articulated Dark Eyebrows */}
                <mesh ref={leftBrowRef} position={[-0.042, 0.042, 0.114]} rotation={[0, 0, 0.06]}>
                  <boxGeometry args={[0.038, 0.0095, 0.01]} />
                  <meshStandardMaterial color={hairColor} roughness={0.8} />
                </mesh>
                <mesh ref={rightBrowRef} position={[0.042, 0.042, 0.114]} rotation={[0, 0, -0.06]}>
                  <boxGeometry args={[0.038, 0.0095, 0.01]} />
                  <meshStandardMaterial color={hairColor} roughness={0.8} />
                </mesh>

                {/* Sculpted Nose */}
                <mesh position={[0, -0.008, 0.122]} rotation={[0.12, 0, 0]}>
                  <boxGeometry args={[0.022, 0.038, 0.026]} />
                  <meshStandardMaterial color={skinShade} roughness={0.62} />
                </mesh>

                {/* Warm Smiling Teaching Mouth (Animates with Web Speech API) */}
                <group position={[0, -0.056, 0.113]}>
                  {/* Subtle warm smile line */}
                  <mesh position={[0, 0.005, 0.001]}>
                    <boxGeometry args={[0.048, 0.008, 0.01]} />
                    <meshStandardMaterial color="#87483d" roughness={0.5} />
                  </mesh>
                  {/* Animated speaking aperture + warm teeth smile */}
                  <mesh ref={mouthOpenRef} position={[0, -0.003, 0.002]}>
                    <boxGeometry args={[0.042, 0.013, 0.012]} />
                    <meshStandardMaterial color="#f5f0e6" roughness={0.35} />
                  </mesh>
                </group>

                {/* Dark Rectangular Full-Rim Eyeglasses with Subtle Transparent Lenses */}
                <group position={[0, 0.014, 0.124]}>
                  {[-0.044, 0.044].map((gx, gIdx) => (
                    <group key={gIdx} position={[gx, 0, 0]}>
                      {/* Top rim */}
                      <mesh position={[0, 0.018, 0]}>
                        <boxGeometry args={[0.056, 0.0055, 0.007]} />
                        <meshStandardMaterial
                          color={glassesFrameColor}
                          roughness={0.22}
                          metalness={0.35}
                        />
                      </mesh>
                      {/* Bottom rim */}
                      <mesh position={[0, -0.018, 0]}>
                        <boxGeometry args={[0.056, 0.005, 0.007]} />
                        <meshStandardMaterial
                          color={glassesFrameColor}
                          roughness={0.22}
                          metalness={0.35}
                        />
                      </mesh>
                      {/* Left vertical rim */}
                      <mesh position={[-0.026, 0, 0]}>
                        <boxGeometry args={[0.0055, 0.038, 0.007]} />
                        <meshStandardMaterial
                          color={glassesFrameColor}
                          roughness={0.22}
                          metalness={0.35}
                        />
                      </mesh>
                      {/* Right vertical rim */}
                      <mesh position={[0.026, 0, 0]}>
                        <boxGeometry args={[0.0055, 0.038, 0.007]} />
                        <meshStandardMaterial
                          color={glassesFrameColor}
                          roughness={0.22}
                          metalness={0.35}
                        />
                      </mesh>
                      {/* Subtle Transparent Lens with Mild Specular Glint */}
                      <mesh position={[0, 0, -0.001]}>
                        <planeGeometry args={[0.047, 0.031]} />
                        <meshStandardMaterial
                          color="#e0f2fe"
                          transparent
                          opacity={0.18}
                          roughness={0.08}
                          metalness={0.25}
                        />
                      </mesh>
                    </group>
                  ))}
                  {/* Nose Bridge */}
                  <mesh position={[0, 0.006, 0]}>
                    <boxGeometry args={[0.034, 0.0055, 0.006]} />
                    <meshStandardMaterial
                      color={glassesFrameColor}
                      roughness={0.22}
                      metalness={0.35}
                    />
                  </mesh>
                  {/* Left & Right Temple Arms Extending to Ears */}
                  <mesh position={[-0.095, 0.006, -0.064]} rotation={[0, 0.24, 0]}>
                    <boxGeometry args={[0.005, 0.006, 0.13]} />
                    <meshStandardMaterial
                      color={glassesFrameColor}
                      roughness={0.24}
                      metalness={0.3}
                    />
                  </mesh>
                  <mesh position={[0.095, 0.006, -0.064]} rotation={[0, -0.24, 0]}>
                    <boxGeometry args={[0.005, 0.006, 0.13]} />
                    <meshStandardMaterial
                      color={glassesFrameColor}
                      roughness={0.24}
                      metalness={0.3}
                    />
                  </mesh>
                </group>
              </group>
            </group>

            {/* RIGHT ARM: Shoulder -> UpperArm -> Forearm -> Wrist -> Articulated Hand */}
            <group ref={rightShoulderRef} position={[0.245, 0.255, 0]}>
              <mesh position={[0, -0.145, 0]} castShadow>
                <cylinderGeometry args={[0.052, 0.045, 0.29, 14]} />
                <meshStandardMaterial color={shirtColor} roughness={0.85} />
              </mesh>
              <group ref={rightForearmRef} position={[0, -0.29, 0]}>
                <mesh position={[0, -0.125, 0]} castShadow>
                  <cylinderGeometry args={[0.044, 0.038, 0.25, 14]} />
                  <meshStandardMaterial color={shirtColor} roughness={0.85} />
                </mesh>
                {/* Fitted Shirt Cuff */}
                <mesh position={[0, -0.245, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.045, 14]} />
                  <meshStandardMaterial color={shirtPlacketColor} roughness={0.82} />
                </mesh>
                {/* Wrist & Articulated Hand */}
                <group ref={rightWristRef} position={[0, -0.285, 0]}>
                  {/* Palm */}
                  <mesh position={[0, -0.036, 0]} castShadow>
                    <boxGeometry args={[0.068, 0.078, 0.026]} />
                    <meshStandardMaterial color={skinColor} roughness={0.65} />
                  </mesh>
                  {/* Thumb */}
                  <mesh position={[-0.038, -0.028, 0.014]} rotation={[0.2, 0, 0.55]}>
                    <cylinderGeometry args={[0.0095, 0.008, 0.048, 8]} />
                    <meshStandardMaterial color={skinColor} roughness={0.65} />
                  </mesh>
                  {/* Extended Articulated Index Finger (for sharp board/student pointing) */}
                  <group ref={rightIndexFingerRef} position={[-0.02, -0.075, 0]}>
                    <mesh position={[0, -0.034, 0]}>
                      <cylinderGeometry args={[0.0085, 0.007, 0.068, 8]} />
                      <meshStandardMaterial color={skinColor} roughness={0.65} />
                    </mesh>
                  </group>
                  {/* Middle, Ring & Pinky Fingers (curl cleanly when pointing!) */}
                  <group ref={rightOtherFingersRef} position={[0.008, -0.074, 0]}>
                    <mesh position={[-0.01, -0.034, 0]}>
                      <cylinderGeometry args={[0.0085, 0.007, 0.068, 8]} />
                      <meshStandardMaterial color={skinColor} roughness={0.65} />
                    </mesh>
                    <mesh position={[0.008, -0.031, 0]}>
                      <cylinderGeometry args={[0.008, 0.0068, 0.062, 8]} />
                      <meshStandardMaterial color={skinColor} roughness={0.65} />
                    </mesh>
                    <mesh position={[0.024, -0.025, 0]}>
                      <cylinderGeometry args={[0.007, 0.006, 0.05, 8]} />
                      <meshStandardMaterial color={skinColor} roughness={0.65} />
                    </mesh>
                  </group>
                </group>
              </group>
            </group>

            {/* LEFT ARM: Shoulder -> UpperArm -> Forearm -> Watch & Wrist -> Articulated Hand */}
            <group ref={leftShoulderRef} position={[-0.245, 0.255, 0]}>
              <mesh position={[0, -0.145, 0]} castShadow>
                <cylinderGeometry args={[0.052, 0.045, 0.29, 14]} />
                <meshStandardMaterial color={shirtColor} roughness={0.85} />
              </mesh>
              <group ref={leftForearmRef} position={[0, -0.29, 0]}>
                <mesh position={[0, -0.125, 0]} castShadow>
                  <cylinderGeometry args={[0.044, 0.038, 0.25, 14]} />
                  <meshStandardMaterial color={shirtColor} roughness={0.85} />
                </mesh>
                {/* Fitted Shirt Cuff */}
                <mesh position={[0, -0.245, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.045, 14]} />
                  <meshStandardMaterial color={shirtPlacketColor} roughness={0.82} />
                </mesh>
                {/* Classic Wristwatch on Left Wrist */}
                <mesh position={[0, -0.275, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.016, 14]} />
                  <meshStandardMaterial color="#18181b" roughness={0.4} metalness={0.3} />
                </mesh>
                {/* Wrist & Articulated Hand */}
                <group ref={leftWristRef} position={[0, -0.285, 0]}>
                  <mesh position={[0, -0.036, 0]} castShadow>
                    <boxGeometry args={[0.068, 0.078, 0.026]} />
                    <meshStandardMaterial color={skinColor} roughness={0.65} />
                  </mesh>
                  <mesh position={[0.038, -0.028, 0.014]} rotation={[0.2, 0, -0.55]}>
                    <cylinderGeometry args={[0.0095, 0.008, 0.048, 8]} />
                    <meshStandardMaterial color={skinColor} roughness={0.65} />
                  </mesh>
                  {[-0.022, -0.007, 0.008, 0.022].map((fx, fIdx) => (
                    <mesh
                      key={fIdx}
                      position={[fx, -0.098, 0]}
                    >
                      <cylinderGeometry
                        args={[0.008, 0.0068, fIdx === 0 ? 0.052 : 0.064, 8]}
                      />
                      <meshStandardMaterial color={skinColor} roughness={0.65} />
                    </mesh>
                  ))}
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export function Professor3D() {
  const { glbAvailable, glbUrl } = useOptionalProfGLB("/models/professor.glb");

  return (
    /* Positioned cleanly on wooden stage (y = 0.36), forward of Smartboard (z = -2.05 vs -4.24) and left-of-center */
    <group position={[-2.65, 0.36, -2.05]}>
      {glbAvailable ? (
        <GLBErrorBoundary fallback={<ProceduralProfessor />}>
          <Suspense fallback={<ProceduralProfessor />}>
            <OptionalGLBProfessor url={glbUrl} />
          </Suspense>
        </GLBErrorBoundary>
      ) : (
        <ProceduralProfessor />
      )}
    </group>
  );
}
