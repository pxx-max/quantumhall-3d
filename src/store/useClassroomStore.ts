"use client";

import { create } from "zustand";
import { CURRICULUM_TOPICS, getTopicById } from "@/data/curriculum";
import type {
  CameraPreset,
  DemoType,
  DoubtEntry,
  GraphType,
  HudTab,
  LabParameters,
  ProfessorGesture,
  StudentProgress,
} from "@/types/classroom";

const STORAGE_KEY = "quantumhall_3d_progress_v1";

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS: StudentProgress = {
  xp: 0,
  streakDays: 1,
  lastActiveDate: "",
  completedTopicIds: [],
  bookmarkedIds: [],
  mcqAttempted: {},
  shortCheckedIds: [],
  derivationCompletedIds: [],
  mockTestScores: [],
  doubts: [],
};

const DEFAULT_LAB: LabParameters = {
  temperatureK: 300,
  barrierP: 3.5,
  cavityLengthCm: 50,
  reflectivityR2: 0.85,
  magneticFieldB: 1.5,
  batio3TempC: 25,
  laserPumpRate: 0.75,
  superconductorTempRatio: 0.45,
};

function safeSaveProgress(progress: StudentProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors safely
  }
}

function safeLoadProgress(): StudentProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PROGRESS, lastActiveDate: getTodayIso() };
    }
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const today = getTodayIso();
    let streakDays = parsed.streakDays ?? 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate).getTime();
      const now = new Date(today).getTime();
      const diffDays = Math.round((now - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streakDays += 1;
      } else if (diffDays > 1) {
        streakDays = 1;
      }
    }
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streakDays,
      lastActiveDate: today,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, lastActiveDate: getTodayIso() };
  }
}

export interface ClassroomState {
  // Navigation & Lecture
  activeTopicId: string;
  activeSlideIndex: number;
  activeDemo: DemoType;
  activeGraph: GraphType;
  activeTab: HudTab;
  sidebarOpen: boolean;
  boardFocused: boolean;
  boardModalOpen: boolean;
  previousSidebarOpen: boolean;

  // 3D Camera & Professor
  cameraPreset: CameraPreset;
  professorGesture: ProfessorGesture;
  isSpeaking: boolean;
  isPaused: boolean;
  speechRate: number;
  isMuted: boolean;
  showSubtitles: boolean;
  subtitleText: string;
  speechEnergy: number; // 0..1 jaw/mouth animation pulse
  activeBulletIndex: number;
  handRaised: boolean;

  // Visual Lab Sliders
  labParams: LabParameters;

  // Student Progress
  progress: StudentProgress;
  hydrated: boolean;

  // Actions
  hydrateProgress: () => void;
  selectTopic: (topicId: string, slideIndex?: number) => void;
  setSlideIndex: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  setActiveDemo: (demo: DemoType) => void;
  setActiveGraph: (graph: GraphType) => void;
  setActiveTab: (tab: HudTab) => void;
  setSidebarOpen: (open: boolean) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  enterFocusBoard: () => void;
  exitFocusBoard: () => void;
  toggleFocusBoard: () => void;
  setBoardModalOpen: (open: boolean) => void;
  setProfessorGesture: (gesture: ProfessorGesture) => void;
  setSpeechState: (patch: {
    isSpeaking?: boolean;
    isPaused?: boolean;
    subtitleText?: string;
    speechEnergy?: number;
    activeBulletIndex?: number;
  }) => void;
  setSpeechRate: (rate: number) => void;
  toggleMute: () => void;
  toggleSubtitles: () => void;
  setHandRaised: (raised: boolean) => void;
  updateLabParam: <K extends keyof LabParameters>(
    key: K,
    value: LabParameters[K]
  ) => void;
  resetLabParams: () => void;

  // Progress Actions
  markTopicCompleted: (topicId: string) => void;
  toggleBookmark: (id: string) => void;
  recordMcqAnswer: (
    mcqId: string,
    selected: number,
    correct: boolean
  ) => void;
  markShortAnswerChecked: (id: string) => void;
  markDerivationCompleted: (id: string) => void;
  recordMockTest: (
    score: number,
    total: number,
    weakTopics: string[]
  ) => void;
  addDoubtEntry: (entry: DoubtEntry) => void;
  resetProgress: () => void;
}

