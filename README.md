# QuantumHall 3D — PES University Engineering Physics (UE26PH151A/B)

Interactive 3D Virtual Classroom web application built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber**, **KaTeX**, **Zustand**, and **Tailwind CSS**, grounded in **PES University Engineering Physics (UE26PH151A/B) — Unit III & Unit IV**.

## Highlights
- **Realistic 3D Smart Classroom:** Tiered wooden student desks & chairs, raised podium, sunlit windows, procedural `<Environment>` with `<Lightformer>` panels (zero external HDR/GLB downloads), and subtle postprocessing bloom.
- **Articulated 3D Animated Professor:** Procedural character with gesture state machine (`IDLE`, `EXPLAINING`, `POINTING_BOARD`, `SHOWING_DEMO`, `THINKING_DOUBT`, `QUIZ_ENCOURAGING`, `QUIZ_RETRY`), eye blinking, and Web Speech API jaw/mouth sync.
- **Interactive LaTeX Smartboard & Live Graphs:** Displays synchronized bullet points, KaTeX equations, and reactive SVG graphs (Fermi–Dirac, Kronig–Penney, E–k effective mass, B–H hysteresis, Meissner H_c(T), Laser gain & modes, Dielectric dispersion, BaTiO₃ phase transition).
- **12 Holographic 3D Physics Demos:** Kronig–Penney & Bloch wave, E–k curvature, Larmor precession cone, Ferromagnetic domains, Cooper pair lattice wake, Meissner flux expulsion, 4-level laser pumping, Optical resonating cavity, CO₂ vibrational modes, Dielectric capacitor, BaTiO₃ unit cell shift, and SHG (1064 nm → 532 nm).
- **6 Study Modes:** Lecture Mode, 60-Second Exam Summary & Printable Formula Cheat Sheet, Exam Simulator (1M MCQs, 2M Short Answers, 4M Derivations/Numericals, Timed Mock Paper), Raise Hand / Voice Doubts (local PES KB + optional `/api/doubt` Gemini/OpenAI hook), Visual Lab sliders, and `localStorage` Progress Tracker.

## Local Development
```bash
npm install
npm run dev
```

## Production Build Verification
```bash
npm run lint
npm run build
```

## Deploying to Vercel
1. Push this repository to GitHub.
2. Import the repository on [vercel.com/new](https://vercel.com/new).
3. Keep default Next.js settings (`npm run build`). No environment variables are required to run!
4. *(Optional)* Add `GEMINI_API_KEY` or `OPENAI_API_KEY` under **Project Settings → Environment Variables** to enable Cloud AI enhancement on `/api/doubt`.
