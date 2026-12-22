import type { SolutionStep, WorkedSolution } from "./questions";

import { paperNames } from "./paper-names";
export { paperNames };
const modules = ["Water treatment", "Green chemistry", "Organic reactions", "Corrosion"];

export type Entry = {
  id: string; number: number; unit: string; topics: string[]; paper: string;
  ref: string; label: string; title: string; marks?: number; credit: string;
  kind: "Numerical" | "Theory"; solution: WorkedSolution;
};

const step = (heading: string, text: string, figure?: SolutionStep["figure"], ...equations: string[]): SolutionStep =>
  ({ heading, text, equations, figure });
const eq = (heading: string, text: string, ...formulas: string[]) => step(heading, text, undefined, ...formulas);
const answer = (text: string, ...equations: string[]): SolutionStep => ({ text, equations });

export const chemistry: Entry[] = [];
function add(p: number, q: number, label: string, marks: number | string, topic: string, title: string,
  steps: SolutionStep[], final: SolutionStep, note?: string, numerical = false) {
  const code = ["kt26", "ese25", "old26", "old25", "old24"][p];
  const key = label.toLowerCase().replace(/[^a-z0-9]/g, "");
  chemistry.push({
    id: "chem-" + code + "-" + q + key, number: chemistry.length + 1,
    unit: modules[Number(topic[0]) - 1], topics: topic.split("|"), title,
    paper: paperNames[p], ref: "Q" + q, label,
    marks: typeof marks === "number" ? marks : undefined,
    credit: typeof marks === "number" ? marks + " marks" : marks,
    kind: numerical ? "Numerical" : "Theory", solution: { steps, final, note },
  });
}

const edta = [
  step("Complex formation", "EDTA binds each Ca²⁺ or Mg²⁺ ion in a 1∶1 complex. Buffer the sample near pH 10 so binding is strong and the indicator changes colour sharply."),
  step("End point", "Eriochrome Black T forms a wine-red metal–indicator complex. EDTA binds free ions first, then takes the last metal ions from the indicator. The released indicator is blue.", "edta"),
];
const exchange = [
  step("Cation bed", "Hard water first passes through an acidic resin in the H⁺ form, written RH. Fixed negative sites hold dissolved cations and release an equivalent charge of H⁺. For example, 2RH + CaCl₂ → R₂Ca + 2HCl.", "resin"),
  step("Anion bed", "Basic resin in the OH⁻ form takes up chloride, sulfate and other anions. R′OH + HCl → R′Cl + H₂O. The H⁺ and OH⁻ released by the two beds combine to form water."),
  step("Regeneration", "Restore the exhausted cation resin with dilute acid and the anion resin with alkali. R₂Ca + 2HCl → 2RH + CaCl₂. R′Cl + NaOH → R′OH + NaCl. Rinse the beds separately before reuse."),
];
const soft = answer("Both cations and anions are removed. Unlike a sodium softener, the two beds also remove dissolved sodium salts.");
const prevent = [
  step("Prevent waste at source", "Design a route that converts more of the feed into product. Once waste exists, it has already consumed raw material, energy and equipment capacity."),
  step("Reduce side products", "Use a selective catalyst and avoid unnecessary protection and deprotection steps. Catalytic addition of H₂ to an alkene, for instance, can put all reactant atoms into the product."),
  step("Reduce process waste", "Use less solvent, recover it where feasible and monitor conversion so that a batch does not run past its optimum. Solvent recovery helps with the remaining waste after prevention."),
  eq("Measure the change", "For 10 kg of product, cutting waste from 30 kg to 5 kg lowers the E-factor from 3 to 0.5 on the same accounting basis.","E=\\frac{m_{\\rm waste}}{m_{\\rm product}}"),
];
const waste = answer("Prevention saves feedstock and treatment energy, lowers disposal costs and reduces the risk of exposure or release.");
const factors = [
  step("Metal and its surface", "Active metals tend to oxidise more readily. An adherent passive film can slow this down, as on aluminium. Impurities or dissimilar metals can create local galvanic cells."),
  step("Area ratio", "A small anode joined to a large cathode can lose metal rapidly. The oxidation current is concentrated into a small exposed area."),
  step("Electrolyte", "Moisture completes the ionic path. Dissolved salts increase conductivity and chloride can break passive films. Acidity often accelerates dissolution of iron."),
  step("Oxygen and temperature", "Unequal aeration makes the oxygen-poor region anodic on iron. Higher temperature often speeds reactions, though oxygen solubility and passivation can also change."),
];
const bv = [
  step("Carbonyl addition", "A peracid activates the ketone carbonyl by proton transfer. Its terminal peroxide oxygen adds to the carbonyl carbon, forming a tetrahedral Criegee intermediate.", "bv"),
  step("Concerted migration", "One adjacent group shifts with its bonding electron pair to the peroxide oxygen as the O–O bond breaks. The carbonyl reforms, a carboxylate leaves and proton transfer gives the ester and a carboxylic acid."),
  step("Which group moves?", "Hydride and electron-rich groups generally migrate readily. A useful alkyl trend is tertiary > secondary > primary > methyl. The moving bond must align anti to the breaking O–O bond. Phenyl usually migrates ahead of methyl in acetophenone."),
];
const bvEnd = answer("Acetophenone gives phenyl acetate, CH₃COOPh. Cyclic ketones give ring-expanded lactones, useful as polyester precursors.");
const fries = [
  step("Activation", "An aryl ester coordinates to a Lewis acid such as AlCl₃ at oxygen. This polarises the acyl–oxygen bond. Ph denotes a phenyl group.", "fries"),
  step("Acyl transfer", "Cleavage gives an acylium-like electrophile and a coordinated phenoxy species. The ring attacks the acyl carbon at an ortho or para position. Loss of H⁺ restores aromaticity."),
  step("Release the product", "Hydrolysis releases the phenolic ketone from its aluminium complex. Temperature, solvent and steric crowding influence the ortho-to-para ratio."),
];
const friesEnd = answer("Phenyl acetate gives 2- and 4-hydroxyacetophenone. The new bond joins the ring directly to the acyl carbon. These hydroxyketones are useful intermediates for dyes and pharmaceuticals.");
const bod = [
  step("BOD", "Biochemical oxygen demand is the dissolved oxygen microorganisms consume while degrading biodegradable matter under specified conditions. BOD₅ commonly uses five days at 20 °C in the dark."),
  step("COD", "Chemical oxygen demand is the oxygen equivalent of oxidant consumed by oxidisable substances in a sample under standard conditions. Dichromate is a common oxidant. Both quantities are reported in mg O₂/L."),
];
const hardness = eq("Convert each salt", "For a dissolved salt with one Ca²⁺ or Mg²⁺, use 50 g per equivalent for CaCO₃ and M/2 for the salt. In dilute water, ppm is approximately mg/L.",
  "H_i=C_i\\frac{50}{M_i/2}=C_i\\frac{100}{M_i}");
