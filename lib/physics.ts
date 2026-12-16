import type { WorkedSolution } from "./questions";

type PhysicsQuestion = {
  id: string;
  paper: string;
  ref: string;
  number: number;
  marks: number;
  topic: string;
  attempt: string;
  title: string;
  solution: WorkedSolution;
};

export const physics: PhysicsQuestion[] = [
  {
    "id": "ep-ese-2025-q1-i",
    "paper": "ESE 2025",
    "ref": "Q1(i)",
    "number": 1,
    "marks": 5,
    "topic": "Wave Optics",
    "attempt": "Attempt any two of three",
    "title": "What are Newton's rings? Explain with a diagram the experimental arrangement. Why are the rings circular?",
    "solution": {
      "steps": [
        {
          "heading": "Identify the two reflecting surfaces",
          "text": "Newton’s rings are alternating bright and dark circular fringes seen in reflected light. A thin air film separates the curved face of a plano-convex lens from a flat glass plate. The two reflected rays come from the upper and lower boundaries of that same film.",
          "equations": []
        },
        {
          "heading": "Set up the apparatus",
          "text": "Rest the convex side of a large-radius lens on a clean optical flat. Use a glass plate inclined at 45° to direct monochromatic light nearly normally onto the film. Focus a travelling microscope through the inclined plate onto the film.",
          "diagram": "rings",
          "equations": []
        },
        {
          "heading": "Explain the dark centre",
          "text": "Reflection at the air-to-glass boundary introduces a phase change of π. The other reflection has no phase reversal. At normal incidence the rays therefore have an effective path difference of twice the air thickness t plus half a wavelength.",
          "equations": [
            "\\Delta=2t+\\frac{\\lambda}{2}"
          ]
        },
        {
          "heading": "Apply the interference conditions in reflected light",
          "text": "At contact t = 0, so the central rays cancel. A gap or dust at the point of contact can spoil this dark centre.",
          "equations": [
            "\\text{Dark: }2t=m\\lambda,\\quad m=0,1,2,\\ldots",
            "\\text{Bright: }2t=(m+\\tfrac12)\\lambda"
          ]
        },
        {
          "heading": "Relate thickness to radius",
          "text": "At a distance r from contact, the lens surface is part of a sphere of radius R. Neglect t² because the film is very thin compared with R.",
          "equations": [
            "r^2+(R-t)^2=R^2",
            "r^2=2Rt-t^2\\approx2Rt"
          ]
        },
        {
          "heading": "Substitute the dark-fringe condition",
          "text": "All points at the same radius have equal thickness and hence the same phase difference. Increasing the order by one increases r² by a constant, so successive rings get closer together.",
          "equations": [
            "r_m^2=m\\lambda R,\\qquad D_m^2=4m\\lambda R"
          ]
        }
      ],
      "final": {
        "text": "The rings are circular because the film thickness depends only on distance from the point of contact. The reflected pattern has a dark centre, and the diameter of its mth dark ring is",
        "equations": [
          "D_m=2\\sqrt{m\\lambda R}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Define the grating",
          "text": "A plane transmission grating has many parallel, equally spaced transparent slits. If a is the width of a clear slit and b is the width of the opaque strip beside it, their sum is the centre-to-centre spacing d.",
          "equations": [
            "d=a+b=\\frac1N"
          ]
        },
        {
          "heading": "Set up the incident beam",
          "text": "Here N is the number of lines per unit length. Shine a parallel monochromatic beam normally onto the grating. A converging lens collects rays travelling at the same angle and focuses them at the same point in its focal plane.",
          "equations": []
        },
        {
          "heading": "Compare neighbouring slits A and B",
          "text": "Their incident waves are in phase. Draw AC perpendicular to the ray leaving B. The extra distance BC travelled from B is the projection of AB onto the diffracted direction. Measure θ from the grating normal.",
          "diagram": "grating",
          "equations": [
            "AB=d,\\qquad BC=d\\sin\\theta"
          ]
        },
        {
          "heading": "Convert path difference to phase difference",
          "text": "For constructive interference the phase difference must be a whole number of complete cycles.",
          "equations": [
            "\\delta=\\frac{2\\pi}{\\lambda}d\\sin\\theta",
            " \\delta=2\\pi m\\quad\\Rightarrow\\quad d\\sin\\theta_m=m\\lambda"
          ]
        },
        {
          "heading": "Interpret the orders",
          "text": "The wavelength is λ, the signed order is m and θₘ is the direction of its principal maximum. The central beam is undeviated. Positive and negative orders occur symmetrically on the two sides.",
          "equations": [
            "m=0,\\pm1,\\pm2,\\ldots,\\qquad \\sin\\theta_m=\\frac{m\\lambda}{d}"
          ]
        }
      ],
      "final": {
        "text": "At normal incidence the principal maxima satisfy the grating equation. Only orders with a physically possible sine can occur.",
        "equations": [
          "(a+b)\\sin\\theta_m=m\\lambda,\\qquad \\lvert m\\rvert\\lambda\\le d"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2025-q1-iii",
    "paper": "ESE 2025",
    "ref": "Q1(iii)",
    "number": 3,
    "marks": 5,
    "topic": "Wave Optics",
    "attempt": "Attempt any two of three",
    "title": "Calculate the highest spectral order obtainable with monochromatic light of wavelength 6200 Å and a grating of 6000 lines/cm.",
    "solution": {
      "steps": [
        {
          "heading": "Convert the wavelength to metres",
          "text": "One ångström is 10⁻¹⁰ metre.",
          "equations": [
            "\\lambda=6200\\times10^{-10}\\ \\mathrm{m}=6.20\\times10^{-7}\\ \\mathrm{m}"
          ]
        },
        {
          "heading": "Convert line density to lines per metre",
          "text": "Then take its reciprocal to find the slit spacing.",
          "equations": [
            "N=6000\\times100=6.00\\times10^5\\ \\mathrm{m}^{-1}",
            "d=\\frac1N=1.6667\\times10^{-6}\\ \\mathrm{m}"
          ]
        },
        {
          "heading": "Use the grating equation at normal incidence",
          "text": "Because sin θ cannot exceed 1, the order has an upper bound.",
          "equations": [
            "m\\lambda=d\\sin\\theta\\le d",
            "m\\le\\frac{d}{\\lambda}=\\frac{1.6667\\times10^{-6}}{6.20\\times10^{-7}}\\approx2.688"
          ]
        },
        {
          "heading": "Test the two nearest integers",
          "text": "Rounding up to 3 would require an impossible sine. The second order is allowed on both sides of the central beam.",
          "diagram": "orders",
          "equations": [
            "\\sin\\theta_2=2(0.372)=0.744",
            "\\sin\\theta_3=3(0.372)=1.116>1"
          ]
        }
      ],
      "final": {
        "text": "The highest possible order is the second order. The five possible directions are 0, ±1 and ±2.",
        "equations": [
          "m_{\\max}=2,\\qquad \\theta_2\\approx48.1^\\circ"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Set up a two-level atom",
          "text": "Let E₁ and E₂ be the lower and upper energies. N₁ and N₂ are their populations, g₁ and g₂ are their degeneracies, and ρ(ν) is the radiation energy density per unit frequency. A resonant photon has energy",
          "equations": [
            "h\\nu=E_2-E_1"
          ]
        },
        {
          "heading": "Absorption",
          "text": "An atom initially at E₁ absorbs a resonant photon and rises to E₂. The rate is proportional to both the lower-state population and the available radiation. B₁₂ is the absorption coefficient.",
          "diagram": "transitions",
          "equations": [
            "R_{\\rm abs}=N_1B_{12}\\rho(\\nu)"
          ]
        },
        {
          "heading": "Spontaneous emission",
          "text": "An excited atom drops to E₁ without an incident photon. The emitted photon has a random phase and direction across the ensemble. A₂₁ is the probability per unit time of this transition.",
          "equations": [
            "R_{\\rm sp}=N_2A_{21}"
          ]
        },
        {
          "heading": "Stimulated emission",
          "text": "An incident resonant photon induces a downward transition. The added photon occupies the same optical mode, with the same frequency, direction and polarization and a definite phase relation. B₂₁ describes this process.",
          "equations": [
            "R_{\\rm st}=N_2B_{21}\\rho(\\nu)"
          ]
        },
        {
          "heading": "Impose thermal equilibrium",
          "text": "The upward rate balances the sum of the two downward rates. Collect the terms in ρ and divide by N₂B₂₁.",
          "equations": [
            "N_1B_{12}\\rho=N_2A_{21}+N_2B_{21}\\rho",
            "\\rho=\\frac{A_{21}/B_{21}}{(N_1/N_2)(B_{12}/B_{21})-1}"
          ]
        },
        {
          "heading": "Use the Boltzmann distribution at absolute temperature T",
          "text": "The ratio includes the number of states at each energy. Here k is Boltzmann’s constant.",
          "equations": [
            " \\frac{N_1}{N_2}=\\frac{g_1}{g_2}e^{h\\nu/(kT)}",
            "\\rho=\\frac{A_{21}/B_{21}}{\\dfrac{g_1 B_{12}}{g_2 B_{21}}e^{h\\nu/(kT)}-1}"
          ]
        },
        {
          "heading": "Compare with Planck’s law in free space",
          "text": "For the two expressions to agree at every temperature, the exponential coefficients and the numerators must separately match.",
          "equations": [
            "\\rho(\\nu)=\\frac{8\\pi h\\nu^3/c^3}{e^{h\\nu/(kT)}-1}"
          ]
        }
      ],
      "final": {
        "text": "The Einstein relations are shown below. For equally degenerate levels the absorption and stimulated-emission coefficients are equal.",
        "equations": [
          "g_1B_{12}=g_2B_{21},\\qquad\\frac{A_{21}}{B_{21}}=\\frac{8\\pi h\\nu^3}{c^3}",
          "g_1=g_2\\implies B_{12}=B_{21}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Compare the refractive-index profiles",
          "text": "In a step-index fibre, the core has constant index n₁ up to radius a. At the boundary the index drops abruptly to the lower cladding value n₂. In a graded-index fibre, the index is highest on the axis and decreases smoothly towards n₂, often with a nearly parabolic profile.",
          "diagram": "profiles",
          "equations": []
        },
        {
          "heading": "Trace the rays",
          "text": "In the step-index core a guided meridional ray travels in straight segments and reflects internally at the boundary. In the graded core, continuous refraction bends rays back towards the higher index near the axis.",
          "diagram": "rays",
          "equations": []
        },
        {
          "heading": "Explain the effect on pulses",
          "text": "In a multimode step-index fibre, oblique rays travel farther than axial rays, so parts of a pulse arrive at different times. In a graded fibre, rays away from the axis travel faster because n is lower. This partly compensates for their longer paths and reduces intermodal dispersion.",
          "equations": [
            "v\\approx\\frac{c}{n}"
          ]
        },
        {
          "heading": "Calculate the input-to-output power ratio",
          "text": "Both readings are in mW, so the units cancel. The surviving fraction is 4%.",
          "equations": [
            "\\frac{P_{\\rm in}}{P_{\\rm out}}=\\frac{5}{0.2}=25,\\qquad\\frac{P_{\\rm out}}{P_{\\rm in}}=0.04"
          ]
        },
        {
          "heading": "Convert the ratio to total loss in decibels",
          "text": "The factor is 10 because the readings are powers.",
          "equations": [
            "L_{\\rm dB}=10\\log_{10}(25)=13.9794\\ \\mathrm{dB}"
          ]
        },
        {
          "heading": "Find the attenuation coefficient",
          "text": "Divide the total loss by the fibre length to obtain the loss per kilometre.",
          "equations": [
            "\\alpha=\\frac{13.9794}{50}=0.279588\\ \\mathrm{dB/km}"
          ]
        }
      ],
      "final": {
        "text": "The 50 km fibre has a total loss of about 13.98 dB. Its attenuation coefficient is",
        "equations": [
          "\\alpha\\approx0.28\\ \\mathrm{dB/km}"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2025-q3-i",
    "paper": "ESE 2025",
    "ref": "Q3(i)",
    "number": 6,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "State and explain de Broglie's hypothesis. Derive the wavelength in terms of (i) momentum, (ii) kinetic energy, (iii) accelerating potential. Discuss the significance for microscopic and macroscopic particles with suitable examples.",
    "solution": {
      "steps": [
        {
          "heading": "State de Broglie’s hypothesis",
          "text": "A particle of momentum p has an associated matter wave. Its wavelength is inversely proportional to the magnitude of that momentum. Planck’s constant h sets the scale.",
          "equations": [
            "h=6.62607015\\times10^{-34}\\ \\mathrm{J\\,s}"
          ]
        },
        {
          "heading": "Relate wavelength to momentum",
          "text": "For a photon, combine the quantum energy formula with the photon energy–momentum relation. De Broglie proposed extending the resulting wavelength relation to material particles.",
          "equations": [
            "E=h\\nu=\\frac{hc}{\\lambda},\\quad E=pc",
            "\\lambda=\\frac hp"
          ]
        },
        {
          "heading": "Use classical momentum",
          "text": "For a slowly moving material particle of mass m and speed v, substitute the classical momentum. The general h/p relation still holds when relativistic momentum is needed.",
          "equations": [
            "p=mv\\quad\\Rightarrow\\quad\\lambda=\\frac h{mv}"
          ]
        },
        {
          "heading": "Eliminate momentum in favour of nonrelativistic kinetic energy K",
          "text": "Take the positive root because p here denotes magnitude.",
          "equations": [
            "K=\\frac{p^2}{2m}\\implies p=\\sqrt{2mK}",
            "\\lambda=\\frac h{\\sqrt{2mK}}"
          ]
        },
        {
          "heading": "Relate voltage to kinetic energy",
          "text": "Start a particle with charge q from rest and accelerate it through a potential difference of magnitude V. Neglect losses. The electrical work becomes kinetic energy.",
          "equations": [
            "K=\\lvert q\\rvert V,\\quad\\lambda=\\frac h{\\sqrt{2m\\lvert q\\rvert V}}"
          ]
        },
        {
          "heading": "Apply the result to an electron accelerated through 100 V",
          "text": "With electron mass 9.11 × 10⁻³¹ kg and charge magnitude 1.602 × 10⁻¹⁹ C, the wavelength is comparable to crystal spacings. This explains why crystals can diffract electrons.",
          "diagram": "matter",
          "equations": [
            "\\lambda_e\\approx\\frac{12.27}{\\sqrt{V\\ [\\mathrm{volts}]}}\\ \\text{Å}",
            "\\lambda_e(100\\ \\mathrm V)\\approx1.23\\ \\text{Å}"
          ]
        },
        {
          "heading": "Compare a 0.1 kg ball moving at 10 m/s",
          "text": "Its momentum is enormous on the atomic scale. Its wavelength is far too small to resolve with ordinary apertures.",
          "equations": [
            "\\lambda=\\frac{6.626\\times10^{-34}}{0.1\\times10}\\ \\mathrm m=6.626\\times10^{-34}\\ \\mathrm m"
          ]
        }
      ],
      "final": {
        "text": "All moving particles have a matter wavelength. The kinetic-energy and accelerating-voltage forms below assume nonrelativistic motion, with acceleration from rest for the last form.",
        "equations": [
          "\\lambda=\\frac hp=\\frac h{\\sqrt{2mK}}=\\frac h{\\sqrt{2m\\lvert q\\rvert V}}"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2025-q3-ii",
    "paper": "ESE 2025",
    "ref": "Q3(ii)",
    "number": 7,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "State and explain the uncertainty principle, with all associated formulae. Derive the uncertainty product using single-slit diffraction of electrons. A wave function is φ(x) = √(π/2)·x for 0 ≤ x ≤ 1. Find the probability of finding the particle between x = 0.45 and x = 0.55.",
    "solution": {
      "steps": [
        {
          "heading": "State the principle",
          "text": "A quantum state cannot have arbitrarily small spreads in both position and the corresponding component of momentum. Here Δ denotes a standard deviation in an ensemble of identically prepared systems.",
          "equations": [
            "\\Delta x\\,\\Delta p_x\\ge\\frac{\\hbar}{2}=\\frac{h}{4\\pi}",
            "\\Delta y\\,\\Delta p_y\\ge\\frac{\\hbar}{2},\\quad\\Delta z\\,\\Delta p_z\\ge\\frac{\\hbar}{2}"
          ]
        },
        {
          "heading": "Write the related uncertainty bounds",
          "text": "The general bound uses the commutator [A,B] = AB − BA of two observables. For example, two angular momentum components obey the second inequality below. Since pₓ = mvₓ for nonrelativistic motion, there is also a velocity form. In the energy–time relation, the time scale describes how quickly the state changes.",
          "equations": [
            "\\Delta A\\,\\Delta B\\ge\\tfrac12\\lvert\\langle[A,B]\\rangle\\rvert",
            "\\Delta L_x\\,\\Delta L_y\\ge\\frac{\\hbar}{2}\\lvert\\langle L_z\\rangle\\rvert",
            "\\Delta x\\,\\Delta v_x\\ge\\frac{\\hbar}{2m},\\qquad\\Delta E\\,\\Delta t\\gtrsim\\frac{\\hbar}{2}"
          ]
        },
        {
          "heading": "Direct a beam of electrons normally onto a slit",
          "text": "Measure its width a along the transverse x direction. The slit localizes transmitted electrons to a region of width a. Their matter wavelength is h/p. The first diffraction minima determine the angular width of the central lobe.",
          "diagram": "slit",
          "equations": [
            "a\\sin\\theta_1=\\lambda,\\quad\\lambda=\\frac hp"
          ]
        },
        {
          "heading": "Estimate the transverse momentum scale at the first minimum",
          "text": "Narrowing the slit increases the angular spread. This estimate uses the lobe width, so it illustrates the inverse relation without deriving the exact standard-deviation factor.",
          "equations": [
            "\\delta p_x\\sim p\\sin\\theta_1=\\frac{p\\lambda}{a}=\\frac ha",
            "\\delta x\\sim a\\implies\\delta x\\,\\delta p_x\\sim h"
          ]
        },
        {
          "heading": "Find the exact lower bound",
          "text": "Substitute the canonical commutator into the general inequality.",
          "equations": [
            "[x,p_x]=i\\hbar\\implies \\Delta x\\,\\Delta p_x\\ge\\tfrac12\\lvert i\\hbar\\rvert=\\frac{\\hbar}{2}"
          ]
        },
        {
          "heading": "Check the printed wave function before finding a probability",
          "text": "Assume it vanishes outside [0,1]. Its squared magnitude integrates to π/6, so it needs normalization.",
          "equations": [
            "\\phi(x)=\\sqrt{\\frac\\pi2}\\,x,\\qquad \\int_0^1\\lvert\\phi\\rvert^2 dx=\\frac\\pi2\\left[\\frac{x^3}3\\right]_0^1=\\frac\\pi6"
          ]
        },
        {
          "heading": "Divide the wave function by its norm",
          "text": "The normalized density is 3x². The desired probability is the area under this curve between the stated limits.",
          "diagram": "probability",
          "equations": [
            "\\psi(x)=\\frac{\\phi(x)}{\\sqrt{\\pi/6}}=\\sqrt3\\,x",
            "P=\\int_{0.45}^{0.55}3x^2\\,dx=\\left[x^3\\right]_{0.45}^{0.55}"
          ]
        }
      ],
      "final": {
        "text": "Subtract the endpoint cubes. The unnormalized integral of about 0.0394 is only a weight. The normalized probability is",
        "equations": [
          "P=0.166375-0.091125=0.07525=7.525\\%"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "State the distribution",
          "text": "At thermal equilibrium, f(E) is the probability that an available single-electron state of energy E is occupied. E_F is the Fermi level, k is Boltzmann’s constant and T is absolute temperature in kelvin.",
          "equations": [
            "f(E)=\\frac1{1+\\exp[(E-E_F)/(kT)]}"
          ]
        },
        {
          "heading": "Interpret the curve",
          "text": "At any positive temperature a state at E_F has a 50% chance of being occupied. Far below E_F the probability approaches one. Far above it the probability approaches zero. In the zero-temperature limit the curve becomes a step. The probability of an empty state is 1 − f(E).",
          "diagram": "fermi",
          "equations": [
            "f(E_F)=\\tfrac12"
          ]
        },
        {
          "heading": "Explain its importance",
          "text": "The density of allowed states tells us how many states exist. Multiplying by f(E) counts occupied states. For holes, use the empty-state probability. This connects band structure to carrier concentrations and therefore to conductivity.",
          "equations": []
        },
        {
          "heading": "Write the carrier concentrations",
          "text": "For a nondegenerate semiconductor, E_F lies several kT away from either band edge. Let E_c and E_v be the conduction-band minimum and valence-band maximum. The Boltzmann approximations give the following electron and hole densities, where N_c and N_v are the effective densities of states.",
          "equations": [
            "n=N_c e^{-(E_c-E_F)/(kT)}",
            "p=N_v e^{-(E_F-E_v)/(kT)}"
          ]
        },
        {
          "heading": "Equate electron and hole concentrations",
          "text": "In an intrinsic crystal, thermal excitation creates electrons and holes in pairs. Set n = p and take natural logarithms.",
          "equations": [
            "N_c e^{(E_F-E_c)/(kT)}=N_v e^{(E_v-E_F)/(kT)}",
            "\\ln N_c+\\frac{E_F-E_c}{kT}=\\ln N_v+\\frac{E_v-E_F}{kT}"
          ]
        },
        {
          "heading": "Solve for the intrinsic Fermi level",
          "text": "Collect both terms containing E_F on one side to obtain the intrinsic level in this approximation.",
          "equations": [
            "2E_F=E_c+E_v+kT\\ln\\frac{N_v}{N_c}",
            "E_i=\\frac{E_c+E_v}{2}+\\frac{kT}{2}\\ln\\frac{N_v}{N_c}"
          ]
        },
        {
          "heading": "Apply the midgap assumption",
          "text": "If N_c = N_v, the logarithmic correction vanishes. In an n-type crystal donors raise the electron concentration and shift E_F towards E_c. In a p-type crystal acceptors increase the hole concentration and shift E_F towards E_v.",
          "diagram": "bands",
          "equations": []
        }
      ],
      "final": {
        "text": "The intrinsic Fermi level is exactly at midgap in the equal-density-of-states approximation. The shift is upward for n-type and downward for p-type material relative to the intrinsic level.",
        "equations": [
          "N_c=N_v\\implies E_i=\\frac{E_c+E_v}{2}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Define drift velocity",
          "text": "Carriers move randomly even without an electric field, but the average of their thermal velocities is zero at equilibrium. An applied field gives them a small net average velocity called drift velocity.",
          "diagram": "drift",
          "equations": []
        },
        {
          "heading": "Identify the direction",
          "text": "The electric force equals charge times field. Negative electrons drift opposite to the field, whereas positive holes drift along it. In a weak field the speed is proportional to the field magnitude.",
          "equations": [
            "\\vec v_{d,n}=-\\mu_n\\vec E,\\qquad\\vec v_{d,p}=+\\mu_p\\vec E"
          ]
        },
        {
          "heading": "Define mobility",
          "text": "It is the magnitude of the drift velocity per unit electric field. Divide the speed unit by the field unit.",
          "equations": [
            "[\\mu]=\\frac{\\mathrm{m/s}}{\\mathrm{V/m}}=\\mathrm{m^2\\,V^{-1}\\,s^{-1}}"
          ]
        }
      ],
      "final": {
        "text": "Drift velocity is the average directed carrier velocity. Mobility is a positive measure of how readily the carrier moves in a weak field.",
        "equations": [
          "\\mu=\\frac{\\lvert\\vec v_d\\rvert}{\\lvert\\vec E\\rvert}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Define curl",
          "text": "It is a vector describing local circulation of a vector field F. Its component normal to a small loop measures circulation per unit area in the limit as the loop shrinks to a point.",
          "equations": [
            "(\\nabla\\times\\mathbf F)\\cdot\\hat{\\mathbf n}=\\lim_{S\\to0}\\frac1S\\oint_{\\partial S}\\mathbf F\\cdot d\\mathbf l"
          ]
        },
        {
          "heading": "Expand the determinant",
          "text": "In Cartesian coordinates, expand along the first row. The sign of the middle term reverses.",
          "equations": [
            "\\nabla\\times\\mathbf F=\\begin{vmatrix}\\hat{\\mathbf i}&\\hat{\\mathbf j}&\\hat{\\mathbf k}\\\\\\partial_x&\\partial_y&\\partial_z\\\\F_x&F_y&F_z\\end{vmatrix}"
          ]
        },
        {
          "heading": "Check the direction of the curl",
          "text": "For example, take F = (−y, x, 0). The x and y components of its curl vanish. The z component is positive, consistent with counterclockwise circulation in the xy-plane viewed from +z.",
          "diagram": "curl",
          "equations": [
            "(\\nabla\\times\\mathbf F)_z=\\frac{\\partial x}{\\partial x}-\\frac{\\partial(-y)}{\\partial y}=1-(-1)=2"
          ]
        }
      ],
      "final": {
        "text": "Curl is the local circulation density, directed by the right-hand rule. A field with zero curl is irrotational. For the example,",
        "equations": [
          "\\nabla\\times\\mathbf F=2\\hat{\\mathbf k}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Use the two-dimensional gradient operator",
          "text": "The gradient of a scalar function is a vector pointing towards the steepest local increase.",
          "equations": [
            "\\nabla f=\\frac{\\partial f}{\\partial x}\\hat{\\mathbf i}+\\frac{\\partial f}{\\partial y}\\hat{\\mathbf j}"
          ]
        },
        {
          "heading": "Differentiate with respect to x",
          "text": "Treat y² as a constant.",
          "equations": [
            "\\frac{\\partial}{\\partial x}(x+y^2)=1+0=1"
          ]
        },
        {
          "heading": "Differentiate with respect to y",
          "text": "Treat x as a constant.",
          "equations": [
            "\\frac{\\partial}{\\partial y}(x+y^2)=0+2y=2y"
          ]
        },
        {
          "heading": "Combine the components",
          "text": "As a check, at (1,1) the gradient is (1,2). A tangent to the level curve x + y² = 2 there is (−2,1). Their dot product is zero, as required.",
          "diagram": "gradient",
          "equations": [
            "(1,2)\\cdot(-2,1)=-2+2=0"
          ]
        }
      ],
      "final": {
        "text": "At any point (x,y) the gradient is",
        "equations": [
          "\\nabla f=\\hat{\\mathbf i}+2y\\,\\hat{\\mathbf j}"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Identify the quantities",
          "text": "The acceptance angle is the largest entrance angle relative to the fibre axis for a guided meridional ray. Assume a step-index fibre in air, so the outside index n₀ is approximately 1. The core index is n₁ and the cladding index is n₂.",
          "diagram": "acceptance",
          "equations": [
            "\\theta_a=25^\\circ,\\qquad n_1=1.52"
          ]
        },
        {
          "heading": "Use the numerical aperture relation",
          "text": "Square both sides and rearrange to isolate the cladding index.",
          "equations": [
            "\\mathrm{NA}=n_0\\sin\\theta_a=\\sqrt{n_1^2-n_2^2}",
            "n_2=\\sqrt{n_1^2-n_0^2\\sin^2\\theta_a}"
          ]
        },
        {
          "heading": "Substitute using degrees",
          "text": "The positive square root gives the physical index.",
          "equations": [
            "\\sin25^\\circ\\approx0.422618",
            "n_2=\\sqrt{2.3104-0.178606}=\\sqrt{2.131794}"
          ]
        }
      ],
      "final": {
        "text": "The result is below the core index, as required for total internal reflection. Refractive index is dimensionless.",
        "equations": [
          "n_2\\approx1.46"
        ]
      }
    }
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
    "solution": {
      "steps": [
        {
          "heading": "Define diffusion",
          "text": "Thermal motion carries particles in both directions. When one side has more carriers, more particles cross from that side, producing a net particle flow towards lower concentration even without an applied field.",
          "diagram": "diffusion",
          "equations": []
        },
        {
          "heading": "Write Fick’s first law in one dimension",
          "text": "Here n is the carrier number per unit volume and Γ is the number crossing unit area per unit time. The minus sign puts the net particle flux opposite to the concentration gradient.",
          "equations": [
            "\\Gamma_x=-D\\frac{dn}{dx}"
          ]
        },
        {
          "heading": "Define the diffusion coefficient",
          "text": "D is the proportionality constant between the magnitudes of the particle flux and the concentration gradient. The units follow by dividing particle flux by the gradient.",
          "equations": [
            "[D]=\\frac{\\mathrm{m^{-2}\\,s^{-1}}}{\\mathrm{m^{-4}}}=\\mathrm{m^2/s}"
          ]
        },
        {
          "heading": "Determine the current direction",
          "text": "For a negative concentration slope, particles diffuse towards +x. Electrons carry negative charge, so their conventional diffusion current points oppositely. With e the positive elementary charge,",
          "equations": [
            "J_{n,x}=(-e)\\Gamma_x=eD_n\\frac{dn}{dx}"
          ]
        }
      ],
      "final": {
        "text": "Diffusion is net particle motion from higher to lower concentration. The diffusion coefficient measures particle flux per unit concentration gradient and has units of m²/s.",
        "equations": [
          "\\Gamma_x=-D\\,\\frac{dn}{dx}"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q1-i",
    "paper": "ESE 2024",
    "ref": "Q1(i)",
    "number": 1,
    "marks": 5,
    "topic": "Photonics",
    "attempt": "Attempt any two of three",
    "title": "How does an optical resonator work? Find the ratio of populations of the two states in a He-Ne laser that produces light of wavelength 6328 Å at 27 °C.",
    "solution": {
      "steps": [
        {
          "heading": "Explain optical feedback",
          "text": "Two aligned mirrors surround the gain medium. Light makes repeated passes, stimulating emission. Waves that return in phase reinforce one another. A partially transmitting mirror releases the output beam.",
          "equations": [
            "2nL=m\\lambda"
          ]
        },
        {
          "heading": "Find the energy gap",
          "text": "Use 300 K and the constants printed on the paper. Convert the wavelength to metres and the photon energy to electronvolts.",
          "equations": [
            "\\lambda=6.328\\times10^{-7}\\,\\mathrm m",
            "\\Delta E=hc/\\lambda\\approx1.965\\,\\mathrm{eV}"
          ]
        },
        {
          "heading": "Apply the Boltzmann distribution",
          "text": "Assume equal degeneracies and thermal equilibrium. A working laser needs pumping to invert the populations, so its actual operating ratio cannot be inferred from temperature alone.",
          "equations": [
            "kT=8.625\\times10^{-5}(300)\\,\\mathrm{eV}"
          ]
        }
      ],
      "final": {
        "text": "The equilibrium upper-to-lower population ratio is extremely small.",
        "equations": [
          "N_2/N_1=e^{-\\Delta E/kT}\\approx1.07\\times10^{-33}"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q1-ii",
    "paper": "ESE 2024",
    "ref": "Q1(ii)",
    "number": 2,
    "marks": 5,
    "topic": "Photonics",
    "attempt": "Attempt any two of three",
    "title": "What is an optical window? State the factors responsible for attenuation losses in an optical fibre.",
    "solution": {
      "steps": [
        {
          "heading": "Identify the transmission bands",
          "text": "An optical window is a range of wavelengths where fibre attenuation is low. Common silica fibre windows lie near 850, 1310 and 1550 nm.",
          "equations": []
        },
        {
          "heading": "Account for lost power",
          "text": "Intrinsic material absorption and impurities such as OH⁻ absorb light. Microscopic density variations cause Rayleigh scattering. Larger defects also scatter light.",
          "equations": []
        },
        {
          "heading": "Include bending losses",
          "text": "Sharp bends and small local distortions can couple guided light into radiation modes. Measure loss over length L in dB per unit length.",
          "equations": [
            "\\alpha=\\frac{10}{L}\\log_{10}\\frac{P_{in}}{P_{out}}"
          ]
        }
      ],
      "final": {
        "text": "Low absorption and scattering create optical windows. Macrobending and microbending add further losses.",
        "equations": []
      }
    }
  },
  {
    "id": "ep-ese-2024-q1-iii",
    "paper": "ESE 2024",
    "ref": "Q1(iii)",
    "number": 3,
    "marks": 5,
    "topic": "Photonics",
    "attempt": "Attempt any two of three",
    "title": "A step-index multimode optical fibre has core and cladding refractive indices of 1.46 and 1.42 respectively. Calculate the maximum bit rate for optical data transmission through 20 km of this fibre. What would the bit rate be if the fibre were graded-index? Assume material dispersion of 1.7 ns/km in both cases.",
    "solution": {
      "steps": [
        {
          "heading": "Find the relative index difference",
          "text": "Use the weak-guidance approximation and assume a parabolic graded profile. Multiply the material spread per kilometre by the length.",
          "equations": [
            "\\Delta=(1.46-1.42)/1.46=0.0274",
            "t_m=1.7(20)=34\\,\\mathrm{ns}"
          ],
          "diagram": "profiles"
        },
        {
          "heading": "Estimate intermodal spread",
          "text": "Different paths give different transit times. In a graded core the lower outer index lets longer rays travel faster.",
          "equations": [
            "t_s\\approx n_1 L\\Delta/c=2667\\,\\mathrm{ns}",
            "t_g\\approx n_1 L\\Delta^2/(2c)=36.53\\,\\mathrm{ns}"
          ]
        },
        {
          "heading": "Combine independent spreads",
          "text": "Add the modal and material widths in quadrature. Use a bit interval equal to twice the total width.",
          "equations": [
            "t=\\sqrt{t_{mode}^2+t_m^2}",
            "t_{step}\\approx2667\\,\\mathrm{ns},\\quad t_{graded}\\approx49.9\\,\\mathrm{ns}"
          ]
        }
      ],
      "final": {
        "text": "With this pulse separation criterion the step-index rate is about 188 kb/s and the graded-index rate is about 10.0 Mb/s.",
        "equations": [
          "B_{max}\\approx1/(2t)"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q2-i",
    "paper": "ESE 2024",
    "ref": "Q2(i)",
    "number": 4,
    "marks": 10,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt either part",
    "title": "Discuss the effect of increasing the dopant concentration in an n-type extrinsic semiconductor with a properly labelled schematic diagram. Pure germanium at 300 K has an intrinsic carrier density of 2.5 × 10¹⁹ m⁻³. One donor atom is added for every 10⁶ germanium atoms. Assuming complete ionization, find the resistivity. Electron and hole mobilities are 0.36 and 0.18 m²/(V·s), respectively. The germanium atom density is 4.2 × 10²⁸ m⁻³.",
    "solution": {
      "steps": [
        {
          "heading": "Trace the Fermi level",
          "text": "Donors introduce levels just below the conduction band. At fixed temperature, increasing donor density raises the Fermi level toward the conduction band. The electron density rises and the hole density falls. At high densities impurity scattering can reduce mobility.",
          "equations": [],
          "diagram": "bands"
        },
        {
          "heading": "Count ionized donors",
          "text": "Divide the atom density by one million. Since the result greatly exceeds the intrinsic density, charge neutrality gives n approximately equal to the donor density.",
          "equations": [
            "n\\approx N_D=4.2\\times10^{22}\\,\\mathrm{m}^{-3}",
            "p=n_i^2/n\\approx1.49\\times10^{16}\\,\\mathrm{m}^{-3}"
          ]
        },
        {
          "heading": "Sum the carrier conductivities",
          "text": "Both carriers contribute positively. The electron contribution dominates here.",
          "equations": [
            "\\sigma=e(n\\mu_n+p\\mu_p)",
            "\\sigma\\approx2419.2\\,\\mathrm{S/m}"
          ]
        }
      ],
      "final": {
        "text": "The doped germanium has a resistivity of about 0.413 mΩ·m.",
        "equations": [
          "\\rho=1/\\sigma\\approx4.13\\times10^{-4}\\,\\Omega\\,\\mathrm m"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q2-ii",
    "paper": "ESE 2024",
    "ref": "Q2(ii)",
    "number": 5,
    "marks": 10,
    "topic": "Dielectrics and Liquid Crystals",
    "attempt": "Attempt either part",
    "title": "Sketch the variation of total polarizability of a dielectric with frequency. Explain the physical origin of the various contributions and their relevant frequency ranges. Explain how the nematic phase of matter is used in a liquid crystal display.",
    "solution": {
      "steps": [
        {
          "heading": "Read the falling response",
          "text": "At low frequency all four mechanisms can follow the applied field. Each contribution drops out as its response becomes too slow. The crossover frequencies depend on the material.",
          "equations": [
            "\\alpha=\\alpha_{sc}+\\alpha_o+\\alpha_i+\\alpha_e"
          ],
          "diagram": "polarization"
        },
        {
          "heading": "Separate slow and fast mechanisms",
          "text": "Space charge builds at interfaces at low frequencies, often below kHz. Permanent dipoles rotate up to radio or microwave frequencies. Relative shifts of positive and negative ions persist into infrared frequencies near 10¹³ Hz. Electron clouds shift relative to nuclei up to optical or ultraviolet frequencies near 10¹⁵ Hz.",
          "equations": []
        },
        {
          "heading": "Switch a twisted nematic pixel",
          "text": "Crossed polarizers sandwich a nematic layer whose surface alignment twists through 90°. With no voltage, the molecules rotate the polarization so light passes the second polarizer. An applied field aligns the molecules along the field, removing the twist and darkening the pixel.",
          "equations": []
        }
      ],
      "final": {
        "text": "Faster mechanisms persist to higher frequencies. A twisted nematic LCD controls transmitted intensity by changing molecular orientation with voltage.",
        "equations": []
      }
    }
  },
  {
    "id": "ep-ese-2024-q3-i",
    "paper": "ESE 2024",
    "ref": "Q3(i)",
    "number": 6,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "State Heisenberg’s uncertainty principle and illustrate it by diffraction of an electron beam through a narrow slit. Calculate the uncertainty in the momentum of an electron confined to a quantum well of size 1 nm. What is the percentage uncertainty in momentum if its mean speed is 10⁶ m/s?",
    "solution": {
      "steps": [
        {
          "heading": "Relate slit width to momentum spread",
          "text": "The standard deviations of position and momentum along the same axis obey the uncertainty bound. For a slit of width a, the first minimum satisfies a sin θ = λ. Narrowing the slit broadens the transverse momentum distribution.",
          "equations": [
            "\\Delta x\\,\\Delta p_x\\ge h/(4\\pi)",
            "p\\sin\\theta=h/a"
          ],
          "diagram": "slit"
        },
        {
          "heading": "Estimate the lower bound",
          "text": "Take the stated well width as the position uncertainty for this estimate. The exact spread depends on the state.",
          "equations": [
            "\\Delta p_x\\ge\\frac{6.63\\times10^{-34}}{4\\pi(10^{-9})}",
            "\\Delta p_x\\ge5.28\\times10^{-26}\\,\\mathrm{kg\\,m/s}"
          ]
        },
        {
          "heading": "Compare with the momentum scale",
          "text": "Multiply the electron mass by the specified speed.",
          "equations": [
            "mv=9.1\\times10^{-25}\\,\\mathrm{kg\\,m/s}"
          ]
        }
      ],
      "final": {
        "text": "The minimum estimated momentum uncertainty is 5.28 × 10⁻²⁶ kg·m/s, about 5.8% of mv.",
        "equations": [
          "100\\Delta p_x/(mv)\\gtrsim5.8"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q3-ii",
    "paper": "ESE 2024",
    "ref": "Q3(ii)",
    "number": 7,
    "marks": 10,
    "topic": "Quantum Mechanics",
    "attempt": "Attempt either part",
    "title": "Show that the energy of a microparticle confined in an infinite one-dimensional potential well of length L is Eₙ = n²h²/(8mL²). The wave function of a particle is φ(x) = √(π/2) x for 0 ≤ x ≤ 1. Find the probability of finding it between x = 0.25 and x = 0.45.",
    "solution": {
      "steps": [
        {
          "heading": "Solve inside the well",
          "text": "With zero potential inside the well, the stationary Schrödinger equation gives a sinusoidal solution.",
          "equations": [
            "\\psi''+k^2\\psi=0,\\quad k^2=2mE/\\hbar^2",
            "\\psi=A\\sin(kx)+B\\cos(kx)"
          ]
        },
        {
          "heading": "Impose both walls",
          "text": "The wave function vanishes at x = 0, giving B = 0. At x = L, a nonzero state requires kL = nπ for positive integers n.",
          "equations": [
            "E_n=\\frac{\\hbar^2 n^2\\pi^2}{2mL^2}=\\frac{n^2h^2}{8mL^2}"
          ]
        },
        {
          "heading": "Check normalization separately",
          "text": "The printed function has total weight π/6, so the raw interval integral of approximately 0.03953 must be divided by that total.",
          "equations": [
            "\\int_0^1 |\\varphi|^2 dx=\\pi/6",
            "\\int_{0.25}^{0.45}|\\varphi|^2 dx=\\tfrac{\\pi}{6}(0.45^3-0.25^3)"
          ]
        }
      ],
      "final": {
        "text": "The normalized density is 3x². The probability is 7.55%.",
        "equations": [
          "P=0.45^3-0.25^3=0.0755"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q4-i",
    "paper": "ESE 2024",
    "ref": "Q4(i)",
    "number": 8,
    "marks": 5,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt both parts",
    "title": "Using Maxwell’s equations, obtain the one-dimensional wave equation and hence show that light is an electromagnetic wave.",
    "solution": {
      "steps": [
        {
          "heading": "Choose a transverse plane wave",
          "text": "In source-free vacuum take the electric field along y, the magnetic field along z and spatial variation only along x. Faraday’s law and the Ampère–Maxwell law give",
          "equations": [
            "\\partial_x E_y=-\\partial_t B_z",
            "\\partial_x B_z=-\\mu_0\\epsilon_0\\partial_t E_y"
          ]
        },
        {
          "heading": "Eliminate the other field",
          "text": "Differentiate each equation with respect to x and substitute the other equation. Both components satisfy the same wave equation.",
          "equations": [
            "\\partial_x^2 F=\\mu_0\\epsilon_0\\partial_t^2 F",
            "F=E_y\\ \\text{or}\\ B_z"
          ]
        }
      ],
      "final": {
        "text": "The transverse fields propagate at the measured speed of light, identifying light as an electromagnetic wave.",
        "equations": [
          "v=1/\\sqrt{\\mu_0\\epsilon_0}\\approx3\\times10^8\\,\\mathrm{m/s}"
        ]
      }
    }
  },
  {
    "id": "ep-ese-2024-q4-ii",
    "paper": "ESE 2024",
    "ref": "Q4(ii)",
    "number": 9,
    "marks": 5,
    "topic": "Basics of Semiconductors and Electromagnetism",
    "attempt": "Attempt both parts",
    "title": "Find the divergence and curl of the field F = 25î + 2xyz ĵ + 5xyz² k̂ at (1, −2, 2). Show whether the field is irrotational or solenoidal.",
    "solution": {
      "steps": [
        {
          "heading": "Sum the diagonal derivatives",
          "text": "The x component is constant. Differentiate the y and z components with respect to their own coordinates.",
          "equations": [
            "\\nabla\\cdot F=2xz+10xyz",
            "=4-40=-36"
          ]
        },
        {
          "heading": "Compute the three curl components",
          "text": "Take the cyclic differences of the cross derivatives before substituting the point.",
          "equations": [
            "(\\nabla\\times F)_x=5xz^2-2xy=24",
            "(\\nabla\\times F)_y=-5yz^2=40",
            "(\\nabla\\times F)_z=2yz=-8"
          ]
        }
      ],
      "final": {
        "text": "The divergence is −36 and the curl is (24, 40, −8). The field is neither solenoidal nor irrotational.",
        "equations": []
      }
    }
  },
  {
    "id": "ep-ese-2024-q5-i",
    "paper": "ESE 2024",
    "ref": "Q5(i)",
    "number": 10,
    "marks": 5,
    "topic": "Sensors",
    "attempt": "Attempt both parts",
    "title": "What is the Seebeck effect? State the expression for the total e.m.f. of a thermocouple and hence define neutral and inversion temperatures in terms of the thermoelectric constants. The neutral temperature is 300 °C. When the junctions are kept at 0 °C and 100 °C, the e.m.f. is 1300 μV. Calculate the coefficients a and b.",
    "solution": {
      "steps": [
        {
          "heading": "Specify the coefficient convention",
          "text": "Two dissimilar conductors with junctions at different temperatures produce a thermoelectric voltage. Integrate the relative Seebeck coefficient a + bt from cold to hot.",
          "equations": [
            "E=a(t_h-t_c)+\\tfrac b2(t_h^2-t_c^2)"
          ]
        },
        {
          "heading": "Find the turning point and second zero",
          "text": "At the neutral temperature the voltage is stationary. At inversion it returns to zero and changes sign while the cold junction stays fixed.",
          "equations": [
            "a+bt_n=0,\\quad t_n=-a/b",
            "t_i=-2a/b-t_c=2t_n-t_c"
          ]
        },
        {
          "heading": "Use the measured voltage",
          "text": "With temperatures in °C and voltage in μV, substitute the neutral temperature and solve the two linear equations.",
          "equations": [
            "a=-300b",
            "1300=100a+5000b=-25000b"
          ]
        }
      ],
      "final": {
        "text": "For E = at + bt²/2 with the cold junction at 0 °C, a = 15.6 μV/°C and b = −0.052 μV/°C². If E = at + bt² is used instead, the quadratic coefficient is −0.026 μV/°C².",
        "equations": []
      }
    }
  },
  {
    "id": "ep-ese-2024-q5-ii",
    "paper": "ESE 2024",
    "ref": "Q5(ii)",
    "number": 11,
    "marks": 5,
    "topic": "Sensors",
    "attempt": "Attempt both parts",
    "title": "Discuss the various categories of an IoT sensor.",
    "solution": {
      "steps": [
        {
          "heading": "Group sensors by what they measure",
          "text": "Temperature, humidity and pressure sensors monitor the environment. Accelerometers and gyroscopes measure motion. Proximity sensors detect objects, while microphones and photodiodes detect sound and light.",
          "equations": []
        },
        {
          "heading": "Include chemical and biological signals",
          "text": "Gas sensors respond to chemical concentrations. Biosensors use a biological recognition element, such as an enzyme in a glucose sensor, to detect a specific substance.",
          "equations": []
        },
        {
          "heading": "Describe the interface and power source",
          "text": "An analog sensor produces a continuous signal that a controller can digitize. A digital sensor supplies encoded readings. A thermocouple generates its own voltage, while a resistive temperature sensor needs electrical excitation.",
          "equations": []
        }
      ],
      "final": {
        "text": "A sensor can belong to several categories. For example, a networked room monitor can use a digital humidity sensor that requires external power.",
        "equations": []
      }
    }
  }
];
