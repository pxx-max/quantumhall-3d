export interface DoubtKnowledgeItem {
  id: string;
  topicId: string;
  topicTitle: string;
  keywords: string[];
  questionExample: string;
  answer: string;
  latex: string;
  analogy: string;
}

export const DOUBT_KB: DoubtKnowledgeItem[] = [
  {
    id: "kb-fermi",
    topicId: "free-electron-gas",
    topicTitle: "Classical & Quantum Free Electron Gas",
    keywords: ["fermi", "fermi-dirac", "f(e)", "temperature", "specific heat", "sommerfeld", "half", "0.5"],
    questionExample: "Why is electronic specific heat linear in T instead of constant?",
    answer:
      "Because electrons obey the Pauli Exclusion Principle, states deep below $E_F$ are completely locked — they have no nearby empty states to jump into when heated! Only the tiny fraction $\\sim T/T_F$ of electrons within $\\sim k_B T$ of the Fermi level can absorb thermal energy, cutting specific heat by a factor of $T/T_F$ so $C_{el} \\propto T$.",
    latex: "C_{el} = \\frac{\\pi^2}{2} n k_B \\left(\\frac{T}{T_F}\\right), \\quad f(E_F) = \\frac{1}{2}",
    analogy:
      "Think of a packed stadium where every lower seat is full: only people in the very top row near the empty upper deck can jump up a row when excited!",
  },
  {
    id: "kb-hall",
    topicId: "band-theory",
    topicTitle: "Band Theory & Effective Mass",
    keywords: ["hole", "negative mass", "effective mass", "positive hall", "zn", "mg", "pb", "curvature"],
    questionExample: "How can an electron have negative effective mass?",
    answer:
      "Effective mass $m^* = \\hbar^2(d^2E/dk^2)^{-1}$ is not the electron's bare mass — it packages the crystal lattice's Bragg-reflection pushback! Near the top of a Brillouin zone, accelerating an electron pushes it harder into Bragg reflection, causing net backward acceleration ($m^* < 0$). Treating the empty spot as a positive-mass, positive-charge HOLE cleanly explains the positive Hall coefficient in Zn, Mg, and Pb.",
    latex: "m^* = \\hbar^2\\left(\\frac{d^2 E}{dk^2}\\right)^{-1}",
    analogy:
      "Think of an air bubble rising in water: gravity pulls water down, so tracking the rising bubble (the 'hole') is far easier than tracking trillions of falling water molecules!",
  },
  {
    id: "kb-kp",
    topicId: "band-theory",
    topicTitle: "Band Theory & Effective Mass",
    keywords: ["kronig", "penney", "bloch", "band gap", "forbidden", "brillouin", "periodic", "direct", "indirect", "gaas", "silicon"],
    questionExample: "Why can't Silicon be used to make efficient laser diodes?",
    answer:
      "Silicon is an INDIRECT band gap semiconductor: its conduction band minimum and valence band maximum sit at different wavevectors $k$. For an electron and hole to recombine and emit a photon, a lattice vibration (phonon) must simultaneously absorb the momentum mismatch $\\Delta k$, making light emission very rare. Direct-gap GaAs and InP align at $\\Delta k = 0$, emitting photons efficiently!",
    latex: "\\cos(ka) = P\\frac{\\sin(Ka)}{Ka} + \\cos(Ka), \\quad \\Delta k = 0 \\text{ (Direct)}",
    analogy:
      "Direct recombination is dropping a ball straight into a hoop beneath it; indirect recombination is bouncing it off a moving backboard (the phonon) first!",
  },
  {
    id: "kb-larmor",
    topicId: "magnetism",
    topicTitle: "Magnetism & Spintronics (GMR)",
    keywords: ["larmor", "precession", "esr", "nmr", "mri", "diamagnetism", "bohr", "lande", "gyromagnetic"],
    questionExample: "Why is ESR in GHz while NMR is in MHz?",
    answer:
      "Larmor precession frequency is inversely proportional to particle mass ($\\omega_L \\propto qB/m$). Since a proton is ~1836 times heavier than an electron, electron spin resonance occurs in the microwave band ($28\\,\\text{GHz/T}$), whereas proton NMR/MRI occurs in the radio-frequency band ($42.6\\,\\text{MHz/T}$).",
    latex: "\\omega_L = \\frac{eB}{2m_e}, \\quad f_{\\text{ESR}} \\approx 28\\,\\text{GHz/T}, \\quad f_{\\text{NMR}} \\approx 42.6\\,\\text{MHz/T}",
    analogy:
      "A light spinning top wobbles far faster than a heavy bowling-ball gyroscope under the exact same torque!",
  },
  {
    id: "kb-ferro",
    topicId: "magnetism",
    topicTitle: "Magnetism & Spintronics (GMR)",
    keywords: ["exchange", "weiss", "curie", "curie-weiss", "hysteresis", "domain", "gmr", "soft", "hard", "brillouin", "langevin"],
    questionExample: "What causes ferromagnetism if magnetic dipole attraction is too weak?",
    answer:
      "Ferromagnetism is driven by the purely quantum Heisenberg Exchange Interaction $E_{\\text{ex}} = -2J_{\\text{ex}}\\mathbf{S}_i\\cdot\\mathbf{S}_j$, which arises from combining Coulomb repulsion with the Pauli Exclusion Principle. When $J_{\\text{ex}} > 0$, parallel spins keep electrons slightly farther apart spatially, lowering electrostatic energy and creating the huge Weiss molecular field!",
    latex: "E_{\\text{ex}} = -2J_{\\text{ex}}\\mathbf{S}_i\\cdot\\mathbf{S}_j, \\quad \\chi = \\frac{C}{T - T_c}, \\quad \\text{GMR} = \\frac{R_{\\uparrow\\downarrow}-R_{\\uparrow\\uparrow}}{R_{\\uparrow\\uparrow}}",
    analogy:
      "Exchange coupling acts like a giant invisible spring locking neighboring compass needles parallel — until thermal shaking above $T_c$ snaps the alignment.",
  },
  {
    id: "kb-super",
    topicId: "superconductivity-qubits",
    topicTitle: "Superconductivity & Transmon Qubits",
    keywords: ["meissner", "cooper", "bcs", "ybco", "josephson", "transmon", "qubit", "anharmonicity", "vortex", "type 1", "type 2", "superconductor"],
    questionExample: "Why do Transmon qubits need a Josephson Junction instead of an ordinary inductor?",
    answer:
      "An ordinary LC resonator has evenly spaced harmonic energy levels ($E_1 - E_0 = E_2 - E_1 = \\hbar\\omega$), so a microwave pulse meant to flip $|0\\rangle \\to |1\\rangle$ leaks into $|2\\rangle$! A Josephson Junction provides nonlinear inductance $L_J = \\Phi_0/(2\\pi I_c \\cos\\phi)$, making level spacing anharmonic ($\\omega_{01} \\neq \\omega_{12}$) so $|0\\rangle$ and $|1\\rangle$ form an isolated 2-level qubit.",
    latex: "L_J(\\phi) = \\frac{\\Phi_0}{2\\pi I_c \\cos\\phi}, \\quad H_c(T) = H_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^2\\right]",
    analogy:
      "A linear LC oscillator is like a ladder with identical rung spacing; a Josephson junction bends the ladder so the first step has a unique height only your microwave key can climb!",
  },
  {
    id: "kb-maser",
    topicId: "radiation-einstein",
    topicTitle: "Radiation–Matter Interaction & Einstein Coefficients",
    keywords: ["maser", "einstein", "spontaneous", "stimulated", "metastable", "inversion", "boltzmann", "planck", "gain"],
    questionExample: "Why did the MASER come before the LASER, and why is inversion impossible in thermal equilibrium?",
    answer:
      "From Einstein's second relation $A_{21}/B_{21} = 8\\pi h\\nu^3 / c^3$, spontaneous emission scales as $\\nu^3$ — making it $\\sim 10^{15}$ times stronger at optical frequencies than microwaves! Maintaining population inversion ($N_2 > N_1$) was therefore much easier in microwaves first. And in thermal equilibrium, $N_2/N_1 = e^{-h\\nu/k_BT} < 1$ always, so external pumping plus a metastable state ($\\sim 10^{-3}\\,\\text{s}$) is mandatory.",
    latex: "B_{12} = B_{21}, \\quad \\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}, \\quad g = \\sigma(N_2 - N_1)",
    analogy:
      "Spontaneous emission is a leak in a bucket: at optical frequencies the hole is a quadrillion times wider, so you need a powerful pump and a metastable dam!",
  },
  {
    id: "kb-cavity",
    topicId: "laser-systems-cavity",
    topicTitle: "Laser Systems, Optical Cavity & Semiconductor Lasers",
    keywords: ["cavity", "resonator", "threshold", "mode spacing", "ruby", "he-ne", "co2", "two-level", "three-level", "four-level", "heterostructure", "bernard"],
    questionExample: "Why is a 4-level laser much easier to run continuously than a 3-level Ruby laser?",
    answer:
      "In a 3-level Ruby laser, the lower lasing level IS the crowded ground state, so you must pump over 50% of all atoms ($N_2 > N/2$) just to reach inversion — demanding intense pulsed flashlamps. In a 4-level laser (He–Ne, CO₂), the lower lasing level sits above ground and empties rapidly ($N_1 \\approx 0$), achieving inversion with tiny pump power for smooth continuous-wave (CW) output!",
    latex: "g_{\\text{th}} = \\alpha + \\frac{1}{2L}\\ln\\!\\left(\\frac{1}{R_1 R_2}\\right), \\quad \\Delta\\nu = \\frac{c}{2L}, \\quad E_{Fc}-E_{Fv} > h\\nu > E_g",
    analogy:
      "A 3-level laser is trying to fill the top floor higher than a crowded lobby; a 4-level laser uses an empty 2nd floor with an express chute straight back to the lobby!",
  },
  {
    id: "kb-apps",
    topicId: "laser-applications",
    topicTitle: "Laser Applications",
    keywords: ["holography", "twin", "off-axis", "doppler", "cooling", "tweezers", "comb", "gradient", "scattering"],
    questionExample: "How do optical tweezers pull a bead toward the laser instead of pushing it away?",
    answer:
      "A tightly focused Gaussian beam has a steep radial and axial intensity gradient. The induced dipole in a high-index dielectric bead feels a Gradient Force $\\mathbf{F}_{\\text{grad}} \\propto \\nabla |\\mathbf{E}|^2$ pulling it toward the brightest focal spot. Using a high-NA lens makes $F_{\\text{grad}} > F_{\\text{scatt}}$ (radiation pressure), locking the particle in a stable 3D light trap!",
    latex: "F_{\\text{grad}} > F_{\\text{scatt}}, \\quad T_D = \\frac{\\hbar\\Gamma}{2k_B}, \\quad I = |O+R|^2",
    analogy:
      "Just like a marble rolling to the bottom of a bowl, a dielectric bead lowers its electrostatic energy by sliding straight into the brightest focus of the beam!",
  },
  {
    id: "kb-nlo",
    topicId: "dielectrics-nlo",
    topicTitle: "Dielectrics, Ferroelectrics & Nonlinear Optics",
    keywords: ["clausius", "mossotti", "lorentz", "batio3", "ferroelectric", "piezo", "pyro", "shg", "532", "1064", "phase matching", "nonlinear", "birefringence", "polarization"],
    questionExample: "Why is phase matching Δk = 0 necessary for Second Harmonic Generation (1064 nm → 532 nm)?",
    answer:
      "Normally dispersion makes $n(2\\omega) > n(\\omega)$, so the 1064 nm fundamental wave and newly generated 532 nm green wave travel at different speeds and slip out of phase, cancelling destructively! By tilting a birefringent non-centrosymmetric crystal (like KTP) so $n_o(\\omega) = n_e(2\\omega)$, we satisfy $\\Delta k = 2k_\\omega - k_{2\\omega} = 0$ and all green wavelets add constructively!",
    latex: "\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{N\\alpha_e}{3\\varepsilon_0}, \\quad \\Delta k = 2k_\\omega - k_{2\\omega} = 0",
    analogy:
      "Imagine pushing a child on a swing: if your pushes (fundamental wave) drift out of sync with the swing (second harmonic), you end up stopping the swing instead of boosting it!",
  },
];