const atom = eq("Atom economy", "Balance the reaction first. Include oxygen and all other consumed reactants with their coefficients. Use only the desired product in the numerator.",
  "\\mathrm{AE}=\\frac{\\nu_p M_p}{\\sum_{\\rm reactants}\\nu_i M_i}\\times100\\%");
const pair = "Part of 10 marks";

// May–June 2026 KT
add(0,1,"(i)",5,"1.2 Zeolite","A zeolite bed softens 10⁴ L of water. Regeneration takes 80 L of NaCl solution at 1,000 mg/L. Calculate the original hardness as CaCO₃.",[
  step("Exchange balance", "Zeolite trades two Na⁺ for each Ca²⁺ or Mg²⁺. Regeneration reverses this exchange. CaZ + 2NaCl → Na₂Z + CaCl₂. Thus 117 g NaCl corresponds to 100 g CaCO₃.", "zeolite"),
  eq("Mass of salt", "Multiply the brine concentration by its volume.","m=80\\times1000=80{,}000\\ \\mathrm{mg}"),
  eq("Convert and divide", "Divide by the volume of water softened, not the brine volume.","H=\\frac{80{,}000\\times100}{117\\times10^4}"),
],answer("Hardness = 6.84 mg/L as CaCO₃ (approximately 6.84 ppm)."),"Assume complete regeneration and stoichiometric use of salt.",true);

add(0,1,"(ii)",5,"1.2 Lime–soda","Find the 90% pure lime and 95% pure soda needed for 50,000 L. Concentrations in mg/L are Ca(HCO₃)₂ 81, MgCl₂ 95, CaSO₄ 68, SiO₂ 50, Mg(HCO₃)₂ 146 and H₂SO₄ 49.",[
  eq("CaCO₃ equivalents", "Multiply by 100/M for each divalent salt and for the diprotic acid. In the order shown, omitting silica, the equivalents in mg/L are", "81(100/162)=50,\\quad95(100/95)=100","68(100/136)=50,\\quad146(100/146)=100","49(100/98)=50."),
  eq("Lime demand", "Count calcium bicarbonate once, magnesium bicarbonate twice, MgCl₂ once and acid once. Mg²⁺ must precipitate as Mg(OH)₂.", "L=50+2(100)+100+50=400\\ \\mathrm{mg/L}"),
  eq("Soda demand", "CaSO₄ is already present. MgCl₂ and H₂SO₄ produce calcium salts when they react with lime. All three need Na₂CO₃.","S=50+100+50=200\\ \\mathrm{mg/L}"),
  eq("Correct for purity", "Multiply each demand by the reagent-to-CaCO₃ mass ratio and the volume. Divide by purity and by 10⁶ to convert mg to kg.",
  "m_{\\rm lime}=\\frac{400(74/100)(50{,}000)}{0.90\\times10^6}",
  "m_{\\rm soda}=\\frac{200(106/100)(50{,}000)}{0.95\\times10^6}"),
],answer("16.44 kg of hydrated lime, Ca(OH)₂, and 11.16 kg of soda ash, Na₂CO₃. If lime is expressed as quicklime (CaO), replace 74 by 56 to obtain 12.44 kg."),"Standard hardness-removal calculation. No separate silica-removal demand is specified.",true);

add(0,1,"(iii)",5,"1.2 Ion exchange","Explain demineralisation of hard water with a labelled diagram.",exchange,soft);

add(0,2,"(i)(a)",5,"2.2 Atom economy","Compare the atom economies of making maleic anhydride from benzene and from 2-butene.",[
  atom,
  eq("Benzene route", "C₆H₆ + 4½O₂ → C₄H₂O₃ + 2CO₂ + 2H₂O. Maleic anhydride has molar mass 4(12) + 2 + 3(16) = 98 g/mol.","\\mathrm{AE}_1=\\frac{98}{78+4.5(32)}\\times100=44.14\\%"),
  eq("2-Butene route", "C₄H₈ + 3O₂ → C₄H₂O₃ + 3H₂O. All four carbon atoms enter the desired product.","\\mathrm{AE}_2=\\frac{98}{56+3(32)}\\times100=64.47\\%"),
],answer("2-Butene has the higher atom economy by 20.33 percentage points. The benzene route loses two carbon atoms as CO₂."),undefined,true);

