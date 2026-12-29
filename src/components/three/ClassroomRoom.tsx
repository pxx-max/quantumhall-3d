"use client";

import React, { useEffect, useMemo } from "react";
import {
  createBrushedMetalTextures,
  createWallPlasterTexture,
  createWoodTextures,
} from "./proceduralTextures";

export function ClassroomRoom() {
  const textures = useMemo(() => {
    const oak = createWoodTextures({
      baseHex: "#a8794e",
      grainHex: "#7b522f",
      highlightHex: "#c59668",
      repeatX: 3,
      repeatY: 2,
      planks: 6,
    });
    const walnut = createWoodTextures({
      baseHex: "#875938",
      grainHex: "#5d391f",
      highlightHex: "#a37048",
      repeatX: 1,
      repeatY: 3,
      planks: 4,
    });
    const stageWood = createWoodTextures({
      baseHex: "#8f623c",
      grainHex: "#654022",
      highlightHex: "#ad7c52",
      repeatX: 6,
      repeatY: 2,
      planks: 8,
    });
    const metal = createBrushedMetalTextures();
    const frontWallTex = createWallPlasterTexture("#49566b");
    const sideWallTex = createWallPlasterTexture("#56647a");

    return { oak, walnut, stageWood, metal, frontWallTex, sideWallTex };
  }, []);

  useEffect(() => {
    return () => {
      textures.oak?.map.dispose();
      textures.oak?.bumpMap.dispose();
      textures.oak?.roughnessMap.dispose();
      textures.walnut?.map.dispose();
      textures.walnut?.bumpMap.dispose();
      textures.walnut?.roughnessMap.dispose();
      textures.stageWood?.map.dispose();
      textures.stageWood?.bumpMap.dispose();
      textures.stageWood?.roughnessMap.dispose();
      textures.metal?.map.dispose();
      textures.metal?.bumpMap.dispose();
      textures.metal?.roughnessMap.dispose();
      textures.frontWallTex?.dispose();
      textures.sideWallTex?.dispose();
    };
  }, [textures]);

  return (
    <group>
      {/* Main Classroom Floor (Warm Architectural Slate Tile) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.5]} receiveShadow>
        <planeGeometry args={[17, 16]} />
        <meshStandardMaterial color="#384354" roughness={0.72} metalness={0.08} />
      </mesh>

      {/* Raised Wooden Lecture Stage with Procedural Wood Grain */}
      <mesh position={[0, 0.18, -2.55]} receiveShadow castShadow>
        <boxGeometry args={[12.2, 0.36, 3.85]} />
        <meshStandardMaterial
          color="#b58357"
          map={textures.stageWood?.map ?? null}
          bumpMap={textures.stageWood?.bumpMap ?? null}
          bumpScale={0.015}
          roughnessMap={textures.stageWood?.roughnessMap ?? null}
          roughness={0.62}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle Stage Step Riser on Front Edge */}
      <mesh position={[0, 0.09, -0.45]} receiveShadow castShadow>
        <boxGeometry args={[12.2, 0.18, 0.38]} />
        <meshStandardMaterial
          color="#966841"
          map={textures.stageWood?.map ?? null}
          roughness={0.65}
        />
      </mesh>
      {/* Subtle LED Edge Accent Along Stage Riser */}
      <mesh position={[0, 0.18, -0.63]}>
        <boxGeometry args={[12.16, 0.025, 0.02]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#38bdf8"
          emissiveIntensity={0.85}
        />
      </mesh>
      <mesh position={[0, 0.02, -0.25]}>
        <boxGeometry args={[12.16, 0.022, 0.02]} />
        <meshStandardMaterial
          color="#fde68a"
          emissive="#f59e0b"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Wooden Professor Lectern / Podium (Positioned cleanly left-of-center & forward of Smartboard) */}
      <group position={[-2.65, 0.36, -1.36]}>
        {/* Podium Plinth Base */}
        <mesh position={[0, 0.04, 0]} receiveShadow castShadow>
          <boxGeometry args={[1.04, 0.08, 0.68]} />
          <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.4} />
        </mesh>
        {/* Main Wood Body */}
        <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 1.04, 0.56]} />
          <meshStandardMaterial
            color="#9e6d44"
            map={textures.walnut?.map ?? null}
            bumpMap={textures.walnut?.bumpMap ?? null}
            bumpScale={0.014}
            roughness={0.54}
          />
        </mesh>
        {/* Front Vertical Brushed Aluminum Trim */}
        <mesh position={[-0.44, 0.58, 0.285]}>
          <boxGeometry args={[0.04, 1.02, 0.018]} />
          <meshStandardMaterial
            color="#cbd5e1"
            map={textures.metal?.map ?? null}
            metalness={0.78}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0.44, 0.58, 0.285]}>
          <boxGeometry args={[0.04, 1.02, 0.018]} />
          <meshStandardMaterial
            color="#cbd5e1"
            map={textures.metal?.map ?? null}
            metalness={0.78}
            roughness={0.28}
          />
        </mesh>
        {/* Slanted Reading Desk Top */}
        <mesh position={[0, 1.13, 0.01]} rotation={[-0.14, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.06, 0.07, 0.68]} />
          <meshStandardMaterial
            color="#b58357"
            map={textures.oak?.map ?? null}
            bumpMap={textures.oak?.bumpMap ?? null}
            bumpScale={0.012}
            roughness={0.48}
          />
        </mesh>
        {/* Accent Amber PES Emblem Bar Facing Students */}
        <mesh position={[0, 0.78, 0.29]}>
          <boxGeometry args={[0.56, 0.065, 0.018]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>

        {/* Podium Laptop — Rotated 180° around Y so glowing screen faces TOWARD Professor (-Z) and brushed metallic back lid faces students (+Z)! */}
        <group position={[0.04, 1.18, 0.02]} rotation={[0, Math.PI - 0.14, 0]}>
          {/* Keyboard Base */}
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.38, 0.018, 0.25]} />
            <meshStandardMaterial
              color="#cbd5e1"
              map={textures.metal?.map ?? null}
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
          {/* Keyboard Deck */}
          <mesh position={[0, 0.011, 0.01]}>
            <boxGeometry args={[0.32, 0.004, 0.14]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>
          {/* Hinged Display Assembly — Tilts back toward +Z (students), screen faces -Z (professor) */}
          <group position={[0, 0.01, -0.12]} rotation={[-0.24, 0, 0]}>
            {/* Brushed Aluminum Metallic Outer Lid (Faces Students / Camera) */}
            <mesh position={[0, 0.125, -0.008]} castShadow>
              <boxGeometry args={[0.38, 0.245, 0.012]} />
              <meshStandardMaterial
                color="#d8e1ec"
                map={textures.metal?.map ?? null}
                bumpMap={textures.metal?.bumpMap ?? null}
                bumpScale={0.004}
                metalness={0.85}
                roughness={0.24}
              />
            </mesh>
            {/* Subtle Metallic Back-Lid Emblem Facing Students */}
            <mesh position={[0, 0.125, -0.015]}>
              <circleGeometry args={[0.022, 18]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#38bdf8"
                emissiveIntensity={0.65}
              />
            </mesh>
            {/* Glowing Lecture-Notes Screen (Faces Toward Professor!) */}
            <mesh position={[0, 0.125, 0.001]}>
              <planeGeometry args={[0.35, 0.215]} />
              <meshStandardMaterial
                color="#0f172a"
                emissive="#38bdf8"
                emissiveIntensity={0.55}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Front Architectural Lecture Wall (Warm Slate Grey) */}
      <mesh position={[0, 3.25, -4.44]} receiveShadow>
        <boxGeometry args={[16.2, 6.5, 0.24]} />
        <meshStandardMaterial
          color="#556378"
          map={textures.frontWallTex ?? null}
          roughness={0.82}
        />
      </mesh>
      {/* Front Wall Baseboard Molding */}
      <mesh position={[0, 0.45, -4.3]}>
        <boxGeometry args={[16.0, 0.18, 0.06]} />
        <meshStandardMaterial color="#334155" roughness={0.65} />
      </mesh>

      {/* Warm Acoustic Wood Slat Panels Flanking the Smartboard */}
      {[-5.95, -5.3, -4.65, -4.0, 4.35, 5.0, 5.65, 6.3].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 2.85, -4.27]} castShadow receiveShadow>
          <boxGeometry args={[0.34, 4.65, 0.08]} />
          <meshStandardMaterial
            color="#a67449"
            map={textures.walnut?.map ?? null}
            bumpMap={textures.walnut?.bumpMap ?? null}
            bumpScale={0.015}
            roughness={0.58}
          />
        </mesh>
      ))}

      {/* Left, Right & Back Architectural Walls (Enclosed Room, Warm Bright Slate Grey) */}
      <mesh position={[-7.9, 3.25, 2.0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[13.2, 6.5, 0.2]} />
        <meshStandardMaterial
          color="#5f6e84"
          map={textures.sideWallTex ?? null}
          roughness={0.82}
        />
      </mesh>
      <mesh position={[7.9, 3.25, 2.0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[13.2, 6.5, 0.2]} />
        <meshStandardMaterial
          color="#5f6e84"
          map={textures.sideWallTex ?? null}
          roughness={0.82}
        />
      </mesh>
      <mesh position={[0, 3.25, 8.6]} receiveShadow>
        <boxGeometry args={[16.2, 6.5, 0.2]} />
        <meshStandardMaterial
          color="#56657a"
          map={textures.sideWallTex ?? null}
          roughness={0.84}
        />
      </mesh>

      {/* Side Baseboard Moldings */}
      <mesh position={[-7.76, 0.09, 2.0]}>
        <boxGeometry args={[0.06, 0.18, 13.0]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      <mesh position={[7.76, 0.09, 2.0]}>
        <boxGeometry args={[0.06, 0.18, 13.0]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>

      {/* Sunlit Architectural Windows on Left Wall (Cool Daylight Fill Source) */}
      {[-1.5, 1.8, 5.0].map((zPos, i) => (
        <group key={i} position={[-7.76, 3.25, zPos]}>
          {/* Brushed Aluminum Window Frame */}
          <mesh>
            <boxGeometry args={[0.1, 2.65, 2.2]} />
            <meshStandardMaterial
              color="#94a3b8"
              map={textures.metal?.map ?? null}
              metalness={0.65}
              roughness={0.35}
            />
          </mesh>
          {/* Bright Daylight Glass Pane */}
          <mesh position={[0.04, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[1.98, 2.42]} />
            <meshStandardMaterial
              color="#f0f9ff"
              emissive="#e0f2fe"
              emissiveIntensity={0.85}
            />
          </mesh>
          {/* Mullion Divider */}
          <mesh position={[0.055, 0, 0]}>
            <boxGeometry args={[0.03, 2.45, 0.06]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Brighter Architectural Ceiling & Recessed Warm LED Light Strips */}
      <mesh position={[0, 6.4, 2.0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16.2, 13.4]} />
        <meshStandardMaterial color="#64748b" roughness={0.88} />
      </mesh>
      {[-3.4, 0, 3.4].map((xPos) =>
        [-2.3, 1.2, 4.7].map((zPos) => (
          <group key={`${xPos}-${zPos}`} position={[xPos, 6.35, zPos]}>
            {/* Recessed Fixture Trim */}
            <mesh>
              <boxGeometry args={[2.1, 0.05, 0.68]} />
              <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* Soft Warm Emissive Diffuser */}
            <mesh position={[0, -0.028, 0]}>
              <boxGeometry args={[1.96, 0.015, 0.56]} />
              <meshStandardMaterial
                color="#fffbeb"
                emissive="#fff6e0"
                emissiveIntensity={0.95}
              />
            </mesh>
          </group>
        ))
      )}

      {/* Tiered Wooden Student Desks & Refined Ergonomic Chairs (3 Rising Tiers) */}
      {[0, 1, 2].map((tier) => {
        const yBase = tier * 0.28;
        const zRow = 1.65 + tier * 2.15;
        return (
          <group key={tier}>
            {/* Tiered Platform */}
            {tier > 0 && (
              <mesh position={[0, yBase / 2, zRow + 0.25]} receiveShadow>
                <boxGeometry args={[14.2, yBase, 2.15]} />
                <meshStandardMaterial color="#3e4b5e" roughness={0.78} />
              </mesh>
            )}

            {[-3.2, 3.2].map((bankX, bankIdx) => (
              <group key={bankIdx} position={[bankX, yBase, zRow]}>
                {/* Procedural Oak Wooden Tabletop */}
                <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
                  <boxGeometry args={[4.5, 0.068, 0.64]} />
                  <meshStandardMaterial
                    color="#ba8b5e"
                    map={textures.oak?.map ?? null}
                    bumpMap={textures.oak?.bumpMap ?? null}
                    bumpScale={0.012}
                    roughnessMap={textures.oak?.roughnessMap ?? null}
                    roughness={0.54}
                  />
                </mesh>
                {/* Brushed Edge Trim */}
                <mesh position={[0, 0.78, 0.325]}>
                  <boxGeometry args={[4.5, 0.068, 0.012]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.35} />
                </mesh>
                {/* Modesty Panel */}
                <mesh position={[0, 0.45, -0.27]} castShadow>
                  <boxGeometry args={[4.35, 0.56, 0.045]} />
                  <meshStandardMaterial color="#5c402c" roughness={0.68} />
                </mesh>
                {/* Brushed Steel Legs */}
                {[-2.05, 0, 2.05].map((legX, lIdx) => (
                  <group key={lIdx} position={[legX, 0, 0.14]}>
                    <mesh position={[0, 0.39, 0]}>
                      <boxGeometry args={[0.055, 0.76, 0.055]} />
                      <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.35} />
                    </mesh>
                    <mesh position={[0, 0.02, 0]}>
                      <boxGeometry args={[0.08, 0.04, 0.44]} />
                      <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
                    </mesh>
                  </group>
                ))}

                {/* 3 Ergonomic Student Chairs per Desk Bank */}
                {[-1.4, 0, 1.4].map((chairX, cIdx) => (
                  <group key={cIdx} position={[chairX, 0, 0.6]}>
                    {/* Cushioned Seat */}
                    <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
                      <boxGeometry args={[0.48, 0.065, 0.46]} />
                      <meshStandardMaterial color="#334e73" roughness={0.72} />
                    </mesh>
                    {/* Curved-feel Contoured Backrest */}
                    <mesh position={[0, 0.74, 0.22]} rotation={[-0.1, 0, 0]} castShadow>
                      <boxGeometry args={[0.46, 0.46, 0.055]} />
                      <meshStandardMaterial color="#2a4263" roughness={0.72} />
                    </mesh>
                    {/* Steel Back Support Spine */}
                    <mesh position={[0, 0.56, 0.23]}>
                      <boxGeometry args={[0.06, 0.28, 0.03]} />
                      <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
                    </mesh>
                    {/* Pedestal Base */}
                    <mesh position={[0, 0.22, 0]}>
                      <cylinderGeometry args={[0.036, 0.045, 0.44, 12]} />
                      <meshStandardMaterial color="#64748b" metalness={0.65} roughness={0.32} />
                    </mesh>
                    <mesh position={[0, 0.02, 0]}>
                      <cylinderGeometry args={[0.2, 0.22, 0.035, 16]} />
                      <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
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
