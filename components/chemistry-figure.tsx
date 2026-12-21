"use client";

import { useRef, useId } from "react";
import { Maximize2, X } from "lucide-react";
import "./chemistry.css";

const reactions = {
  bv: ["Baeyer–Villiger oxidation", "Ph–C(=O)–CH₃", "Peracid addition", "Ph–C(OH)(O–O–C(=O)R)–CH₃", "Phenyl shift and O–O cleavage", "Ph–O–C(=O)–CH₃"],
  fries: ["Fries rearrangement", "Ph–O–C(=O)CH₃", "Lewis acid coordination", "CH₃CO⁺  +  coordinated phenoxy group", "Ring acylation and hydrolysis", "o- and p-HO–C₆H₄–COCH₃"],
  benzil: ["Benzil to benzilic acid", "Ph–CO–CO–Ph", "Hydroxide addition", "Ph–C(OH)(O⁻)–CO–Ph", "1,2-phenyl shift, proton transfer and acidification", "(Ph)₂C(OH)–COOH"],
  pinacol: ["Pinacol rearrangement", "(CH₃)₂C(OH)–C(OH)(CH₃)₂", "Protonation and loss of water", "(CH₃)₂C⁺–C(OH)(CH₃)₂", "1,2-methyl shift and loss of H⁺", "(CH₃)₃C–C(=O)–CH₃"],
  aldol: ["Aldol condensation", "CH₃CHO  +  CH₃CHO", "Enolate addition and protonation", "CH₃–CH(OH)–CH₂–CHO", "Loss of H₂O", "CH₃–CH=CH–CHO"],
  halo: ["Haloform cleavage", "R–C(=O)–CH₃", "Three α-substitutions", "R–C(=O)–CX₃", "Hydroxide addition and cleavage", "R–COO⁻  +  CHX₃"],
  wurtz: ["Wurtz coupling", "2 CH₃–CH₂–X  +  2 Na", "Electron transfer and fragmentation", "2 CH₃–CH₂•  +  2 NaX", "Radical coupling", "CH₃–CH₂–CH₂–CH₃  +  2 NaX"],
  adipic: ["Two routes to adipic acid", "Cyclohexane → KA oil", "Nitric acid oxidation", "HOOC–(CH₂)₄–COOH", "Catalytic peroxide oxidation ↑", "Cyclohexene + 4 H₂O₂"],
};
const captions = {
  resin: "Two-bed demineralisation",
  edta: "EDTA titration at pH 10",
  zeolite: "Service and regeneration of a zeolite bed",
  sacrifice: "Sacrificial anode in a common electrolyte",
  current: "Impressed-current protection of a pipeline",
  drop: "Differential aeration beneath a water drop",
  hot: "Hot lime–soda softener",
  zinc: "Hot-dip galvanizing of steel",
  tin: "Hot-dip tinning of steel",
  films: "Two ways an oxide film can fail",
  phase: "Pressure–temperature diagram, schematic",
};
type Device = keyof typeof captions;
export type FigureId = Device | keyof typeof reactions;