add(0,2,"(i)(b)",5,"2.2 Waste minimisation","Explain waste minimisation in chemical manufacturing with an example.",prevent,waste);
add(0,2,"(ii)(a)",5,"2.3 Green synthesis","Compare the conventional and green routes to adipic acid. Include the reactions.",[
  step("Conventional route", "Air oxidation of cyclohexane gives a mixture of cyclohexanol and cyclohexanone (KA oil). Nitric acid oxidises this mixture to adipic acid. This stage can release N₂O, a potent greenhouse gas.", "adipic"),
  step("Oxidation balance", "One idealised nitric acid balance for the alcohol component is C₆H₁₂O + 2HNO₃ → C₆H₁₀O₄ + N₂O + 2H₂O. Actual nitrogen oxide products vary."),
  step("Alternative route", "Catalytic oxidation of cyclohexene with hydrogen peroxide opens the ring and forms a carboxyl group at each end. A tungstate catalyst can mediate oxygen transfer. C₆H₁₀ + 4H₂O₂ → HOOC–(CH₂)₄–COOH + 4H₂O."),
],answer("The peroxide route replaces the nitric acid oxidation step and gives water as the stoichiometric by-product. A full comparison must also count energy and oxidant production."));
add(0,2,"(ii)(b)",5,"2.2 Green solvents","Describe green solvents, their advantages and their limitations. Give examples.",[
  step("Selection", "Choose a medium with low toxicity, low emissions and a practical recovery route. Check how much energy separation will use and whether the solvent changes reaction selectivity."),
  step("Water", "Nonflammable and useful for many ionic and enzyme reactions. Poor solubility of nonpolar substrates and wastewater treatment can limit its benefit."),
  step("Supercritical CO₂", "Pressure changes its solvent power. It separates from a product on depressurisation and can be recycled, for example in coffee decaffeination. Compression requires energy."),
  step("Ionic liquids", "These low-melting salts usually have negligible vapour pressure and tunable solubility. Some persist or are toxic, so assess the specific ions and recovery method."),
],answer("A solvent is a greener choice only when it reduces the overall impact for that process, including separation and reuse."));

add(0,3,"(i)(a)",pair,"3.1 Haloform","Explain the haloform mechanism and give an application.",[
  step("Recognise the group", "A methyl ketone has the unit R–CO–CH₃. Base removes an α-hydrogen, producing a resonance-stabilised enolate. The enolate reacts with halogen at the α-carbon.", "halo"),
  step("Repeat substitution", "Each halogen makes the remaining α-hydrogens more acidic. Three substitutions turn –CH₃ into –CX₃, where X represents a halogen."),
  step("Cleavage", "OH⁻ adds to the carbonyl. The tetrahedral intermediate collapses, the carbon–carbon bond breaks and CX₃⁻ takes a proton from the acid. The products are a carboxylate and CHX₃."),
],answer("The iodoform test identifies a methyl ketone or a group that can be oxidised to one. A positive test gives a yellow CHI₃ precipitate."));
add(0,3,"(i)(b)",pair,"3.1 Baeyer–Villiger|3.2 Baeyer–Villiger","Explain the Baeyer–Villiger rearrangement and give an application.",bv,bvEnd);
add(0,3,"(ii)(a)",pair,"3.1 Wurtz","Explain the mechanism and applications of Wurtz synthesis.",[
  step("Coupling", "Two alkyl halide molecules form a carbon–carbon bond. The overall equation is 2R–X + 2Na → R–R + 2NaX.", "wurtz"),
  step("Electron transfer", "In a common model, electron transfer to R–X gives a radical anion. It fragments to R• and X⁻. Two alkyl radicals can combine."),
  step("Alternative pathway", "A radical can also accept a second electron, forming an organosodium species. Reaction with a primary alkyl halide by substitution forms the coupled alkane."),
],answer("Coupling two ethyl groups gives n-butane. The reaction is most useful for symmetrical alkanes. Two different halides generally give three coupling products."));
add(0,3,"(ii)(b)",pair,"3.2 Fries","Explain the Fries rearrangement with a mechanism and an application.",fries,friesEnd);

add(0,4,"(a)",2,"4.1 Oxide films","State the Pilling–Bedworth rule and explain how to read the ratio.",[
  eq("Compare volumes", "Compare the volume of oxide formed with the volume of metal consumed. For MₓOᵧ, x metal atoms are consumed per formula unit.",
    "\\mathrm{PBR}=\\frac{V_{\\rm oxide}}{V_{\\rm metal\\ consumed}}=\\frac{M_{\\rm oxide}\\rho_{\\rm metal}}{x M_{\\rm metal}\\rho_{\\rm oxide}}"),
  step("Interpretation", "Below 1 the oxide tends to leave gaps. Roughly 1–2 often gives a continuous film. A much larger ratio may generate compressive stress, cracking or spalling."),
],answer("A continuous, adherent, stable oxide can protect the metal. The ratio is a guide because adhesion, volatility and transport also matter."));
add(0,4,"(b)",4,"4.1 Oxide films","Compare oxidation corrosion through volatile and porous films. Give an example of each.",[
  step("Initial oxidation", "A metal reacts with oxygen at the surface. Further oxidation slows only if the new oxide separates oxygen from the underlying metal.", "films"),
  step("Volatile film", "At elevated temperature the oxide can leave as vapour. For example, 2Mo + 3O₂ → 2MoO₃. Loss of MoO₃ repeatedly exposes fresh molybdenum."),
  step("Porous film", "A film may stay on the surface yet contain paths to the metal. For example, 2Mg + O₂ → 2MgO. The small oxide volume can leave gaps through which oxygen reaches magnesium."),
],answer("Volatility removes the barrier. Porosity permits transport through it. Both allow oxidation to continue."));
for (const zinc of [true,false]) {
  const name = zinc ? "galvanizing" : "tinning";
  const metal = zinc ? "zinc" : "tin";
  add(0,4,zinc ? "(c)" : "(c) OR",4,"4.2 Metal coatings","Explain hot-dip " + name + " with a labelled diagram.",[
    step("Prepare the surface", "Industrial cleaning removes grease. Pickling removes scale and rust. Rinsing and fluxing help the coating wet the steel and prevent fresh oxide formation.",zinc ? "zinc" : "tin"),
    step("Form the coating", "The prepared steel passes through molten " + metal + ". Wiping rolls control the coating thickness as the strip emerges. Cooling solidifies the coating and inspection checks its continuity."),
    step("If scratched", zinc ? "Zinc is more active than iron. Exposed zinc oxidises at the anode, Zn → Zn²⁺ + 2e⁻. Electrons keep nearby exposed steel cathodic." : "Tin is nobler than iron in aerated water. At a scratch, exposed iron can become a small anode against a large tin cathode. Local iron dissolution can accelerate."),
  ],answer(zinc ? "Galvanized roofing and fencing benefit from both barrier and sacrificial protection." : "Tinplate provides a corrosion-resistant barrier in cans. The layer must stay continuous to protect the steel."));
}

