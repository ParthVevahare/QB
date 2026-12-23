import type { SolutionStep, WorkedSolution } from "./questions";
import type { PhysicsQuestion } from "./physics";

const W = "Wave Optics",
  P = "Photonics",
  Q = "Quantum Mechanics",
  S = "Basics of Semiconductors and Electromagnetism";
function step(
  heading: string,
  text: string,
  ...equations: string[]
): SolutionStep {
  return { heading, text, equations };
}
function fig(
  diagram: NonNullable<SolutionStep["diagram"]>,
  heading: string,
  text: string,
  ...eq: string[]
): SolutionStep {
  return { ...step(heading, text, ...eq), diagram };
}
function solve(
  steps: SolutionStep[],
  text: string,
  ...equations: string[]
): WorkedSolution {
  return { steps, final: { text, equations } };
}

function paper(code: string, name: string) {
  return (
    ref: string,
    marks: number,
    topic: string,
    attempt: string,
    title: string,
    solution: WorkedSolution,
  ): PhysicsQuestion => ({
    id:
      "ep-" +
      code +
      "-" +
      ref.toLowerCase().replaceAll("(", "-").replaceAll(")", ""),
    paper: name,
    ref,
    number: 0,
    marks,
    topic,
    attempt,
    title,
    solution,
  });
}
const kt = paper("kt-2026", "KT May 2026");
const nov = paper("nov25-216", "26 Nov 2025 (216U06C102)");
const may = paper("may25-216", "7 May 2025 (216U06C102)");
const dec = paper("dec24-216", "Dec 2024 (50 marks)");
const old = paper("dec24-116", "Dec 2024 (100 marks)");
const feb = paper("feb23-116", "Feb 2023 (100 marks)");
const two = "Attempt any two of three",
  one = "Attempt either part",
  all = "Compulsory",
  four = "Attempt any four of six",
  excerpt = "Excerpt · 10 marks for the original question";
