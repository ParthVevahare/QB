"use client";

import { useId, useRef, type ReactNode } from "react";
import { Maximize2, X } from "lucide-react";

const ink = "var(--ink)";
const muted = "var(--muted)";
const teal = "var(--accent)";
const purple = "var(--topic)";
const soft = "var(--accent-soft)";
const lilac = "var(--topic-bg)";

function label(x: number, y: number, value: string, fill = ink, anchor: "start" | "middle" | "end" = "middle") {
  return <text x={x} y={y} fill={fill} textAnchor={anchor}>
    {value.includes("_") ? <>{value.split("_")[0]}<tspan dy="4" fontSize={12}>{value.split("_")[1]}</tspan></> : value}
  </text>;
}

function line(d: string, stroke = ink, dash?: string, width = 2) {
  return <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />;
}

function arrow(x: number, y: number, u: number, v: number, color = teal) {
  const angle = Math.atan2(v - y, u - x) * 180 / Math.PI;
  return <g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'}>
    <path d={'M0 0H' + (Math.hypot(u - x, v - y) - 6)} stroke={color} strokeWidth={2.5} />
    <path d="M0 0L-10 -4.5V4.5Z" transform={'translate(' + Math.hypot(u-x,v-y) + ')'} fill={color} />
  </g>;
}

function curve(x: number, end: number, fn: (t: number) => number, color = teal) {
  const points = Array.from({ length: end - x + 1 }, (_, i) => [x+i, fn(x+i).toFixed(2)].join(","));
  return line("M" + points.join("L"), color, undefined, 3);
}

function wave(x: number, y: number, length: number) {
  return <>{curve(x, x+length, t => y - 6*Math.sin((t-x)*Math.PI/10), purple)}
    {arrow(x+length, y, x+length+12, y, purple)}</>;
}

type Figure = { title: string; description: string; height: number; draw: () => ReactNode };