add(0,5,"(i)",2,"1.3 BOD and COD","Define biochemical oxygen demand (BOD) and chemical oxygen demand (COD).",bod,answer("BOD measures biological oxygen use. COD measures chemical oxidant consumption as an oxygen equivalent."));
add(0,5,"(ii)",2,"2.1 Principles","List all twelve principles of green chemistry.",[
  step("1–4", "1. Prevent waste. 2. Maximise atom economy. 3. Use less hazardous syntheses. 4. Design safer chemical products."),
  step("5–8", "5. Use safer solvents and auxiliaries. 6. Design for energy efficiency. 7. Choose renewable feedstocks. 8. Avoid unnecessary derivatives."),
  step("9–12", "9. Prefer catalysis. 10. Design for degradation. 11. Monitor processes in real time to prevent pollution. 12. Choose inherently safer chemistry to prevent accidents."),
],answer("For a list question, give all twelve headings. Waste prevention concerns the process, while design for degradation concerns the product after use."));
add(0,5,"(iii)",2,"3.1 Aldol","Illustrate aldol condensation with a balanced reaction.",[
  step("Addition", "Ethanal contains α-hydrogen. Its enolate attacks a second ethanal molecule. Protonation gives the β-hydroxy aldehyde 3-hydroxybutanal.", "aldol"),
  step("Dehydration", "Loss of water creates a double bond between the α- and β-carbons, producing conjugated but-2-enal."),
],answer("Overall, 2CH₃CHO → CH₃CH=CHCHO + H₂O. Include the β-hydroxy intermediate to distinguish addition from condensation."));
add(0,5,"(iv)",2,"4.2 Corrosion rate","List four factors that influence corrosion rate.",[
  step("Metal factors", "1. Stability of the surface oxide. 2. Ratio of exposed anodic and cathodic areas."),
  step("Environmental factors", "3. pH of the medium. 4. Concentration of dissolved salts and hence conductivity."),
],answer("For example, a small anodic area and a large cathode favour intense local attack."));
add(0,5,"(v)",2,"1.1 EDTA","State the principle used to determine hardness by EDTA titration.",edta,answer("At the blue end point, moles of EDTA used equal the total moles of Ca²⁺ and Mg²⁺ in the aliquot."));
add(0,5,"(vi)",2,"2.2 Atom economy","Calculate atom economy for C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl, taking toluene as the desired product.",[
  atom,eq("Substitute molar masses", "Benzene = 78, chloromethane = 50.5 and toluene = 92 g/mol. HCl is a by-product.",
    "\\mathrm{AE}=\\frac{92}{78+50.5}\\times100"),
],answer("Atom economy = 71.60%. The remaining 36.5 g per mole of reaction is HCl."),undefined,true);

// July–November 2025
add(1,1,"(i)",5,"2.1 Principles|2.2 Waste minimisation","Why is preventing waste a central principle of green chemistry? Explain with an example.",prevent,waste);
add(1,1,"(ii)",5,"4.2 Corrosion rate","Explain how the metal and the surrounding medium affect the rate of corrosion.",factors,answer("Corrosion depends on the availability of anodic and cathodic sites, the path for current and the ability of the surface film to block reaction."));
add(1,1,"(iii)",5,"4.1 Oxygen absorption","Explain how iron corrodes in neutral or slightly alkaline aerated water. Show the mechanism and half-reactions.",[
  step("Local cell", "Under a water drop, the oxygen-poor centre acts as the anode. The oxygen-rich edge acts as a cathode. Electrons travel through the iron and ions move through the water.", "drop"),
  step("Oxidation", "At the anode, 2Fe → 2Fe²⁺ + 4e⁻. Dissolving iron leaves a pit."),
  step("Reduction", "At the cathode, O₂ + 2H₂O + 4e⁻ → 4OH⁻. Oxygen reduction consumes the electrons released at the anode."),
  step("Rust formation", "Fe²⁺ + 2OH⁻ → Fe(OH)₂. Further oxidation gives 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃. Ageing gives a mixture of hydrated oxides and oxyhydroxides."),
],answer("Rust is often represented by Fe₂O₃·xH₂O. Its porous layer allows oxygen and moisture to reach the iron, so attack continues."));

