"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LabParameters } from "@/types/classroom";

interface DemoProps {
  labParams: LabParameters;
}

/** 7. 4-Level Laser Energy Diagram with Animated Photon Pumping & Stimulated Emission */
export function LaserLevelsDemo({ labParams }: DemoProps) {
  const pumpPhotonRef = useRef<THREE.Mesh>(null);
  const stim1Ref = useRef<THREE.Mesh>(null);
  const stim2Ref = useRef<THREE.Mesh>(null);
  const speed = 1.1 + labParams.laserPumpRate * 2.0;

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    if (pumpPhotonRef.current) {
      const p = (t * 0.6) % 1;
      pumpPhotonRef.current.position.set(-0.4, 0.1 + p * 0.64, 0);
    }
    if (stim1Ref.current && stim2Ref.current) {
      const s = (t * 0.75) % 1;
      stim1Ref.current.position.set(-0.6 + s * 1.25, 0.56, 0.08);
      stim2Ref.current.position.set(-0.6 + s * 1.25, 0.52, -0.08);
    }
  });

  const levels = [
    { y: 0.1, color: "#64748b" }, // E0 ground
    { y: 0.3, color: "#38bdf8" }, // E1 lower laser
    { y: 0.56, color: "#34d399" }, // E2 metastable upper
    { y: 0.76, color: "#f59e0b" }, // E3 pump band
  ];

  return (
    <group>
      {levels.map((lv, idx) => (
        <mesh key={idx} position={[0, lv.y, 0]}>
          <boxGeometry args={[1.2, 0.025, 0.38]} />
          <meshStandardMaterial
            color={lv.color}
            emissive={lv.color}
            emissiveIntensity={idx === 2 ? 1.3 : 0.7}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
      {/* Metastable accumulated atoms on E2 */}
      {[-0.25, 0, 0.25].map((x, i) => (
        <mesh key={i} position={[x, 0.61, 0]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
      {/* Rising Pump Photon */}
      <mesh ref={pumpPhotonRef}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={2.2}
        />
      </mesh>
      {/* Coherent Clone Stimulated Photons */}
      <mesh ref={stim1Ref}>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshStandardMaterial
          color="#f43f5e"
          emissive="#f43f5e"
          emissiveIntensity={2.4}
        />
      </mesh>
      <mesh ref={stim2Ref}>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshStandardMaterial
          color="#f43f5e"
          emissive="#f43f5e"
          emissiveIntensity={2.4}
        />
      </mesh>
    </group>
  );
}

/** 8. Optical Resonating Cavity (HR Mirror R1, Gain Medium, Output Coupler R2, Coherent Beam) */
export function OpticalCavityDemo({ labParams }: DemoProps) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const halfLen = 0.34 + (labParams.cavityLengthCm / 100) * 0.34;
  const outputIntensity = 1.1 + (1 - labParams.reflectivityR2) * 3.5;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const bounce = Math.sin(t * 5.2) * (halfLen - 0.08);
      pulseRef.current.position.set(bounce, 0.42, 0);
    }
  });

  return (
    <group>
      {/* Active Gain Rod */}
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, halfLen * 1.25, 20]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.65}
          transparent
          opacity={0.35}
        />
      </mesh>
      {/* HR Mirror R1 (Left) */}
      <mesh position={[-halfLen, 0.42, 0]}>
        <boxGeometry args={[0.05, 0.46, 0.42]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.12} />
      </mesh>
      {/* Output Coupler Mirror R2 (Right) */}
      <mesh position={[halfLen, 0.42, 0]}>
        <boxGeometry args={[0.04, 0.46, 0.42]} />
        <meshStandardMaterial
          color="#38bdf8"
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={Math.max(0.35, labParams.reflectivityR2 * 0.85)}
        />
      </mesh>
      {/* Intracavity Coherent Laser Beam */}
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, halfLen * 2, 12]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive="#f43f5e"
          emissiveIntensity={2.5}
        />
      </mesh>
      {/* Exiting Laser Output Beam */}
      <mesh position={[halfLen + 0.28, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 0.56, 12]} />
        <meshStandardMaterial
          color="#fda4af"
          emissive="#f43f5e"
          emissiveIntensity={outputIntensity}
        />
      </mesh>
      {/* Bouncing Photon Packet */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshStandardMaterial
          color="#fff1f2"
          emissive="#f43f5e"
          emissiveIntensity={3.0}
        />
      </mesh>
    </group>
  );
}