const diagrams = {
  polarization: {
    title: "Polarizability versus frequency",
    description: "Schematic response without resonance peaks. Each label names the contribution lost at that drop as frequency increases.",
    height: 285,
    draw: () => <>
      {arrow(38,237,468,237,ink)}{arrow(38,237,38,15,ink)}
      {label(20,29,"α")}{label(250,271,"Frequency (log scale)")}
      {line("M38 43H80C110 43 90 91 120 91H186C216 91 196 139 226 139H282C312 139 292 187 322 187H390C420 187 400 235 430 235H458",teal,undefined,3)}
      {label(115,62,"Space charge",muted,"start")}
      {label(221,110,"Orientation",muted,"start")}
      {label(317,158,"Ionic",muted,"start")}
      {label(395,218,"Electronic",muted,"end")}
    </>,
  },
  coating: {
    title: "Reflections from a quarter-wave coating",
    description: "Light enters from air. Ray 1 reflects at the coating surface. Ray 2 crosses the coating, reflects at the glass and returns through the coating. The rays are separated slightly for clarity.",
    height: 245,
    draw: () => <>
      <rect x="14" y="105" width="452" height="74" fill={soft}/>
      <rect x="14" y="179" width="452" height="60" fill={lilac}/>
      {line("M14 105H466 M14 179H466",ink)}
      {label(28,83,"Air","currentColor","start")}
      {label(28,147,"Coating",teal,"start")}
      {label(28,214,"Glass",purple,"start")}
      {label(147,22,"Incident",teal)}
      {label(248,22,"Ray 1",purple)}
      {label(361,22,"Ray 2",purple)}
      {arrow(147,33,197,105)}
      {arrow(197,105,247,33,purple)}
      {arrow(197,105,229,179)}
      {arrow(229,179,261,105,purple)}
      {arrow(261,105,311,33,purple)}
      {line("M311 32H330",muted,"3 3")}
      {line("M390 105V179 M382 110L390 105L398 110 M382 174L390 179L398 174",muted)}
      {label(408,147,"t")}
    </>,
  },
  rings: {
    title: "Newton’s rings in reflected light",
    description: "Light from the left reflects down at the 45° plate. Light reflected by the air film passes up through the plate to the microscope. The rings share a dark centre.",
    height: 344,
    draw: () => <>
      {label(186,22,"Travelling microscope")}
      <rect x="166" y="34" width="40" height="49" rx="3" fill={lilac} stroke={purple} strokeWidth="2"/>
      {line("M158 34H214 M161 83H211 M162 43H210 M165 72H207",purple)}
      {line("M133 92L235 194 M129 96L231 198",ink)}
      {label(265,103,"45° plate")}
      {line("M237 111L197 152",muted,"4 3",1.5)}
      <circle cx="34" cy="130" r="12" fill={soft} stroke={teal} strokeWidth="2"/>
      {label(18,163,"Source",teal,"start")}
      {arrow(47,130,171,130)}{arrow(171,130,168,210)}
      <path d="M70 218H290Q180 328 70 218Z" fill={soft} stroke={ink} strokeWidth="2"/>
      <rect x="50" y="273" width="260" height="18" fill={lilac} stroke={ink} strokeWidth="2"/>
      {line("M168 210L166 273",teal)}
      {arrow(166,273,178,88,purple)}
      {label(80,203,"Plano-convex lens")}
      {line("M100 207L114 229",muted)}
      {label(335,272,"Air film",teal,"start")}
      {line("M328 267H247",teal)}
      {label(60,316,"Glass plate",ink,"start")}{line("M89 301V285",muted)}
      {label(273,327,"Contact point")}{line("M210 319L180 274",muted,"4 3")}
      {label(393,66,"Top view")}
      {[1,2,3,4,5].map(n=><circle key={n} cx="393" cy="153" r={Math.sqrt(n)*28} fill="none" stroke={ink} strokeWidth="4"/>)}
      <circle cx="393" cy="153" r="6" fill={ink}/>
      {label(393,241,"Dark centre")}{line("M393 222V161",muted,"4 3",1.5)}
    </>,
  },
  grating: {
    title: "Path difference at a transmission grating",
    description: "A and B are adjacent slit centres separated by d. A perpendicular from A meets the ray from B at C. BC is the extra distance d sin θ.",
    height: 336,
    draw: () => <>
      {label(20,28,"Incident light",teal,"start")}{label(307,28,"Parallel outgoing rays",purple)}
      {[121,221].map(y=><g key={y}>{arrow(18,y,153,y)}{arrow(162,y,292,y-75,purple)}</g>)}
      {arrow(292,146,448,56,purple)}
      {line("M162 52V105 M162 137V205 M162 237V305",ink,undefined,8)}
      {line("M162 121V221",muted,"3 4")}
      {line("M162 221H451",muted,"6 5")}
      {label(413,245,"Normal",muted)}
      {label(147,107,"A")}{label(147,244,"B")}
      {line("M119 121H104V221H119",ink)}
      {label(87,176,"d")}
      {line("M162 121L205.3 196L216 190L210 179L199 185",teal)}
      {label(217,171,"C",teal)}
      {line("M162 221L205.3 196",teal,undefined,4)}
      {line("M271 221A109 109 0 0 0 256.4 166.5",purple)}
      {label(289,192,"θ",purple)}
      {label(264,271,"BC = d sin θ",teal)}
      {line("M213 259L183 210",teal,"4 3",1.5)}
      {label(145,323,"Grating")}
    </>,
  },
  orders: {
    title: "Five allowed diffraction directions",
    description: "The undeviated order is flanked by two pairs of rays at approximately 21.8° and 48.1°. No third order is possible.",
    height: 300,
    draw: () => <>
      {line("M104 31V269",ink,"7 6",6)}
      {arrow(14,150,97,150)}
      {label(52,135,"Light",teal)}
      {label(104,290,"Grating")}
      {[-2,-1,0,1,2].map(m=>{
        const a = Math.asin(m*0.372);
        const x = 104+164*Math.cos(a), y = 150-164*Math.sin(a);
        return <g key={m}>{arrow(104,150,x,y,m===0?muted:purple)}
          {label(x+12,y+5,"m = "+m+"   ("+(a*180/Math.PI).toFixed(1)+"°)",ink,"start")}</g>;
      })}
    </>,
  },
  transitions: {
    title: "Three ways light interacts with an atom",
    description: "Absorption raises the atom from E₁ to E₂. Both emission processes lead to E₁. Stimulated emission produces two matching outgoing photons for one incident photon.",
    height: 316,
    draw: () => <>
      {["Absorption","Spontaneous","Stimulated"].map((name,i)=>{
        const y=20+i*101;
        return <g key={name}>
          {label(12,y+31,name,ink,"start")}
          {i>0 && label(12,y+56,"emission",muted,"start")}
          {line("M218 "+y+"h100 M218 "+(y+65)+"h100")}
          {label(202,y+5,"E₂")}{label(202,y+70,"E₁")}
          {arrow(268,i?y+3:y+62,268,i?y+63:y+2)}
          {i!==1 && <>{wave(136,y+33,40)}{label(155,y+16,"hν",purple)}</>}
          {i===1 && <>{wave(339,y+35,60)}{label(373,y+16,"hν",purple)}</>}
          {i===2 && <>{wave(339,y+21,60)}{wave(339,y+48,60)}{label(443,y+39,"2 hν",purple)}</>}
          {i!==2 && line("M12 "+(y+83)+"H465","var(--line-strong)",undefined,1)}
        </g>;
      })}
    </>,
  },
  profiles: {
    title: "Index across the fibre core",
    description: "The vertical axis is refractive index n. Between −a and +a the step profile stays at n₁ while the graded profile falls smoothly from n₁ to n₂.",
    height: 228,
    draw: () => <>
      {[0,1].map(i=><g key={i} transform={'translate('+i*238+' 0)'}>
        {label(124,24,i?"Graded index":"Step index")}
        {arrow(36,180,36,41,ink)}{arrow(36,180,228,180,ink)}
        {label(19,48,"n")}{label(218,207,"r")}
        {line("M70 54V180 M180 54V180 M36 68H125 M36 146H180",muted,"4 4",1)}
        {line(i?"M37 146H70Q125 -10 180 146H220":"M37 146H70V68H180V146H220",i?purple:teal,undefined,3)}
        {label(17,73,"n₁")}{label(17,151,"n₂")}
        {label(70,203,"−a")}{label(125,203,"0")}{label(180,203,"a")}
        {label(125,122,"Core",muted)}
      </g>)}
    </>,
  },
  rays: {
    title: "Ray paths in multimode fibres",
    description: "The top ray reflects sharply at the step-index boundary. The lower ray bends gradually in a graded-index core. The dashed line marks the axis.",
    height: 280,
    draw: () => <>
      {[0,1].map(i=><g key={i} transform={'translate(0 '+i*138+')'}>
        {label(18,21,i?"Graded index":"Step index",ink,"start")}
        <rect x="18" y="32" width="444" height="96" fill={lilac}/>
        <rect x="18" y="51" width="444" height="58" fill={soft}/>
        {line("M18 51H462 M18 109H462",muted,undefined,1)}
        {line("M18 80H462",muted,"6 5",1.5)}
        {label(413,47,"Cladding",purple)}
        {label(412,73,"Core")}
        {i ? curve(18,360,x=>80-25*Math.sin((x-18)*Math.PI/114),purple)
          : line("M18 80L75 51L189 109L303 51L360 80",teal,undefined,3)}
        {arrow(360,80,399,i?103:100,i?purple:teal)}
      </g>)}
    </>,
  },
  matter: {
    title: "Wavelength decreases as momentum rises",
    description: "Across the same distance, a wave of momentum 2p has twice as many cycles as one of momentum p. The horizontal brackets mark one wavelength.",
    height: 230,
    draw: () => <>
      {[1,2].map(n=><g key={n} transform={'translate(0 '+(n-1)*107+')'}>
        {label(28,78,n===1?"p":"2p",ink)}
        {line("M60 72H444",muted,"5 5",1)}
        {curve(60,444,x=>72-25*Math.sin((x-60)*Math.PI*n/96),n===1?teal:purple)}
        {line("M60 48V36h"+192/n+"v12")}
        {label(60+96/n,25,n===1?"λ":"λ / 2")}
      </g>)}
    </>,
  },
  slit: {
    title: "Electron diffraction at a single slit",
    description: "Electrons enter through width a. Dashed rays to the two first minima mark the central diffraction lobe. The momentum component across the slit is p sin θ₁.",
    height: 314,
    draw: () => <>
      <path d="M151 150L382 49V251Z" fill={soft}/>
      {label(76,33,"Electrons",teal)}
      {[127,150,173].map(y=><g key={y}>{arrow(22,y,100,y)}</g>)}
      {line("M151 24V120 M151 180V276",ink,undefined,7)}
      {line("M141 120H122V180H141",ink)}
      {label(110,156,"a")}
      {line("M151 150H382 M151 150L382 49 M151 150L382 251",muted,"6 4",1.5)}
      {arrow(151,150,304,83,purple)}
      {arrow(304,150,304,83,teal)}
      {label(254,89,"p",purple)}
      {label(341,119,"p sin θ₁",teal)}
      {line("M229 150A78 78 0 0 0 222.5 118.7")}
      {label(248,137,"θ₁")}
      {label(280,182,"Central lobe")}
      {line("M382 22V277",ink)}
      {label(378,297,"Screen")}
      {label(309,29,"First minimum",muted)}
      {line("M351 35L382 49",muted)}
      {curveVerticalLobe()}
      {label(411,181,"I",purple)}
      {label(74,262,"Slit width",ink)}
      {line("M74 242L122 180",muted,"4 4",1.5)}
    </>,
  },
  probability: {
    title: "Probability as area under the density",
    description: "The shaded strip under 3x² runs from 0.45 to 0.55. Its area is 0.07525. The total area from zero to one is one.",
    height: 290,
    draw: () => <>
      {arrow(54,230,459,230,ink)}{arrow(54,230,54,18,ink)}
      {label(70,27,"|ψ(x)|²",ink,"start")}{label(456,258,"x")}
      {label(38,251,"0")}{label(33,52,"3")}
      {line("M54 46H434V230",muted,"5 5",1)}
      <path d="M225 230V192.74Q244 184.46 263 174.34V230Z" fill={purple} fillOpacity=".48"/>
      {curve(54,434,x=>230-184*((x-54)/380)**2)}
      {label(336,90,"3x²",teal)}
      {label(434,255,"1")}
      {label(150,126,"P = 7.525%",purple)}
      {arrow(176,135,244,203,purple)}
      {line("M225 230L208 248 M263 230L280 248",muted,undefined,1.5)}
      {label(199,267,"0.45")}{label(290,267,"0.55")}
    </>,
  },
  fermi: {
    title: "Fermi–Dirac occupation probability",
    description: "The zero-temperature limit is a step at the Fermi energy. The smooth positive-temperature curve crosses that energy at probability one half.",
    height: 300,
    draw: () => <>
      {arrow(56,223,457,223,ink)}{arrow(56,223,56,17,ink)}
      {label(22,26,"f(E)")}{label(453,247,"E")}
      {label(34,52,"1")}{label(30,139,"½")}{label(33,228,"0")}
      {line("M57 135H247",muted,"4 4",1.5)}
      {line("M56 47H247V223H428",purple,"8 5",3)}
      {curve(56,438,x=>223-176/(1+Math.exp((x-247)/28)))}
      <circle cx="247" cy="135" r="5" fill={teal}/>
      {label(247,247,"E_F")}
      {label(318,118,"f = ½",teal)}
      {line("M291 119L254 134",teal,undefined,1.5)}
      {line("M60 276H99",purple,"7 4",3)}{label(110,282,"T → 0 K",ink,"start")}
      {line("M256 276H295",teal,undefined,3)}{label(306,282,"T > 0 K",ink,"start")}
    </>,
  },
  bands: {
    title: "Fermi level in a semiconductor",
    description: "Energy increases upwards. The Fermi level is closer to the valence band for p-type material, at midgap in the equal-density intrinsic model, and closer to the conduction band for n-type material.",
    height: 285,
    draw: () => <>
      {arrow(21,229,21,41,ink)}{label(21,28,"E")}
      {["p-type","Intrinsic","n-type"].map((text,i)=><g key={text} transform={'translate('+(62+137*i)+' 0)'}>
        {label(60,27,text)}
        <rect y="43" width="120" height="41" fill={soft}/>
        <rect y="190" width="120" height="41" fill={lilac}/>
        {label(60,69,"Conduction",teal)}{label(60,216,"Valence",purple)}
        {line("M0 84H120 M0 190H120")}
        {line("M0 "+[162,137,112][i]+"H120",teal,"8 4",3)}
        {label(60,[153,128,103][i],"E_F",teal)}
        {label(60,261,["Holes","n = p","Electrons"][i],muted)}
      </g>)}
      {label(42,89,"E_c")}{label(42,195,"E_v")}
    </>,
  },
  drift: {
    title: "Drift in an electric field",
    description: "The electric field points right. A negative electron drifts left, while a positive hole drifts right. Arrows show mean velocities.",
    height: 214,
    draw: () => <>
      {arrow(35,44,445,44,ink)}{label(240,29,"Applied field E")}
      {[0,1].map(i=><g key={i} transform={'translate(0 '+i*70+')'}>
        {label(25,103,i?"Hole":"Electron",ink,"start")}
        <circle cx="265" cy="97" r="17" stroke={i?teal:purple} strokeWidth="2" fill={i?soft:lilac}/>
        {label(265,103,i?"+":"−",i?teal:purple)}
        {i?arrow(289,97,433,97):arrow(241,97,113,97,purple)}
        {label(i?358:178,83,i?"Hole drift":"Electron drift",i?teal:purple)}
      </g>)}
    </>,
  },
  curl: {
    title: "Circulation of F = (−y, x, 0)",
    description: "Four sample vectors point tangentially counterclockwise. The dot inside the circle denotes the positive z direction out of the page.",
    height: 294,
    draw: () => <>
      {arrow(21,147,283,147,muted)}{arrow(151,272,151,20,muted)}
      {label(274,174,"x")}{label(130,24,"y")}
      <circle cx="151" cy="147" r="85" stroke={teal} strokeDasharray="4 5" fill="none"/>
      {arrow(236,147,236,87)}{arrow(151,62,91,62)}{arrow(66,147,66,207)}{arrow(151,232,211,232)}
      <circle cx="151" cy="147" r="14" stroke={purple} strokeWidth="2" fill={lilac}/>
      <circle cx="151" cy="147" r="4.5" fill={purple}/>
      {line("M166 138L277 58H300",purple,"4 3",1.5)}
      {label(309,55,"Curl along +z",purple,"start")}{label(309,79,"Out of page",muted,"start")}
      {label(309,122,"Field vectors",teal,"start")}
      {line("M298 117H241",teal,"4 3",1.5)}
      {label(299,245,"Rotation",muted,"start")}
      {label(299,268,"Counterclockwise",ink,"start")}
    </>,
  },
  gradient: {
    title: "Gradient normal to a level curve",
    description: "The point (1,1) lies on x + y² = 2. The gradient vector (1,2) is perpendicular to the tangent vector (−2,1).",
    height: 320,
    draw: () => <>
      {arrow(22,244,447,244,muted)}{arrow(208,295,208,16,muted)}
      {label(449,266,"x")}{label(189,24,"y")}
      <polyline fill="none" stroke={ink} strokeWidth="2.5" points={Array.from({length:141},(_,i)=>{
        const y = -0.7+i*0.02;
        return [208+63*(2-y*y),244-63*y].join(",");
      }).join(" ")}/>
      {line("M57 74L412 251",purple,"6 4",1.7)}
      {arrow(271,181,145,118,purple)}
      {arrow(271,181,334,55)}
      {line("M255 173L263 157L279 165",muted)}
      <circle cx="271" cy="181" r="5" fill={ink}/>
      {label(278,207,"(1, 1)")}
      {label(350,39,"∇f = (1, 2)",teal)}
      {label(88,159,"Tangent (−2, 1)",purple)}
      {label(321,306,"x + y² = 2")}
      {line("M330 284L328 271",ink,undefined,1.5)}
    </>,
  },
  acceptance: {
    title: "Acceptance angle at the fibre entrance",
    description: "An incoming ray at 25 degrees to the axis bends towards the axis inside the core. At the upper boundary the marginal ray meets the critical angle measured from the normal.",
    height: 264,
    draw: () => <>
      <rect x="176" y="28" width="290" height="208" fill={lilac}/>
      <rect x="176" y="78" width="290" height="108" fill={soft}/>
      {line("M176 28V236 M176 78H466 M176 186H466")}
      {line("M17 132H465 M363 42V164",muted,"5 4",1.4)}
      {label(30,56,"Air",ink,"start")}{label(30,80,"n₀ ≈ 1",ink,"start")}
      {label(281,56,"Cladding  n₂",purple)}
      {label(255,166,"Core  n₁ = 1.52",teal)}
      {label(422,155,"Axis",muted)}
      {arrow(16,206.6,176,132)}{arrow(176,132,363,78)}
      {arrow(363,78,462,106.6)}
      {line("M84 132A92 92 0 0 0 92.6 170.9",purple)}
      {label(58,163,"25°",purple)}
      {line("M329 88A35 35 0 0 0 363 113",purple)}
      {label(326,121,"θ_c",purple)}
      {label(413,53,"Normal",muted)}
      {label(91,237,"Incident ray",teal)}
    </>,
  },
  diffusion: {
    title: "Diffusion down a concentration gradient",
    description: "Carrier concentration decreases as x increases. The particle flux points to the right, towards the less densely populated region.",
    height: 238,
    draw: () => <>
      {label(111,27,"High concentration")}{label(370,27,"Low concentration")}
      <rect x="20" y="43" width="440" height="102" fill={soft} stroke={teal} rx="3"/>
      {[5,5,4,5,4,3,3,2,2,2,1,1].map((count,i)=><g key={i}>
        {Array.from({length:count},(_,j)=><circle key={j} cx={38+36*i+4*Math.sin(3*i+j)} cy={51+86*(j+0.5)/count+3*Math.cos(4*j+i)} r="4.4" fill={teal}/>)}
      </g>)}
      {arrow(80,177,399,177,purple)}
      {label(240,202,"Net particle flux Γ",purple)}
      {arrow(20,224,450,224,muted)}{label(464,229,"x")}
    </>,
  },
} satisfies Record<string, Figure>;