add(1,2,"(i)",10,"1.1 EDTA","Explain the EDTA method and calculate all hardness values. A 50 mL standard containing 250 mg/L CaCO₃ needs 25 mL EDTA. A 100 mL sample needs 35 mL, and an equal boiled and filtered sample needs 18 mL.",[
  ...edta,
  eq("Standardise the EDTA", "First find the mass of CaCO₃ in 50 mL. Divide by the standard titre to get the factor F in mg CaCO₃ per mL of EDTA.",
  "F=\\frac{250(50/1000)}{25}=0.5"),
  eq("Total hardness", "For sample volume V and titre T, both in mL, hardness is 1000FT/V in mg/L. Untreated water includes both types.",
  "H_T=\\frac{1000(0.5)(35)}{100}=175"),
  eq("Permanent hardness", "Boil a separate sample to precipitate temporary hardness. Filter, cool and restore the original volume with distilled water. Titrate the same aliquot size.",
  "H_P=\\frac{1000(0.5)(18)}{100}=90"),
  eq("Temporary hardness", "Subtract the hardness left after boiling.","H_{\\rm temp}=H_T-H_P=175-90=85"),
],answer("Total 175, permanent 90 and temporary 85 mg/L as CaCO₃. Check that 90 + 85 = 175."),undefined,true);

add(1,2,"(ii)(a)",pair,"3.1 Baeyer–Villiger|3.2 Baeyer–Villiger","Show the Baeyer–Villiger oxidation mechanism and discuss migratory aptitude.",bv,bvEnd);
add(1,2,"(ii)(b)",pair,"3.2 Pinacol rearrangement","Explain pinacol–pinacolone rearrangement and the factors controlling migration.",[
  step("Leaving group", "Protonation changes one –OH of the vicinal diol into –OH₂⁺. Loss of water from pinacol gives a tertiary carbocation adjacent to the second –OH.", "pinacol"),
  step("1,2-shift", "A methyl group on the neighbouring carbon moves with its bonding pair to the electron-deficient carbon. Simultaneously the remaining oxygen donates a lone pair to form C=O."),
  step("Finish", "Deprotonation gives pinacolone and regenerates the acid. In pinacol all possible migrating alkyl groups are methyl."),
  step("Unsymmetrical diols", "First consider which loss of water gives a more stable cation. For competing shifts, electron-rich aryl groups and hydride often migrate readily. Alignment with the departing bond can override a simple aptitude order."),
],answer("A vicinal diol rearranges to a carbonyl compound. Pinacol gives (CH₃)₃C–CO–CH₃ and H₂O."));

add(1,3,"(i)(a)",pair,"2.2 Green solvents","Explain why supercritical water and CO₂ can be useful green reaction media. Give examples.",[
  step("Supercritical state", "Above the critical temperature and pressure the liquid–gas boundary disappears. Density and solvent strength can be tuned with pressure.", "phase"),
  step("Water", "Above about 374 °C and 22.1 MPa, water becomes less polar and mixes more readily with many organics and gases. In supercritical water oxidation, organic pollutants react with oxygen, ideally giving CO₂ and water for a hydrocarbon."),
  step("CO₂", "Above about 31 °C and 7.38 MPa, CO₂ can dissolve many nonpolar substrates. It can serve as the medium in catalytic hydrogenation of alkenes. Lowering pressure separates CO₂ from the product for recovery."),
],answer("Both can reduce volatile organic solvent use. Compare compression, heating and recovery costs before claiming an overall benefit."));
add(1,3,"(i)(b)",pair,"2.1 Principles","Explain energy efficiency and the use of catalysts in green chemistry, with examples.",[
  step("Energy efficiency", "Choose conditions that minimise heating, cooling, compression and separation energy. An enzyme detergent that works at lower washing temperatures reduces the energy needed to heat water."),
  step("Catalysis", "A catalyst provides a lower-activation-energy pathway and is regenerated. A selective catalyst can also reduce side reactions, waste and purification steps."),
  step("Example", "Lipase catalyses ester formation under mild conditions. RCOOH + R′OH ⇌ RCOOR′ + H₂O. A reusable enzyme can reduce demand for corrosive acid and neutralisation chemicals."),
],answer("Lower energy demand reduces operating impact. Catalysis improves reaction rate and can improve selectivity without changing the equilibrium constant."));
add(1,3,"(ii)(a)",pair,"3.2 Benzilic acid","Show the mechanism of the benzil–benzilic acid rearrangement with an example.",[
  step("Addition", "Benzil is a 1,2-diketone. OH⁻ attacks one carbonyl carbon, changing its C=O into a tetrahedral alkoxide. Ph represents C₆H₅.", "benzil"),
  step("Phenyl migration", "As the alkoxide reforms C=O, the phenyl group on that carbon moves with its electron pair to the adjacent carbonyl carbon. The adjacent C=O π electrons move to oxygen."),
  step("Proton transfer", "The resulting alkoxide takes a proton from the neighbouring carboxylic acid. This gives benzilate, (Ph)₂C(OH)COO⁻. Acidification yields the free acid."),
],answer("Benzil gives benzilic acid, (C₆H₅)₂C(OH)COOH. Both phenyl groups now occupy the carbon bearing OH."));
add(1,3,"(ii)(b)",pair,"3.2 Fries","Explain the Fries rearrangement mechanism using an aryl ester as an example.",fries,friesEnd);

