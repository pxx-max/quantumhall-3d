import { UNIT_3_TOPICS } from "./topicsUnit3";
import { UNIT_4_TOPICS } from "./topicsUnit4";
import {
  DERIVATION_NUMERICAL_BANK,
  MCQ_BANK,
  SHORT_ANSWER_BANK,
} from "./assessments";
import { DOUBT_KB } from "./doubtKb";
import type { DemoType, Topic } from "@/types/classroom";

export const CURRICULUM_TOPICS: Topic[] = [...UNIT_3_TOPICS, ...UNIT_4_TOPICS];

export const UNITS = [
  {
    id: "unit-3" as const,
    code: "Unit III",
    title: "Quantum Transport, Magnetism & Superconductivity",
    hours: "Hours 29–41",
    topics: UNIT_3_TOPICS,
  },
  {
    id: "unit-4" as const,
    code: "Unit IV",
    title: "Optical Waves (LASERS) & Dielectrics",
    hours: "Hours 43–55",
    topics: UNIT_4_TOPICS,
  },
];

export const DEMO_CATALOG: {
  id: DemoType;
  label: string;
  unit: "Unit III" | "Unit IV";
  shortDesc: string;
}[] = [
  {
    id: "kronig-penney",
    label: "Kronig–Penney & Bloch Wave",
    unit: "Unit III",
    shortDesc: "3D periodic potential wells with traveling modulated Bloch wave",
  },
  {
    id: "ek-effective-mass",
    label: "E–k Curvature & Effective Mass",
    unit: "Unit III",
    shortDesc: "Brillouin zone E–k band showing +m* electrons & -m* holes",
  },
  {
    id: "larmor-precession",
    label: "Larmor Precession Cone",
    unit: "Unit III",
    shortDesc: "Magnetic moment precessing around B-field at ω_L = eB/2m_e",
  },
  {
    id: "ferro-domains",
    label: "Ferromagnetic Domains",
    unit: "Unit III",
    shortDesc: "Weiss spin domains aligning as applied field H increases",
  },
  {
    id: "cooper-pairs",
    label: "Cooper Pair Lattice Wake",
    unit: "Unit III",
    shortDesc: "Electron-phonon lattice distortion pairing (k↑, -k↓) electrons",
  },
  {
    id: "meissner-effect",
    label: "Meissner Flux Expulsion",
    unit: "Unit III",
    shortDesc: "Magnetic field lines actively expelled around superconductor (B=0)",
  },
  {
    id: "laser-levels",
    label: "3/4-Level Laser Pumping",
    unit: "Unit IV",
    shortDesc: "Animated photon pumping, metastable accumulation & stimulated emission",
  },
  {
    id: "optical-cavity",
    label: "Optical Resonating Cavity",
    unit: "Unit IV",
    shortDesc: "Standing coherent rays bouncing between HR mirror & output coupler",
  },
  {
    id: "molecular-modes",
    label: "CO₂ Vibrational Modes",
    unit: "Unit IV",
    shortDesc: "Symmetric, asymmetric stretch (10.6 μm) & bending (9.6 μm) modes",
  },
  {
    id: "dielectric-capacitor",
    label: "Dielectric Polarization",
    unit: "Unit IV",
    shortDesc: "Induced & orientational dipoles aligning inside parallel-plate E-field",
  },
  {
    id: "batio3-cell",
    label: "BaTiO₃ Unit Cell Shift",
    unit: "Unit IV",
    shortDesc: "Cubic (T > 120°C) ↔ Tetragonal Ti⁴⁺ off-center ferroelectric shift",
  },
  {
    id: "shg-crystal",
    label: "SHG: 1064 nm → 532 nm",
    unit: "Unit IV",
    shortDesc: "Infrared wave frequency-doubled to green laser inside χ⁽²⁾ KTP crystal",
  },
];

export function getTopicById(topicId: string): Topic {
  return (
    CURRICULUM_TOPICS.find((t) => t.id === topicId) ?? CURRICULUM_TOPICS[0]
  );
}

export {
  UNIT_3_TOPICS,
  UNIT_4_TOPICS,
  MCQ_BANK,
  SHORT_ANSWER_BANK,
  DERIVATION_NUMERICAL_BANK,
  DOUBT_KB,
};
