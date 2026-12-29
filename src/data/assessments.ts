import type {
  DerivationNumericalQuestion,
  MCQQuestion,
  ShortAnswerQuestion,
} from "@/types/classroom";

export const MCQ_BANK: MCQQuestion[] = [
  {
    id: "mcq-1",
    topicId: "free-electron-gas",
    unitId: "unit-3",
    marks: 1,
    question:
      "At any temperature T > 0 K, what is the probability f(E) that an energy state exactly at the Fermi level (E = E_F) is occupied?",
    options: ["0", "0.25", "0.50", "1.00"],
    correctIndex: 2,
    explanation:
      "Substituting $E = E_F$ into $f(E) = 1 / [\\exp((E-E_F)/k_BT) + 1]$ gives $1/(e^0 + 1) = 1/2 = 0.50$ for all $T > 0\\,\\text{K}$.",
  },
  {
    id: "mcq-2",
    topicId: "free-electron-gas",
    unitId: "unit-3",
    marks: 1,
    question:
      "What is the average energy of a conduction electron in a metal at T = 0 K in terms of its Fermi energy E_F?",
    options: ["(1/2) E_F", "(3/5) E_F", "(2/3) E_F", "(3/2) k_B T_F"],
    correctIndex: 1,
    explanation:
      "Integrating $E \\cdot g(E)$ from $0$ to $E_F$ with $g(E) \\propto E^{1/2}$ gives $\\bar{E} = \\frac{3}{5}E_F$.",
  },
  {
    id: "mcq-3",
    topicId: "free-electron-gas",
    unitId: "unit-3",
    marks: 1,
    question:
      "According to the Wiedemann–Franz law, the universal quantum Lorenz number L = κ / (σT) equals:",
    options: [
      "1.38 × 10⁻²³ WΩK⁻²",
      "2.44 × 10⁻⁸ WΩK⁻²",
      "9.27 × 10⁻²⁴ WΩK⁻²",
      "6.63 × 10⁻³⁴ WΩK⁻²",
    ],
    correctIndex: 1,
    explanation:
      "Sommerfeld theory yields $L = \\frac{\\pi^2}{3}(k_B/e)^2 = 2.44 \\times 10^{-8}\\,\\text{W}\\Omega\\text{K}^{-2}$.",
  },
  {
    id: "mcq-4",
    topicId: "band-theory",
    unitId: "unit-3",
    marks: 1,
    question:
      "In the Kronig–Penney equation cos(ka) = P sin(Ka)/(Ka) + cos(Ka), what happens to the allowed energy bands as the barrier strength P → ∞?",
    options: [
      "They merge into a continuous free-electron parabola",
      "They collapse into sharp discrete energy levels of an isolated potential well",
      "All band gaps vanish completely",
      "Effective mass becomes zero everywhere",
    ],
    correctIndex: 1,
    explanation:
      "As $P \\to \\infty$, the RHS stays in $[-1,1]$ only when $\\sin(Ka) \\to 0$, i.e., $Ka = n\\pi$, giving discrete particle-in-a-box levels.",
  },
  {
    id: "mcq-5",
    topicId: "band-theory",
    unitId: "unit-3",
    marks: 1,
    question:
      "Why do divalent metals such as Zn, Mg, and Pb exhibit a positive Hall coefficient?",
    options: [
      "Protons carry electrical current in divalent metals",
      "Electrons near the top of an almost-filled band have negative effective mass and behave as positive holes",
      "Their Fermi energy is negative",
      "They are superconducting at room temperature",
    ],
    correctIndex: 1,
    explanation:
      "Near the Brillouin zone edge, $d^2E/dk^2 < 0 \\implies m^* < 0$. Conduction is dominated by holes in an almost-full band, yielding $R_H > 0$.",
  },
  {
    id: "mcq-6",
    topicId: "band-theory",
    unitId: "unit-3",
    marks: 1,
    question:
      "Which pair consists strictly of DIRECT band gap semiconductors suitable for LEDs and laser diodes?",
    options: ["Si and Ge", "GaAs and InP", "Si and GaAs", "Ge and Diamond"],
    correctIndex: 1,
    explanation:
      "GaAs and InP have their conduction band minimum and valence band maximum at the same wavevector $k = 0$ (direct gap), whereas Si and Ge are indirect.",
  },
  {
    id: "mcq-7",
    topicId: "magnetism",
    unitId: "unit-3",
    marks: 1,
    question:
      "The Larmor resonance frequency per Tesla for Electron Spin Resonance (ESR) and Proton NMR are approximately:",
    options: [
      "ESR: 42.6 MHz/T, NMR: 28 GHz/T",
      "ESR: 28 GHz/T, NMR: 42.6 MHz/T",
      "ESR: 2.44 GHz/T, NMR: 9.27 MHz/T",
      "Both equal 10 GHz/T",
    ],
    correctIndex: 1,
    explanation:
      "Because $m_p \\approx 1836 m_e$, electron spin resonance lies in the microwave range ($\\approx 28\\,\\text{GHz/T}$) while proton NMR lies in the RF range ($\\approx 42.6\\,\\text{MHz/T}$).",
  },
  {
    id: "mcq-8",
    topicId: "magnetism",
    unitId: "unit-3",
    marks: 1,
    question:
      "In the Heisenberg exchange Hamiltonian E_ex = -2J S_i · S_j, ferromagnetism occurs when:",
    options: [
      "J = 0",
      "J < 0 (favoring antiparallel spins)",
      "J > 0 (favoring parallel spins)",
      "Temperature is well above T_c",
    ],
    correctIndex: 2,
    explanation:
      "When $J > 0$, parallel spins ($\\mathbf{S}_i \\cdot \\mathbf{S}_j > 0$) minimize $E_{\\text{ex}} = -2J\\mathbf{S}_i\\cdot\\mathbf{S}_j$, producing ferromagnetism.",
  },
  {
    id: "mcq-9",
    topicId: "superconductivity-qubits",
    unitId: "unit-3",
    marks: 1,
    question:
      "Why is a Josephson Junction essential in a superconducting Transmon Qubit instead of a plain linear LC oscillator?",
    options: [
      "It increases electrical resistance to damp noise",
      "It introduces nonlinear inductance L_J producing anharmonic energy spacing (ω₀₁ ≠ ω₁₂)",
      "It raises T_c above room temperature",
      "It eliminates the need for cryogenic cooling",
    ],
    correctIndex: 1,
    explanation:
      "A linear LC circuit has equally spaced harmonic levels. The Josephson junction's nonlinear inductance $L_J = \\Phi_0/(2\\pi I_c \\cos\\phi)$ creates anharmonicity so $|0\\rangle \\leftrightarrow |1\\rangle$ can be addressed selectively.",
  },
  {
    id: "mcq-10",
    topicId: "superconductivity-qubits",
    unitId: "unit-3",
    marks: 1,
    question:
      "In a Type II superconductor, what exists in the region between H_c1 and H_c2?",
    options: [
      "Complete normal resistive state",
      "Complete Meissner exclusion with zero flux penetration",
      "Mixed (Abrikosov vortex) state where quantized magnetic flux tubes penetrate while bulk remains superconducting",
      "Ferromagnetic domain alignment",
    ],
    correctIndex: 2,
    explanation:
      "Between $H_{c1}$ and $H_{c2}$, magnetic flux enters as quantized vortices ($\\Phi_0 = h/2e$) while superconducting currents flow around them with zero resistance.",
  },
  {
    id: "mcq-11",
    topicId: "radiation-einstein",
    unitId: "unit-4",
    marks: 1,
    question:
      "Why was the microwave MASER invented years before the optical LASER?",
    options: [
      "Mirrors did not exist for visible light",
      "Since A₂₁ / B₂₁ = 8πhν³/c³, spontaneous emission competes ~10¹⁵ times more strongly at optical frequencies",
      "Population inversion is possible in thermal equilibrium only for microwaves",
      "Optical photons carry zero momentum",
    ],
    correctIndex: 1,
    explanation:
      "The ratio $A_{21}/B_{21} \\propto \\nu^3$ means spontaneous emission rapidly drains the upper state at optical frequencies (~$10^{15}\\,\\text{Hz}$) compared to microwaves (~$10^{10}\\,\\text{Hz}$).",
  },
  {
    id: "mcq-12",
    topicId: "laser-systems-cavity",
    unitId: "unit-4",
    marks: 1,
    question:
      "What are the primary lasing wavelengths and gas mixing ratio (CO₂ : N₂ : He) of a CO₂ molecular laser?",
    options: [
      "632.8 nm and 10:1:0",
      "10.6 μm & 9.6 μm with ratio 1:2:8 (~40% efficiency)",
      "694.3 nm with ratio 1:1:1",
      "532 nm with ratio 8:2:1",
    ],
    correctIndex: 1,
    explanation:
      "The CO₂ laser operates on vibrational transitions at $10.6\\,\\mu\\text{m}$ and $9.6\\,\\mu\\text{m}$ using a $1:2:8$ ($\text{CO}_2:\\text{N}_2:\\text{He}$) mix, reaching ~40% efficiency.",
  },
  {
    id: "mcq-13",
    topicId: "laser-systems-cavity",
    unitId: "unit-4",
    marks: 1,
    question:
      "The Bernard–Duraffourg condition for population inversion in a semiconductor laser is:",
    options: [
      "E_Fc - E_Fv < E_g",
      "E_Fc - E_Fv > hν > E_g",
      "hν < E_g",
      "E_Fc = E_Fv",
    ],
    correctIndex: 1,
    explanation:
      "Quasi-Fermi level separation must exceed the emitted photon energy, which itself must exceed the band gap: $E_{Fc} - E_{Fv} > h\\nu > E_g$.",
  },
  {
    id: "mcq-14",
    topicId: "laser-applications",
    unitId: "unit-4",
    marks: 1,
    question:
      "To achieve Doppler laser cooling of atoms, the counter-propagating laser beams must be tuned:",
    options: [
      "Slightly ABOVE atomic resonance (blue-detuned)",
      "Slightly BELOW atomic resonance (red-detuned)",
      "Exactly at twice the atomic resonance",
      "With zero intensity",
    ],
    correctIndex: 1,
    explanation:
      "Red-detuning ($\\omega_L < \\omega_0$) ensures only the head-on beam Doppler-shifts into resonance, selectively opposing the atom's velocity down to $T_D = \\hbar\\Gamma/(2k_B)$.",
  },
  {
    id: "mcq-15",
    topicId: "dielectrics-nlo",
    unitId: "unit-4",
    marks: 1,
    question:
      "Which statement about the crystal symmetry hierarchy and Second Harmonic Generation (χ⁽²⁾) is TRUE?",
    options: [
      "Every piezoelectric crystal is ferroelectric",
      "Centrosymmetric crystals exhibit strong χ⁽²⁾ Second Harmonic Generation",
      "All ferroelectric crystals are pyroelectric and piezoelectric, and χ⁽²⁾ requires a non-centrosymmetric crystal",
      "BaTiO₃ is ferroelectric above 120°C and cubic below 120°C",
    ],
    correctIndex: 2,
    explanation:
      "The nested hierarchy is $32 \\supset 21\\text{ (non-centro)} \\supset 20\\text{ (piezo)} \\supset 10\\text{ (pyro)} \\supset \\text{ferro}$. Inversion symmetry forces $\\chi^{(2)} = 0$, so SHG needs a non-centrosymmetric crystal.",
  },
  {
    id: "mcq-16",
    topicId: "dielectrics-nlo",
    unitId: "unit-4",
    marks: 1,
    question:
      "In a 532 nm green laser pointer using a 1064 nm Nd:YAG source and KTP crystal, efficient SHG requires the phase-matching condition:",
    options: [
      "Δk = 2k_ω - k_2ω = 0, i.e., n(ω) = n(2ω)",
      "n(2ω) = 2 n(ω)",
      "χ⁽²⁾ = 0",
      "R₁ R₂ = 0",
    ],
    correctIndex: 0,
    explanation:
      "Constructive buildup of the $2\\omega$ wave across the crystal requires $\\Delta k = 2k_\\omega - k_{2\\omega} = 0$, which simplifies to $n(\\omega) = n(2\\omega)$, achieved via birefringence.",
  },
];