add(1,4,"(a)",pair,"4.2 Cathodic protection","Explain sacrificial-anode protection with a diagram and example.",[
  step("Make the structure cathodic", "Connect steel electrically to a more active metal such as Mg, Zn or an aluminium alloy in the same electrolyte. The potential difference drives the current.", "sacrifice"),
  step("Anode", "Magnesium dissolves preferentially. Mg → Mg²⁺ + 2e⁻. Electrons pass along the metallic connection to the steel."),
  step("Cathode", "On steel in aerated water, O₂ + 2H₂O + 4e⁻ → 4OH⁻. Supplying electrons suppresses Fe → Fe²⁺ + 2e⁻."),
  step("Service", "Zinc blocks protect steel ship hulls. The blocks lose mass and require replacement. No external power supply is needed."),
],answer("The connected active metal is consumed while the steel behaves as a cathode. Electrical continuity and a shared electrolyte are essential."));
add(1,4,"(b)",pair,"4.2 Cathodic protection","Explain impressed-current cathodic protection with a diagram and example.",[
  step("Connection", "The negative terminal of a DC rectifier feeds the buried steel pipeline. The positive terminal goes to an auxiliary anode such as mixed-metal-oxide-coated titanium in the soil.", "current"),
  step("Current path", "Conventional current flows from the auxiliary anode through moist soil to the pipeline. The negative lead supplies electrons to the pipe, suppressing iron dissolution."),
  step("Electrode reactions", "In aerated neutral water oxygen is reduced on the pipe. At a suitable inert anode, water oxidation can occur, 2H₂O → O₂ + 4H⁺ + 4e⁻."),
  step("Control", "A reference electrode is used to monitor pipe potential. The adjustable current suits long pipelines and large tanks, but the power supply needs maintenance."),
],answer("The structure is always connected to the negative terminal. Reversing polarity would make the structure anodic and speed up corrosion."));
add(1,5,"(a)",pair,"1.2 Ion exchange","Explain ion-exchange columns for hardness removal. Include a diagram, exchange reactions and regeneration.",exchange,soft);
add(1,5,"(b)",pair,"1.2 Lime–soda","Give the lime–soda reactions for Mg(HCO₃)₂ and dissolved CO₂.",[
  step("Remove bicarbonate", "Mg(HCO₃)₂ + Ca(OH)₂ → MgCO₃ + CaCO₃↓ + 2H₂O. A second mole of lime converts magnesium carbonate to magnesium hydroxide."),
  step("Remove magnesium", "MgCO₃ + Ca(OH)₂ → Mg(OH)₂↓ + CaCO₃↓. Overall, Mg(HCO₃)₂ + 2Ca(OH)₂ → Mg(OH)₂↓ + 2CaCO₃↓ + 2H₂O."),
  step("Remove free CO₂", "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O. Dissolved carbon dioxide consumes lime even though it does not supply a hardness ion."),
],answer("One mole of magnesium bicarbonate consumes two moles of lime. One mole of CO₂ consumes one. Neither needs extra soda ash in these reactions."));
add(1,5,"(c)",pair,"1.1 Hardness equivalents","Calculate temporary, permanent and total hardness for Mg(HCO₃)₂ 7.3, NaHCO₃ 4.2, Ca(HCO₃)₂ 8.1, MgCl₂ 3.8 and Ca(NO₃)₂ 4.1 ppm.",[
  hardness,
  eq("Temporary hardness", "The magnesium and calcium bicarbonates contribute. NaHCO₃ adds alkalinity but supplies no hardness ion.",
  "7.3\\frac{100}{146}+8.1\\frac{100}{162}=5+5=10"),
  eq("Permanent hardness", "Convert magnesium chloride and calcium nitrate.",
  "3.8\\frac{100}{95}+4.1\\frac{100}{164}=4+2.5=6.5"),
],answer("By the salt classification method, temporary = 10 ppm, permanent = 6.5 ppm and total = 16.5 ppm as CaCO₃."),"The exam convention groups the given salts by type. If carbonate hardness is defined by total alkalinity, NaHCO₃ adds 2.5 ppm alkalinity as CaCO₃. That convention gives 12.5 carbonate and 4 noncarbonate, with the same total.",true);

