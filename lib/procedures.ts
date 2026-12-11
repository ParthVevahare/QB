export type DrawingProcedure = { heading: string; instructions: string };

const COMMON_AUTOCAD_SETUP = "0. COMMON SETUP (do this once at the start of every drawing)\n\n1. UNITS -> Decimal, precision 0.00. Angles: Decimal degrees.\n2. LIMITS 0,0 to 420,297 -> ZOOM All.\n3. LINETYPE -> Load CENTER and HIDDEN. LTSCALE = 0.5 (adjust if dashes look wrong).\n4. No colours/layers (exam rule). Change line type with the PROPERTIES panel:\n     Object lines   : Continuous, lineweight 0.50\n     Hidden lines   : HIDDEN,     lineweight 0.25\n     Centre lines   : CENTER,     lineweight 0.25\n     Projectors/construction : Continuous, lineweight 0.13\n   Turn on LWT (lineweight display) in the status bar.\n5. Draw the border (RECTANG 10,10 to 410,287) and the title block.\n6. Draw the XY line: LINE from 30,150 @300<0. Label X and Y with TEXT (height 3.5).\n7. Keep ORTHO (F8) and OSNAP (F3: Endpoint, Intersection, Perpendicular,\n   Midpoint, Quadrant, Center, Nearest) on.\n\nUSEFUL TRICKS\n- Projector: LINE from a point straight up/down with ORTHO on, or XLINE -> Ver / Hor.\n- Polar input: @length<angle, for example @60<35.\n- Copy-rotate a view: ROTATE -> pick objects -> base point -> type C (Copy) -> angle.\n- Rotate \"to match\": ROTATE -> base point -> R (Reference) -> pick 2 points -> new angle.\n- Measure: DIST for length, DIMANGULAR for angles, LIST for line properties.\n- Point on a line at a ratio (needed for developments):\n    true distance = (distance in view / view length of that edge) x true length of edge.\n- Curves through points: SPLINE (Fit). Hatch: HATCH -> ANSI31, scale 1.\n- TRIM / EXTEND to clean up. Change visible/hidden with PROPERTIES.\n\nFOR SOLIDS, ALWAYS FOLLOW STAGES\n  Stage I : place the solid in the SIMPLE position (axis perpendicular to the\n            plane it is finally inclined to). That view shows the TRUE SHAPE\n            of the base. Number all corners (a,b,c... base; 1,2,3... top; o apex).\n  Stage II: copy-ROTATE the OTHER view by the required angle (about the\n            resting corner/edge). Then project up/down from it, and carry\n            heights/depths horizontally from Stage I. Join the points.\n  Visibility: the edges nearest the observer are visible; the edges behind\n              are HIDDEN. Outer outline is always visible.\n\n\n=====================================================================\n PAPER 1  (03.12.2025 M)\n=====================================================================";

