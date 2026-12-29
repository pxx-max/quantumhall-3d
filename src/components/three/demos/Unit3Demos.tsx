"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LabParameters } from "@/types/classroom";

interface DemoProps {
  labParams: LabParameters;
}

/** 1. Periodic Kronig-Penney potential wells + moving modulated Bloch wave */
export function KronigPenneyDemo({ labParams }: DemoProps) {
  const spheresRef = useRef<THREE.Group>(null);
  const barrierHeight = 0.2 + (labParams.barrierP / 10) * 0.55;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!spheresRef.current) return;
    spheresRef.current.children.forEach((child, idx) => {
      const x = -0.75 + (idx / 28) * 1.5;
      // Bloch wave: envelope cos(kx - wt) modulated by lattice-periodic u_k(x)
      const planeWave = Math.sin(x * 4.5 - t * 3.0);
      const periodicMod = 0.72 + 0.28 * Math.cos(x * 16.0);
      child.position.y = 0.36 + planeWave * periodicMod * 0.2;
    });
  });

  return (
    <group>
      {/* Periodic Potential Barriers */}
      {[-0.65, -0.325, 0, 0.325, 0.65].map((x, i) => (
        <mesh key={i} position={[x, barrierHeight / 2, 0]}>
          <boxGeometry args={[0.09, barrierHeight, 0.42]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#d97706"
            emissiveIntensity={0.75}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
      {/* Traveling Bloch Wave Beads */}
      <group ref={spheresRef}>
        {Array.from({ length: 29 }).map((_, idx) => {
          const x = -0.75 + (idx / 28) * 1.5;
          return (
            <mesh key={idx} position={[x, 0.36, 0]}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#38bdf8"
                emissiveIntensity={1.6}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** 2. E-k Brillouin Zone Band Curvature & Effective Mass (+m* electron vs -m* hole) */
export function EkEffectiveMassDemo() {
  const electronRef = useRef<THREE.Mesh>(null);
  const holeRef = useRef<THREE.Mesh>(null);

  const curvePts = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const k = -Math.PI + (i / 40) * 2 * Math.PI;
      const x = (k / Math.PI) * 0.72;
      const y = 0.14 + 0.52 * (0.5 * (1 - Math.cos(k)));
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (electronRef.current) {
      const k = Math.sin(t * 2.2) * 0.65;
      electronRef.current.position.set(
        (k / Math.PI) * 0.72,
        0.14 + 0.52 * (0.5 * (1 - Math.cos(k))),
        0.04
      );
    }
    if (holeRef.current) {
      const k = Math.PI - 0.35 + Math.sin(t * 2.0) * 0.25;
      holeRef.current.position.set(
        (k / Math.PI) * 0.72,
        0.14 + 0.52 * (0.5 * (1 - Math.cos(k))),
        0.04
      );
    }
  });

  return (
    <group>
      {/* Zone Boundary Pillars */}
      {[-0.72, 0.72].map((x, idx) => (
        <mesh key={idx} position={[x, 0.42, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.68, 8]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
      {/* E-k Ribbon Beads */}
      {curvePts.map((pt, i) => (
        <mesh key={i} position={[pt.x, pt.y, 0]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}
      {/* +m* Electron at valley */}
      <mesh ref={electronRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={1.8}
        />
      </mesh>
      {/* -m* Hole near zone boundary */}
      <mesh ref={holeRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color="#fb923c"
          emissive="#f97316"
          emissiveIntensity={1.8}
        />
      </mesh>
    </group>
  );
}

/** 3. Larmor Precession Cone (ω_L = eB / 2m_e) */
export function LarmorPrecessionDemo({ labParams }: DemoProps) {
  const dipolePivotRef = useRef<THREE.Group>(null);
  const speed = 1.2 + labParams.magneticFieldB * 1.65;

  useFrame((_, delta) => {
    if (dipolePivotRef.current) {
      dipolePivotRef.current.rotation.y += delta * speed;
    }
  });

  return (
    <group position={[0, 0.08, 0]}>
      {/* Vertical External B-Field Axis */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.72, 12]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
        />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <coneGeometry args={[0.055, 0.13, 12]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Translucent Precession Cone */}
      <mesh position={[0, 0.34, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.36, 0.62, 28, 1, true]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={0.55}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Top Precession Orbit Ring */}
      <mesh position={[0, 0.65, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.01, 10, 36]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Precessing Magnetic Moment Vector μ */}
      <group ref={dipolePivotRef}>
        <group rotation={[0, 0, -0.52]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 0.7, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={1.6}
            />
          </mesh>
          <mesh position={[0, 0.73, 0]}>
            <coneGeometry args={[0.06, 0.14, 12]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#f59e0b"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** 4. Ferromagnetic Weiss Domain Alignment */
export function FerroDomainsDemo({ labParams }: DemoProps) {
  const groupRef = useRef<THREE.Group>(null);
  const alignFactor = Math.min(1, Math.max(0, (labParams.magneticFieldB - 0.3) / 3.8));

  const spins = useMemo(() => {
    const items: { pos: [number, number, number]; randomAngle: number }[] = [];
    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = 0; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          const domainSeed = (ix + 2) * 1.7 + (iz + 2) * 0.9 + iy * 2.1;
          items.push({
            pos: [ix * 0.34, 0.22 + iy * 0.34, iz * 0.3],
            randomAngle: Math.sin(domainSeed) * 2.3,
          });
        }
      }
    }
    return items;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, idx) => {
      const targetAngle =
        spins[idx].randomAngle * (1 - alignFactor) +
        Math.sin(t * 2 + idx) * 0.05 * (1 - alignFactor);
      child.rotation.z = THREE.MathUtils.lerp(child.rotation.z, targetAngle, 0.1);
    });
  });

  return (
    <group ref={groupRef}>
      {spins.map((s, idx) => (
        <group key={idx} position={s.pos}>
          <mesh>
            <cylinderGeometry args={[0.018, 0.018, 0.18, 10]} />
            <meshStandardMaterial
              color={alignFactor > 0.65 ? "#38bdf8" : "#f59e0b"}
              emissive={alignFactor > 0.65 ? "#0ea5e9" : "#d97706"}
              emissiveIntensity={1.3}
            />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <coneGeometry args={[0.045, 0.08, 10]} />
            <meshStandardMaterial
              color={alignFactor > 0.65 ? "#7dd3fc" : "#fbbf24"}
              emissive={alignFactor > 0.65 ? "#38bdf8" : "#f59e0b"}
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** 5. BCS Cooper Pair & Positive Ion-Core Lattice Distortion */
export function CooperPairsDemo() {
  const ionsRef = useRef<THREE.Group>(null);
  const e1Ref = useRef<THREE.Mesh>(null);
  const e2Ref = useRef<THREE.Mesh>(null);

  const baseIons = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -1; iz <= 1; iz += 2) {
        list.push([ix * 0.3, 0.35, iz * 0.24]);
      }
    }
    return list;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const xLead = ((t * 0.55) % 1.6) - 0.8;
    const xTrail = xLead - 0.38;

    if (e1Ref.current) e1Ref.current.position.set(xLead, 0.35, 0);
    if (e2Ref.current) e2Ref.current.position.set(xTrail, 0.35, 0);

    if (ionsRef.current) {
      ionsRef.current.children.forEach((ion, idx) => {
        const [bx, by, bz] = baseIons[idx];
        const dist = Math.abs(bx - (xLead - 0.16));
        const pull = Math.exp(-dist * dist * 10) * 0.1;
        ion.position.set(bx, by, bz - Math.sign(bz) * pull);
      });
    }
  });

  return (
    <group>
      {/* Positive Lattice Ions pulled inward by passing electron */}
      <group ref={ionsRef}>
        {baseIons.map((p, idx) => (
          <mesh key={idx} position={p}>
            <sphereGeometry args={[0.06, 14, 14]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#b45309"
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}
      </group>
      {/* Lead Electron (k↑) */}
      <mesh ref={e1Ref}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={2.0}
        />
      </mesh>
      {/* Trailing Paired Electron (-k↓) */}
      <mesh ref={e2Ref}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={2.0}
        />
      </mesh>
    </group>
  );
}

/** 6. Meissner Effect Magnetic Flux Expulsion (B = 0 below T_c) */
export function MeissnerEffectDemo({ labParams }: DemoProps) {
  const discRef = useRef<THREE.Mesh>(null);
  const superconducting = labParams.superconductorTempRatio < 1.0;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (discRef.current) {
      discRef.current.position.y = superconducting
        ? 0.42 + Math.sin(t * 2.8) * 0.04
        : 0.24;
    }
  });

  const fluxLines = [-0.42, -0.22, 0.22, 0.42];

  return (
    <group>
      {/* Superconducting Disc */}
      <mesh ref={discRef} position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.1, 24]} />
        <meshStandardMaterial
          color={superconducting ? "#22d3ee" : "#64748b"}
          emissive={superconducting ? "#06b6d4" : "#1e293b"}
          emissiveIntensity={superconducting ? 1.4 : 0.2}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* Flux Lines: Expelled smoothly around disc when T < Tc, straight through when T > Tc */}
      {fluxLines.map((xBase, idx) => (
        <group key={idx}>
          {Array.from({ length: 13 }).map((_, j) => {
            const y = 0.04 + (j / 12) * 0.78;
            const dy = y - 0.42;
            const push =
              superconducting
                ? Math.sign(xBase) * Math.exp(-dy * dy * 14) * 0.24
                : 0;
            return (
              <mesh key={j} position={[xBase + push, y, 0]}>
                <sphereGeometry args={[0.018, 8, 8]} />
                <meshStandardMaterial
                  color={superconducting ? "#34d399" : "#f87171"}
                  emissive={superconducting ? "#10b981" : "#ef4444"}
                  emissiveIntensity={1.5}
                />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
}