// SVU2023 selections only
add(2,1,"(i)",5,"1.3 BOD and COD","Define COD. What advantages does the COD test offer over BOD?",[
  ...bod,
  step("Speed", "A conventional COD digestion takes about two hours, compared with the five-day BOD₅ incubation. This gives faster feedback during wastewater treatment."),
  step("Scope", "Chemical oxidation includes many poorly biodegradable substances. Results are less dependent on microbial acclimatisation and inhibition by toxic samples."),
],answer("COD is useful for rapid process control. It cannot by itself establish biodegradability, and oxidisable inorganic substances can also contribute."));
add(2,2,"(i)",pair,"1.1 Types of hardness","Distinguish temporary and permanent hardness. Classify Ca(HCO₃)₂, MgSO₄, CaCl₂, FeCl₃, KHCO₃, MgCO₃, NaCl and Al₂(SO₄)₃.",[
  step("Temporary", "Boiling removes bicarbonate hardness. Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O. Dissolved MgCO₃ is usually placed with carbonate hardness in this exercise, although solid MgCO₃ is sparingly soluble."),
  step("Permanent", "MgSO₄ and CaCl₂ remain after ordinary boiling. The broader multivalent-ion convention also groups FeCl₃ and Al₂(SO₄)₃ here because Fe³⁺ and Al³⁺ can consume soap."),
  step("Non-hardness salts", "KHCO₃ and NaCl supply only monovalent K⁺ and Na⁺. Bicarbonate alone does not cause hardness."),
],answer("Identify the cation first. Then separate carbonate or bicarbonate salts from chlorides and sulfates."),"Routine Ca/Mg hardness excludes Fe and Al. Their hydrolysis and interference depend on pH. The separate boiler question is outside the listed R-2025 units.");
const hotLimeSteps = [
  step("Heating and mixing", "A heated reaction chamber mixes hard water with calculated doses of lime and soda ash, usually near 80–100 °C. Heat speeds precipitation and helps drive off dissolved gases.", "hot"),
  step("Lime reactions", "Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O. MgCl₂ + Ca(OH)₂ → Mg(OH)₂↓ + CaCl₂. Lime removes bicarbonates and precipitates magnesium."),
  step("Soda reaction", "CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. Soda removes calcium salts originally present or generated by lime."),
  step("Separation", "The solids settle as sludge. Clarified water passes through a filter to remove carry-over. Periodic sludge withdrawal prevents accumulation."),
];
add(2,2,"(ii)(a)",pair,"1.2 Lime–soda","Explain the hot lime–soda process with a labelled diagram.",hotLimeSteps,answer("The solids are CaCO₃ and Mg(OH)₂. Hot operation gives faster settling and lower residual hardness than cold treatment, at the cost of heating."));
add(2,2,"(ii)(b)",pair,"1.1 Hardness equivalents","Find all three hardness values for Ca(HCO₃)₂ 8.1, Mg(HCO₃)₂ 7.3, Mg(NO₃)₂ 14.8, MgCl₂ 4.8 and MgSO₄ 12 ppm.",[
  hardness,
  eq("Temporary", "Convert the two bicarbonates.","8.1\\frac{100}{162}+7.3\\frac{100}{146}=10"),
  eq("Permanent", "Add the nitrate, chloride and sulfate equivalents.","14.8\\frac{100}{148}+4.8\\frac{100}{95}+12\\frac{100}{120}","=10+5.0526+10=25.0526"),
],answer("Temporary = 10.00, permanent = 25.05 and total = 35.05 ppm as CaCO₃. Round only at the end."),undefined,true);
add(3,4,"",pair,"1.1 Hardness equivalents","Find temporary and permanent hardness in ppm. The printed list gives Mg(HCO₃)₂ 14.6, Mg(SO₄)₂ 48, Ca(HCO₃)₂ 16.2, MgCl₂ 95, MgSO₄ 48 and KCl 23.",[
  hardness,
  eq("Temporary", "Add both bicarbonates. KCl does not cause hardness.","14.6\\frac{100}{146}+16.2\\frac{100}{162}=20"),
  eq("Unambiguous permanent salts", "Count the valid MgCl₂ and MgSO₄ entries once each.","95\\frac{100}{95}+48\\frac{100}{120}=100+40=140"),
  eq("Alternative reading", "If a second independent 48 ppm of MgSO₄ was intended, it contributes another 40 ppm.","140+48\\frac{100}{120}=180"),
],answer("Temporary = 20 ppm. Counting sulfate once gives permanent = 140 and total = 160 ppm. Counting it twice gives permanent = 180 and total = 200 ppm, all as CaCO₃."),"The paper prints Mg(SO₄)₂, which is not charge-balanced for Mg²⁺, and separately lists MgSO₄ at the same concentration. State your assumption. There is no unique permanent hardness without a correction.",true);

// May–June 2024, SVU2020, 116U06C103, pp. 9–10 of the supplied exam collection.
add(4,1,"(iii)",5,"1.1 Hardness equivalents","Calculate temporary, permanent and total hardness as CaCO₃. Concentrations in mg/L are Ca(HCO₃)₂ 81, CaCl₂ 111, MgSO₄ 36, Mg(NO₃)₂ 29.6, K₂SO₄ 20 and Mg(HCO₃)₂ 146.",[
  hardness,
  eq("Temporary hardness","Convert the two bicarbonates to mg/L as CaCO₃.","81(100/162)+146(100/146)=50+100=150"),
  eq("Permanent hardness","Include calcium chloride, magnesium sulfate and magnesium nitrate. Potassium sulfate supplies neither calcium nor magnesium.","111(100/111)+36(100/120)+29.6(100/148)","=100+30+20=150"),
],answer("Temporary and permanent hardness are each 150 mg/L as CaCO₃. Total hardness is 300 mg/L as CaCO₃."),undefined,true);

add(4,2,"A(i)",5,"1.2 Lime–soda","Find the masses of 90% pure lime and 98% pure soda ash for 100,000 L of water. The analysis in ppm gives Ca(HCO₃)₂ 8.1, CaCl₂ 33.3, HCO₃⁻ 91.5, MgCl₂ 38 and Mg(HCO₃)₂ 14.6. The Al₂(SO₄)₃ dose is 17.1 ppm.",[
  eq("Convert to CaCO₃ equivalents","In mg/L as CaCO₃, calcium bicarbonate gives 5, calcium chloride 30, magnesium chloride 40 and magnesium bicarbonate 10. Bicarbonate has one equivalent per mole and aluminium sulfate has six.","91.5(50/61)=75,\\quad 17.1(300/342)=15"),
  eq("Lime demand","Count magnesium bicarbonate twice. The coagulant consumes lime to form Al(OH)₃ and CaSO₄. The additional bicarbonate consumes lime and produces carbonate.","L=5+2(10)+40+15+75=155"),
  eq("Soda demand","Calcium chloride, magnesium chloride and the coagulant contribute to soda demand. Credit the carbonate formed from extra bicarbonate. For example, 2NaHCO₃ + Ca(OH)₂ → Na₂CO₃ + CaCO₃↓ + 2H₂O.","S=30+40+15-75=10"),
  eq("Scale and correct for purity","Use Ca(OH)₂ for lime and Na₂CO₃ for soda. Multiply by the volume, divide by purity and convert mg to kg.","m_L=\\frac{155(74/100)(100000)}{0.90\\times10^6}=12.744\\ \\mathrm{kg}","m_S=\\frac{10(106/100)(100000)}{0.98\\times10^6}=1.082\\ \\mathrm{kg}"),
],answer("Use 12.74 kg of 90% hydrated lime and 1.08 kg of 98% soda ash. If the lime is quicklime, use 56 in place of 74 to obtain 9.64 kg of CaO at 90% purity."),"The paper lists HCO₃⁻ separately without a counterion. Treat it as additional alkali bicarbonate, beyond the two listed bicarbonate salts. Use anhydrous Al₂(SO₄)₃ as printed.",true);

