"use client";

import * as THREE from "three";

export interface ProceduralTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Procedural warm oak / walnut wood grain with matching bump and roughness maps */
export function createWoodTextures(options?: {
  baseHex?: string;
  grainHex?: string;
  highlightHex?: string;
  repeatX?: number;
  repeatY?: number;
  planks?: number;
}): ProceduralTextureSet | null {
  const baseHex = options?.baseHex ?? "#a47449";
  const grainHex = options?.grainHex ?? "#784f2d";
  const highlightHex = options?.highlightHex ?? "#bd8c5e";
  const repeatX = options?.repeatX ?? 2;
  const repeatY = options?.repeatY ?? 2;
  const planks = options?.planks ?? 5;

  const size = 256;
  const colorCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  if (!colorCanvas || !bumpCanvas || !roughCanvas) return null;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  if (!cCtx || !bCtx || !rCtx) return null;

  // Base fills
  cCtx.fillStyle = baseHex;
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#969696";
  rCtx.fillRect(0, 0, size, size);

  // Flowing wood fibers
  for (let i = 0; i < 120; i++) {
    const y = (i / 120) * size;
    const isLight = i % 3 === 0;
    cCtx.strokeStyle = isLight ? highlightHex : grainHex;
    cCtx.globalAlpha = isLight ? 0.16 : 0.24;
    cCtx.lineWidth = 1 + (i % 3);
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      const wave = Math.sin(x * 0.03 + i * 0.45) * 2.8;
      cCtx.lineTo(x, y + wave);
    }
    cCtx.stroke();

    bCtx.strokeStyle = isLight ? "#989898" : "#646464";
    bCtx.globalAlpha = 0.28;
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      const wave = Math.sin(x * 0.03 + i * 0.45) * 2.8;
      bCtx.lineTo(x, y + wave);
    }
    bCtx.stroke();

    rCtx.strokeStyle = isLight ? "#848484" : "#b0b0b0";
    rCtx.globalAlpha = 0.25;
    rCtx.lineWidth = 1.4;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    rCtx.lineTo(size, y);
    rCtx.stroke();
  }

  // Plank joints
  cCtx.globalAlpha = 0.35;
  cCtx.strokeStyle = "#3f2614";
  bCtx.globalAlpha = 0.65;
  bCtx.strokeStyle = "#303030";
  const plankH = size / planks;
  for (let p = 1; p < planks; p++) {
    const py = p * plankH;
    cCtx.lineWidth = 1.5;
    cCtx.beginPath();
    cCtx.moveTo(0, py);
    cCtx.lineTo(size, py);
    cCtx.stroke();

    bCtx.lineWidth = 2;
    bCtx.beginPath();
    bCtx.moveTo(0, py);
    bCtx.lineTo(size, py);
    bCtx.stroke();
  }

  return {
    map: configureTexture(colorCanvas, repeatX, repeatY, true),
    bumpMap: configureTexture(bumpCanvas, repeatX, repeatY, false),
    roughnessMap: configureTexture(roughCanvas, repeatX, repeatY, false),
  };
}

/** Procedural brushed aluminum texture for bezels, laptop lid, and hologram pedestal collars */
export function createBrushedMetalTextures(): ProceduralTextureSet | null {
  const size = 256;
  const colorCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  if (!colorCanvas || !bumpCanvas || !roughCanvas) return null;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  if (!cCtx || !bCtx || !rCtx) return null;

  cCtx.fillStyle = "#b8c4d4";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#5a5a5a";
  rCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const shade = 168 + ((y * 19) % 34);
    cCtx.fillStyle = `rgb(${shade},${shade + 6},${shade + 14})`;
    cCtx.globalAlpha = 0.45;
    cCtx.fillRect(0, y, size, 1);

    const bShade = 112 + ((y * 23) % 32);
    bCtx.fillStyle = `rgb(${bShade},${bShade},${bShade})`;
    bCtx.fillRect(0, y, size, 1);

    const rShade = 72 + ((y * 17) % 44);
    rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
    rCtx.fillRect(0, y, size, 1);
  }

  return {
    map: configureTexture(colorCanvas, 2, 2, true),
    bumpMap: configureTexture(bumpCanvas, 2, 2, false),
    roughnessMap: configureTexture(roughCanvas, 2, 2, false),
  };
}

/** Procedural subtle architectural plaster/acoustic wall texture */
export function createWallPlasterTexture(baseHex = "#515e73"): THREE.CanvasTexture | null {
  const size = 256;
  const canvas = makeCanvas(size, size);
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1600; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(15,23,42,0.045)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle architectural panel grid line
  ctx.strokeStyle = "rgba(15,23,42,0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

  return configureTexture(canvas, 4, 2, true);
}

/** Procedural crisp 2D nameplate CanvasTexture for the Hologram Pedestal base (avoids Html z-index conflicts) */
export function createPedestalBadgeTexture(
  unitLabel: string,
  demoTitle: string
): THREE.CanvasTexture | null {
  const canvas = makeCanvas(512, 128);
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Rounded dark glass badge background
  ctx.fillStyle = "#0b1324";
  ctx.fillRect(0, 0, 512, 128);

  // Subtle cyan border & top accent bar
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(18, 18, 8, 92);

  // Header line
  ctx.fillStyle = "#fbbf24";
  ctx.font = "700 22px Inter, system-ui, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(`3D HOLOGRAM  •  ${unitLabel.toUpperCase()}`, 42, 22);

  // Demo title
  ctx.fillStyle = "#e0f2fe";
  ctx.font = "700 32px Inter, system-ui, sans-serif";
  ctx.fillText(demoTitle, 42, 60, 448);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