/** 9. CO₂ Molecular Vibrational Modes (Asymmetric, Symmetric & Bending) */
export function MolecularModesDemo() {
  const cRef = useRef<THREE.Mesh>(null);
  const oLeftRef = useRef<THREE.Mesh>(null);
  const oRightRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mode = Math.floor(t / 3.5) % 3;
    const osc = Math.sin(t * 7.0);

    if (!cRef.current || !oLeftRef.current || !oRightRef.current) return;

    if (mode === 0) {
      // Asymmetric stretch (001) -> 10.6 μm upper level
      cRef.current.position.set(osc * 0.11, 0.44, 0);
      oLeftRef.current.position.set(-0.42 - osc * 0.07, 0.44, 0);
      oRightRef.current.position.set(0.42 - osc * 0.07, 0.44, 0);
    } else if (mode === 1) {
      // Symmetric stretch (100)
      cRef.current.position.set(0, 0.44, 0);
      oLeftRef.current.position.set(-0.42 - osc * 0.11, 0.44, 0);
      oRightRef.current.position.set(0.42 + osc * 0.11, 0.44, 0);
    } else {
      // Bending mode (020) -> 9.6 μm lower level
      cRef.current.position.set(0, 0.44 + osc * 0.1, 0);
      oLeftRef.current.position.set(-0.42, 0.44 - osc * 0.08, 0);
      oRightRef.current.position.set(0.42, 0.44 - osc * 0.08, 0);
    }
  });

  return (
    <group>
      {/* Central Carbon */}
      <mesh ref={cRef} position={[0, 0.44, 0]}>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={1.1}
        />
      </mesh>
      {/* Left Oxygen */}
      <mesh ref={oLeftRef} position={[-0.42, 0.44, 0]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshStandardMaterial
          color="#f43f5e"
          emissive="#e11d48"
          emissiveIntensity={1.2}
        />
      </mesh>
      {/* Right Oxygen */}
      <mesh ref={oRightRef} position={[0.42, 0.44, 0]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshStandardMaterial
          color="#f43f5e"
          emissive="#e11d48"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

/** 10. Dielectric Polarization in a Parallel-Plate Capacitor */
export function DielectricCapacitorDemo({ labParams }: DemoProps) {
  const dipolesRef = useRef<THREE.Group>(null);
  const align = Math.min(1, labParams.magneticFieldB / 3.0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!dipolesRef.current) return;
    dipolesRef.current.children.forEach((d, idx) => {
      const wobble = Math.sin(t * 2.5 + idx) * 0.2 * (1 - align * 0.7);
      d.rotation.z = wobble;
    });
  });

  return (
    <group>
      {/* Left Positive Plate (+) */}
      <mesh position={[-0.64, 0.42, 0]}>
        <boxGeometry args={[0.05, 0.64, 0.56]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={1.1}
        />
      </mesh>
      {/* Right Negative Plate (-) */}
      <mesh position={[0.64, 0.42, 0]}>
        <boxGeometry args={[0.05, 0.64, 0.56]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Aligned Molecular Dipoles */}
      <group ref={dipolesRef}>
        {[-0.28, 0.28].map((x) =>
          [0.24, 0.58].map((y) =>
            [-0.14, 0.14].map((z) => (
              <group key={`${x}-${y}-${z}`} position={[x, y, z]}>
                {/* Negative lobe facing + plate */}
                <mesh position={[-0.06, 0, 0]}>
                  <sphereGeometry args={[0.048, 12, 12]} />
                  <meshStandardMaterial
                    color="#38bdf8"
                    emissive="#38bdf8"
                    emissiveIntensity={1.3}
                  />
                </mesh>
                {/* Positive lobe facing - plate */}
                <mesh position={[0.06, 0, 0]}>
                  <sphereGeometry args={[0.048, 12, 12]} />
                  <meshStandardMaterial
                    color="#fbbf24"
                    emissive="#f59e0b"
                    emissiveIntensity={1.3}
                  />
                </mesh>
              </group>
            ))
          )
        )}
      </group>
    </group>
  );
}

/** 11. BaTiO₃ Perovskite Unit Cell Phase Shift across T_c = 120°C */
export function BaTiO3CellDemo({ labParams }: DemoProps) {
  const tiRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Group>(null);
  const isFerro = labParams.batio3TempC < 120;
  const tiShift = isFerro
    ? Math.sqrt(Math.max(0, (120 - labParams.batio3TempC) / 220)) * 0.12
    : 0;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cageRef.current) {
      cageRef.current.rotation.y = t * 0.35;
      cageRef.current.scale.y = THREE.MathUtils.lerp(
        cageRef.current.scale.y,
        isFerro ? 1.14 : 1.0,
        0.1
      );
    }
    if (tiRef.current) {
      tiRef.current.position.y = THREE.MathUtils.lerp(
        tiRef.current.position.y,
        tiShift,
        0.12
      );
    }
  });

  const corners: [number, number, number][] = [
    [-0.28, -0.28, -0.28],
    [0.28, -0.28, -0.28],
    [-0.28, 0.28, -0.28],
    [0.28, 0.28, -0.28],
    [-0.28, -0.28, 0.28],
    [0.28, -0.28, 0.28],
    [-0.28, 0.28, 0.28],
    [0.28, 0.28, 0.28],
  ];

  const oxygens: [number, number, number][] = [
    [0.28, 0, 0],
    [-0.28, 0, 0],
    [0, 0.28, 0],
    [0, -0.28, 0],
    [0, 0, 0.28],
    [0, 0, -0.28],
  ];

  return (
    <group ref={cageRef} position={[0, 0.44, 0]}>
      {/* Wireframe Unit Cell Outline */}
      <mesh>
        <boxGeometry args={[0.56, 0.56, 0.56]} />
        <meshStandardMaterial
          color="#38bdf8"
          wireframe
          emissive="#0ea5e9"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* 8 Corner Ba2+ Ions */}
      {corners.map((c, idx) => (
        <mesh key={idx} position={c}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
      {/* 6 Face-Centered O2- Ions */}
      {oxygens.map((o, idx) => (
        <mesh key={idx} position={o}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshStandardMaterial
            color="#f43f5e"
            emissive="#e11d48"
            emissiveIntensity={1.0}
          />
        </mesh>
      ))}
      {/* Central Ti4+ Ion (Shifts Off-Center below 120°C!) */}
      <mesh ref={tiRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          color={isFerro ? "#fbbf24" : "#cbd5e1"}
          emissive={isFerro ? "#f59e0b" : "#64748b"}
          emissiveIntensity={isFerro ? 2.1 : 0.8}
        />
      </mesh>
    </group>
  );
}

/** 12. Second Harmonic Generation (1064 nm IR -> 532 nm Green Laser via KTP Crystal) */
export function ShgCrystalDemo() {
  const irRef = useRef<THREE.Group>(null);
  const greenRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (irRef.current) {
      irRef.current.children.forEach((bead, idx) => {
        const x = -0.82 + (idx / 16) * 0.68;
        bead.position.y = 0.42 + Math.sin(x * 9 - t * 5.0) * 0.14;
      });
    }
    if (greenRef.current) {
      greenRef.current.children.forEach((bead, idx) => {
        const x = 0.14 + (idx / 22) * 0.7;
        // Double frequency (2ω) & half wavelength!
        bead.position.y = 0.42 + Math.sin(x * 18 - t * 10.0) * 0.12;
      });
    }
  });

  return (
    <group>
      {/* Non-centrosymmetric χ^(2) KTP Crystal */}
      <mesh position={[0, 0.42, 0]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.28, 0.42, 0.32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={0.8}
          transparent
          opacity={0.45}
        />
      </mesh>
      {/* Input 1064 nm IR Wave (Red/Amber glow) */}
      <group ref={irRef}>
        {Array.from({ length: 17 }).map((_, idx) => {
          const x = -0.82 + (idx / 16) * 0.68;
          return (
            <mesh key={idx} position={[x, 0.42, 0]}>
              <sphereGeometry args={[0.024, 10, 10]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={1.9}
              />
            </mesh>
          );
        })}
      </group>
      {/* Output 532 nm Green Doubled Wave */}
      <group ref={greenRef}>
        {Array.from({ length: 23 }).map((_, idx) => {
          const x = 0.14 + (idx / 22) * 0.7;
          return (
            <mesh key={idx} position={[x, 0.42, 0]}>
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshStandardMaterial
                color="#22c55e"
                emissive="#16a34a"
                emissiveIntensity={2.5}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