const firstTopic = CURRICULUM_TOPICS[0];
const firstSlide = firstTopic.slides[0];

export const useClassroomStore = create<ClassroomState>((set, get) => ({
  activeTopicId: firstTopic.id,
  activeSlideIndex: 0,
  activeDemo: firstSlide.demoType,
  activeGraph: firstSlide.graphType,
  activeTab: "lecture",
  sidebarOpen: true,
  boardFocused: false,
  boardModalOpen: false,
  previousSidebarOpen: true,

  cameraPreset: "student",
  professorGesture: "IDLE",
  isSpeaking: false,
  isPaused: false,
  speechRate: 1,
  isMuted: false,
  showSubtitles: true,
  subtitleText: firstSlide.speechScript,
  speechEnergy: 0,
  activeBulletIndex: 0,
  handRaised: false,

  labParams: DEFAULT_LAB,
  progress: DEFAULT_PROGRESS,
  hydrated: false,

  hydrateProgress: () => {
    const loaded = safeLoadProgress();
    safeSaveProgress(loaded);
    set({ progress: loaded, hydrated: true });
  },

  selectTopic: (topicId, slideIndex = 0) => {
    const topic = getTopicById(topicId);
    const bounded = Math.max(0, Math.min(slideIndex, topic.slides.length - 1));
    const slide = topic.slides[bounded];
    set({
      activeTopicId: topic.id,
      activeSlideIndex: bounded,
      activeDemo: slide.demoType,
      activeGraph: slide.graphType,
      professorGesture: slide.professorGesture,
      subtitleText: slide.speechScript,
      activeBulletIndex: 0,
      handRaised: false,
    });
  },

  setSlideIndex: (index) => {
    const topic = getTopicById(get().activeTopicId);
    const bounded = Math.max(0, Math.min(index, topic.slides.length - 1));
    const slide = topic.slides[bounded];
    set({
      activeSlideIndex: bounded,
      activeDemo: slide.demoType,
      activeGraph: slide.graphType,
      professorGesture: slide.professorGesture,
      subtitleText: slide.speechScript,
      activeBulletIndex: 0,
    });
  },

  nextSlide: () => {
    const { activeTopicId, activeSlideIndex } = get();
    const topic = getTopicById(activeTopicId);
    if (activeSlideIndex < topic.slides.length - 1) {
      get().setSlideIndex(activeSlideIndex + 1);
    } else {
      get().markTopicCompleted(topic.id);
      const currentIdx = CURRICULUM_TOPICS.findIndex((t) => t.id === topic.id);
      if (currentIdx >= 0 && currentIdx < CURRICULUM_TOPICS.length - 1) {
        get().selectTopic(CURRICULUM_TOPICS[currentIdx + 1].id, 0);
      }
    }
  },

  prevSlide: () => {
    const { activeSlideIndex } = get();
    if (activeSlideIndex > 0) {
      get().setSlideIndex(activeSlideIndex - 1);
    }
  },

  setActiveDemo: (demo) =>
    set({
      activeDemo: demo,
      professorGesture: "SHOWING_DEMO",
    }),

  setActiveGraph: (graph) => set({ activeGraph: graph }),

  setActiveTab: (tab) => set({ activeTab: tab, sidebarOpen: true }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      boardFocused: preset === "smartboard" ? state.boardFocused : false,
    })),

  enterFocusBoard: () =>
    set((state) => ({
      boardFocused: true,
      previousSidebarOpen: state.boardFocused
        ? state.previousSidebarOpen
        : state.sidebarOpen,
      sidebarOpen: false,
      cameraPreset: "smartboard",
    })),

  exitFocusBoard: () =>
    set((state) => ({
      boardFocused: false,
      sidebarOpen: state.previousSidebarOpen,
      cameraPreset: "student",
    })),

  toggleFocusBoard: () => {
    if (get().boardFocused) {
      get().exitFocusBoard();
    } else {
      get().enterFocusBoard();
    }
  },

  setBoardModalOpen: (open) => set({ boardModalOpen: open }),

  setProfessorGesture: (gesture) => set({ professorGesture: gesture }),

  setSpeechState: (patch) => set((state) => ({ ...state, ...patch })),

  setSpeechRate: (rate) => set({ speechRate: rate }),

  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),

  toggleSubtitles: () =>
    set((state) => ({ showSubtitles: !state.showSubtitles })),

  setHandRaised: (raised) =>
    set({
      handRaised: raised,
      professorGesture: raised ? "THINKING_DOUBT" : "IDLE",
      activeTab: raised ? "doubt" : get().activeTab,
      sidebarOpen: raised ? true : get().sidebarOpen,
    }),

  updateLabParam: (key, value) =>
    set((state) => ({
      labParams: { ...state.labParams, [key]: value },
    })),

  resetLabParams: () => set({ labParams: DEFAULT_LAB }),

  markTopicCompleted: (topicId) => {
    const current = get().progress;
    if (current.completedTopicIds.includes(topicId)) return;
    const next: StudentProgress = {
      ...current,
      completedTopicIds: [...current.completedTopicIds, topicId],
      xp: current.xp + 50,
    };
    safeSaveProgress(next);
    set({ progress: next });
  },

  toggleBookmark: (id) => {
    const current = get().progress;
    const exists = current.bookmarkedIds.includes(id);
    const bookmarkedIds = exists
      ? current.bookmarkedIds.filter((b) => b !== id)
      : [...current.bookmarkedIds, id];
    const next: StudentProgress = { ...current, bookmarkedIds };
    safeSaveProgress(next);
    set({ progress: next });
  },

  recordMcqAnswer: (mcqId, selected, correct) => {
    const current = get().progress;
    const alreadyAttempted = Boolean(current.mcqAttempted[mcqId]);
    const xpGain = !alreadyAttempted ? (correct ? 20 : 5) : 0;
    const next: StudentProgress = {
      ...current,
      mcqAttempted: {
        ...current.mcqAttempted,
        [mcqId]: { selected, correct },
      },
      xp: current.xp + xpGain,
    };
    safeSaveProgress(next);
    set({
      progress: next,
      professorGesture: correct ? "QUIZ_ENCOURAGING" : "QUIZ_RETRY",
    });
  },

  markShortAnswerChecked: (id) => {
    const current = get().progress;
    if (current.shortCheckedIds.includes(id)) return;
    const next: StudentProgress = {
      ...current,
      shortCheckedIds: [...current.shortCheckedIds, id],
      xp: current.xp + 25,
    };
    safeSaveProgress(next);
    set({ progress: next, professorGesture: "QUIZ_ENCOURAGING" });
  },

  markDerivationCompleted: (id) => {
    const current = get().progress;
    if (current.derivationCompletedIds.includes(id)) return;
    const next: StudentProgress = {
      ...current,
      derivationCompletedIds: [...current.derivationCompletedIds, id],
      xp: current.xp + 40,
    };
    safeSaveProgress(next);
    set({ progress: next, professorGesture: "QUIZ_ENCOURAGING" });
  },

  recordMockTest: (score, total, weakTopics) => {
    const current = get().progress;
    const next: StudentProgress = {
      ...current,
      mockTestScores: [
        {
          date: new Date().toLocaleDateString(),
          score,
          total,
          weakTopics,
        },
        ...current.mockTestScores,
      ].slice(0, 10),
      xp: current.xp + score * 10,
    };
    safeSaveProgress(next);
    set({
      progress: next,
      professorGesture:
        score / Math.max(1, total) >= 0.6 ? "QUIZ_ENCOURAGING" : "QUIZ_RETRY",
    });
  },

  addDoubtEntry: (entry) => {
    const current = get().progress;
    const next: StudentProgress = {
      ...current,
      doubts: [entry, ...current.doubts].slice(0, 30),
      xp: current.xp + 10,
    };
    safeSaveProgress(next);
    set({ progress: next });
  },

  resetProgress: () => {
    const fresh: StudentProgress = {
      ...DEFAULT_PROGRESS,
      lastActiveDate: getTodayIso(),
    };
    safeSaveProgress(fresh);
    set({ progress: fresh });
  },
}));
