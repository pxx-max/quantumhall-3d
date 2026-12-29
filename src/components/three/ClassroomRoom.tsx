"use client";

import React from "react";

export function ClassroomRoom() {
  return (
    <group>
      {/* Main Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1]} receiveShadow>
        <planeGeometry args={[18, 16]} />
        <meshStandardMaterial color="#1b2230" roughness={0.78} metalness={0.08} />
      </mesh>

      {/* Raised Wooden Podium / Lecture Stage */}
      <mesh position={[0, 0.18, -2.55]} receiveShadow castShadow>
        <boxGeometry args={[11.4, 0.36, 3.6]} />
        <meshStandardMaterial color="#5c3d28" roughness={0.62} metalness={0.05} />
      </mesh>
      {/* Stage Front Trim Glow */}
      <mesh position={[0, 0.04, -0.74]}>
        <boxGeometry args={[11.4, 0.05, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Wooden Professor Lectern / Podium */}
      <group position={[-2.05, 0.36, -1.75]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 1.12, 0.58]} />
          <meshStandardMaterial color="#6e472b" roughness={0.55} />
        </mesh>
        {/* Slanted top desk */}
        <mesh position={[0, 1.15, 0.02]} rotation={[0.16, 0, 0]} castShadow>
          <boxGeometry args={[1.04, 0.07, 0.68]} />
          <meshStandardMaterial color="#855635" roughness={0.48} />
        </mesh>
        {/* Accent amber emblem bar on podium front */}
        <mesh position={[0, 0.78, 0.3]}>
          <boxGeometry args={[0.56, 0.07, 0.02]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.8}
          />
        </mesh>
        {/* Laptop on lectern */}
        <group position={[0.08, 1.21, -0.02]} rotation={[0, 0.15, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.38, 0.02, 0.25]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.12, -0.12]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.38, 0.24, 0.015]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#38bdf8"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      </group>

      {/* Front Wall (Slate Academic Accent Wall) */}
      <mesh position={[0, 3.2, -4.35]} receiveShadow>
        <boxGeometry args={[16, 6.4, 0.25]} />
        <meshStandardMaterial color="#161f30" roughness={0.85} />
      </mesh>

      {/* Warm Acoustic Wood Slat Panels flanking the Smartboard */}
      {[-5.6, -4.9, -4.2, 4.2, 4.9, 5.6].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 2.7, -4.18]} castShadow>
          <boxGeometry args={[0.34, 4.4, 0.08]} />
          <meshStandardMaterial color="#7a5133" roughness={0.62} />
        </mesh>
      ))}

      {/* Side Walls */}
      <mesh position={[-7.8, 3.2, 1.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[13, 6.4, 0.2]} />
        <meshStandardMaterial color="#1b263b" roughness={0.82} />
      </mesh>
      <mesh position={[7.8, 3.2, 1.5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[13, 6.4, 0.2]} />
        <meshStandardMaterial color="#1b263b" roughness={0.82} />
      </mesh>

      {/* Warm Sunlit Side Windows on Left Wall */}
      {[-1.5, 1.8, 4.8].map((zPos, i) => (
        <group key={i} position={[-7.66, 3.1, zPos]}>
          <mesh>
            <boxGeometry args={[0.08, 2.5, 2.1]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
          <mesh position={[0.03, 0, 0]}>
            <planeGeometry args={[1.92, 2.3]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fde68a"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>
      ))}

      {/* Ceiling & Recessed LED Light Panels */}
      <mesh position={[0, 6.3, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 13]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      {[-3.2, 0, 3.2].map((xPos) =>
        [-2.2, 1.4, 4.8].map((zPos) => (
          <mesh key={`${xPos}-${zPos}`} position={[xPos, 6.24, zPos]}>
            <boxGeometry args={[1.6, 0.06, 0.55]} />
            <meshStandardMaterial
              color="#fffbeb"
              emissive="#fef3c7"
              emissiveIntensity={1.2}
            />
          </mesh>
        ))
      )}

      {/* Tiered Wooden Student Desks & Chairs (3 Rising Tiers) */}
      {[0, 1, 2].map((tier) => {
        const yBase = tier * 0.28;
        const zRow = 1.4 + tier * 2.15;
        return (
          <group key={tier}>
            {/* Tiered Floor Platform */}
            {tier > 0 && (
              <mesh position={[0, yBase / 2, zRow + 0.2]} receiveShadow>
                <boxGeometry args={[13.6, yBase, 2.1]} />
                <meshStandardMaterial color="#1f293d" roughness={0.8} />
              </mesh>
            )}

            {/* Left & Right Long Student Desk Banks */}
            {[-3.1, 3.1].map((bankX, bankIdx) => (
              <group key={bankIdx} position={[bankX, yBase, zRow]}>
                {/* Wooden Desk Tabletop */}
                <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
                  <boxGeometry args={[4.4, 0.07, 0.62]} />
                  <meshStandardMaterial color="#8c5e3c" roughness={0.55} />
                </mesh>
                {/* Desk Front Modesty Panel */}
                <mesh position={[0, 0.45, -0.28]}>
                  <boxGeometry args={[4.3, 0.58, 0.05]} />
                  <meshStandardMaterial color="#473325" roughness={0.7} />
                </mesh>
                {/* Desk Steel Legs */}
                {[-2.0, 0, 2.0].map((legX, lIdx) => (
                  <mesh key={lIdx} position={[legX, 0.39, 0.2]}>
                    <boxGeometry args={[0.06, 0.78, 0.06]} />
                    <meshStandardMaterial color="#334155" metalness={0.5} />
                  </mesh>
                ))}

                {/* 3 Student Chairs per Desk Bank */}
                {[-1.35, 0, 1.35].map((chairX, cIdx) => (
                  <group key={cIdx} position={[chairX, 0, 0.58]}>
                    {/* Seat */}
                    <mesh position={[0, 0.44, 0]} castShadow>
                      <boxGeometry args={[0.48, 0.06, 0.46]} />
                      <meshStandardMaterial color="#253652" roughness={0.75} />
                    </mesh>
                    {/* Backrest */}
                    <mesh position={[0, 0.74, 0.21]} castShadow>
                      <boxGeometry args={[0.46, 0.48, 0.06]} />
                      <meshStandardMaterial color="#1e2d47" roughness={0.75} />
                    </mesh>
                    {/* Pedestal leg */}
                    <mesh position={[0, 0.22, 0]}>
                      <cylinderGeometry args={[0.04, 0.05, 0.44, 10]} />
                      <meshStandardMaterial color="#334155" metalness={0.5} />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
}
