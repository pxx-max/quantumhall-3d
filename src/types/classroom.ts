export type UnitId = "unit-3" | "unit-4";

export type CameraPreset =
  | "student"
  | "smartboard"
  | "professor"
  | "demo"
  | "orbit";

export type ProfessorGesture =
  | "IDLE"
  | "EXPLAINING"
  | "POINTING_BOARD"
  | "SHOWING_DEMO"
  | "THINKING_DOUBT"
  | "QUIZ_ENCOURAGING"
  | "QUIZ_RETRY";

export type DemoType =
  | "kronig-penney"
  | "ek-effective-mass"
  | "larmor-precession"
  | "ferro-domains"
  | "cooper-pairs"
  | "meissner-effect"
  | "laser-levels"
  | "optical-cavity"
  | "molecular-modes"
  | "dielectric-capacitor"
  | "batio3-cell"
  | "shg-crystal";

export type GraphType =
  | "fermi-dirac"
  | "kronig-penney"
  | "ek-effective-mass"
  | "bh-hysteresis"
  | "meissner-hc"
  | "laser-gain"
  | "dielectric-dispersion"
  | "batio3-phase";

export type HudTab =
  | "lecture"
  | "summary"
  | "exam"
  | "doubt"
  | "lab"
  | "progress";

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  latex: string[];
  graphType: GraphType;
  demoType: DemoType;
  professorGesture: ProfessorGesture;
  speechScript: string;
  highlightIndex?: number;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  meaning: string;
  examTip?: string;
}

export interface MCQQuestion {
  id: string;
  topicId: string;
  unitId: UnitId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  marks: 1;
}

export interface ShortAnswerQuestion {
  id: string;
  topicId: string;
  unitId: UnitId;
  question: string;
  modelAnswer: string;
  rubricChecklist: string[];
  keyFormula?: string;
  marks: 2;
}

export interface DerivationNumericalQuestion {
  id: string;
  topicId: string;
  unitId: UnitId;
  kind: "derivation" | "numerical";
  title: string;
  prompt: string;
  givenData?: string[];
  steps: {
    stepTitle: string;
    explanation: string;
    latex: string;
  }[];
  finalAnswer: string;
  marks: 4;
}

export interface DoubtEntry {
  id: string;
  question: string;
  answer: string;
  latex?: string;
  analogy?: string;
  topicTitle?: string;
  source: "local-kb" | "cloud-ai";
  timestamp: string;
}

export interface Topic {
  id: string;
  unitId: UnitId;
  unitLabel: string;
  hoursLabel: string;
  title: string;
  shortTitle: string;
  defaultDemo: DemoType;
  defaultGraph: GraphType;
  slides: Slide[];
  summaryScript: string;
  summaryPoints: string[];
  loseMarksTips: string[];
  formulas: FormulaItem[];
  keywords: string[];
}

export interface LabParameters {
  temperatureK: number; // 10 - 5000 K for Fermi-Dirac
  barrierP: number; // 0.5 - 10 for Kronig-Penney
  cavityLengthCm: number; // 10 - 100 cm for Laser Cavity
  reflectivityR2: number; // 0.5 - 0.99 for Output Coupler
  magneticFieldB: number; // 0.2 - 5.0 T for Larmor Precession
  batio3TempC: number; // -100 to 180 C for BaTiO3 phase transition
  laserPumpRate: number; // 0.2 - 1.0 for level pumping
  superconductorTempRatio: number; // 0.0 - 1.2 (T / Tc) for Meissner/Cooper
}

export interface StudentProgress {
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedTopicIds: string[];
  bookmarkedIds: string[];
  mcqAttempted: Record<string, { selected: number; correct: boolean }>;
  shortCheckedIds: string[];
  derivationCompletedIds: string[];
  mockTestScores: { date: string; score: number; total: number; weakTopics: string[] }[];
  doubts: DoubtEntry[];
}