export const SHORT_ANSWER_BANK: ShortAnswerQuestion[] = [
  {
    id: "sa-1",
    topicId: "free-electron-gas",
    unitId: "unit-3",
    marks: 2,
    question:
      "List the three major experimental failures of the Classical Free Electron Theory (Drude model) and state how Sommerfeld's model fixed specific heat.",
    keyFormula: "C_{el} = \\frac{\\pi^2}{2} n k_B \\left(\\frac{T}{T_F}\\right)",
    modelAnswer:
      "CFET failed to explain: (1) Electronic specific heat (predicted $3/2 R$, ~100× larger than observed), (2) Temperature dependence of conductivity ($\\sigma \\propto 1/\\sqrt{T}$ predicted vs $1/T$ observed), and (3) Positive Hall coefficients in Zn, Mg, and Pb. Sommerfeld applied Fermi–Dirac statistics so only a fraction $\\sim T/T_F$ of electrons near $E_F$ absorb thermal energy, yielding $C_{el} \\propto T$.",
    rubricChecklist: [
      "Named all 3 failures (specific heat, σ(T), positive Hall coefficient)",
      "Stated Fermi–Dirac statistics / Pauli exclusion principle",
      "Noted only electrons within ~k_B T of E_F participate thermally (C_el ∝ T)",
    ],
  },
  {
    id: "sa-2",
    topicId: "band-theory",
    unitId: "unit-3",
    marks: 2,
    question:
      "Define effective mass m* of an electron in a crystal and explain the physical origin of a 'hole'.",
    keyFormula: "m^* = \\hbar^2 \\left(\\frac{d^2 E}{dk^2}\\right)^{-1}",
    modelAnswer:
      "Effective mass $m^* = \\hbar^2(d^2E/dk^2)^{-1}$ accounts for the internal periodic lattice forces acting on an electron under an external field. Near the top of an almost-filled valence band, the $E$-$k$ curve bends downward ($d^2E/dk^2 < 0$), making $m^*$ negative. Removing a negative-mass, negative-charge electron behaves equivalently to a positive-mass, positive-charge quasiparticle called a hole.",
    rubricChecklist: [
      "Wrote exact formula m* = ħ²(d²E/dk²)⁻¹",
      "Explained negative curvature d²E/dk² < 0 near band top gives m* < 0",
      "Connected missing negative-mass electron to a positive-mass, +e hole",
    ],
  },
  {
    id: "sa-3",
    topicId: "magnetism",
    unitId: "unit-3",
    marks: 2,
    question:
      "Distinguish between Soft and Hard magnetic materials using their B–H hysteresis loops and give one application of each.",
    keyFormula: "\\text{Energy loss/cycle} = \\oint H\\,dB",
    modelAnswer:
      "Soft magnets (e.g., silicon steel, permalloy) have a narrow hysteresis loop with low coercivity $H_c$, high initial permeability, and minimal hysteresis energy loss — ideal for transformer cores and electromagnets. Hard magnets (e.g., NdFeB, Alnico) have a wide loop with high retentivity $B_r$ and high coercivity $H_c$ — ideal for permanent magnets and electric motors.",
    rubricChecklist: [
      "Contrasted loop area (narrow vs wide) and coercivity H_c",
      "Mentioned retentivity B_r and energy loss per cycle",
      "Gave valid materials/applications for both soft and hard magnets",
    ],
  },
  {
    id: "sa-4",
    topicId: "superconductivity-qubits",
    unitId: "unit-3",
    marks: 2,
    question:
      "Why is the Meissner effect considered proof that a superconductor is not merely a 'perfect conductor'?",
    keyFormula: "B = 0 \\implies \\chi_m = -1",
    modelAnswer:
      "A hypothetical perfect conductor ($\\rho = 0$) cooled in a magnetic field would trap existing magnetic flux inside it (by Lenz's law, $dB/dt = 0$). A true superconductor actively EXPELS all magnetic flux from its interior when cooled below $T_c$ regardless of field history, yielding $B = 0$ and $\\chi_m = -1$ (perfect diamagnetism).",
    rubricChecklist: [
      "Explained that perfect conductivity alone would trap existing flux",
      "Stated active flux expulsion below T_c (path-independent thermodynamic state)",
      "Stated B = 0 and χ_m = -1",
    ],
  },
  {
    id: "sa-5",
    topicId: "radiation-einstein",
    unitId: "unit-4",
    marks: 2,
    question:
      "Explain why population inversion cannot be achieved in thermal equilibrium and why a metastable state is essential.",
    keyFormula: "\\frac{N_2}{N_1} = e^{-h\\nu / k_B T} < 1",
    modelAnswer:
      "In thermal equilibrium, the Boltzmann distribution gives $N_2/N_1 = \\exp(-h\\nu/k_BT)$, which is strictly less than $1$ for any finite positive temperature $T$, so absorption always dominates stimulated emission. A metastable state has a long spontaneous lifetime ($\\sim 10^{-3}\\,\\text{s}$ vs $\\sim 10^{-9}\\,\\text{s}$), allowing pumped atoms to accumulate there until $N_2 > N_1$.",
    rubricChecklist: [
      "Quoted Boltzmann factor exp(-hν/k_BT) < 1",
      "Concluded N₂ < N₁ so absorption dominates in equilibrium",
      "Contrasted metastable lifetime (~10⁻³ s) vs ordinary excited state (~10⁻⁹ s)",
    ],
  },
  {
    id: "sa-6",
    topicId: "laser-systems-cavity",
    unitId: "unit-4",
    marks: 2,
    question:
      "How does a GaAs/AlGaAs Double Heterostructure dramatically reduce the threshold current density of a semiconductor laser?",
    keyFormula: "E_{Fc} - E_{Fv} > h\\nu > E_g",
    modelAnswer:
      "Sandwiching a thin active GaAs layer between wider-bandgap, lower-refractive-index AlGaAs cladding layers provides dual confinement: (1) Carrier confinement via band-offset potential barriers prevents electrons/holes from diffusing away, and (2) Optical confinement via total internal reflection guides photons inside the active gain region, cutting $J_{\\text{th}}$ from $\\sim 50\\,000$ down to $\\sim 600\\,\\text{A/cm}^2$.",
    rubricChecklist: [
      "Identified GaAs active layer + wider-gap AlGaAs cladding",
      "Explained carrier confinement (potential well)",
      "Explained optical confinement (higher refractive index in GaAs)",
    ],
  },
  {
    id: "sa-7",
    topicId: "laser-applications",
    unitId: "unit-4",
    marks: 2,
    question:
      "Explain the twin-image problem in inline holography and how off-axis holography resolves it.",
    keyFormula: "I = |O+R|^2 = |O|^2 + |R|^2 + O^*R + OR^*",
    modelAnswer:
      "When the hologram is illuminated by the reference wave $R$, the cross terms $OR^*$ and $O^*R$ simultaneously reconstruct both the true 3D virtual image and a conjugate real image. In Gabor's inline setup, both lie along the same optic axis and blur each other. Off-axis (Leith–Upatnieks) holography introduces $R$ at an angle $\\theta$, separating the zero-order, virtual, and conjugate beams into distinct directions.",
    rubricChecklist: [
      "Wrote interference intensity with cross terms O*R + OR*",
      "Described overlap of virtual and real (conjugate) images inline",
      "Explained angular separation using a tilted off-axis reference beam",
    ],
  },
  {
    id: "sa-8",
    topicId: "dielectrics-nlo",
    unitId: "unit-4",
    marks: 2,
    question:
      "Describe the structural phase transition in BaTiO₃ across its Curie temperature T_c ≈ 120°C.",
    keyFormula: "T_c \\approx 120^\\circ\\text{C}",
    modelAnswer:
      "Above $T_c \\approx 120^\\circ\\text{C}$, $\\text{BaTiO}_3$ has a centrosymmetric cubic perovskite structure with the $\\text{Ti}^{4+}$ ion at the exact body center, so it is paraelectric ($P_s = 0$). Below $120^\\circ\\text{C}$, the $\\text{Ti}^{4+}$ ion displaces off-center relative to the $\\text{O}^{2-}$ octahedron, stretching the cell into a non-centrosymmetric tetragonal ferroelectric phase with spontaneous polarization $P_s$ and a switchable $P$–$E$ hysteresis loop.",
    rubricChecklist: [
      "Stated T_c ≈ 120°C",
      "Described cubic paraelectric phase above T_c (Ti⁴⁺ centered)",
      "Described tetragonal ferroelectric phase below T_c (off-center Ti⁴⁺, P_s ≠ 0)",
    ],
  },
];