function Drawing({ id }: { id: Device }) {
  const marker = useId().replace(/[^a-zA-Z0-9]/g, "");
  const flow = (d: string) => <path d={d} fill="none" stroke="#006f65" strokeWidth="3" markerEnd={"url(#" + marker + ")"} />;
  const label = (x: number, y: number, t: string) => <text x={x} y={y} fill="#163148" stroke="none" textAnchor="middle" fontSize="18" fontWeight="650">{t}</text>;
  const box = (x: number,y: number,w: number,h: number,fill = "#fff") =>
    <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} />;
  const blue = "#c7e7fc", green = "#c2eee1", gold = "#ffdfa8", steel = "#d7e0eb";
  const circuit = id === "current";
  const zinc = id === "zinc";
  return <svg viewBox="0 0 540 290" role="img" aria-label={captions[id]}>
    <title>{captions[id]}</title>
    <defs><marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10Z" fill="#006f65"/>
    </marker></defs>
    <g stroke="#34546c" strokeWidth="2" fill="none" strokeLinejoin="round">
      {id === "resin" && <>
        {box(70,62,152,164,blue)}{box(314,62,152,164,green)}
        {label(146,31,"Hard water")}{flow("M146 37V87")}
        {label(146,115,"Cation resin")}{label(146,143,"RH")}{label(146,176,"Ca²⁺ → 2H⁺")}
        {flow("M146 187V209H265V84H388V93")}
        {label(390,115,"Anion resin")}{label(390,143,"R′OH")}{label(390,176,"Cl⁻ → OH⁻")}
        {flow("M390 186V240")}{label(390,266,"Demineralised water")}{label(145,266,"Bed 1 removes cations")}
      </>}
      {id === "edta" && <>
        {box(100,12,27,122,blue)}
        <path d="M101 32h14m-14 20h14m-14 20h14m-14 20h14m-14 20h14M86 133h56m-29 0v18"/>
        {label(232,52,"EDTA in burette")}{flow("M155 57H132")}
        <circle cx="113" cy="160" r="4" fill="#299cd0"/>
        {[113,422].map((x,i)=><g key={x} transform={"translate("+x+" 0)"}>
          <path d="M-16 169v24l-45 51q-3 8 7 8H54q10 0 7-8l-45-51v-24" fill="white"/>
          <path d="M-30 215H30L57 247H-57Z" fill={i ? "#2572d6" : "#922246"} stroke="none"/>
        </g>)}
        {label(113,278,"Wine-red")}{label(422,278,"Blue end point")}
        {label(270,184,"Add EDTA")}{flow("M194 207H344")}{label(270,239,"Ca²⁺ + Mg²⁺")}{label(270,263,"Buffer + EBT")}
      </>}
      {id === "zeolite" && <>
        {box(50,63,182,156,blue)}{box(308,63,182,156,gold)}
        {label(141,26,"Hard water")}{label(399,26,"NaCl brine")}{flow("M141 33V83")}{flow("M399 33V83")}
        {label(141,110,"Na₂Z bed")}{label(141,145,"Ca²⁺ retained")}{label(141,178,"2Na⁺ released")}
        {label(399,110,"CaZ bed")}{label(399,145,"2Na⁺ retained")}{label(399,178,"Ca²⁺ released")}
        {flow("M141 191V242")}{flow("M399 191V242")}{label(141,270,"Soft water")}{label(399,270,"Spent brine")}
        {flow("M236 125H302")}{flow("M302 163H236")}
      </>}
      {(id === "sacrifice" || circuit) && <>
        {box(15,122,510,151,blue)}{box(44,155,130,67,gold)}{box(322,155,176,67,steel)}
        {label(109,182,circuit ? "Auxiliary" : "Magnesium")}{label(109,206,"Anode")}
        {label(410,182,"Steel pipe")}{label(410,206,"Cathode")}
        <path d="M109 155V57H410V155"/>
        {circuit ? <>{box(166,28,191,59,green)}{label(261,64,"+    DC supply    −")}{flow("M109 111V72")}</> :
         <>{label(263,36,"Electron flow")}{flow("M156 57H368")}</>}
        {flow("M410 85V139")}{label(444,108,"e⁻")}
        {flow("M185 192H310")}{label(270,252,circuit ? "Moist soil  •  ionic current →" : "Electrolyte  •  ionic current →")}
      </>}
      {id === "drop" && <>
        {box(14,186,512,92,steel)}
        <path d="M28 186Q270 -102 512 186Z" fill={blue}/>
        {label(270,78,"Low O₂")}{label(270,113,"Fe²⁺")}{flow("M270 180V125")}
        {label(103,70,"O₂")}{label(437,70,"O₂")}{flow("M103 79V128")}{flow("M437 79V128")}
        {label(107,166,"OH⁻")}{label(433,166,"OH⁻")}
        {label(103,210,"Cathode")}{label(270,210,"Anode")}{label(437,210,"Cathode")}
        {flow("M252 235H106")}{flow("M288 235H434")}{label(270,242,"e⁻")}{label(270,268,"Iron")}
      </>}
      {id === "hot" && <>
        {label(91,31,"Hard water")}{label(266,31,"Lime + soda")}{flow("M91 40V94")}{flow("M266 40V94")}
        <path d="M48 76V196L179 246L310 196V76" fill={blue}/>
        <path d="M65 201H293L179 246Z" fill={gold}/>
        {label(179,128,"Heated reaction tank")}{label(181,186,"Settling zone")}
        {label(46,155,"Steam")}{flow("M80 149H144")}{flow("M179 247V278")}{label(258,274,"Sludge")}
        {box(373,78,133,120,green)}{flow("M310 103H431V126")}{label(438,160,"Filter")}
        {flow("M438 171V232")}{label(437,264,"Soft water")}
      </>}
      {(id === "zinc" || id === "tin") && <>
        <path d="M69 96V260H474V96" fill={blue}/><path d="M69 96H474" strokeDasharray="6 4"/>
        <path d="M33 55H128L219 211H324L416 55H511" stroke="#64778b" strokeWidth="9"/>
        <path d="M324 211L416 55H511" stroke={zinc ? "#007c72":"#a07019"} strokeWidth="6"/>
        <circle cx="236" cy="189" r="20" fill={steel}/><circle cx="308" cy="189" r="20" fill={steel}/>
        <circle cx="387" cy="67" r="16" fill={steel}/><circle cx="428" cy="83" r="16" fill={steel}/>
        {label(117,30,"Clean steel strip")}{label(421,30,"Coated strip")}{flow("M39 55H110")}{flow("M436 55H510")}
        {label(266,72,"Wiping rolls")}{flow("M330 67H365")}{label(270,140,zinc ? "Molten zinc" : "Molten tin")}
        {label(272,246,"Guide rolls")}
      </>}
      {id === "films" && <>
        {label(133,38,"Volatile oxide")}{label(406,38,"Porous oxide")}
        {box(23,204,218,56,steel)}{box(297,204,218,56,steel)}
        {label(132,239,"Mo")}{label(406,239,"Mg")}
        {[28,105,182,301,378,455].map(x=><rect key={x} x={x} y={174} width="54" height="30" fill={gold}/>)}
        {flow("M55 165V89")}{flow("M132 165V89")}{flow("M209 165V89")}{label(132,74,"MoO₃ vapour")}
        {flow("M366 92V201")}{flow("M443 92V201")}{label(405,74,"Oxygen")}{label(405,155,"MgO")}
      </>}
      {id === "phase" && <>
        {flow("M65 248V22")}{flow("M63 246H516")}
        <path d="M66 240Q101 231 152 201L123 25M152 201Q271 179 324 105"/>
        <path d="M324 105V24H505V105Z" fill={green} stroke="none"/>
        <path d="M65 105H324V245" strokeDasharray="5 5"/>
        <circle cx="324" cy="105" r="6" fill="#007568"/>
        {label(33,36,"P")}{label(507,273,"T")}{label(36,110,"Pc")}{label(324,272,"Tc")}
        {label(412,70,"Supercritical")}{label(231,70,"Liquid")}{label(410,204,"Gas")}{label(412,130,"Critical point")}
        <text transform="translate(100 160) rotate(-90)" fill="#163148" stroke="none" fontSize="18">Solid</text>
      </>}
    </g>
  </svg>;
}

export function ChemistryFigure({ id }: { id: FigureId }) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (id in reactions) {
    const [name, first, action, middle, shift, last] = reactions[id as keyof typeof reactions];
    return <figure className="chem-path">
      <figcaption>{name}</figcaption>
      <b>{first}</b><span>↓ {action}</span><b>{middle}</b>
      <span>{id === "adipic" ? "" : "↓ "}{shift}</span><b>{last}</b>
    </figure>;
  }
  const device = id as Device;
  return <figure className="chem-device">
    <Drawing id={device}/>
    <button type="button" onClick={()=>dialog.current?.showModal()} aria-label={"Enlarge diagram · " + captions[device]}>
      <Maximize2 size={16} aria-hidden/> Enlarge diagram
    </button>
    <figcaption>{captions[device]}</figcaption>
    <dialog ref={dialog} aria-label={captions[device]} onClick={event=>{
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div><strong>{captions[device]}</strong><button type="button" aria-label="Close diagram" onClick={()=>dialog.current?.close()}><X/></button></div>
      <section><Drawing id={device}/></section>
    </dialog>
  </figure>;
}