const PROCEDURES: Record<string, DrawingProcedure> = {
  "M-Q1-A": {
    "heading": "P1 Q.1(a)  Line PQ, TL 78, TV 45, P 15 above HP & 55 in front, Q 25 in front",
    "instructions": "1. Draw XY. At x=100 draw a vertical projector.\n2. p' : point 15 above XY. p : point 55 below XY (same projector).\n3. Draw the locus of q (TV): horizontal line 25 below XY.\n4. CIRCLE centre p, radius 45 (TV length). Where it cuts the q-locus = q.\n   LINE p-q = top view.\n5. Rotate TV flat: from p draw a horizontal line 45 long -> q1.\n   Projector up from q1.\n6. CIRCLE centre p', radius 78 (TL). Where it cuts the projector from q1 = q1'.\n   p'q1' = true length; angle with XY = theta (about 54.8°).\n7. Horizontal line from q1' = locus of q'. Projector up from q.\n   Intersection = q'. LINE p'-q' = front view.\n8. DIMANGULAR: alpha (FV with XY) about 62.2°, beta (TV with XY) about 41.8°.\n   For phi: rotate p'q' flat to XY (length = FV length), project down to the\n   q-locus, join to p -> angle = phi (about 22.6°).\n9. Label p', q', p, q, q1', q1. Dimension 15, 55, 25."
  },
  "M-Q1-B": {
    "heading": "P1 Q.1(b)  Rhombus, diagonals 150 & 60, long diagonal 70° to VP, one end in VP\n (assume the plane is perpendicular to HP and the long diagonal horizontal)",
    "instructions": "1. Stage I (plane parallel to VP): FV true shape.\n   Long diagonal: LINE from (50,190) @150<0. Short diagonal: vertical 60 long\n   through its MIDPOINT (30 up, 30 down). Join the 4 ends = rhombus a'b'c'd'.\n   TV = horizontal line 150 long ON XY (one end in VP).\n2. Stage II: copy the TV line to the right, ROTATE it 70° about end a\n   (end a stays on XY; the line goes below XY).\n3. Mark b,c,d on the rotated line (use projectors from Stage I or measure 75, 150).\n4. Project each point up. From Stage I FV, draw horizontal lines from\n   a',b',c',d'. Intersections = final FV points. Join -> narrow rhombus.\n5. Check: FV width = 150 x cos70 = 51.3; height = 60."
  },
  "M-Q2-A": {
    "heading": "P1 Q.2(a)  Square pyramid, base 35, axis 60, on a base corner in VP,\n            axis parallel to HP, farthest base corner 35 in front of VP",
    "instructions": "1. Stage I (axis perpendicular to VP): FV = square of side 35 with its\n   DIAGONALS horizontal & vertical (POLYGON 4, Inscribed, radius 24.75,\n   then ROTATE 45° if needed). Centre at about 45 above XY. Join corners\n   to the centre (apex o' coincides with centre).\n2. TV of Stage I: base = horizontal line 49.5 long (the horizontal diagonal)\n   ON XY. Apex o is 60 below XY on the centre projector. Join o to both ends\n   and to the centre line.\n3. Find the tilt: the corner touching VP stays on XY. The farthest corner\n   must be 35 below XY. Draw a horizontal line 35 below XY.\n   CIRCLE (centre = resting corner, radius 49.5) cuts this line -> new\n   position of the far corner. The base line now makes 45° with XY.\n4. Stage II: copy the whole Stage I TV and ROTATE it about the resting\n   corner (use ROTATE -> Reference) so the base line passes through that point.\n5. Project all points up. Heights from Stage I FV horizontally. Join.\n6. Answer: axis inclined at 45° to VP (DIMANGULAR on the axis in TV)."
  },
  "M-Q2-B": {
    "heading": "P1 Q.2(b)  Cylinder R45, axis 120, axis 35° to VP, resting on base (rim point)\n            in VP, 15 above HP",
    "instructions": "1. Stage I (axis perpendicular to VP): FV = CIRCLE R45, centre 60 above XY\n   (45 + 15). Divide into 12: draw diameters at 30° (LINE @45<0, ARRAY\n   polar 12 or ROTATE copies). Number 1-12.\n2. TV of Stage I: rectangle 90 wide x 120 deep, top edge ON XY.\n   Project the 12 points down to both short edges (generators).\n3. Stage II: copy the TV and ROTATE 35° about the corner on XY.\n   (Axis makes 35° with XY.)\n4. Project every point up. Draw horizontal lines from the 12 points of the\n   Stage I circle. Intersections give two sets of 12 points.\n5. SPLINE through each set -> two ellipses. Join the extreme tangents\n   (top and bottom generators).\n6. Base nearest VP: half of its ellipse is hidden (the half behind the\n   cylinder) -> change to HIDDEN.\n7. Draw the axis (CENTER) in both views. DIMANGULAR 35°."
  },
  "M-Q3-A": {
    "heading": "P1 Q.3(a)  Hexagonal pyramid, base 30, axis 65, lying on a face on HP,\n            axis parallel to VP, cut at 35° bisecting the axis, apex removed",
    "instructions": "1. Stage I (base on HP): TV = POLYGON 6, side 30, with two sides\n   PERPENDICULAR to XY. Join corners to centre o.\n   FV = triangle: base on XY, apex o' 65 above. Project corners up.\n2. Stage II: copy the FV and ROTATE (Reference) so that the slant face\n   containing the edge perpendicular to XY lies flat ON XY.\n3. Project down and take depths horizontally from the Stage I TV -> new TV.\n   Join; mark hidden edges.\n4. Cut: find the axis midpoint (32.5 from base) in the new FV.\n   From it draw the VT line at 35° to XY, long enough to cross the pyramid\n   (LINE @80<35 and @80<215). Label VT.\n5. Mark where VT cuts each edge in FV (1',2',3'...). Project down onto the\n   SAME edges in TV. Join in order -> section. HATCH ANSI31.\n   The apex part is removed: draw it with thin lines only.\n6. Development: slant edge TL = 71.6 (sqrt(65² + 30²)).\n   Draw an arc R71.6. Step 6 chords of 30 along it (CIRCLE R30 from each\n   point). Join to the centre.\n7. Transfer cut points: for each edge, length to cut point =\n   (FV distance from base corner to cut point / FV edge length) x 71.6.\n   Mark from the base corners, join with straight lines. Bold the retained part."
  },
  "M-Q3-B": {
    "heading": "P1 Q.3(b)  Cone, base Ø45, axis 60, base on VP, cut by a plane at 35° to VP\n            and perpendicular to HP through a base rim point; develop upper (apex) part",
    "instructions": "1. FV: CIRCLE Ø45 (centre 40 above XY). Divide into 12, number 1-12.\n2. TV: base = horizontal line 45 ON XY; apex o 60 below XY. Project the 12\n   points down to XY and join each to o (generators).\n3. HT line in TV: from the left end of the base, LINE @100<-35 (35° to XY).\n4. Mark where HT cuts each generator in TV. Project up to the SAME\n   generators in FV. SPLINE through them = section curve. Hatch the\n   section in FV.\n5. Development: slant L = 64.08. Sector angle = 360 x 22.5/64.08 = 126.4°.\n   ARC with centre O, radius 64.08, angle 126.4°. Divide into 12 (DIVIDE 12).\n   Join to O.\n6. Cut points on each generator: distance from apex =\n   (TV distance apex->cut / TV generator length) x 64.08.\n   Plot on each development generator, SPLINE them. Keep the apex side.\n\n\n=====================================================================\n PAPER 2  SET-P  (03.12.2025 E)\n====================================================================="
  },
  "P-Q1-A": {
    "heading": "P2 Q.1(i)  Line AB 60, A 35 above HP & 20 in front, theta 35°, phi 40°",
    "instructions": "1. Projector at x=100. a' 35 above XY, a 20 below XY.\n2. From a' LINE @60<35 -> b1'. Horizontal through b1' = locus of b'.\n3. From a  LINE @60<-40 -> b2. Horizontal through b2 = locus of b.\n4. TV length = horizontal distance of b1' from a' (projector from b1' down\n   to the line through a -> point; DIST). FV length = horizontal distance\n   of b2 from a.\n5. CIRCLE centre a', R = FV length -> cuts b'-locus at b'.\n   CIRCLE centre a,  R = TV length -> cuts b-locus at b.\n   Check b' and b are on one projector.\n6. Join a'b' and ab. DIMANGULAR: alpha about 48.4°, beta about 51.7°."
  },
  "P-Q1-B": {
    "heading": "P2 Q.1(ii)  Equilateral triangle 50, a corner in VP, opposite edge 30 in front\n (assume plane perpendicular to HP, opposite edge vertical)",
    "instructions": "1. Stage I (parallel to VP): FV true shape. POLYGON 3, edge 50, with the\n   corner a' on the LEFT and the opposite edge VERTICAL. Base about 40 above XY.\n   TV = horizontal line 43.3 long ON XY.\n2. Stage II: copy the TV. Draw a horizontal line 30 below XY.\n   CIRCLE centre a, R43.3 cuts it -> far end. ROTATE (Reference) the TV line\n   to it. Angle = 43.9° = inclination of plate with VP.\n3. Project up; heights horizontally from Stage I. Join -> FV."
  },
  "P-Q2-A": {
    "heading": "P2 Q.2(i)  Pentagonal prism, edge 40, axis 70, on a base edge on VP,\n            axis 40° to VP (axis parallel to HP)",
    "instructions": "1. Stage I (axis perpendicular to VP): FV = POLYGON 5, edge 40, with one edge\n   VERTICAL on the left (this edge will touch VP). Centre about 40 above XY.\n   Label a'-e'.\n2. TV of Stage I: rectangle (pentagon width) x 70, with the base ON XY.\n   Project corners down; hidden edges dashed.\n3. Stage II: copy TV, ROTATE 40° about the point of the resting edge on XY.\n4. Project up; heights from Stage I FV horizontally (both ends).\n   Join both pentagons and the 5 long edges. Mark hidden edges."
  },
  "P-Q2-B": {
    "heading": "P2 Q.2(ii)  Cone Ø40, axis 70, one generator in HP (axis parallel to VP)",
    "instructions": "1. Stage I (base on HP): TV = CIRCLE Ø40, divide 12. FV = triangle, base\n   40 on XY, apex o' 70 above. Project generators.\n2. Stage II: copy FV, ROTATE (Reference) about the apex or a base end so that\n   the extreme generator o'-a' lies ON XY.\n   (Axis then makes 15.95° with HP.)\n3. Project down; depths horizontally from the Stage I TV. SPLINE the base\n   ellipse in TV; draw tangents from o to the ellipse.\n4. Hidden half of the base in TV dashed."
  },
  "P-Q3-A": {
    "heading": "P2 Q.3(i)  Square pyramid, base 30 (edges 45° to VP), height 60, on HP;\n            AIP at 45° meets axis 30 from apex; develop retained (lower) part",
    "instructions": "1. TV: POLYGON 4, Inscribed R21.21, corners on the horizontal & vertical\n   (edges at 45°). Join corners to centre.\n2. FV: triangle, base on XY, apex 60 above. Project corners.\n3. VT: point on axis 30 above XY. LINE @60<45 and @60<225 through it.\n4. Mark cut points on each edge in FV. Project down to TV edges. Join, HATCH.\n   Removed apex part: thin lines.\n5. Development: TL edge = 63.64. ARC R63.64; step 4 chords of 30. Join to centre.\n6. Cut points: (FV distance base->cut / FV edge length) x 63.64 from each base\n   corner. Join; bold outline.\n   (Tip: the extreme edges in FV are true length - project cut points\n   horizontally to them and measure from the apex.)"
  },
  "P-Q3-B": {
    "heading": "P2 Q.3(ii)  Cylinder Ø50 x 80 standing on HP, plane 30° to HP bisects axis",
    "instructions": "1. TV: CIRCLE Ø50, divide 12, number 1-12.\n2. FV: rectangle 50 x 80 on XY; project the 12 generators up.\n3. VT: through axis point 40 above XY at 30° (@60<30 and @60<210).\n4. Cut points on generators in FV -> project to TV (they lie on the circle).\n   Sectional TV = full circle with the section; HATCH.\n5. Development: rectangle 157.08 (pi x 50) x 80. Divide length into 12.\n6. Height of each cut point from FV -> plot on matching generator.\n   SPLINE. Keep the lower part; bold outline.\n\n\n=====================================================================\n PAPER 3  SET-Q  (03.12.2025 E)\n====================================================================="
  },
  "Q-Q1-A": {
    "heading": "P3 Q.1(i)  Line AB 75, TV 65, FV 50, A in HP and 12 in front of VP",
    "instructions": "1. a' ON XY, a 12 below XY (same projector).\n2. From a LINE @65<0 -> b1; project up. CIRCLE a' R75 cuts it -> b1'.\n   Horizontal from b1' = locus of b'. Angle a'b1' with XY = theta (29.9°).\n3. From a' LINE @50<0 -> b2'; project down. CIRCLE a R75 cuts it -> b2.\n   Horizontal from b2 = locus of b. Angle = phi (48.2°).\n4. CIRCLE a' R50 on b'-locus -> b'. CIRCLE a R65 on b-locus -> b.\n   Check same projector. Join a'b', ab."
  },
  "Q-Q1-B": {
    "heading": "P3 Q.1(ii)  Square 40, surface 45° to VP, perpendicular to HP, a corner in VP\n (diagonal horizontal assumed)",
    "instructions": "1. Stage I: FV true square with diagonals horizontal/vertical (POLYGON 4,\n   Inscribed R28.28). TV = line 56.57 long ON XY.\n2. Stage II: copy TV, ROTATE 45° about corner a.\n3. Project up, heights from Stage I. Join -> FV (width 40, height 56.57)."
  },
  "Q-Q2-A": {
    "heading": "P3 Q.2(i)  Pentagonal pyramid, base 25, axis 50, one triangular face in VP\n (axis parallel to HP assumed)",
    "instructions": "1. Stage I (base parallel to VP / axis perpendicular to VP): FV = POLYGON 5,\n   edge 25, with one edge VERTICAL on one side. Join to centre (apex o').\n2. TV: base line ON... draw base as horizontal line about 20 below XY,\n   apex o 50 further from XY. Join.\n3. Stage II: copy TV, ROTATE (Reference) so the face line (apex to the\n   vertical edge's TV) lies ON XY.\n4. Project up; heights from Stage I FV. Join; hidden edges dashed."
  },
  "Q-Q2-B": {
    "heading": "P3 Q.2(ii)  Square prism, base 40, axis 75, on a base corner on HP,\n             axis 30° to HP (axis parallel to VP)",
    "instructions": "1. Stage I (base on HP): TV = square 40 with DIAGONALS horizontal/vertical.\n   FV = rectangle 56.57 wide x 75 tall on XY.\n2. Stage II: copy FV, ROTATE about the bottom-left corner so the axis makes\n   30° with XY (ROTATE -> Reference, or rotate by 60° since base tilts 60°).\n3. Project down; depths horizontally from Stage I TV. Join both squares\n   and long edges; hidden edges dashed."
  },
  "Q-Q3-A": {
    "heading": "P3 Q.3(i)  Square pyramid 40, axis 55, edges 45° to VP, cut at 45° bisecting axis",
    "instructions": "1. TV: POLYGON 4, Inscribed R28.28, corners on horizontal/vertical.\n2. FV: triangle, base 56.57 on XY, apex 55.\n3. VT through axis point 27.5 above XY at 45°.\n4. Project cut points to TV, join, HATCH.\n5. Development: TL = 61.85; arc + 4 chords of 40. Cut points by ratio\n   or horizontal projection to the true-length edge. Retain the lower part."
  },
  "Q-Q3-B": {
    "heading": "P3 Q.3(ii)  Cone Ø60 x 70 on HP, plane 30° to HP bisects axis",
    "instructions": "1. TV: CIRCLE Ø60, 12 divisions. FV: triangle base 60, height 70; generators.\n2. VT through axis point 35 above XY at 30°.\n3. Cut points on FV generators. For points on the centre generators,\n   project horizontally to the outer generator, then to TV using a\n   horizontal circle (CIRCLE in TV through that radius). SPLINE, HATCH.\n4. Development: L = 76.16, sector angle = 360 x 30/76.16 = 141.8°.\n   ARC + DIVIDE 12. Distances from apex: project each cut point\n   horizontally to the outer (true length) generator in FV, measure with\n   DIST from apex. SPLINE. Keep the lower part.\n\n\n=====================================================================\n PAPER 4  SET-R  (03.12.2025 E)\n====================================================================="
  },
  "R-Q1-A": {
    "heading": "P4 Q.1(i)  Line RS, end projectors 50 apart, R 20 above & 10 in front,\n            theta 45°, TV 70",
    "instructions": "1. Projectors at x=100 and x=150. r' 20 above XY, r 10 below.\n2. CIRCLE r R70 cuts the 2nd projector -> s (below XY). Join rs.\n3. From r LINE @70<0 -> s1; project up. From r' LINE @100<45 cuts it -> s1'.\n   (TL = 99.0)\n4. Horizontal from s1' meets s projector -> s'. Join r's'.\n5. phi: rotate r's' flat (length = FV), project down to s-locus, join to r,\n   DIMANGULAR -> about 29.7°."
  },
  "R-Q1-B": {
    "heading": "P4 Q.1(ii)  Circular plate Ø60, a rim point in VP, plane 30° to VP\n (plane perpendicular to HP assumed)",
    "instructions": "1. Stage I: FV = CIRCLE Ø60 (centre 45 above XY), divide 12, number.\n   TV = line 60 long ON XY.\n2. Stage II: copy TV, ROTATE 30° about the end touching VP.\n3. Project the 12 points up; heights from Stage I. SPLINE (closed) -> ellipse.\n   (Major axis 60 vertical, minor 52.)"
  },
  "R-Q2-A": {
    "heading": "P4 Q.2(i)  Cone Ø45, axis 50, on a base rim point on HP, axis 30° to HP",
    "instructions": "1. Stage I (base on HP): TV = CIRCLE Ø45, 12 divisions. FV triangle,\n   base 45 on XY, apex 50.\n2. Stage II: copy FV, ROTATE about one base end so the axis makes 30° with\n   XY (apex goes up). Rotate angle = 60°.\n3. Project down; depths from Stage I TV. SPLINE ellipse; tangents from apex.\n   Hidden part of base dashed."
  },
  "R-Q2-B": {
    "heading": "P4 Q.2(ii)  Pentagonal prism, edge 45, on a base corner on HP, axis 30° to HP\n (axis length not given - ASSUME 75 and state it)",
    "instructions": "1. Stage I (base on HP): TV = POLYGON 5, edge 45, with one corner pointing\n   toward XY side you will rest on (corner on the horizontal line through centre).\n   FV = rectangle on XY, height 75.\n2. Stage II: copy FV, ROTATE 60° about the resting corner (axis 30° to XY).\n3. Project down; depths from Stage I TV. Join pentagons and long edges.\n   Hidden edges dashed."
  },
  "R-Q3-A": {
    "heading": "P4 Q.3(i)  Pentagonal pyramid, base 30 (one edge perpendicular to VP), axis 65,\n            cut at 45° bisecting axis",
    "instructions": "1. TV: POLYGON 5, edge 30, with one edge PERPENDICULAR to XY. Join to centre.\n2. FV: triangle base on XY, apex 65.\n3. VT through axis point 32.5 at 45°.\n4. Cut points -> TV, HATCH. Removed part thin.\n5. Development: TL edge = 69.83. ARC + 5 chords of 30. Cut points by\n   horizontal projection onto the true-length edge in FV, then measure from apex."
  },
  "R-Q3-B": {
    "heading": "P4 Q.3(ii)  Cylinder Ø40 x 50 on HP, plane 30° to HP meets axis 30 from base;\n             develop lower portion",
    "instructions": "1. TV: CIRCLE Ø40, 12 divisions. FV: rectangle 40 x 50.\n2. VT through axis point 30 above XY at 30°.\n3. Cut points on generators -> TV, HATCH.\n4. Development: rectangle 125.66 (pi x 40) x 50. Divide into 12.\n   Heights of cut points from FV. SPLINE. Keep the lower part.\n\n=====================================================================\n FINAL CHECK FOR EVERY SHEET\n - Visible thick, hidden dashed, centre lines chain, projectors thin.\n - Label every point (a', a, 1', 1 ...), XY, VT/HT.\n - Dimension key sizes and angles (DIMLINEAR, DIMANGULAR).\n - Write assumptions in a note near the drawing.\n - Fill the title block. SAVE often (Ctrl+S).\n====================================================================="
  }
};

export function getProcedure(sourceTag: string | null): DrawingProcedure | null {
  return sourceTag ? PROCEDURES[sourceTag] ?? null : null;
}

export function getCommonAutocadSetup(): string {
  return COMMON_AUTOCAD_SETUP;
}