add(4,2,"A(ii)",5,"2.1 Principles","How can green chemistry reduce the likelihood and consequences of chemical accidents?",[
  step("Choose safer substances","The twelfth principle calls for inherently safer chemistry. Select reactants, solvents and products with lower toxicity, flammability and potential for violent reactions."),
  step("Choose a safer physical form","A low-volatility liquid reduces vapour exposure. Using a suitable slurry instead of a fine combustible powder can limit airborne dust."),
  step("Reduce the quantity at risk","Avoid storing large quantities of hazardous intermediates. Generate only what the next step needs and consume it promptly."),
  step("Use milder conditions","A selective catalyst may allow operation at lower temperature and pressure. Monitor the process so a change in conditions is detected early."),
],answer("Reduce hazards during process design. For example, a compatible water-based coating can reduce flammable solvent vapour during application."));

add(4,2,"A(OR)",10,"1.2 Zeolite","Define zeolites, classify them with examples and explain five limitations of zeolite water softening.",[
  step("Structure and exchange","Zeolites are crystalline, hydrated aluminosilicates with pores and exchangeable cations. A sodium-form bed releases two Na⁺ ions for each Ca²⁺ or Mg²⁺ captured. Na₂Z + Ca²⁺ → CaZ + 2Na⁺.", "zeolite"),
  step("Classification by origin","Natural examples include clinoptilolite and chabazite. Synthetic examples include zeolite A and zeolite X. Their pore structures and exchange capacities differ."),
  step("Feed limitations","1. Suspended particles obstruct the bed, so turbid water needs pretreatment. 2. Iron and manganese deposits foul exchange sites and reduce capacity."),
  step("Water quality limitations","3. Exchanging calcium and magnesium for sodium raises the sodium content. 4. Dissolved anions such as chloride and sulfate remain, so the process cannot produce demineralised water."),
  step("Regeneration","5. The bed eventually exhausts. Restoring the sodium form consumes salt and creates a waste brine that needs disposal."),
],answer("Both natural and synthetic zeolites can exchange cations. A sodium bed reduces hardness while leaving dissolved salts in the water."));

add(4,2,"B(i)",10,"1.2 Lime–soda","Explain hot lime–soda softening with a labelled diagram and state its advantages.",[
  ...hotLimeSteps,
  step("Advantages of heating","Reactions proceed faster and the precipitate settles more readily, reducing the time needed for clarification. Hot operation also lowers residual hardness and strips dissolved gases such as CO₂."),
],answer("Lime precipitates magnesium as Mg(OH)₂ and soda removes remaining soluble calcium as CaCO₃. Settling and filtration remove both solids."));

add(4,2,"B(ii)",10,"1.1 EDTA","A standard made by dissolving 1.25 g CaCO₃ in HCl and diluting to 1 L uses 10 mL EDTA per 20 mL. A 50 mL raw sample uses 17 mL EDTA. A 10 mL boiled sample uses 1.1 mL. Find the total, permanent and temporary hardness.",[
  eq("Standardise EDTA","The standard contains 1,250 mg/L as CaCO₃. Its 20 mL portion contains 25 mg, equivalent to 10 mL of EDTA.","1250(20/1000)=25\\ \\mathrm{mg}","25/10=2.5\\ \\mathrm{mg\\ CaCO_3/mL\\ EDTA}"),
  eq("Total hardness","Use the 50 mL raw sample and scale to one litre.","17(2.5)(1000/50)=850\\ \\mathrm{mg/L}"),
  eq("Permanent hardness","After boiling, removing the precipitate and restoring the volume, use the 10 mL aliquot. The two sample volumes differ.","1.1(2.5)(1000/10)=275\\ \\mathrm{mg/L}"),
  eq("Temporary hardness","Subtract the permanent hardness from the total after converting both to the same units.","850-275=575\\ \\mathrm{mg/L}"),
],answer("Total = 850, permanent = 275 and temporary = 575 mg/L as CaCO₃."),"The printed standardisation reads ‘10 of EDTA soln.’ The missing volume unit is taken as mL.",true);

add(4,5,"(iii)",5,"2.1 Principles","Write a short note on energy efficiency in green chemistry.",[
  step("Principle","The sixth principle asks chemists to minimise energy demand and its environmental and economic costs. Use room temperature and atmospheric pressure when practical."),
  step("Reaction design","A catalyst can lower the activation barrier and allow a useful rate at a lower temperature. Better selectivity also reduces the amount of material requiring separation."),
  step("Separation and recovery","Avoid unnecessary solvent evaporation and repeated distillation. Recover heat from a hot product stream to warm the incoming feed."),
  step("Measure the benefit","Compare energy per kilogram of isolated product at the same purity. For example, reducing consumption from 10 to 7 kWh/kg saves 30% at equal output."),
],answer("Count energy used in reaction, cooling, separation and purification. A lower reaction temperature helps only if the whole process uses less energy per unit of product."));
