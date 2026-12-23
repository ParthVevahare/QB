import book from "./book.json";
import type { WorkedSolution } from "./questions";

export const paperNames = ["May 2018 Paper", "December 2017 Paper", "May 2017 Paper", "December 2016 Paper"];
const units = ["DC circuits", "Single-phase AC", "Three-phase AC", "Electrical machines"];

// Adapted practice questions. Printed page numbers refer to Basic Electrical Engineering, 3rd ed.
// Stable IDs are used for bookmarks, progress and mock exam references.
const entries = [
  [
    "bee-01",
    "DC circuits",
    "1.1 Sources",
    "Ravish R. Singh · 3rd ed. · §1.3",
    "How does a dependent source differ from an independent source? Name all four controlled types.",
    "An independent source specifies voltage or current externally. Its value can vary with time. A controlled source takes its value from another circuit voltage or current.",
    "Choose the controlling variable first, then the output variable.",
    "Voltage control gives VCVS or VCCS. Current control gives CCVS or CCCS."
  ],
  [
    "bee-02",
    "DC circuits",
    "1.1 Sources",
    "Ravish R. Singh · 3rd ed. · §1.3",
    "How does internal resistance affect ideal and practical voltage and current sources?",
    "A voltage source has series resistance. For load current I its terminal voltage is Vs − IRs. Zero series resistance holds voltage constant.",
    "A current source has shunt resistance. At terminal voltage V it supplies Is − V/Rp to the load.",
    "An ideal voltage source has zero series resistance. An ideal current source has infinite parallel resistance."
  ],
  [
    "bee-03",
    "DC circuits",
    "1.1 Kirchhoff’s laws",
    "Ravish R. Singh · 3rd ed. · §2.1",
    "Distinguish a node, branch, loop and mesh. Where do KCL and KVL apply?",
    "A node joins elements at a common potential. A branch connects two nodes and carries one branch current.",
    "A loop is a closed path. A mesh is a loop enclosing no smaller loop in a planar drawing.",
    "KCL balances currents entering and leaving a node. KVL makes the signed voltage changes around a closed loop sum to zero."
  ],
  [
    "bee-04",
    "DC circuits",
    "1.1 Source transformation",
    "Ravish R. Singh · 3rd ed. · p. 2.72 Ex 2",
    "Two branches across A and B contain 10 V in series with 5 Ω and 8 V in series with 4 Ω. Both sources are positive toward A. Find one current source and shunt resistance.",
    "Transform each branch using Is = Vs/R. Both sources point from B to A and each supplies 2 A.",
    "Add their currents and combine the resistances in parallel. Rp = 5 × 4 / (5 + 4).",
    "4 A from B to A in parallel with 20/9 Ω ≈ 2.22 Ω."
  ],
  [
    "bee-05",
    "DC circuits",
    "1.2 Series and parallel",
    "Ravish R. Singh · 3rd ed. · p. 1.15 Ex 4",
    "A 5 Ω resistor in series with a bank of identical 5 Ω parallel resistors gives 6 Ω overall. How many resistors are in the bank?",
    "The bank contributes 6 − 5 = 1 Ω.",
    "For n identical parallel resistors, 5/n = 1.",
    "Five resistors in parallel."
  ],
  [
    "bee-06",
    "DC circuits",
    "1.2 Series and parallel",
    "Ravish R. Singh · 3rd ed. · p. 1.18 Ex 8",
    "A 100 V, 75 W lamp operates at its rating from a 230 V DC source through a series resistor. Calculate the resistance and its power loss.",
    "Rated current is 75/100 = 0.75 A. The resistor drops 230 − 100 = 130 V.",
    "R = 130/0.75 and P = 130 × 0.75.",
    "173.33 Ω and 97.5 W."
  ],
  [
    "bee-07",
    "DC circuits",
    "1.2 Star–delta",
    "Ravish R. Singh · 3rd ed. · p. 2.88 Ex 1",
    "A resistive star has arms A = 2 Ω, B = 4 Ω and C = 6 Ω. Find the equivalent delta.",
    "Sum the pairwise products to get 2 × 4 + 4 × 6 + 6 × 2 = 44 Ω².",
    "Divide by the opposite arm for each side. AB uses C, BC uses A and CA uses B.",
    "AB = 7.33 Ω, BC = 22 Ω and CA = 11 Ω."
  ],
  [
    "bee-08",
    "DC circuits",
    "1.2 Star–delta",
    "Ravish R. Singh · 3rd ed. · §2.7",
    "How do you reduce a delta with sides AB, BC and CA to a star? What happens for equal sides R?",
    "Let S be the sum of all three side resistances. Each star arm uses the two delta sides touching its terminal.",
    "The arms are AB × CA/S at A, AB × BC/S at B and BC × CA/S at C.",
    "Each equal arm becomes R²/(3R) = R/3."
  ],
  [
    "bee-09",
    "DC circuits",
    "1.3 Mesh analysis",
    "Ravish R. Singh · 3rd ed. · p. 2.30 Ex 1",
    "Two clockwise meshes share 4 Ω. The left outer path has a 10 V rise and 5 Ω and 3 Ω in series. The right outer path has 3 Ω and 1 Ω. Find the current through 1 Ω.",
    "KVL gives 12I₁ − 4I₂ = 10 and −4I₁ + 8I₂ = 0.",
    "I₁ = 2I₂, so 20I₂ = 10. Only the right mesh passes through 1 Ω.",
    "0.50 A clockwise. The printed 1.5 A on p. 2.31 conflicts with the book’s own mesh equations."
  ],
  [
    "bee-10",
    "DC circuits",
    "1.3 Supermesh",
    "Ravish R. Singh · 3rd ed. · p. 2.42 Ex 2",
    "Between a +7 V rail and ground, the middle path has 1 Ω, node A, a downward 7 A source and 2 Ω in series. The right path has 2 Ω, node B and 1 Ω. Find the current through a 3 Ω link from B to A.",
    "Use clockwise mesh currents L on the left, U at upper right and D at lower right. The current source gives L − D = 7.",
    "The outer loop around L and D gives −L + 4U − 4D = −7. The upper loop gives L − 6U + 3D = 0. Thus L = 9, U = 2.5 and D = 2 A.",
    "U − D = 0.50 A from B to A."
  ],
  [
    "bee-11",
    "DC circuits",
    "1.3 Nodal analysis",
    "Ravish R. Singh · 3rd ed. · p. 2.49 Ex 1",
    "A and B each connect through separate 1 Ω resistors to +20 V. A has 1 Ω to ground and B has 2 Ω to ground. A 0.5 Ω link joins A to B. Find the current from B to ground.",
    "At A, (A − 20) + A + 2(A − B) = 0. At B, (B − 20) + B/2 + 2(B − A) = 0.",
    "Solve 4A − 2B = 20 and −2A + 3.5B = 20 to get A = 11 V and B = 12 V.",
    "12/2 = 6 A toward ground."
  ],
  [
    "bee-12",
    "DC circuits",
    "1.3 Supernode",
    "Ravish R. Singh · 3rd ed. · p. 2.65 Ex 1",
    "A 10 A source injects into A. A has 3 Ω to ground and 2 Ω to B. B has 1 Ω to ground. An ideal source sets B − C = 20 V. C has 2 Ω to ground and 5 Ω to +10 V. Find current from C toward +10 V.",
    "KCL at A gives A/3 + (A − B)/2 = 10. Enclose B and C together so that the unknown source current cancels.",
    "(B − A)/2 + B + C/2 + (C − 10)/5 = 0. Substitute C = B − 20 to obtain B = 220/19 V and C = −160/19 V.",
    "(C − 10)/5 = −3.684 A. The actual current flows toward C."
  ],
  [
    "bee-13",
    "DC circuits",
    "1.4 Superposition",
    "Ravish R. Singh · 3rd ed. · p. 2.117 Ex 1",
    "Node X connects to ground through 10 Ω and to −10 V through 2 Ω. The left path from +40 V to X has 5 Ω and a 20 V drop. Use superposition to find current from X through 2 Ω.",
    "With one source active at a time, short the other voltage sources. Write (X − L)/5 + X/10 + (X − R)/2 = 0 with L = 40 − 20 and R = −10.",
    "Solving for (X − R)/2 gives L/8 − 3R/16. The three contributions are 5 A, −2.5 A and 1.875 A.",
    "4.375 A toward the −10 V terminal."
  ],
  [
    "bee-14",
    "DC circuits",
    "1.4 Thévenin",
    "Ravish R. Singh · 3rd ed. · p. 2.154 Ex 1",
    "A 5 Ω resistor connects +20 V to X. A 10 Ω resistor connects X to ground. Use Thévenin’s theorem to find the current in a 2 Ω load from X to −10 V.",
    "Remove the load. X = 20 × 10/15 = 13.333 V. The open voltage across the load terminals is 13.333 − (−10) V.",
    "Short both ideal sources. Rth = 5 × 10/15 = 10/3 Ω.",
    "I = (70/3)/(2 + 10/3) = 4.375 A from X."
  ],
  [
    "bee-15",
    "DC circuits",
    "1.4 Norton",
    "Ravish R. Singh · 3rd ed. · p. 2.189 Ex 1",
    "A 10 V source feeds a 1 Ω resistor to X. Another 1 Ω joins X to ground and a third joins X to output A. Find the Norton equivalent at A relative to ground and current in a 2 Ω load.",
    "Short A to ground. The two equal return paths split the current equally. Isc = 10/(1 + 0.5)/2 = 10/3 A.",
    "Short the voltage source after removing the output short. Rn = 1 + 0.5 = 1.5 Ω.",
    "A 3.333 A source toward A in parallel with 1.5 Ω gives 1.429 A through the load."
  ],
  [
    "bee-16",
    "DC circuits",
    "1.4 Maximum power",
    "Ravish R. Singh · 3rd ed. · p. 2.206 Ex 1",
    "Terminal A connects through separate 2 Ω resistors to +3 V and +6 V. Terminal B connects to the positive end of a 10 V source whose negative end returns to ground via 2 Ω. What load across A and B receives maximum power?",
    "With no load, A is halfway between 3 and 6 V. B is at 10 V. The open voltage magnitude is 5.5 V.",
    "Short the sources. The resistance seen between terminals is (2 ∥ 2) + 2 = 3 Ω. Match the load to this resistance.",
    "Load = 3 Ω and maximum power = 5.5²/(4 × 3) = 2.521 W."
  ],
  [
    "bee-17",
    "Single-phase AC",
    "2.1 AC generation",
    "Ravish R. Singh · 3rd ed. · §3.1",
    "Why does a coil rotating uniformly in a uniform magnetic field generate sinusoidal voltage?",
    "For a coil rotating about an axis perpendicular to the field, flux linkage varies as NΦmax cos(ωt), measuring angle from maximum flux.",
    "Faraday’s law gives e = −d(NΦ)/dt = NωΦmax sin(ωt).",
    "The voltage reverses every half turn and peaks when the flux crosses zero."
  ],
  [
    "bee-18",
    "Single-phase AC",
    "2.1 Waveforms",
    "Ravish R. Singh · 3rd ed. · p. 3.7 Ex 1",
    "A 40 Hz sinusoidal current first reaches 15 A at 3.375 ms after a rising zero crossing. Find its peak.",
    "Write i = Im sin(2πft). The phase at that instant is 2π × 40 × 0.003375 = 0.27π radians.",
    "Divide the sample value by sin(0.27π).",
    "Im ≈ 20.0 A."
  ],
  [
    "bee-19",
    "Single-phase AC",
    "2.1 Waveforms",
    "Ravish R. Singh · 3rd ed. · p. 3.7 Ex 2",
    "A 50 Hz sine current peaks at 100 A. After a rising zero crossing, find the current at 1/600 s and the first time it reaches 86.6 A.",
    "i = 100 sin(100πt). At 1/600 s the angle is π/6.",
    "For the first crossing use the principal value arcsin(0.866) ≈ π/3, then divide by 100π.",
    "50 A and approximately 3.33 ms."
  ],
  [
    "bee-20",
    "Single-phase AC",
    "2.1 RMS and average",
    "Ravish R. Singh · 3rd ed. · p. 3.11 Ex 8",
    "For v = 141.4 sin(314t) V, t in seconds, find frequency, RMS, positive half-cycle average and voltage at 3 ms.",
    "f = 314/(2π). For a sine wave, RMS = 141.4/√2 and half-cycle mean = 2 × 141.4/π.",
    "At 3 ms the angle is 314 × 0.003 = 0.942 radians. The full-cycle average would be zero.",
    "49.97 Hz, 99.98 V RMS, 90.02 V half-cycle mean and 114.36 V at 3 ms."
  ],
  [
    "bee-21",
    "Single-phase AC",
    "2.1 Waveform factors",
    "Ravish R. Singh · 3rd ed. · p. 3.19 Ex 18",
    "A non-sinusoidal voltage has rectified average 10 V, form factor 1.2 and crest factor 1.5. Find RMS and peak voltage.",
    "Form factor equals RMS divided by the rectified mean. Multiply 10 by 1.2.",
    "Crest factor equals peak divided by RMS. Multiply 12 by 1.5.",
    "12 V RMS and 18 V peak."
  ],
  [
    "bee-22",
    "Single-phase AC",
    "2.1 Waveform factors",
    "Ravish R. Singh · 3rd ed. · p. 3.19 Ex 19",
    "A waveform peaks at 4500 V. Its crest factor is 1.5 and form factor is 1.15. Find RMS and rectified mean.",
    "Divide peak voltage by crest factor to get 4500/1.5 = 3000 V.",
    "Divide this RMS value by 1.15 to recover the rectified mean.",
    "3000 V RMS and 2608.70 V rectified mean."
  ],
  [
    "bee-23",
    "Single-phase AC",
    "2.1 Phasors",
    "Ravish R. Singh · 3rd ed. · p. 3.46 Ex 2",
    "Three incoming sine-reference RMS currents are 3∠0°, 5∠30° and 6∠−120° A. Find the outgoing current in rectangular, polar and instantaneous forms.",
    "KCL adds the phasors. The real part is 3 + 5 cos 30° + 6 cos 120°. The imaginary part is 5 sin 30° − 6 sin 120°.",
    "Compute magnitude from the two components and angle from the fourth quadrant. Multiply RMS by √2 for peak.",
    "4.330 − j2.696 A = 5.101∠−31.91° A. Thus i = 7.214 sin(ωt − 31.91°) A."
  ],
  [
    "bee-24",
    "Single-phase AC",
    "2.2 Pure resistance",
    "Ravish R. Singh · 3rd ed. · p. 4.7 Ex 1",
    "A 10 Ω resistor is across 230 V RMS at 50 Hz. Find current, power, power factor and both instantaneous waveforms.",
    "I = 230/10. A resistor has zero phase shift, so P = VI = 230 × 23.",
    "With a rising voltage zero at t = 0, multiply RMS values by √2 and use ω = 100π rad/s.",
    "23 A, 5290 W and unity power factor. v = 230√2 sin(100πt) V and i = 23√2 sin(100πt) A."
  ],
  [
    "bee-25",
    "Single-phase AC",
    "2.2 Pure inductance",
    "Ravish R. Singh · 3rd ed. · p. 4.7 Ex 2",
    "A lossless 0.2 H coil has 150 V RMS at 50 Hz across it. Write the voltage and current as functions of time.",
    "XL = 2π × 50 × 0.2 = 62.83 Ω. The RMS current is 150/62.83 ≈ 2.387 A.",
    "Use the voltage as sine reference. Current lags by 90°.",
    "v = 212.13 sin(100πt) V and i = 3.376 sin(100πt − π/2) A."
  ],
  [
    "bee-26",
    "Single-phase AC",
    "2.2 Pure inductance",
    "Ravish R. Singh · 3rd ed. · p. 4.8 Ex 3",
    "An ideal 0.1 H inductor is connected to 200 V RMS at 50 Hz. Find reactance, current, average power and power factor.",
    "XL = 2πfL = 31.416 Ω. Divide 200 V by XL.",
    "The phase lag is 90°. Hence cos φ = 0 and P = VI cos φ = 0.",
    "31.42 Ω, 6.366 A lagging by 90°, 0 W and zero lagging power factor."
  ],
  [
    "bee-27",
    "Single-phase AC",
    "2.2 Pure capacitance",
    "Ravish R. Singh · 3rd ed. · p. 4.9 Ex 5",
    "A 30 µF capacitor is connected to 230 V RMS at 50 Hz. Find reactance, current, power and power factor.",
    "XC = 1/(2πfC) = 106.10 Ω. The impedance is −j106.10 Ω.",
    "I = 230/106.10. Current leads voltage by 90°, so average power is zero.",
    "106.10 Ω capacitive reactance, 2.168 A, 0 W and zero leading power factor."
  ],
  [
    "bee-28",
    "Single-phase AC",
    "2.2 Impedance diagram",
    "Ravish R. Singh · 3rd ed. · §§4.1–4.3",
    "How do you sketch the impedances of ideal R, L and C and read their phase relationships?",
    "Take the real axis to the right and positive imaginary axis upward. Draw R to the right, jωL upward and −j/(ωC) downward.",
    "Since I = V/Z, subtract the impedance angle from the voltage angle.",
    "Current is in phase for R, lags by 90° for L and leads by 90° for C."
  ],
  [
    "bee-29",
    "Single-phase AC",
    "2.3 Series RL",
    "Ravish R. Singh · 3rd ed. · p. 4.15 Ex 4",
    "Given v = 177 sin(314t + 10°) V and i = 14.14 sin(314t − 20°) A, find power factor and average power.",
    "The current lags by 10° − (−20°) = 30°.",
    "Both coefficients are peaks, so P = (177 × 14.14/2) cos 30°.",
    "0.866 lagging and 1083.74 W."
  ],
  [
    "bee-30",
    "Single-phase AC",
    "2.3 Series RL",
    "Ravish R. Singh · 3rd ed. · p. 4.20 Ex 12",
    "A 22 kW single-phase load runs at 420 V RMS, 50 Hz and 0.8 lagging power factor. Find current and series impedance.",
    "I = P/(V cos φ) = 22000/(420 × 0.8). The impedance angle is arccos(0.8) = 36.87°.",
    "Magnitude is 420/I. Multiply by 0.8 for R and by 0.6 for XL.",
    "65.48 A and Z ≈ 6.415∠36.87° Ω = 5.132 + j3.849 Ω."
  ],
  [
    "bee-31",
    "Single-phase AC",
    "2.3 Series RC",
    "Ravish R. Singh · 3rd ed. · p. 4.40 Ex 3",
    "A series RC load takes 2000 W from 230 V RMS at 50 Hz with power factor 0.5 leading. Find current, apparent power and reactive power.",
    "The power triangle gives S = P/0.5 = 4000 VA. Current is S/230.",
    "Leading current means negative Q. Use Q = −√(S² − P²).",
    "17.39 A, 4.00 kVA and −3.464 kvar."
  ],
  [
    "bee-32",
    "Single-phase AC",
    "2.3 Series RLC",
    "Ravish R. Singh · 3rd ed. · p. 4.49 Ex 1",
    "A series circuit has 20 Ω, 50 mH and 50 µF across 230 V RMS at 50 Hz. Find impedance, current, power factor and real and reactive power.",
    "XL = 15.708 Ω and XC = 63.662 Ω. Z = 20 − j47.954 Ω. Its angle is −67.36°.",
    "I = 230/abs(Z). Compute P = I²R and Q = I²(XL − XC).",
    "Z = 51.96∠−67.36° Ω, I = 4.427 A, power factor 0.385 leading, P = 391.9 W and Q = −939.7 var."
  ],
  [
    "bee-33",
    "Single-phase AC",
    "2.3 Parallel RL and RC",
    "Ravish R. Singh · 3rd ed. · p. 4.67 Ex 6",
    "Parallel branches have impedances 10 + j15 Ω and 6 − j8 Ω. Total RMS current is 15 A. Find the real power in each branch.",
    "Add reciprocals to obtain Y = 0.090769 + j0.033846 S. The common voltage is 15/abs(Y) ≈ 154.84 V.",
    "Use each branch conductance. P₁ = V² × 10/325 and P₂ = V² × 6/100.",
    "737.70 W in the RL branch and 1438.52 W in the RC branch."
  ],
  [
    "bee-34",
    "Single-phase AC",
    "2.3 Parallel RLC",
    "Ravish R. Singh · 3rd ed. · p. 4.68 Ex 7",
    "A 25 Ω resistor, 64 mH inductor and 80 µF capacitor are in parallel across 110 V RMS at 50 Hz. Find branch currents, total current and power factor.",
    "Use voltage as reference. IR = 110/25, IL = −j110/(100π × 0.064) and IC = j110 × 100π × 0.000080.",
    "Add 4.400 − j5.471 + j2.765 A. Power factor is the real component divided by the current magnitude.",
    "Total current ≈ 5.166∠−31.59° A and power factor ≈ 0.852 lagging."
  ],
  [
    "bee-35",
    "Single-phase AC",
    "2.3 Power factor correction",
    "Syllabus supplement",
    "How does a parallel capacitor improve the power factor of an inductive load without reducing its useful power?",
    "The load draws lagging reactive current. The capacitor supplies leading current locally, reducing the reactive component drawn from the source.",
    "On the power triangle P stays fixed and Q falls. Therefore S = √(P² + Q²) and line current decrease at fixed voltage.",
    "Power factor P/S rises toward unity. Excess capacitance can produce a leading power factor."
  ],
  [
    "bee-36",
    "Single-phase AC",
    "2.4 Series resonance",
    "Ravish R. Singh · 3rd ed. · p. 4.95 Ex 2",
    "For a series RLC circuit with R = 10 Ω, L = 10 mH and C = 100 µF, calculate resonant frequency, Q and bandwidth.",
    "At resonance XL = XC, so ω₀ = 1/√(LC) = 1000 rad/s. Divide by 2π to get frequency.",
    "Q = ω₀L/R = 1. Half-power bandwidth is f₀/Q.",
    "f₀ = 159.15 Hz, Q = 1 and bandwidth = 159.15 Hz."
  ],
  [
    "bee-37",
    "Single-phase AC",
    "2.4 Parallel resonance",
    "Ravish R. Singh · 3rd ed. · p. 4.113 Ex 5",
    "A coil with 20 Ω series resistance and 0.2 H inductance is in parallel with 100 µF. Find the frequency of zero net susceptance and the dynamic resistance.",
    "Set ωC − ωL/(R² + ω²L²) = 0. For nonzero frequency, ω² = 1/(LC) − (R/L)² = 40000.",
    "Divide 200 rad/s by 2π. The reciprocal of the remaining conductance is L/(CR).",
    "31.83 Hz and 100 Ω."
  ],
  [
    "bee-38",
    "Single-phase AC",
    "2.4 Parallel resonance",
    "Ravish R. Singh · 3rd ed. · §4.9",
    "For ideal R, L and C in separate parallel branches, how are resonance, quality factor and bandwidth related?",
    "At ω₀ = 1/√(LC), inductive and capacitive susceptances cancel. Input impedance reaches R and supply current is minimum for fixed voltage.",
    "For this shunt resistance model, Q = ω₀RC = R/(ω₀L). The half-power points for impedance response occur at magnitude R/√2.",
    "Bandwidth = f₀/Q = 1/(2πRC) Hz. A higher Q gives a narrower response."
  ],
  [
    "bee-39",
    "Three-phase AC",
    "3.1 Star connection",
    "Ravish R. Singh · 3rd ed. · p. 5.17 Ex 5",
    "Three identical coils, each 10 Ω in series with 40 mH, form a balanced star on 200 V line-to-line at 50 Hz. Find line current and total P, Q and S.",
    "Phase voltage = 200/√3 V. Each coil has XL = 100π × 0.04 = 12.566 Ω. Divide phase voltage by √(10² + 12.566²).",
    "In star, line current equals phase current. Use P = 3I²R, Q = 3I²XL and S = √3 VL IL.",
    "7.190 A, 1.551 kW, 1.949 kvar inductive and 2.491 kVA."
  ],
  [
    "bee-40",
    "Three-phase AC",
    "3.1 Delta connection",
    "Ravish R. Singh · 3rd ed. · p. 5.18 Ex 6",
    "Three identical 8 Ω, 20 mH series coils form a delta on a 400 V, 50 Hz three-phase supply. Find line current and total real power.",
    "Each coil sees 400 V. Its reactance is 6.283 Ω, so phase current is 400/√(8² + 6.283²) ≈ 39.322 A.",
    "Line current is √3 times phase current. Use the coil current in P = 3Iph²R.",
    "68.11 A line current and 37.11 kW total power."
  ],
  [
    "bee-41",
    "Three-phase AC",
    "3.1 Star and delta",
    "Ravish R. Singh · 3rd ed. · p. 5.18 Ex 7",
    "A balanced load has three 10∠60° Ω impedances on a 400 V three-phase supply. Compare phase voltage, line current and real power in star and delta.",
    "In star, each phase sees 400/√3 = 230.94 V. Line current equals phase current, 23.094 A.",
    "In delta, each phase sees 400 V and draws 40 A. Line current is √3 × 40. Apply P = √3 VL IL cos 60° to each connection.",
    "Star gives 230.94 V, 23.09 A and 8 kW. Delta gives 400 V, 69.28 A and 24 kW. Both have 0.5 lagging power factor."
  ],
  [
    "bee-42",
    "Three-phase AC",
    "3.1 Star and delta",
    "Ravish R. Singh · 3rd ed. · §§5.8–5.9",
    "Why does √3 appear in the line voltage of a balanced star and the line current of a balanced delta?",
    "In star, line voltage is the phasor difference of two phase voltages separated by 120°. Its magnitude is Vph √(2 − 2 cos 120°).",
    "In delta, the same subtraction applies to the two branch currents meeting at a line terminal.",
    "Star has VL = √3 Vph and IL = Iph. Delta has VL = Vph and IL = √3 Iph. The corresponding difference phasor is displaced by 30°."
  ],
  [
    "bee-43",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.52 Ex 2",
    "For a balanced three-phase load, compare wattmeter readings at power factors 1, 0.5 and 0.",
    "For a lagging load label the meters W₁ = VL IL cos(30° − φ) and W₂ = VL IL cos(30° + φ).",
    "Substitute φ = 0°, 60° and 90°. A leading load interchanges the two readings under this convention.",
    "At unity both are equal and positive. At 0.5 one is zero. At zero power factor the readings are equal and opposite."
  ],
  [
    "bee-44",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.53 Ex 3",
    "Two positive wattmeter readings on a balanced load are in the ratio 2 to 1. Determine the power factor.",
    "Set the readings to 2k and k. Then tan abs(φ) = √3 × (2k − k)/(2k + k).",
    "The ratio simplifies to 1/√3, giving abs(φ) = 30°.",
    "Power factor = 0.866. The ratio alone does not identify lead or lag without meter assignments."
  ],
  [
    "bee-45",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.53 Ex 4",
    "An inductive balanced load gives positive wattmeter readings in the ratio 4 to 1. What is its power factor?",
    "Substitute W₁ = 4k and W₂ = k into tan φ = √3(W₁ − W₂)/(W₁ + W₂).",
    "tan φ = 3√3/5. Use cos φ = 1/√(1 + tan²φ).",
    "Power factor = 5/√52 ≈ 0.693 lagging."
  ],
  [
    "bee-46",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.53 Ex 5",
    "Two wattmeters on a balanced delta load read 500 W and 2500 W. Find total active power and power factor.",
    "The algebraic sum is 3000 W. Reactive power magnitude is √3 × 2000 var.",
    "Divide P by √(P² + Q²).",
    "3.00 kW and power factor 0.655."
  ],
  [
    "bee-47",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.54 Ex 6",
    "One wattmeter reads 5 kW. The second reads 0.5 kW only after its current coil is reversed. Find balanced load power and power factor.",
    "Restore the original sign of the second reading. Total power = 5 − 0.5 = 4.5 kW.",
    "tan abs(φ) = √3 × (5 + 0.5)/(5 − 0.5). Compute 1/√(1 + tan²φ).",
    "4.50 kW and power factor 0.427."
  ],
  [
    "bee-48",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.54 Ex 7",
    "A balanced star load gives wattmeter readings of 8 kW and 4 kW. Find its total real power and power factor.",
    "P = 8 + 4 = 12 kW. The magnitude of reactive power is √3 × (8 − 4) kvar.",
    "tan abs(φ) = 4√3/12, so abs(φ) = 30°.",
    "12 kW at power factor 0.866."
  ],
  [
    "bee-49",
    "Three-phase AC",
    "3.2 Two wattmeters",
    "Ravish R. Singh · 3rd ed. · p. 5.55 Ex 8",
    "A balanced three-phase induction motor on 415 V gives wattmeter readings +5.2 kW and −1.7 kW. Find input power, power factor and line current.",
    "Keep the negative sign. P = 5.2 − 1.7 = 3.5 kW. Q = √3 × (5.2 + 1.7) kvar.",
    "S = √(P² + Q²) ≈ 12.454 kVA. Use P/S and IL = 1000S/(√3 × 415) with S in kVA.",
    "3.50 kW, 0.281 lagging and 17.32 A."
  ],
  [
    "bee-50",
    "Electrical machines",
    "4.1 Transformer construction",
    "Ravish R. Singh · 3rd ed. · §§6.2–6.3",
    "How do the windings and core of a single-phase transformer transfer energy?",
    "Insulated primary and secondary windings share a laminated magnetic core. In core type construction the windings surround the limbs. In shell type construction the core surrounds much of the winding.",
    "AC on the primary establishes alternating flux. That flux links the secondary and induces an emf. Closing the secondary circuit allows load current to flow.",
    "Mutual induction transfers power at the supply frequency. The turns ratio sets the ideal voltage ratio."
  ],
  [
    "bee-51",
    "Electrical machines",
    "4.1 Transformer EMF",
    "Ravish R. Singh · 3rd ed. · §6.4",
    "State the transformer EMF equation for sinusoidal flux and explain each factor.",
    "For peak flux Φm in webers, flux changes by 2Φm in half a cycle. The average induced emf magnitude over that interval is 4fNΦm.",
    "The sinusoidal form factor is about 1.11. Multiplying by it gives RMS emf for frequency f in hertz and N turns.",
    "E₁ = 4.44 f N₁ Φm and E₂ = 4.44 f N₂ Φm in volts. Therefore E₂/E₁ = N₂/N₁."
  ],
  [
    "bee-52",
    "Electrical machines",
    "4.1 Transformer losses",
    "Ravish R. Singh · 3rd ed. · §6.7",
    "What causes transformer core and copper losses, and how can they be reduced?",
    "Repeated magnetisation causes hysteresis loss. Alternating flux also induces circulating eddy currents in the core. Low-loss steel and thin insulated laminations reduce these losses respectively.",
    "Winding resistance produces I₁²R₁ + I₂²R₂ heating. A larger conductor cross-section lowers winding resistance.",
    "At fixed voltage and frequency core loss is roughly constant. Copper loss varies approximately as the square of load current."
  ],
  [
    "bee-53",
    "Electrical machines",
    "4.1 Equivalent circuit",
    "Ravish R. Singh · 3rd ed. · §§6.8, 6.11",
    "How does the practical transformer equivalent circuit extend the ideal model?",
    "The ideal model has perfect coupling, no winding drops, no losses and negligible excitation current. Its turns ratio transforms voltage and current inversely.",
    "Add primary and secondary series resistances and leakage reactances. Across the primary induced emf put core-loss resistance in parallel with magnetising reactance.",
    "Series elements represent copper loss and leakage flux. The shunt branch represents core loss and magnetisation."
  ],
  [
    "bee-54",
    "Electrical machines",
    "4.1 Transformer efficiency",
    "Ravish R. Singh · 3rd ed. · §6.13",
    "Define transformer efficiency and state when it reaches a maximum at fixed power factor.",
    "Efficiency is output real power divided by input real power. Input equals output plus core loss and copper loss.",
    "At load fraction x, copper loss is x² times full-load copper loss. Core loss is approximately constant at rated voltage and frequency.",
    "η = Pout/(Pout + Pcore + Pcu). Maximum efficiency occurs when copper loss equals core loss."
  ],
  [
    "bee-55",
    "Electrical machines",
    "4.2 DC motor construction",
    "Ravish R. Singh · 3rd ed. · §§7.2–7.3",
    "How do the main parts of a DC motor produce continuous torque?",
    "The yoke and poles provide a magnetic path. Field windings create flux. Brushes and the commutator carry current to conductors on the rotating armature.",
    "Opposite forces on conductors under opposite poles form a turning couple. The commutator reverses coil current as conductors pass between poles.",
    "The torque keeps the same rotational sense and the shaft delivers mechanical output."
  ],
  [
    "bee-56",
    "Electrical machines",
    "4.2 DC motor selection",
    "Ravish R. Singh · 3rd ed. · §§7.4, 7.6 + supplement",
    "Compare the torque–speed behaviour of series and shunt DC motors. Which suits a hoist and which suits a lathe?",
    "In a series motor the field carries armature current. Strong flux under heavy load gives high starting torque. Speed rises sharply as load falls, so unloaded operation is unsuitable.",
    "A shunt field is connected across the supply. Nearly constant flux gives only a modest speed drop as load torque rises.",
    "A series motor suits a hoist with sustained load. A shunt motor suits a lathe requiring nearly constant speed."
  ],
  [
    "bee-57",
    "Electrical machines",
    "4.2 DC motor selection",
    "Ravish R. Singh · 3rd ed. · §§7.4, 7.6 + supplement",
    "Why select a cumulative compound motor for a conveyor with a heavy starting load?",
    "A compound motor carries a shunt field and a series field. In cumulative compounding the two fields assist each other.",
    "The shunt field maintains flux at light load. The series field strengthens flux as load current rises. Speed falls more with torque than in a typical shunt motor.",
    "It combines strong starting torque with better speed regulation than a series motor. Differential compounding opposes the shunt field and can give unstable speed behaviour."
  ],
  [
    "bee-58",
    "Electrical machines",
    "4.3 Induction motor",
    "Syllabus supplement",
    "Describe the stator, rotor and working principle of a single-phase induction motor.",
    "A laminated stator carries the main winding and often a displaced auxiliary winding. The squirrel-cage rotor has bars joined by end rings.",
    "A starting arrangement creates directional torque. Relative motion between air-gap flux and rotor induces currents in the bars. Their interaction with the field develops torque.",
    "The rotor runs below synchronous speed under motoring load. Slip sustains induced rotor current."
  ],
  [
    "bee-59",
    "Electrical machines",
    "4.3 Double revolving field",
    "Syllabus supplement",
    "Why is a single-phase induction motor with only its main winding not self-starting?",
    "A pulsating field resolves into two equal fields of half the peak amplitude rotating at synchronous speed in opposite directions.",
    "At rest both slips are one. Equal opposing torques cancel. Once the rotor turns, forward slip becomes s and backward slip becomes 2 − s.",
    "Starting torque is zero with the main winding alone. A starting mechanism breaks the symmetry so the motor can accelerate."
  ],
  [
    "bee-60",
    "Electrical machines",
    "4.3 Motor applications",
    "Syllabus supplement",
    "How does an auxiliary winding start a single-phase induction motor, and which types suit fans and compressors?",
    "An auxiliary winding is displaced in space from the main winding. A capacitor shifts its current in time, producing a rotating field component and starting torque.",
    "A permanent split capacitor remains connected for running. A capacitor-start design uses a larger starting capacitance that is switched out after acceleration.",
    "A permanent split capacitor motor suits many fans and blowers. A capacitor-start motor suits loads such as compressors needing high starting torque."
  ],
];

function step(text: string) {
  return { text, equations: [] as string[] };
}

const media = new Map(book.map(item => [item.id, item]));

const original = entries.map(([id, paper, topic, attempt, title, first, second, result], index) => {
  const source = media.get(id);
  const solution: WorkedSolution = {
    steps: [step(first), step(second)], final: step(result), pages: source?.answer,
  };
  return {
    id, paper, topic, attempt, title, solution,
    number: index + 1, ref: "Q" + (index + 1),
    kind: source?.kind ?? "Theory", pages: source?.question,
  };
});

const additions = book.filter(item => item.id.startsWith("bee-s") || item.id.startsWith("bee-paper"))
  .map(({ id, title, topic, ref, kind, page, question, answer, note }, index) => {
    const solution: WorkedSolution = { steps: [], pages: answer, note };
    return {
      id, title, topic, ref, kind, solution, pages: question,
      paper: units[Number(topic[0]) - 1],
      number: original.length + index + 1,
      attempt: "Ravish R. Singh · 3rd ed. · p. " + page,
    };
  });

export const bee = [...original, ...additions];
