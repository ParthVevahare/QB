export const maths = [
  {
    "id": "am1-ese-q1-a",
    "paper": "ESE 2025",
    "ref": "Q1(a)",
    "number": 1,
    "marks": 5,
    "topic": "Differential equations",
    "title": "Solve (D²+1)y = cosec x cot x by variation of parameters.",
    "solution": "CF = c₁cos x + c₂sin x, so take y₁=cos x, y₂=sin x with W=1 and R = cos x/sin² x. PI = −y₁∫y₂R dx + y₂∫y₁R dx = −cos x ∫cot x dx + sin x ∫cot² x dx = −cos x·log|sin x| + sin x(−cot x − x) = −cos x·log|sin x| − cos x − x sin x.\nThe −cos x term is absorbed into the constant c₁, so y = c₁cos x + c₂sin x − cos x·log|sin x| − x sin x."
  },
  {
    "id": "am1-ese-q1-b",
    "paper": "ESE 2025",
    "ref": "Q1(b)",
    "number": 2,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = e^(x²+y²+z²), prove ∂³u/∂x∂y∂z = 8xyz·u.",
    "solution": "u_y = 2y·u, so u_yz = 2y·(2z·u) = 4yz·u. Then u_xyz = 4yz·(2x·u) = 8xyz·u. ∎"
  },
  {
    "id": "am1-ese-q1-c",
    "paper": "ESE 2025",
    "ref": "Q1(c)",
    "number": 3,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Find all roots of unity. If ω is a cube root of unity, prove (1−ω)⁶ = −27.",
    "solution": "The identity requires ω ≠ 1.\nThe n-th roots of unity are e^(2πik/n) = cos(2kπ/n) + i sin(2kπ/n), k = 0, 1, …, n−1. For the cube roots, 1, ω, ω² with 1+ω+ω²=0 and ω³=1. (1−ω)² = 1 − 2ω + ω² = −3ω (using 1+ω² = −ω). So (1−ω)⁶ = (−3ω)³ = −27ω³ = −27. ∎"
  },
  {
    "id": "am1-ese-q2-a",
    "paper": "ESE 2025",
    "ref": "Q2(a)",
    "number": 4,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Find P for which A = [[3,P,P],[P,3,P],[P,P,3]] has rank 1, 2, 3.",
    "solution": "The eigenvalues of A are 3−P (twice) and 3+2P, so |A| = (3−P)²(3+2P).\n• Rank 3: |A| ≠ 0, i.e. P ≠ 3 and P ≠ −3/2.\n• Rank 2: P = −3/2. Then |A| = 0, and the first two rows [3, −3/2, −3/2] and [−3/2, 3, −3/2] are independent, so the rank is 2.\n• Rank 1: P = 3. Then A = 3·(all-ones matrix), so the rank is 1."
  },
  {
    "id": "am1-ese-q2-b",
    "paper": "ESE 2025",
    "ref": "Q2(b)",
    "number": 5,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If z=f(u,v), u=log(x²+y²), v=y/x, prove x z_y − y z_x = (1+v²) z_v.",
    "solution": "u_x=2x/(x²+y²), u_y=2y/(x²+y²), v_x=−y/x², v_y=1/x. Hence z_x = z_u·2x/(x²+y²) − z_v·y/x², and z_y = z_u·2y/(x²+y²) + z_v/x. x z_y − y z_x = z_u[2xy − 2xy]/(x²+y²) + z_v[1 + y²/x²] = (1+v²) z_v. ∎"
  },
  {
    "id": "am1-ese-q2-c",
    "paper": "ESE 2025",
    "ref": "Q2(c)",
    "number": 6,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Prove sinh⁻¹(ix) = cosh⁻¹x + iπ/2.",
    "solution": "For real x ≥ 1 on the principal branches, let sinh⁻¹(ix) = θ = φ + iπ/2, so sinh θ = ix. Now sinh(φ + iπ/2) = sinh φ cos(π/2) + i cosh φ sin(π/2) = i cosh φ. So i cosh φ = ix, i.e. φ = cosh⁻¹x. Hence sinh⁻¹(ix) = cosh⁻¹x + iπ/2. ∎"
  },
  {
    "id": "am1-ese-q3-a-i",
    "paper": "ESE 2025",
    "ref": "Q3(a)(i)",
    "number": 7,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "A rectangular open-top box has volume 32 cm³. Find the dimensions for minimum material.",
    "solution": "Let the base be x by y and the height h, so xyh = 32 and S = xy + 2h(x+y). By Lagrange multipliers (or symmetry) x = y. Then S = x² + 4x·(32/x²) = x² + 128/x. dS/dx = 2x − 128/x² = 0 gives x³ = 64, so x = 4. Also d²S/dx² = 2 + 256/x³ > 0, so this is a minimum. Dimensions: 4 cm × 4 cm × 2 cm."
  },
  {
    "id": "am1-ese-q3-a-ii",
    "paper": "ESE 2025",
    "ref": "Q3(a)(ii)",
    "number": 8,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Prove log[sin(x+iy)/sin(x−iy)] = 2i tan⁻¹(cot x tanh y).",
    "solution": "sin(x+iy) = sin x cosh y + i cos x sinh y = a + ib, and sin(x−iy) = a − ib, where a = sin x cosh y, b = cos x sinh y. Let a + ib = ρe^(iα) with tan α = b/a = cot x tanh y. Then the ratio is (a+ib)/(a−ib) = e^(2iα), so log(ratio) = 2iα = 2i tan⁻¹(cot x tanh y). ∎"
  },
  {
    "id": "am1-ese-q3-b",
    "paper": "ESE 2025",
    "ref": "Q3(b)",
    "number": 9,
    "marks": 10,
    "topic": "Homogeneous functions",
    "title": "If u = x²y²/(x²+y²) + cos⁻¹((x+y)/(√x+√y)), find x²u_xx + 2xy u_xy + y²u_yy + x u_x + y u_y.",
    "solution": "Write u = u₁ + u₂.\n• u₁ = x²y²/(x²+y²) is homogeneous of degree n = 2. The required expression for a homogeneous function is n(n−1)u + n·u = n²u, giving 4u₁.\n• For u₂, cos u₂ = (x+y)/(√x+√y) is homogeneous of degree 1/2. So G = nF/F′ = (1/2)cos u₂/(−sin u₂) = −(1/2)cot u₂, and G′ = (1/2)csc² u₂. The expression equals G(G′−1) + G = G·G′ = −(1/4) cot u₂ csc² u₂.\nResult: 4x²y²/(x²+y²) − (1/4)·cot u₂·csc² u₂, where u₂ = cos⁻¹((x+y)/(√x+√y)). Equivalently, with c = (x+y)/(√x+√y), the second term is −c / (4(1−c²)^(3/2))."
  },
  {
    "id": "am1-ese-q4-a",
    "paper": "ESE 2025",
    "ref": "Q4(a)",
    "number": 10,
    "marks": 10,
    "topic": "Differential equations",
    "title": "Solve (D²−4D+4)y = 8(x² + sin 2x + e^(2x)).",
    "solution": "The auxiliary equation (m−2)² = 0 gives CF = (c₁ + c₂x)e^(2x).\n• For 8x²: 8(D−2)⁻²x² = 2(1 − D/2)⁻²x² = 2(1 + D + (3/4)D²)x² = 2x² + 4x + 3.\n• For 8 sin 2x: D² → −4, so the operator becomes −4D, and 8 sin 2x/(−4D) = −2∫sin 2x dx = cos 2x.\n• For 8e^(2x): 8·x²e^(2x)/2! = 4x²e^(2x).\ny = (c₁ + c₂x)e^(2x) + 2x² + 4x + 3 + cos 2x + 4x²e^(2x)."
  },
  {
    "id": "am1-ese-q4-b",
    "paper": "ESE 2025",
    "ref": "Q4(b)",
    "number": 11,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "Show that X₁=[1 2 4], X₂=[2 −1 3], X₃=[0 1 2] are linearly independent and X₄=[−3 7 2] depends on them.",
    "solution": "The determinant of the matrix with rows X₁, X₂, X₃ is 1(−2−3) − 2(4−0) + 4(2−0) = −5 − 8 + 8 = −5 ≠ 0, so X₁, X₂, X₃ are linearly independent.\nFor X₄ = aX₁ + bX₂ + cX₃ the components give a + 2b = −3, 2a − b + c = 7, 4a + 3b + 2c = 2. Solving gives a = 9/5, b = −12/5, c = 1. So 5X₄ = 9X₁ − 12X₂ + 5X₃. (Any 4 vectors in R³ are dependent.)"
  },
  {
    "id": "am1-ese-q5-a",
    "paper": "ESE 2025",
    "ref": "Q5(a)",
    "number": 12,
    "marks": 5,
    "topic": "Differential equations",
    "title": "Solve y sin x (dx/dy) − cos x = 2y³cos²x.",
    "solution": "Divide by cos²x: y·(sin x/cos²x)(dx/dy) − sec x = 2y³. Put t = sec x, so dt/dy = (sin x/cos²x)(dx/dy). Then y dt/dy − t = 2y³, i.e. dt/dy − t/y = 2y². The integrating factor is 1/y, so d(t/y) = 2y dy, giving t/y = y² + c. sec x = y³ + c·y. The constant solutions x = π/2 + kπ also satisfy the original equation."
  },
  {
    "id": "am1-ese-q5-b",
    "paper": "ESE 2025",
    "ref": "Q5(b)",
    "number": 13,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "For positive integers n, using De Moivre's theorem, prove (1+i√3)ⁿ + (1−i√3)ⁿ = 2^(n+1) cos(nπ/3).",
    "solution": "1 ± i√3 = 2(cos(π/3) ± i sin(π/3)). By De Moivre, (1±i√3)ⁿ = 2ⁿ(cos(nπ/3) ± i sin(nπ/3)). Adding gives 2ⁿ·2cos(nπ/3) = 2^(n+1) cos(nπ/3). ∎"
  },
  {
    "id": "am1-kt-q1-i",
    "paper": "KT 2025",
    "ref": "Q1(i)",
    "number": 1,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Express A = [[2, 3−i, 2+i],[i, 0, 1−i],[1+2i, −1, 3i]] as the sum of a Hermitian and a skew-Hermitian matrix.",
    "solution": "Take P = (A + Aᶿ)/2 (Hermitian) and Q = (A − Aᶿ)/2 (skew-Hermitian), where Aᶿ is the conjugate transpose.\nP = [[2, (3−2i)/2, (3−i)/2],[(3+2i)/2, 0, −i/2],[(3+i)/2, i/2, 0]]\nQ = [[0, 3/2, (1+3i)/2],[−3/2, 0, (2−i)/2],[(−1+3i)/2, −(2+i)/2, 3i]]\nA = P + Q."
  },
  {
    "id": "am1-kt-q1-ii",
    "paper": "KT 2025",
    "ref": "Q1(ii)",
    "number": 2,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Show that A = [[1,2,3],[2,3,4],[3,4,5]] is non-derogatory and find its minimal polynomial.",
    "solution": "trace = 9, sum of principal 2×2 minors = −1 − 4 − 1 = −6, |A| = 0 (rows are in arithmetic progression). The characteristic polynomial is λ³ − 9λ² − 6λ = λ(λ² − 9λ − 6). The eigenvalues are 0 and (9 ± √105)/2, which are distinct, so the minimal polynomial equals the characteristic polynomial and A is non-derogatory. Minimal polynomial: λ³ − 9λ² − 6λ."
  },
  {
    "id": "am1-kt-q1-iii",
    "paper": "KT 2025",
    "ref": "Q1(iii)",
    "number": 3,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = log(x²+2y²), find x u_x + y u_y.",
    "solution": "e^u = x²+2y² is homogeneous of degree 2, so x u_x + y u_y = 2e^u/e^u = 2. Direct check: (2x² + 4y²)/(x²+2y²) = 2. ∎"
  },
  {
    "id": "am1-kt-q1-iv",
    "paper": "KT 2025",
    "ref": "Q1(iv)",
    "number": 4,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Solve x⁴ + 1 = 0.",
    "solution": "x⁴ = −1 = e^(i(2k+1)π). So x = e^(i(2k+1)π/4), k = 0, 1, 2, 3, i.e. x = (1+i)/√2, (−1+i)/√2, (−1−i)/√2, (1−i)/√2."
  },
  {
    "id": "am1-kt-q1-v",
    "paper": "KT 2025",
    "ref": "Q1(v)",
    "number": 5,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Verify Cayley–Hamilton and find A⁻¹ for A = [[3,10,5],[−2,−3,−4],[3,5,7]].",
    "solution": "trace = 7, sum of principal minors = 11 + 6 − 1 = 16, |A| = 12. The characteristic equation is λ³ − 7λ² + 16λ − 12 = 0, i.e. (λ−2)²(λ−3) = 0.\nA² = [[4,25,10],[−12,−31,−26],[20,50,44]], A³ = [[−8,15,−10],[−52,−157,−118],[92,270,208]], and indeed A³ − 7A² + 16A − 12I = 0 (verified entrywise).\nA⁻¹ = (A² − 7A + 16I)/12 = (1/12)[[−1, −45, −25],[2, 6, 2],[−1, 15, 11]]."
  },
  {
    "id": "am1-kt-q1-vi",
    "paper": "KT 2025",
    "ref": "Q1(vi)",
    "number": 6,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Is A = [[√2,1,√3],[√2,−2,0],[√2,1,−√3]] orthogonal? If not, can it be made orthogonal?",
    "solution": "Each row has squared length 6, and the rows are mutually orthogonal (R₁·R₂ = 2−2+0 = 0, R₁·R₃ = 2+1−3 = 0, R₂·R₃ = 2−2+0 = 0). So AAᵀ = 6I ≠ I, and A is not orthogonal. But (1/√6)·A is orthogonal, since dividing each row by its length √6 gives orthonormal rows."
  },
  {
    "id": "am1-kt-q2-a-i",
    "paper": "KT 2025",
    "ref": "Q2(A)(i)",
    "number": 7,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = f(x−y, y−z, z−x), prove u_x + u_y + u_z = 0.",
    "solution": "Let p=x−y, q=y−z, r=z−x. Then u_x = f_p − f_r, u_y = −f_p + f_q, u_z = −f_q + f_r. Adding gives 0. ∎"
  },
  {
    "id": "am1-kt-q2-a-ii",
    "paper": "KT 2025",
    "ref": "Q2(A)(ii)",
    "number": 8,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "If A = [[−1,4],[2,1]], prove 3 tan A = A tan 3.",
    "solution": "A² = 9I. Grouping the terms in the sine and cosine series gives sin A = (sin 3)A/3 and cos A = (cos 3)I. Thus tan A = (tan 3)A/3."
  },
  {
    "id": "am1-kt-q2-a-or",
    "paper": "KT 2025",
    "ref": "Q2(A) OR",
    "number": 9,
    "marks": 10,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If tan z = (i/2)(1−i), prove z = (1/2)tan⁻¹2 + (i/4)log(1/5).",
    "solution": "The printed log(1/5) has a sign error. The principal solution uses log 5.\ntan z = (1+i)/2. Let z = x + iy, so tan z = a + ib with a = b = 1/2 and a²+b² = 1/2.\n• tan 2x = tan(z + z̄) = 2a/(1 − (a²+b²)) = 1/(1/2) = 2, so x = (1/2)tan⁻¹2.\n• tan(z − z̄) = tan(2iy) = i tanh 2y = 2ib/(1 + a² + b²) = i/(3/2) = 2i/3, so tanh 2y = 2/3. Then y = (1/4)log[(1 + 2/3)/(1 − 2/3)] = (1/4)log 5.\nSo z = (1/2)tan⁻¹2 + (i/4)log 5."
  },
  {
    "id": "am1-kt-q2-b-i",
    "paper": "KT 2025",
    "ref": "Q2(B)(i)",
    "number": 10,
    "marks": 10,
    "topic": "Matrix theory",
    "title": "Prove that A = [[1,−6,−4],[0,4,−2],[0,−6,−3]] is diagonalizable; find the diagonal matrix and transforming matrix.",
    "solution": "Solution (as read from the scan). The characteristic equation is (1−λ)(λ² − λ − 24) = 0, so the eigenvalues are 1 and (1 ± √97)/2. These are three distinct eigenvalues, so A is diagonalizable with D = diag(1, (1+√97)/2, (1−√97)/2). The eigenvector for λ=1 is (1,0,0). For each other eigenvalue μ it is ((28−4μ)/(1−μ), 2, 4−μ), and these three vectors form the columns of the transforming matrix P."
  },
  {
    "id": "am1-kt-q2-b-ii",
    "paper": "KT 2025",
    "ref": "Q2(B)(ii)",
    "number": 11,
    "marks": 10,
    "topic": "Homogeneous functions",
    "title": "If u = (x²+y²)/(xy) − sin⁻¹√(x²+y²), find x u_x + y u_y and x²u_xx + 2xy u_xy + y²u_yy.",
    "solution": "Take u = u₁ − u₂. The first term u₁ = (x²+y²)/(xy) is homogeneous of degree 0, so it contributes 0 to both expressions. For the second term, sin u₂ = √(x²+y²) = r has degree n = 1, so G = nF/F′ = sin u₂/cos u₂ = tan u₂, with G′ = sec² u₂.\n• x u_x + y u_y = −tan u₂ = −√(x²+y²)/√(1−x²−y²)\n• x²u_xx + 2xy u_xy + y²u_yy = −G(G′−1) = −tan³u₂ = −(x²+y²)^(3/2)/(1−x²−y²)^(3/2)"
  },
  {
    "id": "am1-kt-q3-i-1",
    "paper": "KT 2025",
    "ref": "Q3(i) · Part 1",
    "number": 12,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Find the rank of A = [[1,0,−1],[1,2,1],[2,2,3]].",
    "solution": "|A| = 1(6−2) − 0 + (−1)(2−4) = 4 + 2 = 6 ≠ 0, so rank = 3."
  },
  {
    "id": "am1-kt-q3-i-2",
    "paper": "KT 2025",
    "ref": "Q3(i) · Part 2",
    "number": 13,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Use three Gauss–Seidel iterations to solve 10x+y+z=12, 2x+10y+z=13, 2x+2y+10z=14.",
    "solution": "Gauss–Seidel (3 iterations) for 10x+y+z=12, 2x+10y+z=13, 2x+2y+10z=14, starting from (0,0,0), using x=(12−y−z)/10, y=(13−2x−z)/10, z=(14−2x−2y)/10:\n• Iteration 1: x=1.2, y=1.06, z=0.948\n• Iteration 2: x=0.9992, y=1.00536, z=0.999088\n• Iteration 3: x≈0.99956, y≈1.00018, z≈1.00005\nThe solution is converging to x = y = z = 1."
  },
  {
    "id": "am1-kt-q3-ii",
    "paper": "KT 2025",
    "ref": "Q3(ii)",
    "number": 14,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "Are X₁=[1 3 4 2], X₂=[3 −5 2 6], X₃=[2 −1 3 4] linearly dependent? If so, express X₁ in terms of the others.",
    "solution": "Put X₁ = aX₂ + bX₃. Then 3a+2b=1, −5a−b=3, 2a+3b=4, 6a+4b=2. The first two give a=−1, b=2, and the other two equations are satisfied. So the vectors are dependent, with X₁ = −X₂ + 2X₃ (i.e. X₁ + X₂ − 2X₃ = 0)."
  },
  {
    "id": "am1-kt-q3-iii",
    "paper": "KT 2025",
    "ref": "Q3(iii)",
    "number": 15,
    "marks": 10,
    "topic": "Matrix theory",
    "title": "Find the eigenvalues and eigenvectors of A = [[8,−8,−2],[4,−3,−2],[3,−4,1]].",
    "solution": "trace = 6, sum of principal minors = 8 + 14 − 11 = 11, |A| = 6. The characteristic equation is λ³ − 6λ² + 11λ − 6 = 0, so λ = 1, 2, 3.\n• λ = 1: eigenvector (4, 3, 2)\n• λ = 2: eigenvector (3, 2, 1)\n• λ = 3: eigenvector (2, 1, 1)"
  },
  {
    "id": "am1-kt-q4-i",
    "paper": "KT 2025",
    "ref": "Q4(i)",
    "number": 16,
    "marks": 10,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If x + iy = c cot(u + iv), show x/sin 2u = −y/sinh 2v = c/(cosh 2v − cos 2u).",
    "solution": "Also x − iy = c cot(u − iv). Note sin(u+iv)sin(u−iv) = (cos 2iv − cos 2u)/2 = (cosh 2v − cos 2u)/2.\n• Adding: 2x = c[cot(u+iv) + cot(u−iv)] = c sin 2u/[(cosh 2v − cos 2u)/2], so x = c sin 2u/(cosh 2v − cos 2u).\n• Subtracting: 2iy = c[cot(u+iv) − cot(u−iv)] = c sin(−2iv)/[(cosh 2v − cos 2u)/2] = −2ic sinh 2v/(cosh 2v − cos 2u), so y = −c sinh 2v/(cosh 2v − cos 2u).\nTherefore x/sin 2u = −y/sinh 2v = c/(cosh 2v − cos 2u). ∎"
  },
  {
    "id": "am1-kt-q4-ii",
    "paper": "KT 2025",
    "ref": "Q4(ii)",
    "number": 17,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "For which λ is x+2y+z=3, x+y+z=λ, 3x+y+3z=λ² consistent? Solve.",
    "solution": "Apply R₂−R₁ and R₃−3R₁: [0,−1,0 | λ−3] and [0,−5,0 | λ²−9]. Then R₃−5R₂ gives [0,0,0 | λ²−5λ+6].\nThe system is consistent iff λ²−5λ+6 = (λ−2)(λ−3) = 0, i.e. λ = 2 or λ = 3 (rank 2 < 3 unknowns, so infinitely many solutions).\n• λ = 3: y = 0, x + z = 3, so (x, y, z) = (3−k, 0, k).\n• λ = 2: y = 1, x + z = 1, so (x, y, z) = (1−k, 1, k)."
  },
  {
    "id": "am1-kt-q4-iii",
    "paper": "KT 2025",
    "ref": "Q4(iii)",
    "number": 18,
    "marks": 10,
    "topic": "Partial differentiation",
    "title": "Divide 24 into three parts so that (first) × (second)² × (third)³ is maximum.",
    "solution": "Maximise xy²z³ with x+y+z=24. Lagrange: 1/x = 2/y = 3/z, so y = 2x and z = 3x. Then 6x = 24, so x = 4. Parts: 4, 8, 12, with maximum product 4·8²·12³ = 442368."
  },
  {
    "id": "am1-kt-q5-i",
    "paper": "KT 2025",
    "ref": "Q5(i)",
    "number": 19,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = x²y + y²z + z²x, prove u_xx + u_yy + u_zz = 2(x+y+z).",
    "solution": "u_x=2xy+z², so u_xx=2y. u_y=x²+2yz, so u_yy=2z. u_z=y²+2zx, so u_zz=2x. The sum is 2(x+y+z). ∎"
  },
  {
    "id": "am1-kt-q5-ii",
    "paper": "KT 2025",
    "ref": "Q5(ii)",
    "number": 20,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If u = log tan(π/4 + θ/2), prove (i) cosh u = sec θ, (ii) sinh u = tan θ.",
    "solution": "Let A = π/4 + θ/2 and t = tan A = e^u. (i) cosh u = (t + 1/t)/2 = (sin²A + cos²A)/(2 sin A cos A) = 1/sin 2A = 1/sin(π/2 + θ) = 1/cos θ = sec θ. (ii) sinh u = (t − 1/t)/2 = (sin²A − cos²A)/(2 sin A cos A) = −cos 2A/sin 2A = −cos(π/2 + θ)/cos θ = sin θ/cos θ = tan θ. ∎"
  },
  {
    "id": "am1-kt-q5-iii",
    "paper": "KT 2025",
    "ref": "Q5(iii)",
    "number": 21,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = log(x²+2y²), find x u_x + y u_y.",
    "solution": "e^u = x²+2y² is homogeneous of degree 2, so x u_x + y u_y = 2e^u/e^u = 2. Direct check: (2x² + 4y²)/(x²+2y²) = 2. ∎"
  },
  {
    "id": "am1-kt-q5-iv",
    "paper": "KT 2025",
    "ref": "Q5(iv)",
    "number": 22,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If x=u+v, y=u²+v², find ∂(x,y)/∂(u,v).",
    "solution": "The Jacobian is |1 1; 2u 2v| = 2v − 2u = 2(v − u)."
  },
  {
    "id": "am1-kt-q5-v",
    "paper": "KT 2025",
    "ref": "Q5(v)",
    "number": 23,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Find the eigenvalues of A² + 2A − I for A = [[−9,4,4],[−8,3,4],[−16,8,7]].",
    "solution": "trace = 1, sum of principal minors = 5 + 1 − 11 = −5, |A| = 3. The characteristic equation is λ³ − λ² − 5λ − 3 = (λ+1)²(λ−3) = 0, so the eigenvalues of A are −1, −1, 3. For f(λ) = λ² + 2λ − 1: f(−1) = −2 and f(3) = 14. Eigenvalues of A² + 2A − I: −2, −2, 14."
  },
  {
    "id": "am1-kt-q5-vi",
    "paper": "KT 2025",
    "ref": "Q5(vi)",
    "number": 24,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = cos⁻¹((x²y − y²x)/(3x³)), find x²u_xx + 2xy u_xy + y²u_yy.",
    "solution": "u is a function of y/x only, so it is homogeneous of degree n = 0. Hence x u_x + y u_y = 0, and x²u_xx + 2xy u_xy + y²u_yy = n(n−1)u = 0."
  }
];