export const DERIVATION_NUMERICAL_BANK: DerivationNumericalQuestion[] = [
  {
    id: "dn-num-cu",
    topicId: "free-electron-gas",
    unitId: "unit-3",
    kind: "numerical",
    marks: 4,
    title: "Fermi Energy, Fermi Velocity & Fermi Temperature of Copper",
    prompt:
      "Copper has free electron density n = 8.47 × 10²⁸ m⁻³. Calculate (a) Fermi energy E_F in eV, (b) Fermi velocity v_F, and (c) Fermi temperature T_F.",
    givenData: [
      "n = 8.47 × 10²⁸ m⁻³",
      "h = 6.626 × 10⁻³⁴ J·s, m_e = 9.11 × 10⁻³¹ kg",
      "e = 1.602 × 10⁻¹⁹ C, k_B = 1.38 × 10⁻²³ J/K",
    ],
    steps: [
      {
        stepTitle: "Step 1: Write Fermi Energy Formula",
        explanation:
          "From integrating the 3D density of states $g(E)$ from $0$ to $E_F$:",
        latex: "E_F = \\frac{h^2}{8 m_e}\\left(\\frac{3n}{\\pi}\\right)^{2/3}",
      },
      {
        stepTitle: "Step 2: Substitute Values for Copper",
        explanation: "Compute $(3n/\\pi)^{2/3}$ first, then multiply by $h^2/(8m_e)$:",
        latex:
          "\\left(\\frac{3 \\times 8.47 \\times 10^{28}}{\\pi}\\right)^{2/3} = (8.088 \\times 10^{28})^{2/3} = 1.870 \\times 10^{19}\\,\\text{m}^{-2}",
      },
      {
        stepTitle: "Step 3: Evaluate E_F in Joules & eV",
        explanation: "Divide by $1.602 \\times 10^{-19}$ to convert Joules to eV:",
        latex:
          "E_F = \\frac{(6.626 \\times 10^{-34})^2}{8 \\times 9.11 \\times 10^{-31}} \\times 1.870 \\times 10^{19} = 1.127 \\times 10^{-18}\\,\\text{J} = 7.04\\,\\text{eV}",
      },
      {
        stepTitle: "Step 4: Compute v_F and T_F",
        explanation: "Use $E_F = \\frac{1}{2}m_e v_F^2$ and $T_F = E_F / k_B$:",
        latex:
          "v_F = \\sqrt{\\frac{2 E_F}{m_e}} = 1.57 \\times 10^6\\,\\text{m/s}, \\qquad T_F = \\frac{E_F}{k_B} = 8.17 \\times 10^4\\,\\text{K}",
      },
    ],
    finalAnswer: "E_F = 7.04 eV, v_F = 1.57 × 10⁶ m/s, T_F = 81,700 K",
  },
  {
    id: "dn-num-hc",
    topicId: "superconductivity-qubits",
    unitId: "unit-3",
    kind: "numerical",
    marks: 4,
    title: "Critical Magnetic Field H_c(T) of Lead (Pb)",
    prompt:
      "Lead has a critical temperature T_c = 7.18 K and critical magnetic field H_c(0) = 6.5 × 10⁴ A/m at 0 K. Find (a) H_c at T = 4.2 K and (b) the temperature at which H_c drops to half its 0 K value.",
    givenData: ["T_c = 7.18 K", "H_c(0) = 6.5 × 10⁴ A/m", "T = 4.2 K"],
    steps: [
      {
        stepTitle: "Step 1: Parabolic Critical Field Law",
        explanation: "Relate critical field $H_c(T)$ to $H_c(0)$ and $T/T_c$:",
        latex: "H_c(T) = H_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^2\\right]",
      },
      {
        stepTitle: "Step 2: Evaluate H_c at 4.2 K",
        explanation: "Substitute $T/T_c = 4.2/7.18 = 0.585$:",
        latex:
          "H_c(4.2) = 6.5\\times 10^4 \\left[1 - (0.585)^2\\right] = 6.5\\times 10^4 \\times 0.658 = 4.28 \\times 10^4\\,\\text{A/m}",
      },
      {
        stepTitle: "Step 3: Find T when H_c(T) = 0.5 H_c(0)",
        explanation: "Set $1 - (T/T_c)^2 = 0.5$ and solve for $T$:",
        latex:
          "\\left(\\frac{T}{T_c}\\right)^2 = 0.5 \\implies T = \\frac{T_c}{\\sqrt{2}} = \\frac{7.18}{1.414} = 5.08\\,\\text{K}",
      },
    ],
    finalAnswer: "H_c(4.2 K) = 4.28 × 10⁴ A/m; T(half-field) = 5.08 K",
  },
  {
    id: "dn-num-b21",
    topicId: "radiation-einstein",
    unitId: "unit-4",
    kind: "numerical",
    marks: 4,
    title: "Calculate Einstein Coefficients A₂₁ & B₂₁ from Spontaneous Lifetime",
    prompt:
      "A He–Ne laser transition at λ = 632.8 nm has a spontaneous emission lifetime τ_sp = 10⁻⁷ s. Calculate Einstein coefficients A₂₁ and B₂₁.",
    givenData: [
      "λ = 632.8 × 10⁻⁹ m",
      "τ_sp = 10⁻⁷ s",
      "h = 6.626 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s",
    ],
    steps: [
      {
        stepTitle: "Step 1: Find A₂₁ and Frequency ν",
        explanation: "$A_{21}$ is simply the reciprocal of spontaneous lifetime:",
        latex:
          "A_{21} = \\frac{1}{\\tau_{\\text{sp}}} = 1.0 \\times 10^7\\,\\text{s}^{-1}, \\qquad \\nu = \\frac{c}{\\lambda} = 4.74 \\times 10^{14}\\,\\text{Hz}",
      },
      {
        stepTitle: "Step 2: Apply Second Einstein Relation",
        explanation: "Rearrange $A_{21}/B_{21} = 8\\pi h\\nu^3 / c^3$ for $B_{21}$:",
        latex: "B_{21} = \\frac{A_{21} c^3}{8 \\pi h \\nu^3} = \\frac{A_{21} \\lambda^3}{8 \\pi h}",
      },
      {
        stepTitle: "Step 3: Substitute Numerical Values",
        explanation: "Using the convenient wavelength form avoids huge powers of $\\nu$:",
        latex:
          "B_{21} = \\frac{10^7 \\times (6.328 \\times 10^{-7})^3}{8\\pi \\times 6.626 \\times 10^{-34}} = 1.52 \\times 10^{20}\\,\\text{m}^3\\text{J}^{-1}\\text{s}^{-2}",
      },
    ],
    finalAnswer: "A₂₁ = 1.0 × 10⁷ s⁻¹, B₂₁ = 1.52 × 10²⁰ m³/(J·s²)",
  },
  {
    id: "dn-num-gth",
    topicId: "laser-systems-cavity",
    unitId: "unit-4",
    kind: "numerical",
    marks: 4,
    title: "Laser Cavity Mode Spacing Δν & Threshold Gain g_th",
    prompt:
      "A 50 cm optical laser cavity has internal loss α = 0.002 cm⁻¹, high-reflectivity mirror R₁ = 0.99, and output coupler R₂ = 0.90. Calculate (a) longitudinal mode spacing Δν and (b) threshold gain coefficient g_th.",
    givenData: ["L = 50 cm = 0.50 m", "α = 0.002 cm⁻¹ = 0.20 m⁻¹", "R₁ = 0.99, R₂ = 0.90"],
    steps: [
      {
        stepTitle: "Step 1: Compute Longitudinal Mode Spacing",
        explanation: "Standing waves require $L = n\\lambda/2$, giving:",
        latex:
          "\\Delta\\nu = \\frac{c}{2L} = \\frac{3 \\times 10^8}{2 \\times 0.50} = 3.0 \\times 10^8\\,\\text{Hz} = 300\\,\\text{MHz}",
      },
      {
        stepTitle: "Step 2: Write Threshold Gain Formula",
        explanation: "From round-trip gain $R_1 R_2 e^{2(g_{\\text{th}}-\\alpha)L} = 1$:",
        latex: "g_{\\text{th}} = \\alpha + \\frac{1}{2L}\\ln\\!\\left(\\frac{1}{R_1 R_2}\\right)",
      },
      {
        stepTitle: "Step 3: Substitute Values (in cm⁻¹)",
        explanation: "Evaluate $\\ln(1/(0.99 \\times 0.90)) = \\ln(1.1223) = 0.1154$:",
        latex:
          "g_{\\text{th}} = 0.002 + \\frac{0.1154}{2 \\times 50} = 0.002 + 0.001154 = 0.00315\\,\\text{cm}^{-1} = 0.315\\,\\text{m}^{-1}",
      },
    ],
    finalAnswer: "Δν = 300 MHz, g_th = 0.00315 cm⁻¹ (0.315 m⁻¹)",
  },
  {
    id: "dn-num-cm",
    topicId: "dielectrics-nlo",
    unitId: "unit-4",
    kind: "numerical",
    marks: 4,
    title: "Clausius–Mossotti Electronic Polarizability of Silicon",
    prompt:
      "Elemental Silicon (cubic crystal) has relative permittivity ε_r = 11.9 and atomic density N = 5.0 × 10²⁸ m⁻³. Using the Clausius–Mossotti relation, find its electronic polarizability α_e.",
    givenData: [
      "ε_r = 11.9",
      "N = 5.0 × 10²⁸ m⁻³",
      "ε₀ = 8.854 × 10⁻¹² F/m",
    ],
    steps: [
      {
        stepTitle: "Step 1: State Clausius–Mossotti Relation",
        explanation: "Derived from the Lorentz local field $E_{\\text{loc}} = E + P/(3\\varepsilon_0)$:",
        latex: "\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{N \\alpha_e}{3 \\varepsilon_0}",
      },
      {
        stepTitle: "Step 2: Solve for α_e",
        explanation: "Rearrange to isolate electronic polarizability $\\alpha_e$:",
        latex: "\\alpha_e = \\frac{3\\varepsilon_0}{N}\\left(\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}\\right)",
      },
      {
        stepTitle: "Step 3: Evaluate Numerically",
        explanation: "Compute $(\\varepsilon_r - 1)/(\\varepsilon_r + 2) = 10.9 / 13.9 = 0.7842$:",
        latex:
          "\\alpha_e = \\frac{3 \\times 8.854 \\times 10^{-12}}{5.0 \\times 10^{28}} \\times 0.7842 = 4.17 \\times 10^{-40}\\,\\text{F}\\cdot\\text{m}^2",
      },
    ],
    finalAnswer: "α_e = 4.17 × 10⁻⁴⁰ F·m²",
  },
  {
    id: "dn-der-einstein",
    topicId: "radiation-einstein",
    unitId: "unit-4",
    kind: "derivation",
    marks: 4,
    title: "Derive Einstein's A & B Relations Using Planck's Radiation Law",
    prompt:
      "Starting from rate equations in thermal equilibrium, derive B₁₂ = B₂₁ and A₂₁ / B₂₁ = 8πhν³ / c³.",
    steps: [
      {
        stepTitle: "Step 1: Write Thermal Equilibrium Rate Balance",
        explanation: "Total upward absorption rate equals total downward emission rate:",
        latex: "B_{12} N_1 \\rho(\\nu) = A_{21} N_2 + B_{21} N_2 \\rho(\\nu)",
      },
      {
        stepTitle: "Step 2: Solve for Spectral Energy Density ρ(ν)",
        explanation: "Collect $\\rho(\\nu)$ terms and divide numerator & denominator by $B_{21} N_2$:",
        latex:
          "\\rho(\\nu) = \\frac{A_{21}/B_{21}}{\\frac{B_{12}}{B_{21}}\\left(\\frac{N_1}{N_2}\\right) - 1}",
      },
      {
        stepTitle: "Step 3: Substitute Boltzmann Ratio",
        explanation: "In thermal equilibrium, $N_1 / N_2 = \\exp(h\\nu / k_B T)$:",
        latex:
          "\\rho(\\nu) = \\frac{A_{21}/B_{21}}{\\frac{B_{12}}{B_{21}} e^{h\\nu / k_B T} - 1}",
      },
      {
        stepTitle: "Step 4: Match with Planck's Radiation Law",
        explanation: "Comparing directly with $\\rho(\\nu) = \\frac{8\\pi h\\nu^3}{c^3}\\frac{1}{e^{h\\nu/k_BT} - 1}$ yields:",
        latex: "B_{12} = B_{21}, \\qquad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}",
      },
    ],
    finalAnswer: "B₁₂ = B₂₁ and A₂₁ / B₂₁ = 8πhν³ / c³",
  },
];