const intrinsic = [
  step(
    "Write the nondegenerate carrier densities",
    "Let N_c and N_v be effective densities of states at the conduction and valence edges. Thermal equilibrium gives",
    "n=N_c e^{-(E_c-E_F)/kT}",
    "p=N_v e^{-(E_F-E_v)/kT}",
  ),
  step(
    "Use charge neutrality",
    "An intrinsic sample creates electrons and holes in pairs. Set n = p and take natural logarithms.",
    "\\ln(N_c/N_v)=(E_c+E_v-2E_i)/kT",
    "E_i=\\frac{E_c+E_v}{2}+\\frac{kT}{2}\\ln\\frac{N_v}{N_c}",
  ),
  fig(
    "bands",
    "Identify the midpoint approximation",
    "When the two effective densities are equal, the logarithm vanishes. Unequal densities shift the intrinsic level slightly away from midgap.",
    "N_c=N_v\\quad\\Rightarrow\\quad E_i=(E_c+E_v)/2",
  ),
];
const occupation = step(
  "Interpret the Fermi level",
  "At equilibrium the Fermi level is the electron chemical potential. A state at this energy has half occupancy at positive temperature. Moving it towards the conduction band increases the electron population.",
  "f(E)=\\frac{1}{1+\\exp[(E-E_F)/kT]},\\qquad f(E_F)=\\tfrac12",
);
const currents = [
  fig(
    "drift",
    "Start with drift",
    "Take q as the positive elementary charge. Electrons drift against the field and holes along it. Multiplying each velocity by its signed charge density makes both conventional drift currents point along the field.",
    "\\mathbf J_{n,d}=qn\\mu_n\\mathbf E,\\quad \\mathbf J_{p,d}=qp\\mu_p\\mathbf E",
  ),
  fig(
    "diffusion",
    "Add diffusion",
    "Particle flux is minus the diffusion coefficient times the concentration gradient. The negative electron charge reverses that sign in the electron current.",
    "\\mathbf J_{n,\\mathrm{diff}}=qD_n\\nabla n,\\quad\\mathbf J_{p,\\mathrm{diff}}=-qD_p\\nabla p",
  ),
];
const aperture = [
  step(
    "Apply Snell’s law at entry",
    "Let θ be the acceptance half-angle in a medium of index n₀. The marginal meridional ray makes angle r with the axis of a straight step-index core.",
    "n_0\\sin\\theta_a=n_1\\sin r",
  ),
  step(
    "Use the limiting reflection",
    "The ray meets the core wall at the critical angle measured from its normal. Replace sin r by the cosine of this angle.",
    "i_c=90^\\circ-r,\\quad\\sin i_c=n_2/n_1",
    "\\mathrm{NA}=n_0\\sin\\theta_a=n_1\\cos i_c=\\sqrt{n_1^2-n_2^2}",
  ),
];
const cutoff = step(
  "Set the single-mode limit",
  "For a circular step-index core of radius a, the first higher-order mode reaches cutoff at V ≈ 2.405. Use the free-space wavelength. For single-mode design choose a radius below this boundary.",
  "V=\\frac{2\\pi a}{\\lambda}\\mathrm{NA},\\quad a_c=\\frac{2.405\\lambda}{2\\pi\\,\\mathrm{NA}}",
);
const matter = [
  step(
    "Connect momentum and wavelength",
    "A freely moving particle carries a matter wave. Its phase varies with wave number k. Faster particles of the same mass have shorter wavelengths.",
    "p=\\hbar k,\\quad k=2\\pi/\\lambda,\\quad\\lambda=h/p",
  ),
  step(
    "Use nonrelativistic energy",
    "For mass m and kinetic energy K, eliminate the speed. A charge of magnitude |q| accelerated from rest through a potential difference of magnitude U gains energy |q|U.",
    "K=p^2/(2m),\\qquad\\lambda=\\frac h{\\sqrt{2mK}}",
    "\\lambda=\\frac h{\\sqrt{2m|q|U}}",
  ),
];
const uncertainty = step(
  "State the uncertainty principle",
  "Position and its conjugate momentum cannot both have arbitrarily small standard deviations in the same state. This bound is intrinsic to the state. Treat the quoted localization length as Δx for the usual exam estimate.",
  "\\Delta x\\,\\Delta p_x\\ge\\frac{\\hbar}{2}=\\frac{h}{4\\pi}",
);
const nucleus = [
  step(
    "Estimate a nuclear confinement scale",
    "Take a representative nuclear length of 1 fm. Confining an electron this tightly requires a very large momentum spread.",
    "\\Delta p_x c\\ge\\frac{\\hbar c}{2\\Delta x}\\simeq\\frac{197.3\\,\\mathrm{MeV\\,fm}}{2(1\\,\\mathrm{fm})}=98.7\\,\\mathrm{MeV}",
  ),
  step(
    "Check the energy regime",
    "This momentum scale is much larger than the electron rest energy divided by c. The relativistic kinetic energy scale far exceeds typical beta electron energies. The argument rules against pre-existing, confined nuclear electrons. Beta decay creates an electron during the decay. Atomic electrons can still have nonzero probability density inside a nucleus.",
    "K\\sim\\sqrt{(pc)^2+(0.511\\,\\mathrm{MeV})^2}-0.511\\,\\mathrm{MeV}\\approx98\\,\\mathrm{MeV}",
  ),
];
const born = step(
  "Interpret the probability density",
  "The wave function is a complex amplitude. Its modulus squared gives probability per unit length. For a normalized state the probability in an interval is the area under that density.",
  "P(a\\le x\\le b)=\\int_a^b\\psi^*\\psi\\,dx,\\qquad\\int_{-\\infty}^{\\infty}|\\psi|^2dx=1",
);
const valid = step(
  "Check admissibility",
  "An ordinary bound-state wave function must be single-valued, finite and square-integrable. It is continuous in a finite potential and has a continuous first derivative where the potential is finite and nonsingular.",
);
const film = [
  step(
    "Compare two reflected rays",
    "Let a parallel film have thickness t and index n. At external incidence i the ray refracts to r. The second ray travels down and back before it emerges parallel to the first. Compare them on a common outgoing wavefront in air.",
    "\\text{Internal optical path}=2nt/\\cos r",
    "\\text{External correction}=2t\\tan r\\sin i",
  ),
  step(
    "Subtract the external path",
    "Snell’s law gives sin i = n sin r. The correction removes the path already travelled by the first ray.",
    "D=\\frac{2nt}{\\cos r}-2t\\tan r\\sin i=2nt\\cos r",
  ),
  step(
    "Account for phase reversal",
    "For a film in air, reflection at the upper, lower-to-higher index boundary adds π. Reflection back into the film at the lower boundary adds no reversal. Use vacuum wavelength λ.",
    "\\delta=\\frac{4\\pi nt\\cos r}{\\lambda}+\\pi",
  ),
];
const maxima = step(
  "Set the phase difference",
  "A bright reflection needs an integer number of full cycles. A dark reflection needs an odd number of half cycles. With exactly one phase reversal the conditions are",
  "2nt\\cos r=(m+\\tfrac12)\\lambda\\quad\\text{(bright)}",
  "2nt\\cos r=m\\lambda\\quad\\text{(dark)},\\quad m=0,1,\\ldots",
);
const threshold = [
  step(
    "Trace one round trip",
    "Let g and α be intensity gain and distributed internal loss per unit length. A pass of length L multiplies intensity by exp[(g−α)L]. Two passes and mirror power reflectivities R₁, R₂ give",
    "I_{\\rm return}=I_0R_1R_2e^{2(g-\\alpha)L}",
  ),
  step(
    "Balance gain against loss",
    "At threshold a resonant mode returns with its starting intensity. Take the logarithm and solve for g. Above this value the small signal can grow.",
    "R_1R_2 e^{2(g_{\\rm th}-\\alpha)L}=1",
    "g_{\\rm th}=\\alpha+\\underbrace{\\frac1{2L}\\ln\\frac1{R_1R_2}}_{\\alpha_m}",
  ),
];
const vector = [
  step(
    "Define the gradient",
    "A scalar field changes most rapidly along its gradient. The magnitude gives the largest directional derivative and the vector is normal to a regular level surface.",
    "\\nabla f=(f_x,f_y,f_z)",
  ),
  step(
    "Distinguish flux from rotation",
    "Divergence gives outward flux per unit volume in the small-volume limit. Curl gives oriented circulation per unit area. For a smooth vector field with components P, Q and R, subscripts below denote partial derivatives.",
    "\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z",
    "\\nabla\\times\\mathbf F=(R_y-Q_z,P_z-R_x,Q_x-P_y)",
  ),
  step(
    "Take the cross derivatives",
    "Here P = x + y, Q = x + z and R = y − z. Opposite cross derivatives cancel in every component.",
    "\\nabla\\times\\mathbf F=(1-1,0-0,1-1)=\\mathbf0",
  ),
  step(
    "Construct a potential",
    "Integrate P in x, then match the y and z derivatives to Q and R. This gives a globally defined potential on all of three-dimensional space.",
    "\\phi=\\tfrac12x^2+xy+yz-\\tfrac12z^2+C,\\qquad\\nabla\\phi=\\mathbf F",
  ),
];
export function additionalPhysics(
  einstein: WorkedSolution,
  fibre: WorkedSolution,
): PhysicsQuestion[] {
  const rates = einstein.steps.slice(0, 4);
  const emission = [
    rates[0],
    { ...rates[2], diagram: "transitions" as const },
    rates[3],
  ];
  const advantage = step(
    "Explain optical amplification",
    "Stimulated photons reinforce the incident mode. In a population-inverted gain medium this can overcome absorption. Resonator feedback selects modes, so the output can be directional, coherent and spectrally narrow.",
  );
  const normalize = solve(
    [
      born,
      step(
        "Scale an arbitrary amplitude",
        "Let u be any nonzero square-integrable function. Its total squared norm I must be finite. Multiplication by A scales every probability by |A|².",
        "I=\\int |u|^2dx,\\quad |A|^2I=1",
      ),
      step(
        "Check the result",
        "Integrate over the entire allowed domain. The constant phase can be chosen freely.",
        "\\int\\left|\\frac{u}{\\sqrt I}\\right|^2dx=\\frac II=1",
      ),
    ],
    "A normalized state gives total probability one.",
    "\\psi=u/\\sqrt I",
  );
  const ordinals: Record<string, number> = {};
  return [
    kt(
      "Q1(i)",
      5,
      W,
      two,
      "Derive the condition for maxima in the light reflected from a thin parallel film.",
      solve(
        [...film, maxima],
        "With one phase reversal, the round-trip path must equal an odd multiple of half a wavelength.",
        "2nt\\cos r=(2m+1)\\lambda/2",
      ),
    ),
    kt(
      "Q1(ii)",
      5,
      W,
      two,
      "What is a diffraction grating? Explain its resolving power and obtain an expression for it.",
      solve(
        [
          step(
            "Define the grating",
            "A transmission grating has many parallel, equally spaced slits. At normal incidence the path difference between neighbours is d sin θ for pitch d. Integer wavelengths give a principal maximum of order m.",
            "d\\sin\\theta=m\\lambda",
          ),
          step(
            "Locate the first minimum",
            "With N equally illuminated slits, the first zero occurs when the extra phase between neighbours is 2π/N. The N phasors then complete a closed polygon. For small angular shifts",
            "d\\cos\\theta\\,\\delta\\theta\\simeq\\lambda/N",
          ),
          step(
            "Apply Rayleigh’s criterion",
            "Two nearby spectral lines are just resolved when one peak falls at the other’s first minimum. Differentiate the grating equation at fixed order and equate this separation to the width above.",
            "d\\cos\\theta\\,\\Delta\\theta\\simeq |m|\\Delta\\lambda",
            "|m|\\Delta\\lambda=\\lambda/N",
          ),
        ],
        "Resolving power compares the wavelength with the smallest distinguishable separation. More illuminated slits or a higher order improves resolution.",
        "R=\\lambda/\\Delta\\lambda=|m|N",
      ),
    ),
    kt(
      "Q1(iii)",
      5,
      W,
      two,
      "A plane transmission grating produces the second principal maximum at 30° for wavelength 5 × 10⁻⁵ cm. How many lines per centimetre are ruled on it?",
      solve(
        [
          step(
            "Find the pitch",
            "At normal incidence set the path difference to two wavelengths. Keep lengths in centimetres.",
            "d=\\frac{m\\lambda}{\\sin\\theta}=\\frac{2(5\\times10^{-5})}{0.5}=2\\times10^{-4}\\,\\mathrm{cm}",
          ),
          step(
            "Invert the spacing",
            "Each period occupies d centimetres, so divide one centimetre by the pitch.",
            "1/(2\\times10^{-4})=5000",
          ),
        ],
        "The ruling density is 5,000 lines per centimetre.",
      ),
    ),
    kt(
      "Q2(i)",
      10,
      P,
      one,
      "Explain absorption, spontaneous emission and stimulated emission with their rate equations. Find the limiting overall loss for a 15 cm laser cavity with mirror reflectivities 100% and 97.9% and gain 3.54 × 10⁻⁴ cm⁻¹.",
      solve(
        [
          ...rates,
          ...threshold,
          step(
            "Check the printed data",
            "Use power reflectivities as fractions. Even with zero internal loss the two mirrors alone impose the following loss per centimetre.",
            "\\alpha_m=\\frac{\\ln(1/0.979)}{30}=7.075\\times10^{-4}\\,\\mathrm{cm^{-1}}",
            "\\alpha_{\\rm max}=g-\\alpha_m=-3.535\\times10^{-4}\\,\\mathrm{cm^{-1}}",
          ),
        ],
        "Total loss including mirrors can be at most 3.54 × 10⁻⁴ cm⁻¹. Mirror loss already exceeds that limit. The negative internal loss would require additional gain, so no passive cavity with these data can lase.",
      ),
    ),
    kt(
      "Q2(ii)",
      10,
      P,
      one,
      "Derive the relation between numerical aperture, acceptance angle and fractional index difference in a step-index fibre. Find NA and the acceptance angle for core and cladding indices 1.46 and 1.42.",
      solve(
        [
          ...aperture,
          step(
            "Express NA in terms of Δ",
            "Substitute the cladding index in terms of the fractional index difference. Neglect the quadratic term only for weak guidance.",
            "\\Delta=(n_1-n_2)/n_1,\\quad n_2=n_1(1-\\Delta)",
            "\\mathrm{NA}=n_1\\sqrt{2\\Delta-\\Delta^2}\\simeq n_1\\sqrt{2\\Delta}",
          ),
          step(
            "Use the exact formula in air",
            "Here n₀ = 1. Take the inverse sine to obtain the half-angle of the cone.",
            "\\sqrt{1.46^2-1.42^2}=\\sqrt{0.1152}=0.33941",
          ),
        ],
        "The numerical aperture is dimensionless.",
        "\\mathrm{NA}\\approx0.3394,\\quad\\theta_a=\\sin^{-1}(0.33941)\\approx19.84^\\circ",
      ),
    ),
    kt(
      "Q3(i)",
      10,
      Q,
      one,
      "Explain Heisenberg’s uncertainty principle. Estimate the momentum uncertainty of an electron confined to a 0.1 nm well and its percentage for a mean speed of 10⁷ m/s.",
      solve(
        [
          uncertainty,
          step(
            "Convert the width",
            "Use 0.1 nm = 10⁻¹⁰ m. A precise spread would require the state in the well.",
            "\\Delta p_x\\ge\\frac{6.63\\times10^{-34}}{4\\pi(10^{-10})}=5.276\\times10^{-25}\\,\\mathrm{kg\\,m/s}",
          ),
          step(
            "Compare with the momentum scale",
            "Use the given mean speed to set the reference magnitude.",
            "mv=9.1\\times10^{-31}(10^7)=9.1\\times10^{-24}\\,\\mathrm{kg\\,m/s}",
            "100\\frac{5.276\\times10^{-25}}{9.1\\times10^{-24}}\\approx5.80",
          ),
        ],
        "The estimated lower bound is 5.28 × 10⁻²⁵ kg m/s, about 5.80% of mv.",
      ),
    ),
    kt(
      "Q3(ii)",
      10,
      Q,
      one,
      "State three conditions for a valid wave function. Explain its probabilistic interpretation and normalization. Normalize φ(x) = Ax on 0 ≤ x ≤ 1.",
      solve(
        [
          valid,
          born,
          step(
            "Integrate on the specified domain",
            "Use the entire interval as the domain. For a complex A the squared modulus contributes |A|².",
            "1=\\int_0^1|Ax|^2dx=|A|^2[x^3/3]_0^1=|A|^2/3",
          ),
        ],
        "A constant phase leaves all probabilities unchanged. Choosing A real and positive gives",
        "A=\\sqrt3,\\qquad\\phi(x)=\\sqrt3\\,x",
      ),
    ),
    kt(
      "Q4",
      10,
      S,
      all,
      "(i) Show when the intrinsic Fermi level lies midway between the band edges. (ii) State the drift and diffusion current densities for intrinsic and extrinsic semiconductors.",
      solve(
        [
          ...intrinsic,
          ...currents,
          step(
            "Specialize the carrier densities",
            "In homogeneous intrinsic material at equilibrium n = p = nᵢ. For doped material use the actual densities, with np = nᵢ² in nondegenerate equilibrium. Electrons dominate in strongly n-type material and holes in strongly p-type material. Spatially uniform concentrations give zero diffusion.",
            "\\mathbf J_{d,i}=qn_i(\\mu_n+\\mu_p)\\mathbf E",
            "\\mathbf J_{\\rm diff,i}=q(D_n-D_p)\\nabla n_i",
          ),
        ],
        "The equal-density-of-states model puts the intrinsic level at midgap. In either material sum both carrier contributions.",
        "\\mathbf J=q(n\\mu_n+p\\mu_p)\\mathbf E+q(D_n\\nabla n-D_p\\nabla p)",
      ),
    ),
    kt(
      "Q5",
      10,
      S,
      all,
      "Explain gradient and curl with examples. Can F = (x²y, y − xy², 0) be a magnetic field? Find the gradient of T = xy + yz + zx.",
      solve(
        [
          vector[0],
          fig(
            "gradient",
            "Example of a gradient",
            "For f = x + y² the gradient at (1, 1) is (1, 2). Its dot product with the tangent (−2, 1) is zero.",
            "\\nabla f=(1,2y,0)",
          ),
          fig(
            "curl",
            "Measure local circulation",
            "Curl points along the local rotation axis by the right-hand rule. For rigid rotation in the xy plane the z component is the difference of two derivatives.",
            "\\nabla\\times(-y,x,0)=(0,0,1-(-1))=(0,0,2)",
          ),
          step(
            "Test the magnetic field",
            "Read the second component as y − xy² and take zero z component. A magnetic flux density must have zero divergence everywhere.",
            "\\nabla\\cdot\\mathbf F=2xy+1-2xy=1",
          ),
          step(
            "Differentiate T separately",
            "Hold the other two coordinates fixed each time. Each product contributes to two derivatives.",
            "T_x=y+z,\\quad T_y=x+z,\\quad T_z=x+y",
          ),
        ],
        "F fails the zero-divergence test. The temperature gradient is",
        "\\nabla T=(y+z,x+z,x+y)",
      ),
    ),

    nov(
      "Q1",
      10,
      P,
      two,
      "(i) Explain spontaneous and stimulated emission and the advantages of stimulated emission. (ii) Find the limiting single-mode radius at 850 nm for indices 1.4 and 1.399. (iii) Distinguish single-mode and multimode fibres.",
      solve(
        [
          ...emission,
          advantage,
          cutoff,
          step(
            "Compute the limiting radius",
            "Assume a step-index core. Work in micrometres to obtain the radius directly.",
            "\\mathrm{NA}=\\sqrt{1.4^2-1.399^2}=0.05291",
            "a_c=\\frac{2.405(0.850)}{2\\pi(0.05291)}\\,\\mu\\mathrm m\\approx6.15\\,\\mu\\mathrm m",
          ),
          step(
            "Compare the guided modes",
            "At fixed wavelength and NA, a small core below cutoff guides only the fundamental spatial mode. A larger core above cutoff supports several paths and is usually easier to couple light into.",
          ),
          step(
            "Connect modes to bandwidth",
            "Different group delays broaden a multimode pulse. Grading the index reduces this spread. Single-mode fibre avoids intermodal dispersion, although chromatic dispersion remains.",
          ),
        ],
        "Stimulated emission amplifies the selected mode. Use a radius below about 6.15 μm for single-mode operation. Single-mode fibre suits long links and multimode fibre suits short links.",
      ),
    ),
    nov(
      "Q2(i)",
      10,
      S,
      one,
      "Show that the intrinsic Fermi level is at midgap. Find its distance from the conduction edge after doping Si with 10¹⁶ donors/cm³, given nᵢ = 10¹⁰ cm⁻³ and a 1.12 eV gap.",
      solve(
        [
          ...intrinsic,
          step(
            "Find the upward shift",
            "Assume complete ionization, negligible compensation and nondegenerate statistics. Since the donor concentration greatly exceeds nᵢ, use n ≈ N_D. Divide the doped electron density by its intrinsic value.",
            "n/n_i=e^{(E_F-E_i)/kT},\\quad E_F-E_i=kT\\ln(10^6)",
          ),
          step(
            "Subtract from half the gap",
            "Temperature is unspecified. For an illustrative 300 K take k = 1.38 × 10⁻²³ J/K and divide by 1.6 × 10⁻¹⁹ J/eV.",
            "E_c-E_F=0.56\\,\\mathrm{eV}-kT\\ln(10^6)",
            "0.56-8.625\\times10^{-5}(300)\\ln(10^6)=0.2025",
          ),
        ],
        "At the assumed 300 K, the Fermi level is about 0.203 eV below the conduction edge.",
      ),
    ),
    nov(
      "Q3(i)",
      10,
      Q,
      one,
      "Find the de Broglie wavelength of a proton accelerated through 100 kV and its minimum momentum uncertainty for a position uncertainty of 0.1 nm.",
      solve(
        [
          ...matter,
          step(
            "Calculate the proton momentum",
            "Starting from rest the proton gains 100 keV. This is small compared with its rest energy. Use the proton mass in kilograms.",
            "K=(1.6\\times10^{-19})(10^5)=1.6\\times10^{-14}\\,\\mathrm J",
            "p=\\sqrt{2(1.67\\times10^{-27})K}=7.31\\times10^{-21}\\,\\mathrm{kg\\,m/s}",
            "\\lambda=6.63\\times10^{-34}/p=9.07\\times10^{-14}\\,\\mathrm m",
          ),
          uncertainty,
          step(
            "Convert the position spread",
            "Use Δx = 10⁻¹⁰ m. The lower bound is independent of the acceleration voltage.",
            "\\Delta p_x\\ge6.63\\times10^{-34}/(4\\pi\\times10^{-10})",
          ),
        ],
        "The wavelength is 9.07 × 10⁻¹⁴ m. The minimum momentum spread is 5.28 × 10⁻²⁵ kg m/s.",
      ),
    ),
    nov(
      "Q4",
      10,
      S,
      all,
      "Find the curl and divergence of E = C(xy, 2yz, 3zx), where C is constant.",
      solve(
        [
          vector[1],
          step(
            "Calculate the three differences",
            "Pull C outside the derivatives. For the first component differentiate 3zx in y and subtract the z derivative of 2yz. Cycle the variables for the remaining components.",
            "\\nabla\\times\\mathbf E=C(0-2y,0-3z,0-x)",
          ),
          step(
            "Sum the diagonal derivatives",
            "Differentiate xy in x, 2yz in y and 3zx in z.",
            "\\partial_x(xy)=y,\\quad\\partial_y(2yz)=2z,\\quad\\partial_z(3zx)=3x",
          ),
        ],
        "The curl is a vector and the divergence is a scalar.",
        "\\nabla\\times\\mathbf E=-C(2y,3z,x)",
        "\\nabla\\cdot\\mathbf E=C(y+2z+3x)",
      ),
    ),
    may(
      "Q1(i)",
      5,
      P,
      two,
      "Which pumping scheme is preferred for laser operation? Use the absorption and emission rates to obtain the relations between Einstein coefficients.",
      {
        ...einstein,
        steps: [
          step(
            "Compare pumping schemes",
            "A four-level scheme generally makes inversion easier than a three-level scheme. Pump atoms above the upper laser level, allow rapid relaxation into that long-lived level and rapidly empty the lower laser level. A small upper population can then exceed the lower one. The choice of optical or electrical pumping depends on the medium.",
          ),
          ...einstein.steps,
        ],
      },
    ),
    may(
      "Q1(ii)",
      5,
      P,
      two,
      "A 5 mW laser signal falls to 0.25 mW after 50 km of fibre. Calculate the attenuation coefficient and name the fibre preferred for long-distance communication.",
      solve(
        [
          step(
            "Find the power loss",
            "Both powers are in milliwatts. For a power ratio use 10 times the common logarithm.",
            "L_{\\rm dB}=10\\log_{10}(5/0.25)=10\\log_{10}20=13.0103\\,\\mathrm{dB}",
          ),
          step(
            "Divide by the length",
            "Assume all loss is along the fibre. The positive coefficient measures loss per kilometre.",
            "\\alpha=13.0103/50=0.2602\\,\\mathrm{dB/km}",
          ),
        ],
        "Attenuation is about 0.260 dB/km. Low-loss single-mode silica fibre is preferred for long distances because it avoids intermodal pulse broadening.",
      ),
    ),
    may(
      "Q1(iii)",
      5,
      P,
      "Excerpt · 5 marks for the original part",
      "Excerpt from Q1(iii) — Why is stimulated emission preferred over spontaneous emission for laser operation?",
      solve(
        [...emission, advantage],
        "Spontaneous emission can seed the field. Stimulated emission adds photons to the same optical mode and provides coherent amplification.",
      ),
    ),
    may(
      "Q2(i)",
      10,
      S,
      one,
      "Explain the significance of the Fermi level and derive its intrinsic position with a band diagram. For Ge with gap 0.66 eV at 27 °C, find the electron occupation probabilities at the conduction and valence edges.",
      solve(
        [
          occupation,
          ...intrinsic,
          step(
            "Specify the states",
            "The distribution applies to individual states. Assume intrinsic Ge with equal effective densities of states. The edges lie 0.33 eV on either side of Eᵢ. Use 27 °C ≈ 300 K.",
            "kT=(8.625\\times10^{-5})(300)=0.025875\\,\\mathrm{eV}",
          ),
          step(
            "Evaluate both signs",
            "The energy offset is positive at the conduction edge and negative at the valence edge. Symmetry gives complementary probabilities.",
            "f(E_c)=\\frac1{1+e^{0.33/0.025875}}\\approx2.892\\times10^{-6}",
            "f(E_v)=1-f(E_c)\\approx0.999997108",
          ),
        ],
        "A conduction-edge state is nearly empty and a valence-edge state nearly full. Whole-band populations would also require the density of states.",
      ),
    ),
    may(
      "Q3(i)",
      10,
      Q,
      one,
      "Explain the matter wave function and give forms of the de Broglie wavelength. Compare an electron and a 10 g bullet moving at 180 km/h. Use uncertainty to discuss whether electrons can be confined in nuclei.",
      solve(
        [
          born,
          ...matter,
          step(
            "Put both objects in SI units",
            "The common speed is 180/3.6 = 50 m/s. The bullet has mass 0.010 kg. Use λ = h/(mv).",
            "\\lambda_e=\\frac{6.63\\times10^{-34}}{(9.1\\times10^{-31})50}=1.46\\times10^{-5}\\,\\mathrm m",
            "\\lambda_b=\\frac{6.63\\times10^{-34}}{0.010(50)}=1.326\\times10^{-33}\\,\\mathrm m",
          ),
          uncertainty,
          ...nucleus,
        ],
        "The electron wavelength is about 14.6 μm. The bullet’s much greater momentum makes its diffraction negligible. Nuclear confinement would require an enormous electron momentum spread.",
      ),
    ),
    may(
      "Q4",
      10,
      S,
      excerpt,
      "Excerpt from Q4 — For Φ = xy²z² + x²z³ and F = (x², 2y², 4z), find ∇Φ at (1, −2, 3) and div F at (−2, 1, 3).",
      solve(
        [
          step(
            "Differentiate both monomials",
            "Compute each scalar derivative before substituting coordinates.",
            "\\Phi_x=y^2z^2+2xz^3,\\quad \\Phi_y=2xyz^2",
            "\\Phi_z=2xy^2z+3x^2z^2",
          ),
          step(
            "Evaluate at the first point",
            "Keep the sign of y in the second component.",
            "\\nabla\\Phi=(36+54,-36,24+27)",
          ),
          step(
            "Change points for the divergence",
            "Take the x, y and z derivatives of the respective components and add.",
            "\\nabla\\cdot\\mathbf F=2x+4y+4=-4+4+4",
          ),
        ],
        "The gradient and divergence at their respective points are",
        "\\nabla\\Phi=(90,-36,51),\\qquad\\nabla\\cdot\\mathbf F=4",
      ),
    ),

    dec(
      "Q1(i)",
      5,
      P,
      two,
      "Explain stimulated absorption, stimulated emission and spontaneous emission.",
      solve(
        rates,
        "Absorption removes a photon. Stimulated emission adds a matching photon, while spontaneous emission occurs even when the incident radiation density is zero.",
      ),
    ),
    dec(
      "Q1(ii)",
      5,
      P,
      two,
      "What is intermodal dispersion? Why is it lower in graded-index fibre?",
      solve(
        [
          step(
            "Follow a short pulse",
            "Several guided modes can carry the same pulse. A difference between the fastest and slowest transit times spreads its arrival and can cause successive pulses to overlap.",
            "\\Delta t=t_{\\rm slow}-t_{\\rm fast}",
          ),
          ...fibre.steps.slice(0, 3),
        ],
        "An approximately parabolic index profile brings modal transit times closer together and reduces pulse broadening.",
      ),
    ),
    dec(
      "Q2(i)",
      10,
      S,
      one,
      "Discuss how doping changes the Fermi level. Find intrinsic silicon resistivity for electron and hole mobilities 0.13 and 0.05 m²/(V s) and intrinsic concentration 10¹⁰ cm⁻³.",
      solve(
        [
          occupation,
          fig(
            "bands",
            "Relate doping to the shift",
            "At fixed temperature, donors increase n and move the level towards the conduction band. Acceptors increase p and move it towards the valence band. In the nondegenerate regime",
            "E_F-E_i=kT\\ln(n/n_i)=-kT\\ln(p/n_i)",
          ),
          step(
            "Convert to SI",
            "A cubic metre contains 10⁶ cubic centimetres. In the intrinsic sample both densities equal nᵢ.",
            "n=p=10^{10}\\times10^6=10^{16}\\,\\mathrm{m^{-3}}",
          ),
          step(
            "Add electron and hole conductivity",
            "Use the positive elementary charge in coulombs.",
            "\\sigma=qn_i(\\mu_n+\\mu_p)",
            "=(1.6\\times10^{-19})(10^{16})(0.18)=2.88\\times10^{-4}\\,\\mathrm{S/m}",
          ),
        ],
        "Resistivity is the reciprocal of conductivity.",
        "\\rho=1/\\sigma\\approx3.47\\times10^3\\,\\Omega\\,\\mathrm m",
      ),
    ),
    dec(
      "Q3(i)",
      10,
      Q,
      excerpt,
      "Excerpt from Q3(i) — What is a normalized wave function?",
      normalize,
    ),
    dec(
      "Q3(ii)",
      10,
      Q,
      one,
      "Explain why electrons are not constituents confined inside nuclei. Estimate the momentum uncertainty for an electron in a 1 nm well and the percentage uncertainty at an average speed of 10⁶ m/s.",
      solve(
        [
          uncertainty,
          ...nucleus,
          step(
            "Change to the well scale",
            "Use the paper’s h = 6.62 × 10⁻³⁴ J s and estimate Δx by 10⁻⁹ m. The actual spread depends on the wave function.",
            "\\Delta p_x\\ge\\frac{6.62\\times10^{-34}}{4\\pi(10^{-9})}\\approx5.27\\times10^{-26}\\,\\mathrm{kg\\,m/s}",
          ),
          step(
            "Find the reference momentum",
            "Multiply the electron mass by the stated speed.",
            "mv=(9.1\\times10^{-31})(10^6)=9.1\\times10^{-25}\\,\\mathrm{kg\\,m/s}",
            "100\\frac{5.268\\times10^{-26}}{9.1\\times10^{-25}}\\approx5.79",
          ),
        ],
        "The estimated lower bound in the well is 5.27 × 10⁻²⁶ kg m/s, about 5.79% of mv.",
      ),
    ),
    dec(
      "Q4(ii)",
      10,
      S,
      excerpt,
      "Excerpt from Q4 — Find the curl of F = (yz, xz, xy) and determine whether the field is conservative.",
      solve(
        [
          vector[1],
          step(
            "Compute the differences",
            "For example the y derivative of xy and the z derivative of xz are both x.",
            "\\nabla\\times\\mathbf F=(x-x,y-y,z-z)=\\mathbf0",
          ),
          step(
            "Exhibit a potential",
            "Integrate yz with respect to x. Matching the remaining components forces both derivatives of the arbitrary function to vanish.",
            "\\phi=xyz+g(y,z),\\quad g_y=g_z=0",
          ),
        ],
        "The field is conservative throughout space.",
        "\\mathbf F=\\nabla(xyz),\\qquad\\nabla\\times\\mathbf F=\\mathbf0",
      ),
    ),
    old(
      "Q1(iii)",
      5,
      Q,
      four,
      "Use the uncertainty principle to explain why an electron cannot be a constituent confined in the nucleus.",
      solve(
        [uncertainty, ...nucleus],
        "The energy scale required for nuclear confinement is inconsistent with the picture of stored beta electrons.",
      ),
    ),
    old(
      "Q1(iv)",
      5,
      P,
      four,
      "Obtain the relation between Einstein’s coefficients for laser transitions.",
      einstein,
    ),
    old(
      "Q1(v)",
      5,
      S,
      four,
      "Define the Fermi function, write its equation, explain each term and locate the intrinsic Fermi level.",
      solve(
        [
          occupation,
          step(
            "Read the symbols",
            "Here f is the probability that an available state of energy E is occupied by an electron, E_F is the Fermi level, k is Boltzmann’s constant and T is absolute temperature. Energies and kT must use the same units.",
          ),
          ...intrinsic,
        ],
        "The intrinsic level lies at midgap in the equal-effective-density approximation.",
      ),
    ),
    old(
      "Q2A(i)",
      5,
      W,
      "First alternative of Q2A",
      "Light of wavelength 5893 Å reflects at nearly normal incidence from a soap film of index 1.42. Find the least thickness for a bright reflection.",
      solve(
        [
          ...film,
          maxima,
          step(
            "Choose the smallest order",
            "The soap film is surrounded by air. Set m = 0 and cos r ≈ 1. Convert 5893 Å to 589.3 nm.",
            "2nt=\\lambda/2,\\quad t=\\frac{589.3}{4(1.42)}\\,\\mathrm{nm}",
          ),
        ],
        "The least bright thickness is about 103.75 nm.",
      ),
    ),
    old(
      "Q2A(ii)",
      5,
      P,
      "First alternative of Q2A",
      "Derive the threshold condition for laser emission from a resonant cavity.",
      solve(
        threshold,
        "For a resonant mode the threshold intensity gain per unit length equals distributed loss plus mirror loss.",
        "g_{\\rm th}=\\alpha+\\frac{1}{2L}\\ln\\frac1{R_1R_2}",
      ),
    ),
    old(
      "Q2B(i)",
      10,
      Q,
      one,
      "State de Broglie’s hypothesis. Obtain the wavelength in terms of momentum, energy and accelerating potential. Compare a 100 g object at 100 cm/s with an electron at 3 × 10⁶ m/s.",
      solve(
        [
          ...matter,
          step(
            "Convert the macroscopic data",
            "A mass of 0.100 kg travelling at 1 m/s has momentum 0.100 kg m/s. Use the paper’s Planck constant.",
            "\\lambda_M=6.62\\times10^{-34}/0.100=6.62\\times10^{-33}\\,\\mathrm m",
          ),
          step(
            "Evaluate the electron wavelength",
            "The electron speed is about 1% of the speed of light, so p ≈ mv is adequate.",
            "\\lambda_e=\\frac{6.62\\times10^{-34}}{(9.1\\times10^{-31})(3\\times10^6)}=2.425\\times10^{-10}\\,\\mathrm m",
          ),
        ],
        "The electron wavelength is comparable with atomic spacings, allowing measurable diffraction. The 100 g object has an extremely short wavelength even at its much lower speed.",
      ),
    ),
    old(
      "Q3(i)",
      10,
      P,
      two,
      "Illustrate the index profiles and ray paths in step-index and graded-index fibres. For a step-index fibre with n₁ = 1.480 and n₂ = 1.460, find NA and maximum acceptance angle.",
      solve(
        [
          ...fibre.steps.slice(0, 3),
          ...aperture,
          step(
            "Substitute in air",
            "Use the difference of squares, then take the inverse sine.",
            "\\mathrm{NA}=\\sqrt{(0.020)(2.940)}=0.24249",
            "\\theta_a=\\sin^{-1}(0.24249)\\approx14.03^\\circ",
          ),
        ],
        "The numerical aperture is 0.2425 and the largest launch angle to the axis in air is 14.03°.",
      ),
    ),
    old(
      "Q4(iii)",
      10,
      S,
      two,
      "Define gradient, divergence and curl and explain their physical significance. Find the curl of F = (x + y, x + z, y − z) and test whether it is irrotational.",
      solve(
        vector,
        "The curl vanishes everywhere, so the field is irrotational.",
      ),
    ),
    old(
      "Q5(i)",
      5,
      W,
      four,
      "Explain an antireflection film with a diagram.",
      solve(
        [
          fig(
            "coating",
            "Trace the two reflections",
            "Let the index increase from air to coating to glass. Ray 1 reflects at the top. Ray 2 crosses the coating twice. Both reflections acquire the same π phase change. The diagram separates the rays for clarity. Calculate the thickness at normal incidence.",
            "n_0<n_f<n_s",
          ),
          step(
            "Arrange destructive interference",
            "Only propagation supplies the relative phase. Choose the smallest thickness giving a half-wavelength difference at the design wavelength.",
            "2n_ft=\\lambda_0/2,\\qquad t=\\lambda_0/(4n_f)",
          ),
          step(
            "Match reflection amplitudes",
            "For complete cancellation the two interface amplitude reflection coefficients must be equal. Cross multiplication gives the geometric mean condition.",
            "\\frac{n_0-n_f}{n_0+n_f}=\\frac{n_f-n_s}{n_f+n_s}\\Rightarrow n_f^2=n_0n_s",
          ),
        ],
        "An ideal lossless quarter-wave coating suppresses reflection at the design wavelength.",
        "n_f=\\sqrt{n_0n_s},\\quad t=\\lambda_0/(4n_f)",
      ),
    ),
    old(
      "Q5(iii)",
      5,
      Q,
      four,
      "Explain briefly what is meant by a normalized wave function.",
      normalize,
    ),

    feb(
      "Q1(iv)",
      5,
      W,
      four,
      "Obtain the path difference between two rays reflected from a thin transparent film.",
      solve(
        film,
        "The geometrical optical path difference is 2nt cos r. A single reflection phase reversal adds half a wavelength modulo λ.",
        "D_{\\rm eff}=2nt\\cos r+\\lambda/2\\pmod{\\lambda}",
      ),
    ),
    feb(
      "Q1(v)",
      5,
      S,
      four,
      "Show that for an intrinsic semiconductor the Fermi level lies at (Ec + Ev)/2.",
      solve(
        intrinsic,
        "Under the equal-density-of-states approximation the intrinsic Fermi level is halfway between the conduction and valence edges.",
        "E_F=E_i=(E_c+E_v)/2",
      ),
    ),
    feb(
      "Q2A(i)",
      5,
      W,
      "First alternative of Q2A",
      "A 0.2 cm³ oil drop spreads uniformly over 1 m² of water. Normally incident white light shows one dark band centred at 5500 Å. Find the oil’s refractive index.",
      solve(
        [
          step(
            "Find the film thickness",
            "Convert cubic centimetres to cubic metres, then divide volume by area.",
            "t=\\frac{0.2(10^{-2})^3}{1}\\,\\mathrm m=2\\times10^{-7}\\,\\mathrm m=200\\,\\mathrm{nm}",
          ),
          step(
            "Identify the reflected minimum",
            "Assume observation in reflection and oil with index higher than water. Only the air-to-oil reflection reverses phase. At normal incidence the path inside the film must equal a whole number of wavelengths.",
            "2nt=m\\lambda,\\quad n=\\frac{m(550)}{2(200)}=1.375m",
          ),
          step(
            "Choose the order",
            "For ordinary oil the plausible order is m = 1. The next order would require n = 2.75 and would also produce a minimum near 367 nm. The chosen index exceeds that of water, consistent with the phase assumption.",
          ),
        ],
        "For the first reflected minimum the oil index is 1.375. The order and phase assumptions matter to this inference.",
      ),
    ),
    feb(
      "Q2A(ii)",
      5,
      P,
      "First alternative of Q2A",
      "Define absorption, spontaneous emission, stimulated emission, a metastable state and population inversion.",
      solve(
        [
          ...rates,
          step(
            "Store excitation",
            "A metastable state is an excited state with an unusually long lifetime because rapid radiative transitions are suppressed. Pumping can build a large population there.",
          ),
          step(
            "Compare the populations",
            "For net stimulated gain the downward stimulated rate must exceed absorption. Use the Einstein degeneracy relation.",
            "N_2B_{21}>N_1B_{12},\\qquad g_1B_{12}=g_2B_{21}",
          ),
        ],
        "Population inversion means a larger population per sublevel in the upper laser state. For equal degeneracies this reduces to N₂ > N₁.",
        "N_2/g_2>N_1/g_1",
      ),
    ),
    feb(
      "Q2B(i)",
      10,
      Q,
      one,
      "Use Heisenberg’s principle to discuss nuclear confinement of electrons. For a 1 keV electron localized within 10 nm, find the percentage uncertainty in momentum.",
      solve(
        [
          uncertainty,
          ...nucleus,
          step(
            "Find the 1 keV momentum",
            "Convert kinetic energy to joules. It is small compared with the electron rest energy of 511 keV.",
            "K=10^3(1.6\\times10^{-19})=1.6\\times10^{-16}\\,\\mathrm J",
            "p=\\sqrt{2(9.1\\times10^{-31})K}=1.706\\times10^{-23}\\,\\mathrm{kg\\,m/s}",
          ),
          step(
            "Estimate the relative lower bound",
            "Use 10 nm = 10⁻⁸ m for the position uncertainty.",
            "\\Delta p_x\\ge\\frac{6.63\\times10^{-34}}{4\\pi(10^{-8})}=5.276\\times10^{-27}\\,\\mathrm{kg\\,m/s}",
            "100\\Delta p_x/p\\ge100(5.276\\times10^{-27})/(1.706\\times10^{-23})",
          ),
        ],
        "The estimated minimum percentage uncertainty is about 0.0309%.",
      ),
    ),
    feb(
      "Q3(i)",
      10,
      P,
      two,
      "Derive numerical aperture for a step-index fibre. For 850 nm light, n₁ = 1.480 and n₂ = 1.47, find the single-mode core radius limit, NA and maximum acceptance angle.",
      solve(
        [
          ...aperture,
          step(
            "Evaluate the acceptance cone in air",
            "The refractive index outside the entrance is unity.",
            "\\mathrm{NA}=\\sqrt{1.480^2-1.47^2}=\\sqrt{0.0295}=0.17176",
            "\\theta_a=\\sin^{-1}(0.17176)\\approx9.89^\\circ",
          ),
          cutoff,
          step(
            "Use the radius formula",
            "Express the wavelength in micrometres. The result is a radius, half the core diameter.",
            "a_c=\\frac{2.405(0.850)}{2\\pi\\sqrt{0.0295}}\\,\\mu\\mathrm m\\approx1.894\\,\\mu\\mathrm m",
          ),
        ],
        "Choose a radius below about 1.894 μm. The NA is 0.1718 and the acceptance half-angle in air is 9.89°.",
      ),
    ),
    feb(
      "Q3(ii)",
      10,
      S,
      two,
      "Define drift current, diffusion current and mobility. Intrinsic InSb has resistivity 2 × 10⁻⁴ Ω cm at room temperature and electron and hole mobilities 6 and 0.2 m²/(V s). Find the intrinsic carrier density.",
      solve(
        [
          step(
            "Define mobility",
            "In weak fields mobility is drift speed per unit applied electric field. Its SI unit is m²/(V s).",
            "\\mu=|v_d|/|\\mathbf E|",
          ),
          ...currents,
          step(
            "Use consistent units",
            "One ohm centimetre equals 0.01 ohm metre. In a uniform sample the concentration gradients vanish.",
            "\\rho=2\\times10^{-6}\\,\\Omega\\,\\mathrm m,\\quad \\sigma=1/\\rho=5\\times10^5\\,\\mathrm{S/m}",
          ),
          step(
            "Set the densities equal",
            "Both carrier types conduct. Divide the conductivity by the charge and the sum of mobilities.",
            "n_i=\\frac{\\sigma}{q(\\mu_n+\\mu_p)}=\\frac{5\\times10^5}{(1.6\\times10^{-19})(6.2)}",
          ),
        ],
        "Each carrier species has this concentration.",
        "n_i\\approx5.04\\times10^{23}\\,\\mathrm{m^{-3}}=5.04\\times10^{17}\\,\\mathrm{cm^{-3}}",
      ),
    ),
    feb(
      "Q4(iii)",
      10,
      S,
      two,
      "Define the gradient of a scalar field and give its significance. Find curl and divergence of F = (x + y, x + z, y − z) and show it is conservative.",
      solve(
        [
          ...vector,
          step(
            "Compute the divergence",
            "Sum the derivatives of the first component in x, the second in y and the third in z.",
            "\\nabla\\cdot\\mathbf F=1+0-1=0",
          ),
        ],
        "Both divergence and curl vanish. The scalar potential proves the field is conservative.",
      ),
    ),
    feb(
      "Q5(i)",
      5,
      W,
      four,
      "Why does an oil film on water show different colours? Why do excessively thin films appear black?",
      solve(
        [
          ...film,
          maxima,
          step(
            "Select wavelengths",
            "For oil of index above that of water there is one phase reversal. Different thicknesses and viewing directions change the path difference, so different wavelengths in white light are reinforced.",
            "\\lambda_{\\rm bright}=\\frac{2nt\\cos r}{m+1/2}",
          ),
          step(
            "Take the thin limit",
            "When t is negligible compared with visible wavelengths, the propagation phase tends to zero. The reflected waves remain nearly π apart across the spectrum.",
            "t\\to0\\quad\\Rightarrow\\quad\\delta\\to\\pi",
          ),
        ],
        "Interference selects the colours. A very thin film looks black when the reflected amplitudes nearly cancel. Unequal amplitudes leave some residual reflection.",
      ),
    ),
    feb(
      "Q5(iii)",
      5,
      Q,
      four,
      "Explain de Broglie’s hypothesis, deduce the expression for wavelength and give two properties of matter waves.",
      solve(
        [
          step(
            "Start from the photon analogy",
            "For a photon, combine Planck’s energy relation with the photon momentum. De Broglie proposed extending the resulting wavelength relation to particles with mass.",
            "E=h\\nu=pc,\\quad \\nu=c/\\lambda,\\quad p=h/\\lambda",
          ),
          ...matter,
          step(
            "State two properties",
            "Matter waves show interference and diffraction. A narrow free-particle wave packet travels with the particle’s group velocity. For a nonrelativistic free particle differentiate the kinetic energy with respect to momentum.",
            "v_g=d\\omega/dk=dK/dp=p/m",
          ),
        ],
        "A particle with momentum magnitude p has wavelength h/p, or h/(mv) at nonrelativistic speeds.",
      ),
    ),
  ].map((row) => ({
    ...row,
    number: (ordinals[row.paper] = (ordinals[row.paper] ?? 0) + 1),
  }));
}
