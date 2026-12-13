export const physics = [
  {
    "id": "ep-ese-2025-q1-i",
    "paper": "ESE 2025",
    "ref": "Q1(i)",
    "number": 1,
    "marks": 5,
    "topic": "Wave Optics",
    "attempt": "Attempt any two of three",
    "title": "What are Newton's rings? Explain with a diagram the experimental arrangement. Why are the rings circular?",
    "solution": "Newton's rings are concentric circular bright and dark interference fringes formed by the interference of light reflected from the top and bottom surfaces of the thin air film between a plano-convex lens (large radius of curvature R) and a flat glass plate.\nArrangement (diagram).\n• A plano-convex lens L rests with its convex face on an optically flat glass plate P.\n• Monochromatic light from an extended source S falls on a glass plate G inclined at 45°. G reflects it vertically down onto the lens and plate.\n• Light reflected from the top and bottom surfaces of the air film returns upward through G and is viewed through a travelling microscope M.\nTheory. For normal incidence, the path difference is 2μt cos r + λ/2, where the extra λ/2 comes from reflection at the denser glass surface.\n• The centre (t = 0) is dark.\n• Dark rings: 2μt = nλ. Bright rings: 2μt = (2n−1)λ/2.\n• With t = r²/2R: Dₙ² = 4nλR (dark rings), and Dₙ² ∝ n.\n• So λ = (Dₙ₊ₖ² − Dₙ²)/(4kR).\nWhy circular. The film thickness t depends only on the distance r from the point of contact (t = r²/2R). Points with equal r have equal thickness, so they have the same path difference. The locus of constant thickness is a circle about the contact point, so the fringes are circular."
  },
  {
    "id": "ep-ese-2025-q1-ii",
    "paper": "ESE 2025",
    "ref": "Q1(ii)",
    "number": 2,
    "marks": 5,
    "topic": "Wave Optics",
    "attempt": "Attempt any two of three",
    "title": "Explain the plane transmission grating, with diagram, and write the formula for the maxima with the meaning of all terms.",
    "solution": "A plane transmission grating is a large number of equidistant, parallel, narrow transparent slits ruled on an opaque or glass plate. A slit has width a, an opaque part has width b, and the grating element is e = a + b. For N lines per cm, e = 1/N cm.\nDiagram. A parallel beam of monochromatic light of wavelength λ falls normally on the grating. A lens focuses the light diffracted at angle θ onto a screen. The undeviated central maximum is at θ = 0, with principal maxima on both sides.\nCondition for principal maxima:\n(a + b) sin θₙ = nλ, n = 0, 1, 2, …\n• (a + b) = grating element (slit width + opaque width)\n• θₙ = angle of diffraction for the n-th order\n• n = order of the spectrum\n• λ = wavelength of light\nThe maximum possible order is nₘₐₓ = ⌊(a + b)/λ⌋, since sin θ ≤ 1."
  },
  {
    "id": "ep-ese-2025-q1-iii",
    "paper": "ESE 2025",
    "ref": "Q1(iii)",
    "number": 3,
    "marks": 5,
    "topic": "Wave Optics",
    "attempt": "Attempt any two of three",
    "title": "Highest order spectrum for λ = 6200 Å with a grating of 6000 lines/cm.",
    "solution": "Grating element e = 1/6000 cm = 1.667 × 10⁻⁴ cm. λ = 6200 Å = 6.2 × 10⁻⁵ cm.\nUsing e sin θ = nλ with sin θ ≤ 1: n ≤ e/λ = 1.667 × 10⁻⁴ / 6.2 × 10⁻⁵ = 2.69.\nThe highest order is n = 2."
  },
  {
    "id": "ep-ese-2025-q2-i",
    "paper": "ESE 2025",
    "ref": "Q2(i)",
    "number": 4,
    "marks": 10,
    "topic": "Photonics",
    "attempt": "Attempt either part",
    "title": "Explain absorption, spontaneous emission and stimulated emission. Obtain the relation between Einstein's coefficients.",
    "solution": "Absorption. An atom in the lower level E₁ absorbs a photon of energy hν = E₂ − E₁ and goes to E₂. The rate is R₁₂ = B₁₂ N₁ ρ(ν).\nSpontaneous emission. An atom in E₂ falls to E₁ on its own, emitting a photon of energy hν in a random direction, with random phase. The rate is R₂₁(sp) = A₂₁ N₂. This light is incoherent.\nStimulated emission. An incident photon of energy hν triggers an atom in E₂ to drop to E₁. The emitted photon has the same frequency, phase, direction and polarization, so the light is coherent. The rate is R₂₁(st) = B₂₁ N₂ ρ(ν).\nHere N₁, N₂ are the populations of the two levels, and ρ(ν) is the energy density of radiation at frequency ν.\nRelations. At thermal equilibrium, upward rate = downward rate: B₁₂ N₁ ρ = A₂₁ N₂ + B₂₁ N₂ ρ\nSo ρ = (A₂₁/B₂₁) · 1 / [(B₁₂/B₂₁)(N₁/N₂) − 1].\nFor equally degenerate levels, the Boltzmann distribution gives N₁/N₂ = e^(hν/kT). Planck's law is ρ = (8πhν³/c³) · 1/(e^(hν/kT) − 1).\nComparing the two expressions:\nB₁₂ = B₂₁ and A₂₁/B₂₁ = 8πhν³/c³.\nThe ratio A₂₁/B₂₁ grows as ν³, so spontaneous emission dominates at high frequency, which is why X-ray and UV lasers are hard to build."
  },
  {
    "id": "ep-ese-2025-q2-ii",
    "paper": "ESE 2025",
    "ref": "Q2(ii)",
    "number": 5,
    "marks": 10,
    "topic": "Photonics",
    "attempt": "Attempt either part",
    "title": "What are step-index and graded-index fibres? Draw the refractive index profile and ray trajectories. Input power 5 mW falls to 0.2 mW after 50 km. Find the attenuation coefficient.",
    "solution": "Step-index fibre. The core has uniform refractive index n₁ and is surrounded by cladding of lower index n₂ (n₁ > n₂), so the index drops abruptly at the core–cladding boundary.\n• Index profile: a rectangular \"step\".\n• Ray path: meridional rays zigzag by total internal reflection, with sharp reflections at the boundary. This causes modal dispersion.\nGraded-index fibre. The core index is highest at the axis and decreases gradually (nearly parabolically) toward the cladding.\n• Index profile: a parabola, highest at the centre.\n• Ray path: rays bend smoothly in sinusoidal or helical paths around the axis. Rays travelling farther go through lower-index regions, where they move faster, so the arrival times equalise. This gives much lower modal dispersion and higher bandwidth than step-index.\nNumerical. Pᵢ = 5 mW, Pₒ = 0.2 mW, L = 50 km.\nα = (10/L) log₁₀(Pᵢ/Pₒ) = (10/50) × log₁₀(25) = 0.2 × 1.398\nα ≈ 0.28 dB/km (total loss ≈ 13.98 dB)."
  },
  {
    "id": "ep-ese-2025-q3-i",
    "paper": "ESE 2025",
    "ref": "Q3(i)",
    "number": 6,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "State and explain de Broglie's hypothesis. Derive the wavelength in terms of (i) momentum, (ii) kinetic energy, (iii) accelerating potential. Discuss the significance for micro and macro particles.",
    "solution": "Hypothesis. Since radiation shows particle nature (photons), matter should show wave nature. A moving particle is associated with a wave, the matter wave, whose wavelength is determined by its momentum.\nDerivation. For a photon, E = hν = hc/λ and E = pc, so λ = h/p. De Broglie applied this to matter:\n(i) λ = h/p = h/mv\n(ii) Kinetic energy K = p²/2m gives p = √(2mK), so λ = h/√(2mK).\n(iii) For a charge q accelerated through potential V, K = qV, so λ = h/√(2mqV). For an electron, λ = h/√(2meV) = 12.27/√V Å.\nSignificance.\n• Micro particles: an electron accelerated through 100 V has λ ≈ 1.23 Å, comparable to atomic spacing. This is observable as electron diffraction by crystals (Davisson–Germer), so the electron microscope is possible.\n• Macro particles: a 0.1 kg ball at 10 m/s has λ = 6.63 × 10⁻³⁴/(0.1 × 10) ≈ 6.6 × 10⁻³⁴ m. This is far smaller than any measurable length, so wave nature is unobservable and classical mechanics applies."
  },
  {
    "id": "ep-ese-2025-q3-ii",
    "paper": "ESE 2025",
    "ref": "Q3(ii)",
    "number": 7,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "State and explain the uncertainty principle, with all associated formulae. Derive the uncertainty product using single-slit diffraction of electrons. A wave function is φ(x) = √(π/2)·x for 0 ≤ x ≤ 1. Find the probability of finding the particle between x = 0.45 and x = 0.55.\nThe wave function is hard to read in the scan. Check the expression against the original paper.",
    "solution": "Statement. It is impossible to determine simultaneously and exactly both members of certain conjugate pairs of observables. The more precisely one is fixed, the less precisely the other is known.\nFormulae (ħ = h/2π):\n• Position–momentum: Δx · Δpₓ ≥ ħ/2\n• Energy–time: ΔE · Δt ≥ ħ/2\n• Angular position–angular momentum: Δθ · ΔL ≥ ħ/2\nDerivation by single-slit diffraction. Electrons of wavelength λ = h/p pass through a slit of width a and form a diffraction pattern.\n• An electron passing through the slit has position uncertainty Δx = a.\n• The first minimum is at a sin θ = λ, so sin θ = λ/a.\n• Most electrons land within the central maximum (|θ| ≤ θ₁), so the spread of the transverse momentum is Δpₓ ≈ p sin θ = pλ/a = h/a.\n• Hence Δx · Δpₓ ≈ h, which is of the order of h, and exact treatment gives ≥ ħ/2. ∎\nNumerical. For the transcribed function, the integral of |φ|² over [0, 1] is π/6. Normalize by dividing the interval integral by this total.\n∫₀.₄₅⁰.⁵⁵ |φ|² dx = (π/6)(0.55³ − 0.45³) ≈ 0.0394.\nP = 0.0394… / (π/6) = 0.07525 ≈ 7.53%. This result assumes φ(x) is proportional to x on [0, 1]."
  },
  {
    "id": "ep-ese-2025-q4",
    "paper": "ESE 2025",
    "ref": "Q4",
    "number": 8,
    "marks": 10,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Compulsory",
    "title": "State the Fermi–Dirac distribution function with meanings of all terms, and its importance. Show that for an intrinsic semiconductor E_F = (E_c + E_v)/2. Show the positions of the Fermi level for P-type and N-type semiconductors.",
    "solution": "Fermi–Dirac function.\nf(E) = 1 / [1 + e^((E − E_F)/kT)]\n• f(E) = probability that an energy state E is occupied by an electron\n• E_F = Fermi energy (level at which f = 1/2)\n• k = Boltzmann constant, T = absolute temperature\nAt T = 0 K, f = 1 for E < E_F and 0 for E > E_F. At E = E_F, f = 1/2 at any T.\nImportance. It gives the occupation probability of electron states for fermions (which obey Pauli's exclusion principle). It is the basis for computing carrier concentrations in metals and semiconductors, and for locating the Fermi level.\nIntrinsic semiconductor: E_F = (E_c + E_v)/2.\nIn the conduction band, E − E_F ≫ kT, so f(E) ≈ e^(−(E − E_F)/kT). Then the electron concentration is n = N_c e^(−(E_c − E_F)/kT).\nThe hole probability is 1 − f(E) ≈ e^(−(E_F − E)/kT), so the hole concentration is p = N_v e^(−(E_F − E_v)/kT).\nFor an intrinsic semiconductor n = p: N_c e^(−(E_c − E_F)/kT) = N_v e^(−(E_F − E_v)/kT)\nTaking logs: E_F = (E_c + E_v)/2 + (kT/2) ln(N_v/N_c).\nFor equal effective masses of electrons and holes, N_c = N_v, so the log term vanishes:\nE_F = (E_c + E_v)/2 ∎\nThe Fermi level lies at the middle of the band gap.\nExtrinsic semiconductors (diagram).\n• N-type (donor impurities): donor levels E_d lie just below E_c. The Fermi level moves up, lying between E_d and E_c, just below the conduction band.\n• P-type (acceptor impurities): acceptor levels E_a lie just above E_v. The Fermi level moves down, lying between E_v and E_a, just above the valence band.\nAt T = 0 K, E_F is exactly midway between E_d and E_c (N-type), or between E_v and E_a (P-type). With rising temperature, both shift toward the mid-gap value."
  },
  {
    "id": "ep-ese-2025-q5-1",
    "paper": "ESE 2025",
    "ref": "Q5(1)",
    "number": 9,
    "marks": 2,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt all five parts",
    "title": "Define drift velocity and mobility for charged particles in semiconductors.",
    "solution": "Drift velocity is the mean velocity acquired by charge carriers under an electric field. Holes drift along the field and electrons drift against it. Mobility is the drift speed per unit field strength, μ = |v_d|/|E|, in m²/(V·s)."
  },
  {
    "id": "ep-ese-2025-q5-2",
    "paper": "ESE 2025",
    "ref": "Q5(2)",
    "number": 10,
    "marks": 2,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt all five parts",
    "title": "Explain briefly the curl of the field.",
    "solution": "The curl of a vector field F is the vector ∇ × F = (∂F_z/∂y − ∂F_y/∂z) i + (∂F_x/∂z − ∂F_z/∂x) j + (∂F_y/∂x − ∂F_x/∂y) k. It measures the rotation (circulation per unit area) of the field at a point. Its direction is the axis of rotation by the right-hand rule. A field with ∇ × F = 0 is irrotational (conservative), for example the electrostatic field."
  },
  {
    "id": "ep-ese-2025-q5-3",
    "paper": "ESE 2025",
    "ref": "Q5(3)",
    "number": 11,
    "marks": 2,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt all five parts",
    "title": "Find the gradient of f(x, y) = x + y².",
    "solution": "∇f = (∂f/∂x) i + (∂f/∂y) j = i + 2y j."
  },
  {
    "id": "ep-ese-2025-q5-4",
    "paper": "ESE 2025",
    "ref": "Q5(4)",
    "number": 12,
    "marks": 2,
    "topic": "Photonics",
    "attempt": "Attempt all five parts",
    "title": "The acceptance angle of an optical fibre is 25°. Find the refractive index of the cladding if the core index is 1.52.",
    "solution": "For air outside, sin θ₀ = √(n₁² − n₂²).\nsin 25° = 0.4226, so n₂² = n₁² − sin²θ₀ = (1.52)² − (0.4226)² = 2.3104 − 0.1786 = 2.1318.\nn₂ ≈ 1.46"
  },
  {
    "id": "ep-ese-2025-q5-5",
    "paper": "ESE 2025",
    "ref": "Q5(5)",
    "number": 13,
    "marks": 2,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt all five parts",
    "title": "What is diffusion of charge carriers? Define the diffusion coefficient.",
    "solution": "Diffusion is the movement of charge carriers from a region of higher concentration to a region of lower concentration, caused by a concentration gradient (not by an electric field). Diffusion coefficient D is the constant of proportionality in the particle flux law Γ = −D (dn/dx); it is the number of carriers crossing unit area per unit time per unit concentration gradient (units m²/s). It is related to mobility by the Einstein relation D/μ = kT/q."
  }
];