function curveVerticalLobe() {
  const points = Array.from({length:251},(_,i)=>{
    const t=(i-125)*Math.PI/101;
    return [382+76*(t===0?1:(Math.sin(t)/t)**2),25+i].join(",");
  });
  return <polyline points={points.join(" ")} fill="none" stroke={purple} strokeWidth={2.5} />;
}

export type DiagramId = keyof typeof diagrams;

export function PhysicsDiagram({ id }: { id: DiagramId }) {
  const { title, description, height, draw } = diagrams[id];
  const dialog = useRef<HTMLDialogElement>(null);
  const captionId = useId();
  const graphic = (preview: boolean) => <svg role="img" aria-hidden={preview} aria-label={description} viewBox={'0 0 480 '+height}
    strokeLinejoin="round" strokeLinecap="round">{draw()}</svg>;

  return <figure className="physics-figure">
    <figcaption id={captionId}>{title}</figcaption>
    <button className="diagram-open" type="button" aria-describedby={captionId} aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>
      {graphic(true)}
      <span><Maximize2 size={15} aria-hidden="true" /> Enlarge</span>
    </button>
    <dialog ref={dialog} aria-label={title} className="diagram-zoom">
      <header><strong>{title}</strong>
        <button className="secondary-btn" type="button" onClick={() => dialog.current?.close()}>
          <X size={18} aria-hidden="true" /> Close
        </button>
      </header>
      <div tabIndex={0} role="region" aria-label="Enlarged diagram">{graphic(false)}</div>
      <p>{description}</p>
    </dialog>
  </figure>;
}
