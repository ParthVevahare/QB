export const maths = [
  {
    "id": "am1-ese-q1-a",
    "paper": "ESE 2025",
    "ref": "Q1(a)",
    "number": 1,
    "marks": 5,
    "topic": "Differential equations",
    "title": "Solve (D²+1)y = cosec x cot x by variation of parameters.",
    "solution": {
      "steps": [
        {
          "text": "Solve the homogeneous equation. The roots of the auxiliary equation are ±i, so choose two independent solutions.",
          "equations": [
            "m^2+1=0,\\quad y_1=\\cos x,\\quad y_2=\\sin x",
            "y_c=C_1\\cos x+C_2\\sin x"
          ]
        },
        {
          "text": "For variation of parameters, write the forcing term as R and calculate the Wronskian.",
          "equations": [
            "R=\\frac{\\cos x}{\\sin^2 x}",
            "W=y_1y_2'-y_2y_1'=\\cos^2x+\\sin^2x=1"
          ]
        },
        {
          "text": "Find the two variable coefficients. Use cot²x = cosec²x − 1 in the second integral.",
          "equations": [
            "u=-\\int y_2R/W\\,dx=-\\int\\cot x\\,dx=-\\ln\\lvert\\sin x\\rvert",
            "v=\\int y_1R/W\\,dx=\\int\\cot^2x\\,dx=-\\cot x-x"
          ]
        },
        {
          "text": "Form the particular integral. The term −cos x is already included in the complementary solution.",
          "equations": [
            "y_p=u\\cos x+v\\sin x",
            "=-\\cos x\\ln\\lvert\\sin x\\rvert-\\cos x-x\\sin x"
          ]
        }
      ],
      "final": {
        "text": "On each interval where sin x is nonzero,",
        "equations": [
          "y=C_1\\cos x+C_2\\sin x-\\cos x\\ln\\lvert\\sin x\\rvert-x\\sin x"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q1-b",
    "paper": "ESE 2025",
    "ref": "Q1(b)",
    "number": 2,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = e^(x²+y²+z²), prove ∂³u/∂x∂y∂z = 8xyz·u.",
    "solution": {
      "steps": [
        {
          "text": "Let the exponent be g. Each partial derivative holds the other two variables fixed.",
          "equations": [
            "g=x^2+y^2+z^2,\\quad u=e^g"
          ]
        },
        {
          "text": "Differentiate with respect to z using the chain rule.",
          "equations": [
            "u_z=e^g g_z=2zu"
          ]
        },
        {
          "text": "Differentiate with respect to y. The factor 2z stays constant.",
          "equations": [
            "u_{yz}=2z(2yu)=4yzu"
          ]
        },
        {
          "text": "Differentiate with respect to x. The factor 4yz stays constant.",
          "equations": [
            "u_{xyz}=4yz(2xu)"
          ]
        }
      ],
      "final": {
        "text": "The required mixed derivative is",
        "equations": [
          "\\frac{\\partial^3 u}{\\partial x\\,\\partial y\\,\\partial z}=8xyzu"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q1-c",
    "paper": "ESE 2025",
    "ref": "Q1(c)",
    "number": 3,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Find all roots of unity. If ω is a cube root of unity, prove (1−ω)⁶ = −27.",
    "solution": {
      "steps": [
        {
          "text": "Write 1 in polar form, allowing every whole turn. Take the nth root to get the n distinct values.",
          "equations": [
            "1=e^{2\\pi i k},\\quad z_k=e^{2\\pi i k/n},\\quad k=0,\\ldots,n-1"
          ]
        },
        {
          "text": "For n = 3, factor the cubic. The identity in the question requires a non-real cube root, since ω = 1 makes the left side zero.",
          "equations": [
            "z^3-1=(z-1)(z^2+z+1)",
            "\\omega=\\frac{-1\\pm i\\sqrt3}{2},\\quad \\omega^2=-1-\\omega"
          ]
        },
        {
          "text": "Expand the square and substitute for ω².",
          "equations": [
            "(1-\\omega)^2=1-2\\omega+\\omega^2=-3\\omega"
          ]
        },
        {
          "text": "Cube both sides and use ω³ = 1.",
          "equations": [
            "(1-\\omega)^6=(-3\\omega)^3=-27\\omega^3"
          ]
        }
      ],
      "final": {
        "text": "The cube roots and the identity for either non-real root are",
        "equations": [
          "1,\\quad\\frac{-1+i\\sqrt3}{2},\\quad\\frac{-1-i\\sqrt3}{2}",
          "(1-\\omega)^6=-27"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q2-a",
    "paper": "ESE 2025",
    "ref": "Q2(a)",
    "number": 4,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Find P for which A = [[3,P,P],[P,3,P],[P,P,3]] has rank 1, 2, 3.",
    "solution": {
      "steps": [
        {
          "text": "Write the matrix as a multiple of the identity plus a multiple of the all-ones matrix J.",
          "equations": [
            "A=(3-P)I+PJ"
          ]
        },
        {
          "text": "The vector (1,1,1) has eigenvalue 3 for J. Every vector whose entries sum to zero is sent to zero by J. That subspace has dimension two.",
          "equations": [
            "J(1,1,1)^T=3(1,1,1)^T"
          ]
        },
        {
          "text": "Apply A to those same directions. Rank equals the number of nonzero eigenvalues here because these directions form a basis.",
          "equations": [
            "\\lambda_1=3+2P,\\quad\\lambda_2=\\lambda_3=3-P"
          ]
        },
        {
          "text": "At P = 3 the repeated eigenvalue vanishes. At P = −3/2 only the first eigenvalue vanishes. Otherwise all three are nonzero.",
          "equations": [
            "\\det A=(3+2P)(3-P)^2"
          ]
        }
      ],
      "final": {
        "text": "The three cases are",
        "equations": [
          "\\operatorname{rank}A=\\begin{cases}1&P=3\\\\2&P=-3/2\\\\3&P\\notin\\{3,-3/2\\}\\end{cases}"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q2-b",
    "paper": "ESE 2025",
    "ref": "Q2(b)",
    "number": 5,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If z=f(u,v), u=log(x²+y²), v=y/x, prove x z_y − y z_x = (1+v²) z_v.",
    "solution": {
      "steps": [
        {
          "text": "Differentiate the inner variables, taking x ≠ 0.",
          "equations": [
            "u_x=\\frac{2x}{x^2+y^2},\\quad u_y=\\frac{2y}{x^2+y^2}",
            "v_x=-\\frac{y}{x^2},\\quad v_y=\\frac1x"
          ]
        },
        {
          "text": "Apply the chain rule to z = f(u,v).",
          "equations": [
            "z_x=z_u u_x+z_v v_x,\\quad z_y=z_u u_y+z_v v_y"
          ]
        },
        {
          "text": "Group by the two derivatives of z. The coefficient of the first one cancels.",
          "equations": [
            "xz_y-yz_x=z_u(xu_y-yu_x)+z_v(xv_y-yv_x)",
            "xu_y-yu_x=\\frac{2xy-2xy}{x^2+y^2}=0"
          ]
        },
        {
          "text": "Simplify the other coefficient using v = y/x.",
          "equations": [
            "xv_y-yv_x=1+\\frac{y^2}{x^2}=1+v^2"
          ]
        }
      ],
      "final": {
        "text": "Substituting gives",
        "equations": [
          "x\\frac{\\partial z}{\\partial y}-y\\frac{\\partial z}{\\partial x}=(1+v^2)\\frac{\\partial z}{\\partial v}"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q2-c",
    "paper": "ESE 2025",
    "ref": "Q2(c)",
    "number": 6,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Prove sinh⁻¹(ix) = cosh⁻¹x + iπ/2.",
    "solution": {
      "steps": [
        {
          "text": "For real x ≥ 1 take the principal inverse hyperbolic cosine.",
          "equations": [
            "a=\\operatorname{arcosh}x,\\quad a\\ge0,\\quad\\cosh a=x"
          ]
        },
        {
          "text": "Use the addition rule for hyperbolic sine.",
          "equations": [
            " \\sinh(a+ib)=\\sinh a\\cos b+i\\cosh a\\sin b"
          ]
        },
        {
          "text": "Choose b = π/2 so the real term vanishes and the imaginary coefficient is x.",
          "equations": [
            "\\sinh(a+i\\pi/2)=0+i\\cosh a=ix"
          ]
        },
        {
          "text": "The principal logarithmic expression selects the same value, since the square root is positive imaginary for x > 1.",
          "equations": [
            "\\operatorname{arsinh}(ix)=\\log\\!\\left(i(x+\\sqrt{x^2-1})\\right)"
          ]
        }
      ],
      "final": {
        "text": "On these branches for x ≥ 1,",
        "equations": [
          "\\sinh^{-1}(ix)=\\cosh^{-1}x+\\frac{i\\pi}{2}"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q3-a-i",
    "paper": "ESE 2025",
    "ref": "Q3(a)(i)",
    "number": 7,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "A rectangular open-top box has volume 32 cm³. Find the dimensions for minimum material.",
    "solution": {
      "steps": [
        {
          "text": "Let x and y be the base sides and h the height, in cm. The open box has a base and four walls.",
          "equations": [
            "xyh=32,\\quad h=\\frac{32}{xy}",
            "S=xy+2h(x+y)=xy+\\frac{64}x+\\frac{64}y"
          ]
        },
        {
          "text": "For fixed base area xy, the sum x+y is least at x = y by the arithmetic–geometric mean inequality. Write both sides as a.",
          "equations": [
            "x+y\\ge2\\sqrt{xy},\\quad S(a)=a^2+\\frac{128}{a}"
          ]
        },
        {
          "text": "Differentiate and set the first derivative to zero.",
          "equations": [
            "S'(a)=2a-\\frac{128}{a^2}=0",
            "2a^3=128\\implies a=4"
          ]
        },
        {
          "text": "Check the minimum and recover the height.",
          "equations": [
            "S''(a)=2+\\frac{256}{a^3}>0,\\quad h=\\frac{32}{4^2}=2"
          ]
        }
      ],
      "final": {
        "text": "The least material is required for a square base of side 4 cm and height 2 cm.",
        "equations": [
          "4\\times4\\times2\\ \\mathrm{cm},\\qquad S_{\\min}=48\\ \\mathrm{cm}^2"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q3-a-ii",
    "paper": "ESE 2025",
    "ref": "Q3(a)(ii)",
    "number": 8,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Prove log[sin(x+iy)/sin(x−iy)] = 2i tan⁻¹(cot x tanh y).",
    "solution": {
      "steps": [
        {
          "text": "Expand the complex sines for real x,y. Their imaginary parts have opposite signs.",
          "equations": [
            "\\sin(x\\pm iy)=\\sin x\\cosh y\\pm i\\cos x\\sinh y"
          ]
        },
        {
          "text": "Divide numerator and denominator by sin x cosh y, assuming sin x ≠ 0.",
          "equations": [
            "t=\\frac{\\cos x\\sinh y}{\\sin x\\cosh y}=\\cot x\\tanh y",
            "\\frac{\\sin(x+iy)}{\\sin(x-iy)}=\\frac{1+it}{1-it}"
          ]
        },
        {
          "text": "Set α = arctan t. Multiplication by cos α converts the fraction to exponential form.",
          "equations": [
            "\\frac{\\cos\\alpha+i\\sin\\alpha}{\\cos\\alpha-i\\sin\\alpha}=\\frac{e^{i\\alpha}}{e^{-i\\alpha}}=e^{2i\\alpha}"
          ]
        },
        {
          "text": "Since α lies between −π/2 and π/2, the argument 2α is in the principal range. Take the principal logarithm.",
          "equations": [
            "\\log e^{2i\\alpha}=2i\\alpha"
          ]
        }
      ],
      "final": {
        "text": "Therefore",
        "equations": [
          "\\log\\frac{\\sin(x+iy)}{\\sin(x-iy)}=2i\\tan^{-1}(\\cot x\\tanh y)"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q3-b",
    "paper": "ESE 2025",
    "ref": "Q3(b)",
    "number": 9,
    "marks": 10,
    "topic": "Homogeneous functions",
    "title": "If u = x²y²/(x²+y²) + cos⁻¹((x+y)/(√x+√y)), find x²u_xx + 2xy u_xy + y²u_yy + x u_x + y u_y.",
    "solution": {
      "steps": [
        {
          "text": "Introduce the Euler operator E. Applying it twice and using the product rule reproduces every requested term.",
          "equations": [
            "E=x\\partial_x+y\\partial_y",
            "E^2u=x^2u_{xx}+2xyu_{xy}+y^2u_{yy}+xu_x+yu_y"
          ]
        },
        {
          "text": "Split the function. Scaling x and y by t scales f by t² and c by √t.",
          "equations": [
            "f=\\frac{x^2y^2}{x^2+y^2},\\quad c=\\frac{x+y}{\\sqrt x+\\sqrt y},\\quad u=f+\\arccos c"
          ]
        },
        {
          "text": "Euler’s theorem gives the two contributions needed for differentiation.",
          "equations": [
            "Ef=2f,\\quad E^2f=4f,\\quad Ec=\\frac c2"
          ]
        },
        {
          "text": "Apply the chain rule to the inverse cosine.",
          "equations": [
            "E(\\arccos c)=-\\frac{c}{2\\sqrt{1-c^2}}"
          ]
        },
        {
          "text": "Differentiate once more, multiplying the ordinary derivative by Ec.",
          "equations": [
            "\\frac{d}{dc}\\frac{c}{\\sqrt{1-c^2}}=(1-c^2)^{-3/2}",
            "E^2(\\arccos c)=-\\frac{c}{4(1-c^2)^{3/2}}"
          ]
        }
      ],
      "final": {
        "text": "Where the derivatives exist, the requested sum is",
        "equations": [
          "E^2u=\\frac{4x^2y^2}{x^2+y^2}-\\frac{c}{4(1-c^2)^{3/2}},\\qquad c=\\frac{x+y}{\\sqrt x+\\sqrt y}"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q4-a",
    "paper": "ESE 2025",
    "ref": "Q4(a)",
    "number": 10,
    "marks": 10,
    "topic": "Differential equations",
    "title": "Solve (D²−4D+4)y = 8(x² + sin 2x + e^(2x)).",
    "solution": {
      "steps": [
        {
          "text": "Factor the differential operator. A repeated root gives two independent homogeneous terms.",
          "equations": [
            "L=(D-2)^2,\\qquad y_c=(C_1+C_2x)e^{2x}"
          ]
        },
        {
          "text": "For the polynomial forcing, try a quadratic and collect powers of x.",
          "equations": [
            "L(ax^2+bx+c)=4ax^2+(4b-8a)x+2a-4b+4c"
          ]
        },
        {
          "text": "Match coefficients with 8x².",
          "equations": [
            "4a=8,\\quad4b=8a,\\quad4c=4b-2a",
            "a=2,\\quad b=4,\\quad c=3"
          ]
        },
        {
          "text": "For the sine forcing, test cos 2x. Its second derivative cancels the term 4 cos 2x.",
          "equations": [
            "L(\\cos2x)=-4\\cos2x+8\\sin2x+4\\cos2x=8\\sin2x"
          ]
        },
        {
          "text": "For the exponential forcing, use the repeated-root shift and integrate twice. Constants already belong to the homogeneous part.",
          "equations": [
            "L(e^{2x}v)=e^{2x}v'',\\quad v''=8,\\quad v=4x^2"
          ]
        }
      ],
      "final": {
        "text": "Add the three particular solutions to the complementary function.",
        "equations": [
          "y=(C_1+C_2x+4x^2)e^{2x}+2x^2+4x+3+\\cos2x"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q4-b",
    "paper": "ESE 2025",
    "ref": "Q4(b)",
    "number": 11,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "Show that X₁=[1 2 4], X₂=[2 −1 3], X₃=[0 1 2] are linearly independent and X₄=[−3 7 2] depends on them.",
    "solution": {
      "steps": [
        {
          "text": "Use the first three vectors as rows. A nonzero determinant proves independence.",
          "equations": [
            "\\det\\begin{pmatrix}1&2&4\\\\2&-1&3\\\\0&1&2\\end{pmatrix}=(-2-3)-2(4)+4(2)=-5"
          ]
        },
        {
          "text": "Write the fourth vector as a linear combination and equate coordinates.",
          "equations": [
            "X_4=aX_1+bX_2+cX_3",
            "a+2b=-3,\\quad2a-b+c=7,\\quad4a+3b+2c=2"
          ]
        },
        {
          "text": "Subtract twice the second equation from the third, then substitute into the first.",
          "equations": [
            "5b=2-14=-12,\\quad b=-\\frac{12}{5}",
            "a=-3-2b=\\frac95"
          ]
        },
        {
          "text": "Recover c from the second coordinate and check the third.",
          "equations": [
            "c=7-2a+b=1,\\quad4a+3b+2c=2"
          ]
        }
      ],
      "final": {
        "text": "The first three vectors are independent and the fourth depends on them.",
        "equations": [
          "5X_4=9X_1-12X_2+5X_3"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q5-a",
    "paper": "ESE 2025",
    "ref": "Q5(a)",
    "number": 12,
    "marks": 5,
    "topic": "Differential equations",
    "title": "Solve y sin x (dx/dy) − cos x = 2y³cos²x.",
    "solution": {
      "steps": [
        {
          "text": "Treat x as a function of y. Divide by cos²x where it is nonzero.",
          "equations": [
            "y\\frac{\\sin x}{\\cos^2x}\\frac{dx}{dy}-\\sec x=2y^3"
          ]
        },
        {
          "text": "The derivative of sec x suggests a substitution.",
          "equations": [
            "t=\\sec x,\\quad t'=\\frac{\\sin x}{\\cos^2x}\\frac{dx}{dy}",
            "yt'-t=2y^3"
          ]
        },
        {
          "text": "Divide by y on an interval excluding zero. An integrating factor is 1/y.",
          "equations": [
            "t'-\\frac ty=2y^2,\\quad\\frac{d}{dy}\\left(\\frac ty\\right)=2y"
          ]
        },
        {
          "text": "Integrate and replace t. Check the case excluded when dividing by cos²x separately.",
          "equations": [
            "t/y=y^2+C,\\qquad t=y^3+Cy"
          ]
        }
      ],
      "final": {
        "text": "The implicit family and the additional constant solutions are",
        "equations": [
          "\\sec x=y^3+Cy,\\qquad\\text{or}\\qquad x=\\frac{\\pi}{2}+k\\pi,\\quad k\\in\\mathbb Z"
        ]
      }
    }
  },
  {
    "id": "am1-ese-q5-b",
    "paper": "ESE 2025",
    "ref": "Q5(b)",
    "number": 13,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "For positive integers n, using De Moivre's theorem, prove (1+i√3)ⁿ + (1−i√3)ⁿ = 2^(n+1) cos(nπ/3).",
    "solution": {
      "steps": [
        {
          "text": "Compute the modulus and arguments of the two conjugate numbers.",
          "equations": [
            "r=\\sqrt{1^2+(\\sqrt3)^2}=2,\\quad\\theta=\\pm\\pi/3"
          ]
        },
        {
          "text": "Write each number in polar form.",
          "equations": [
            "1\\pm i\\sqrt3=2(\\cos(\\pi/3)\\pm i\\sin(\\pi/3))"
          ]
        },
        {
          "text": "Apply De Moivre’s theorem to raise each number to the nth power.",
          "equations": [
            "(1\\pm i\\sqrt3)^n=2^n(\\cos(n\\pi/3)\\pm i\\sin(n\\pi/3))"
          ]
        },
        {
          "text": "Add. The imaginary terms cancel and the two real terms are equal.",
          "equations": [
            "2^n\\cos(n\\pi/3)+2^n\\cos(n\\pi/3)=2^{n+1}\\cos(n\\pi/3)"
          ]
        }
      ],
      "final": {
        "text": "The required identity is",
        "equations": [
          "(1+i\\sqrt3)^n+(1-i\\sqrt3)^n=2^{n+1}\\cos(n\\pi/3)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-i",
    "paper": "KT 2025",
    "ref": "Q1(i)",
    "number": 1,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Express A = [[2, 3−i, 2+i],[i, 0, 1−i],[1+2i, −1, 3i]] as the sum of a Hermitian and a skew-Hermitian matrix.",
    "solution": {
      "steps": [
        {
          "text": "Take the conjugate transpose by interchanging rows and columns and reversing the sign of i.",
          "equations": [
            "A^*=\\begin{pmatrix}2&-i&1-2i\\\\3+i&0&-1\\\\2-i&1+i&-3i\\end{pmatrix}"
          ]
        },
        {
          "text": "Add corresponding entries. For example, entry (1,2) is (3−i)−i.",
          "equations": [
            "A+A^*=\\begin{pmatrix}4&3-2i&3-i\\\\3+2i&0&-i\\\\3+i&i&0\\end{pmatrix}"
          ]
        },
        {
          "text": "Subtract corresponding entries. For example, entry (2,3) is (1−i)−(−1).",
          "equations": [
            "A-A^*=\\begin{pmatrix}0&3&1+3i\\\\-3&0&2-i\\\\-1+3i&-2-i&6i\\end{pmatrix}"
          ]
        },
        {
          "text": "Divide both matrices by two. Taking the adjoint leaves the sum unchanged and reverses the difference.",
          "equations": [
            "H^*=H,\\quad K^*=-K,\\quad H+K=\\tfrac12(2A)=A"
          ]
        }
      ],
      "final": {
        "text": "The decomposition is A = H + K, with Hermitian H and skew-Hermitian K.",
        "equations": [
          "H=\\frac12\\begin{pmatrix}4&3-2i&3-i\\\\3+2i&0&-i\\\\3+i&i&0\\end{pmatrix}",
          "K=\\frac12\\begin{pmatrix}0&3&1+3i\\\\-3&0&2-i\\\\-1+3i&-2-i&6i\\end{pmatrix}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-ii",
    "paper": "KT 2025",
    "ref": "Q1(ii)",
    "number": 2,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Show that A = [[1,2,3],[2,3,4],[3,4,5]] is non-derogatory and find its minimal polynomial.",
    "solution": {
      "steps": [
        {
          "text": "For a 3 × 3 matrix, the characteristic polynomial uses the trace, the sum S of principal minors of order two, and the determinant.",
          "equations": [
            "p(t)=t^3-\\operatorname{tr}(A)t^2+St-\\det A"
          ]
        },
        {
          "text": "Compute the trace and the three minors.",
          "equations": [
            "1+3+5=9",
            "S=(3-4)+(5-9)+(15-16)=-6"
          ]
        },
        {
          "text": "The rows satisfy a linear relation, so the determinant is zero.",
          "equations": [
            "R_1-2R_2+R_3=0,\\quad p(t)=t(t^2-9t-6)"
          ]
        },
        {
          "text": "Solve the quadratic. All three roots are distinct, so the minimal polynomial must contain all three linear factors. By Cayley–Hamilton it also divides p.",
          "equations": [
            "t=0,\\quad t=\\frac{9\\pm\\sqrt{105}}2"
          ]
        }
      ],
      "final": {
        "text": "The minimal and characteristic polynomials coincide. Hence A is non-derogatory.",
        "equations": [
          "m_A(t)=t^3-9t^2-6t"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-iii",
    "paper": "KT 2025",
    "ref": "Q1(iii)",
    "number": 3,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = log(x²+2y²), find x u_x + y u_y.",
    "solution": {
      "steps": [
        {
          "text": "Let the argument of the logarithm be g. It must be positive.",
          "equations": [
            "g=x^2+2y^2,\\quad u=\\ln g"
          ]
        },
        {
          "text": "Apply the chain rule, holding the other coordinate fixed.",
          "equations": [
            "u_x=\\frac{2x}g,\\qquad u_y=\\frac{4y}g"
          ]
        },
        {
          "text": "Multiply each derivative by its coordinate and combine over the common denominator.",
          "equations": [
            "xu_x+yu_y=\\frac{2x^2+4y^2}{x^2+2y^2}"
          ]
        }
      ],
      "final": {
        "text": "Factor out 2 in the numerator and cancel the nonzero denominator.",
        "equations": [
          "xu_x+yu_y=2,\\qquad(x,y)\\ne(0,0)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-iv",
    "paper": "KT 2025",
    "ref": "Q1(iv)",
    "number": 4,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "Solve x⁴ + 1 = 0.",
    "solution": {
      "steps": [
        {
          "text": "Move the constant to the right. The complex number −1 has modulus 1 and arguments that are odd multiples of π.",
          "equations": [
            "x^4=-1=e^{i(2k+1)\\pi}"
          ]
        },
        {
          "text": "Take fourth roots. Four consecutive integers give every distinct value.",
          "equations": [
            "x_k=e^{i(2k+1)\\pi/4},\\quad k=0,1,2,3"
          ]
        },
        {
          "text": "The arguments lie in successive quadrants. Each sine and cosine has magnitude 1/√2.",
          "equations": [
            "\\theta=\\frac\\pi4,\\ \\frac{3\\pi}4,\\ \\frac{5\\pi}4,\\ \\frac{7\\pi}4"
          ]
        }
      ],
      "final": {
        "text": "The four roots are",
        "equations": [
          "\\frac{1+i}{\\sqrt2},\\quad\\frac{-1+i}{\\sqrt2},\\quad\\frac{-1-i}{\\sqrt2},\\quad\\frac{1-i}{\\sqrt2}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-v",
    "paper": "KT 2025",
    "ref": "Q1(v)",
    "number": 5,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Verify Cayley–Hamilton and find A⁻¹ for A = [[3,10,5],[−2,−3,−4],[3,5,7]].",
    "solution": {
      "steps": [
        {
          "text": "Compute the trace and the sum of principal minors.",
          "equations": [
            "\\operatorname{tr}A=3-3+7=7",
            "S=(-9+20)+(21-15)+(-21+20)=16"
          ]
        },
        {
          "text": "Expand along the first row and form the characteristic polynomial.",
          "equations": [
            "\\det A=3(-1)-10(-14+12)+5(-10+9)=12",
            "p(t)=t^3-7t^2+16t-12"
          ]
        },
        {
          "text": "Multiply rows by columns twice. For instance, the first entry of A² is 9 − 20 + 15 = 4.",
          "equations": [
            "A^2=\\begin{pmatrix}4&25&10\\\\-12&-31&-26\\\\20&50&44\\end{pmatrix}",
            "A^3=\\begin{pmatrix}-8&15&-10\\\\-52&-157&-118\\\\92&270&208\\end{pmatrix}"
          ]
        },
        {
          "text": "Substitute the powers and combine entries. This verifies Cayley–Hamilton directly.",
          "equations": [
            "A^3-7A^2+16A=12I,\\qquad p(A)=0"
          ]
        },
        {
          "text": "Since the determinant is nonzero, multiply the identity by the inverse and isolate it.",
          "equations": [
            "A^2-7A+16I=12A^{-1}"
          ]
        }
      ],
      "final": {
        "text": "Cayley–Hamilton holds, and the inverse is",
        "equations": [
          "A^{-1}=\\frac1{12}\\begin{pmatrix}-1&-45&-25\\\\2&6&2\\\\-1&15&11\\end{pmatrix}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q1-vi",
    "paper": "KT 2025",
    "ref": "Q1(vi)",
    "number": 6,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Is A = [[√2,1,√3],[√2,−2,0],[√2,1,−√3]] orthogonal? If not, can it be made orthogonal?",
    "solution": {
      "steps": [
        {
          "text": "A real square matrix is orthogonal when its rows are mutually perpendicular unit vectors. Compute the squared lengths.",
          "equations": [
            "r_1\\cdot r_1=2+1+3=6",
            "r_2\\cdot r_2=2+4=6,\\quad r_3\\cdot r_3=6"
          ]
        },
        {
          "text": "Check all three distinct row pairs.",
          "equations": [
            "r_1\\cdot r_2=2-2=0,\\quad r_1\\cdot r_3=2+1-3=0",
            "r_2\\cdot r_3=2-2=0"
          ]
        },
        {
          "text": "The row products give 6I. Divide each row by its length √6.",
          "equations": [
            "AA^T=6I,\\quad (A/\\sqrt6)(A/\\sqrt6)^T=I"
          ]
        }
      ],
      "final": {
        "text": "A is not orthogonal. The following matrix is orthogonal.",
        "equations": [
          "Q=\\frac1{\\sqrt6}\\begin{pmatrix}\\sqrt2&1&\\sqrt3\\\\\\sqrt2&-2&0\\\\\\sqrt2&1&-\\sqrt3\\end{pmatrix}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q2-a-i",
    "paper": "KT 2025",
    "ref": "Q2(A)(i)",
    "number": 7,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = f(x−y, y−z, z−x), prove u_x + u_y + u_z = 0.",
    "solution": {
      "steps": [
        {
          "text": "Name the three arguments so that the chain rule can be applied one variable at a time.",
          "equations": [
            "p=x-y,\\quad q=y-z,\\quad r=z-x"
          ]
        },
        {
          "text": "For x, the derivatives of p, q, r are 1, 0, −1 respectively.",
          "equations": [
            "u_x=f_p-f_r"
          ]
        },
        {
          "text": "Repeat for y and z, keeping the other two coordinates constant.",
          "equations": [
            "u_y=-f_p+f_q,\\quad u_z=-f_q+f_r"
          ]
        }
      ],
      "final": {
        "text": "Each derivative of f occurs once with each sign.",
        "equations": [
          "u_x+u_y+u_z=(f_p-f_r)+(-f_p+f_q)+(-f_q+f_r)=0"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q2-a-ii",
    "paper": "KT 2025",
    "ref": "Q2(A)(ii)",
    "number": 8,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "If A = [[−1,4],[2,1]], prove 3 tan A = A tan 3.",
    "solution": {
      "steps": [
        {
          "text": "Square the matrix. The off-diagonal entries vanish.",
          "equations": [
            "A^2=\\begin{pmatrix}1+8&-4+4\\\\-2+2&8+1\\end{pmatrix}=9I"
          ]
        },
        {
          "text": "Separate even and odd powers, since cosine and sine use different powers.",
          "equations": [
            "A^{2k}=3^{2k}I,\\qquad A^{2k+1}=3^{2k}A"
          ]
        },
        {
          "text": "Substitute into the convergent sine and cosine series.",
          "equations": [
            " \\sin A=A\\left(1-\\frac{3^2}{3!}+\\frac{3^4}{5!}-\\cdots\\right)=\\frac{\\sin3}{3}A",
            "\\cos A=\\left(1-\\frac{3^2}{2!}+\\frac{3^4}{4!}-\\cdots\\right)I=(\\cos3)I"
          ]
        },
        {
          "text": "Since cos 3 is nonzero, invert the cosine matrix and multiply.",
          "equations": [
            "\\tan A=(\\sin A)(\\cos A)^{-1}=\\frac{\\tan3}{3}A"
          ]
        }
      ],
      "final": {
        "text": "Multiplying by 3 proves",
        "equations": [
          "3\\tan A=A\\tan3"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q2-a-or",
    "paper": "KT 2025",
    "ref": "Q2(A) OR",
    "number": 9,
    "marks": 10,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If tan z = (i/2)(1−i), prove z = (1/2)tan⁻¹2 + (i/4)log(1/5).",
    "solution": {
      "steps": [
        {
          "text": "Simplify the given tangent and express it using the complex exponential.",
          "equations": [
            "w=\\frac i2(1-i)=\\frac{1+i}2",
            "\\tan z=-i\\frac{e^{2iz}-1}{e^{2iz}+1}"
          ]
        },
        {
          "text": "Solve for the exponential, then multiply numerator and denominator by the conjugate of the denominator.",
          "equations": [
            "e^{2iz}=\\frac{1+iw}{1-iw}=\\frac{1+i}{3-i}=\\frac{1+2i}{5}"
          ]
        },
        {
          "text": "Compute the modulus and principal argument. Include all whole turns before taking the logarithm.",
          "equations": [
            "r=\\frac{\\sqrt5}{5},\\quad\\theta=\\arctan2",
            "2iz=-\\tfrac12\\ln5+i(\\theta+2k\\pi)"
          ]
        },
        {
          "text": "Divide by 2i. The negative real logarithm becomes a positive imaginary term because 1/i = −i.",
          "equations": [
            "-\\frac{\\ln5}{4i}=\\frac i4\\ln5"
          ]
        }
      ],
      "final": {
        "text": "The printed log(1/5) has the wrong sign. The principal value uses k = 0, and all solutions are",
        "equations": [
          "z=\\tfrac12\\arctan2+\\tfrac i4\\ln5+k\\pi,\\quad k\\in\\mathbb Z"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q2-b-i",
    "paper": "KT 2025",
    "ref": "Q2(B)(i)",
    "number": 10,
    "marks": 10,
    "topic": "Matrix theory",
    "title": "Prove that A = [[1,−6,−4],[0,4,−2],[0,−6,−3]] is diagonalizable; find the diagonal matrix and transforming matrix.",
    "solution": {
      "steps": [
        {
          "text": "Expand det(tI − A) along the first column, retaining the printed −2 in row two.",
          "equations": [
            "p(t)=(t-1)\\big[(t-4)(t+3)-12\\big]",
            "=(t-1)(t^2-t-24)"
          ]
        },
        {
          "text": "Solve for the roots. Three distinct real eigenvalues guarantee three independent eigenvectors.",
          "equations": [
            "\\lambda_1=1,\\quad a=\\frac{1+\\sqrt{97}}2,\\quad b=\\frac{1-\\sqrt{97}}2"
          ]
        },
        {
          "text": "The first column of A is the first coordinate vector. For either other eigenvalue μ, write the first two equations of Av = μv.",
          "equations": [
            "v_1=(1,0,0)^T",
            "(1-\\mu)x=6y+4z,\\qquad(4-\\mu)y=2z"
          ]
        },
        {
          "text": "Set y = 2 and z = 4 − μ. The third equation holds because μ² − μ − 24 = 0.",
          "equations": [
            "x=g(\\mu)=\\frac{28-4\\mu}{1-\\mu}",
            "-6y-(3+\\mu)z=\\mu^2-\\mu-24=0"
          ]
        },
        {
          "text": "Place the three vectors in the same order as their eigenvalues. Then AP = PD, and P is invertible by independence.",
          "equations": []
        }
      ],
      "final": {
        "text": "One transforming matrix and its diagonal form are",
        "equations": [
          "P=\\begin{pmatrix}1&g(a)&g(b)\\\\0&2&2\\\\0&4-a&4-b\\end{pmatrix}",
          "P^{-1}AP=D=\\operatorname{diag}(1,a,b)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q2-b-ii",
    "paper": "KT 2025",
    "ref": "Q2(B)(ii)",
    "number": 11,
    "marks": 10,
    "topic": "Homogeneous functions",
    "title": "If u = (x²+y²)/(xy) − sin⁻¹√(x²+y²), find x u_x + y u_y and x²u_xx + 2xy u_xy + y²u_yy.",
    "solution": {
      "steps": [
        {
          "text": "Use the Euler operator and split u into a degree-zero ratio and an inverse sine.",
          "equations": [
            "E=x\\partial_x+y\\partial_y,\\quad r=\\sqrt{x^2+y^2}",
            "u=f-\\arcsin r,\\quad f=\\frac{x^2+y^2}{xy}"
          ]
        },
        {
          "text": "Scaling x and y by the same positive factor leaves f unchanged and scales r by that factor.",
          "equations": [
            "Ef=0,\\qquad Er=r"
          ]
        },
        {
          "text": "Apply the chain rule for the first expression.",
          "equations": [
            "Eu=-\\frac{Er}{\\sqrt{1-r^2}}=-\\frac{r}{\\sqrt{1-r^2}}"
          ]
        },
        {
          "text": "Differentiate again. Applying E to a function of r means multiplying its ordinary derivative by r.",
          "equations": [
            "E^2u=-r\\frac{d}{dr}\\left(\\frac r{\\sqrt{1-r^2}}\\right)=-\\frac r{(1-r^2)^{3/2}}"
          ]
        },
        {
          "text": "By the product rule, the required second-order expression is E²u − Eu. Subtract over a common denominator.",
          "equations": [
            "E^2u-Eu=\\frac{-r+r(1-r^2)}{(1-r^2)^{3/2}}"
          ]
        }
      ],
      "final": {
        "text": "For xy ≠ 0 and r < 1, the two answers are",
        "equations": [
          "xu_x+yu_y=-\\frac r{\\sqrt{1-r^2}}",
          "x^2u_{xx}+2xyu_{xy}+y^2u_{yy}=-\\frac{r^3}{(1-r^2)^{3/2}}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q3-i-1",
    "paper": "KT 2025",
    "ref": "Q3(i) · Part 1",
    "number": 12,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Find the rank of A = [[1,0,−1],[1,2,1],[2,2,3]].",
    "solution": {
      "steps": [
        {
          "text": "Use the first row as the pivot row. Subtract it from the second row and twice it from the third.",
          "equations": [
            "R_2\\gets R_2-R_1,\\quad R_3\\gets R_3-2R_1",
            "\\begin{pmatrix}1&0&-1\\\\0&2&2\\\\0&2&5\\end{pmatrix}"
          ]
        },
        {
          "text": "Eliminate the second entry of the last row.",
          "equations": [
            "R_3\\gets R_3-R_2\\implies\\begin{pmatrix}1&0&-1\\\\0&2&2\\\\0&0&3\\end{pmatrix}"
          ]
        },
        {
          "text": "The pivots are 1, 2 and 3. Each row contains a pivot. The row replacements also preserve the determinant.",
          "equations": [
            "\\det A=1\\cdot2\\cdot3=6"
          ]
        }
      ],
      "final": {
        "text": "There are three independent rows.",
        "equations": [
          "\\operatorname{rank}(A)=3"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q3-i-2",
    "paper": "KT 2025",
    "ref": "Q3(i) · Part 2",
    "number": 13,
    "marks": 5,
    "topic": "Rank and systems of equations",
    "title": "Use three Gauss–Seidel iterations to solve 10x+y+z=12, 2x+10y+z=13, 2x+2y+10z=14.",
    "solution": {
      "steps": [
        {
          "text": "Rearrange each equation for its diagonal variable. Update x first, then use the newest available values for y and z.",
          "equations": [
            "x'=(12-y-z)/10",
            "y'=(13-2x'-z)/10,\\quad z'=(14-2x'-2y')/10"
          ]
        },
        {
          "text": "Start at (0,0,0). The first sweep gives",
          "equations": [
            "x_1=12/10=1.2",
            "y_1=(13-2.4)/10=1.06",
            "z_1=(14-2.4-2.12)/10=0.948"
          ]
        },
        {
          "text": "Use the first sweep in the next one.",
          "equations": [
            "x_2=(12-1.06-0.948)/10=0.9992",
            "y_2=(13-1.9984-0.948)/10=1.00536",
            "z_2=(14-1.9984-2.01072)/10=0.999088"
          ]
        },
        {
          "text": "For the third sweep, retain all intermediate digits.",
          "equations": [
            "x_3=(12-1.00536-0.999088)/10=0.9995552",
            "y_3=(13-1.9991104-0.999088)/10=1.00018016",
            "z_3=(14-1.9991104-2.00036032)/10=1.000052928"
          ]
        }
      ],
      "final": {
        "text": "After three iterations the approximation is",
        "equations": [
          "(x_3,y_3,z_3)\\approx(0.99956,1.00018,1.00005)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q3-ii",
    "paper": "KT 2025",
    "ref": "Q3(ii)",
    "number": 14,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "Are X₁=[1 3 4 2], X₂=[3 −5 2 6], X₃=[2 −1 3 4] linearly dependent? If so, express X₁ in terms of the others.",
    "solution": {
      "steps": [
        {
          "text": "To test whether the first vector is redundant, introduce two coefficients.",
          "equations": [
            "X_1=aX_2+bX_3"
          ]
        },
        {
          "text": "Equate the first two components. Multiply the second equation by two and add the first to eliminate b.",
          "equations": [
            "3a+2b=1,\\qquad -5a-b=3",
            "-7a=7\\implies a=-1,\\quad b=2"
          ]
        },
        {
          "text": "Verify the remaining two coordinates using these same coefficients.",
          "equations": [
            "2a+3b=-2+6=4,\\quad6a+4b=-6+8=2"
          ]
        }
      ],
      "final": {
        "text": "All four coordinates agree. The relation is nontrivial, so the vectors are linearly dependent.",
        "equations": [
          "X_1=-X_2+2X_3,\\qquad X_1+X_2-2X_3=0"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q3-iii",
    "paper": "KT 2025",
    "ref": "Q3(iii)",
    "number": 15,
    "marks": 10,
    "topic": "Matrix theory",
    "title": "Find the eigenvalues and eigenvectors of A = [[8,−8,−2],[4,−3,−2],[3,−4,1]].",
    "solution": {
      "steps": [
        {
          "text": "Compute the characteristic polynomial from the trace, principal minors and determinant.",
          "equations": [
            "\\operatorname{tr}A=8-3+1=6,\\quad S=8+14-11=11",
            "\\det A=8(-11)+8(10)-2(-7)=6",
            "p(t)=t^3-6t^2+11t-6=(t-1)(t-2)(t-3)"
          ]
        },
        {
          "text": "For λ = 1, the last row gives 3x = 4y. Substitution in row two gives z = 2y/3. Choose y = 3.",
          "equations": [
            "3x-4y=0,\\quad4x-4y-2z=0",
            "v_1=(4,3,2)^T"
          ]
        },
        {
          "text": "For λ = 2, the first and last rows give 3x − 4y = z. Substitute in the middle row.",
          "equations": [
            "4x-5y-2(3x-4y)=0\\implies 2x=3y",
            "y=2\\implies x=3,\\quad z=1"
          ]
        },
        {
          "text": "For λ = 3, subtract the last row from the first to obtain x = 2y. Then use the last row to get z = y.",
          "equations": [
            "5x-8y-2z=0,\\quad3x-4y-2z=0",
            "y=1\\implies x=2,\\quad z=1"
          ]
        }
      ],
      "final": {
        "text": "Each eigenspace consists of multiples of the indicated vector. Use a nonzero multiple for an eigenvector.",
        "equations": [
          "\\lambda=1:\\ (4,3,2)^T",
          "\\lambda=2:\\ (3,2,1)^T",
          "\\lambda=3:\\ (2,1,1)^T"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q4-i",
    "paper": "KT 2025",
    "ref": "Q4(i)",
    "number": 16,
    "marks": 10,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If x + iy = c cot(u + iv), show x/sin 2u = −y/sinh 2v = c/(cosh 2v − cos 2u).",
    "solution": {
      "steps": [
        {
          "text": "Use the complex-angle formulas and write cotangent as cosine divided by sine.",
          "equations": [
            "\\sin(u+iv)=\\sin u\\cosh v+i\\cos u\\sinh v",
            "\\cos(u+iv)=\\cos u\\cosh v-i\\sin u\\sinh v"
          ]
        },
        {
          "text": "Multiply numerator and denominator by the conjugate of the sine. Simplify the denominator with cosh²v − sinh²v = 1.",
          "equations": [
            "D=\\sin^2u\\cosh^2v+\\cos^2u\\sinh^2v",
            "=\\sin^2u+\\sinh^2v=\\frac{\\cosh2v-\\cos2u}{2}"
          ]
        },
        {
          "text": "Expand the numerator. The real part contains the difference of the squared hyperbolic functions. The imaginary part contains the sum of the squared circular functions.",
          "equations": [
            "N=\\sin u\\cos u-i\\sinh v\\cosh v",
            "=\\tfrac12(\\sin2u-i\\sinh2v)"
          ]
        },
        {
          "text": "For real c, compare real and imaginary parts of cN/D.",
          "equations": [
            "x=\\frac{c\\sin2u}{\\cosh2v-\\cos2u},\\quad y=\\frac{-c\\sinh2v}{\\cosh2v-\\cos2u}"
          ]
        }
      ],
      "final": {
        "text": "Where the quotients are defined,",
        "equations": [
          "\\frac{x}{\\sin2u}=-\\frac{y}{\\sinh2v}=\\frac{c}{\\cosh2v-\\cos2u}"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q4-ii",
    "paper": "KT 2025",
    "ref": "Q4(ii)",
    "number": 17,
    "marks": 10,
    "topic": "Rank and systems of equations",
    "title": "For which λ is x+2y+z=3, x+y+z=λ, 3x+y+3z=λ² consistent? Solve.",
    "solution": {
      "steps": [
        {
          "text": "The coefficients of x and z are identical in every equation. Replace x + z by s.",
          "equations": [
            "s+2y=3,\\quad s+y=\\lambda,\\quad3s+y=\\lambda^2"
          ]
        },
        {
          "text": "Subtract the second equation from the first. Substitute y back into the second.",
          "equations": [
            "y=3-\\lambda,\\quad s=\\lambda-y=2\\lambda-3"
          ]
        },
        {
          "text": "Consistency requires these values to satisfy the third equation.",
          "equations": [
            "3(2\\lambda-3)+3-\\lambda=\\lambda^2",
            "\\lambda^2-5\\lambda+6=(\\lambda-2)(\\lambda-3)=0"
          ]
        },
        {
          "text": "For λ = 2, obtain s = 1 and y = 1. For λ = 3, obtain s = 3 and y = 0. Since only x + z is fixed, take z = t.",
          "equations": []
        }
      ],
      "final": {
        "text": "Each consistent case has infinitely many solutions. All other values are inconsistent.",
        "equations": [
          "\\lambda=2:\\ (x,y,z)=(1-t,1,t)",
          "\\lambda=3:\\ (x,y,z)=(3-t,0,t),\\quad t\\in\\mathbb R"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q4-iii",
    "paper": "KT 2025",
    "ref": "Q4(iii)",
    "number": 18,
    "marks": 10,
    "topic": "Partial differentiation",
    "title": "Divide 24 into three parts so that (first) × (second)² × (third)³ is maximum.",
    "solution": {
      "steps": [
        {
          "text": "Let the three nonnegative parts be x, y and z. The target vanishes on the boundary, so a positive maximum occurs inside.",
          "equations": [
            "x+y+z=24,\\quad P=xy^2z^3"
          ]
        },
        {
          "text": "Maximize the logarithm, which is increasing for positive inputs. Use a multiplier μ for the sum constraint.",
          "equations": [
            "L=\\ln x+2\\ln y+3\\ln z-\\mu(x+y+z-24)"
          ]
        },
        {
          "text": "Set the three partial derivatives to zero.",
          "equations": [
            "\\frac1x=\\frac2y=\\frac3z=\\mu\\implies y=2x,\\quad z=3x"
          ]
        },
        {
          "text": "Substitute into the constraint. The logarithm of the product is strictly concave, so this critical point is the unique maximum.",
          "equations": [
            "x+2x+3x=24\\implies x=4"
          ]
        }
      ],
      "final": {
        "text": "The parts, in order, and the maximum product are",
        "equations": [
          "(x,y,z)=(4,8,12),\\qquad P_{\\max}=4\\cdot8^2\\cdot12^3=442368"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-i",
    "paper": "KT 2025",
    "ref": "Q5(i)",
    "number": 19,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If u = x²y + y²z + z²x, prove u_xx + u_yy + u_zz = 2(x+y+z).",
    "solution": {
      "steps": [
        {
          "text": "Differentiate with respect to x twice, keeping y and z fixed. Only x²y survives both derivatives.",
          "equations": [
            "u_x=2xy+z^2,\\qquad u_{xx}=2y"
          ]
        },
        {
          "text": "For the y derivatives, the term x²y contributes a constant after the first differentiation.",
          "equations": [
            "u_y=x^2+2yz,\\qquad u_{yy}=2z"
          ]
        },
        {
          "text": "For the z derivatives, the term z²x contributes 2x after two differentiations.",
          "equations": [
            "u_z=y^2+2zx,\\qquad u_{zz}=2x"
          ]
        }
      ],
      "final": {
        "text": "Add the three pure second derivatives.",
        "equations": [
          "u_{xx}+u_{yy}+u_{zz}=2y+2z+2x=2(x+y+z)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-ii",
    "paper": "KT 2025",
    "ref": "Q5(ii)",
    "number": 20,
    "marks": 5,
    "topic": "Complex numbers and hyperbolic functions",
    "title": "If u = log tan(π/4 + θ/2), prove (i) cosh u = sec θ, (ii) sinh u = tan θ.",
    "solution": {
      "steps": [
        {
          "text": "Call the angle A. Exponentiate the logarithm to get both exponential terms used in the hyperbolic functions.",
          "equations": [
            "A=\\frac\\pi4+\\frac\\theta2,\\quad e^u=\\tan A,\\quad e^{-u}=\\cot A"
          ]
        },
        {
          "text": "Use the sum of exponentials and a common denominator.",
          "equations": [
            "\\cosh u=\\frac{\\tan A+\\cot A}{2}=\\frac{\\sin^2A+\\cos^2A}{2\\sin A\\cos A}=\\frac1{\\sin2A}"
          ]
        },
        {
          "text": "Use their difference in the same way.",
          "equations": [
            "\\sinh u=\\frac{\\tan A-\\cot A}{2}=\\frac{\\sin^2A-\\cos^2A}{2\\sin A\\cos A}=-\\frac{\\cos2A}{\\sin2A}"
          ]
        },
        {
          "text": "Substitute 2A = π/2 + θ.",
          "equations": [
            "\\sin2A=\\cos\\theta,\\qquad\\cos2A=-\\sin\\theta"
          ]
        }
      ],
      "final": {
        "text": "The two identities follow.",
        "equations": [
          "\\cosh u=\\sec\\theta,\\qquad\\sinh u=\\tan\\theta"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-iii",
    "paper": "KT 2025",
    "ref": "Q5(iii)",
    "number": 21,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = log(x²+2y²), find x u_x + y u_y.",
    "solution": {
      "steps": [
        {
          "text": "Use a scaling parameter t > 0. Scaling both variables multiplies the quadratic inside the logarithm by t².",
          "equations": [
            "u(tx,ty)=\\ln(t^2(x^2+2y^2))"
          ]
        },
        {
          "text": "Split the logarithm into a sum and differentiate with respect to t.",
          "equations": [
            "u(tx,ty)=2\\ln t+u(x,y)",
            "\\frac{d}{dt}u(tx,ty)=\\frac2t"
          ]
        },
        {
          "text": "Differentiate the same left side by the chain rule and set t = 1.",
          "equations": [
            "xu_x(tx,ty)+yu_y(tx,ty)=\\frac2t"
          ]
        }
      ],
      "final": {
        "text": "At every point other than the origin,",
        "equations": [
          "xu_x+yu_y=2"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-iv",
    "paper": "KT 2025",
    "ref": "Q5(iv)",
    "number": 22,
    "marks": 5,
    "topic": "Partial differentiation",
    "title": "If x=u+v, y=u²+v², find ∂(x,y)/∂(u,v).",
    "solution": {
      "steps": [
        {
          "text": "Write the Jacobian with the derivative of x in the first row and of y in the second. Use the column order u, v.",
          "equations": [
            "\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}x_u&x_v\\\\y_u&y_v\\end{vmatrix}"
          ]
        },
        {
          "text": "Differentiate the linear expression and the sum of squares separately.",
          "equations": [
            "x=u+v\\implies x_u=x_v=1",
            "y=u^2+v^2\\implies y_u=2u,\\quad y_v=2v"
          ]
        },
        {
          "text": "Multiply the main diagonal entries and subtract the product of the other diagonal.",
          "equations": [
            "\\begin{vmatrix}1&1\\\\2u&2v\\end{vmatrix}=1(2v)-1(2u)"
          ]
        }
      ],
      "final": {
        "text": "The Jacobian is",
        "equations": [
          "\\frac{\\partial(x,y)}{\\partial(u,v)}=2(v-u)"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-v",
    "paper": "KT 2025",
    "ref": "Q5(v)",
    "number": 23,
    "marks": 5,
    "topic": "Matrix theory",
    "title": "Find the eigenvalues of A² + 2A − I for A = [[−9,4,4],[−8,3,4],[−16,8,7]].",
    "solution": {
      "steps": [
        {
          "text": "Begin with the eigenvalues of A. Calculate the trace and sum of the principal minors.",
          "equations": [
            "\\operatorname{tr}A=-9+3+7=1",
            "S=(-27+32)+(-63+64)+(21-32)=-5"
          ]
        },
        {
          "text": "Expand the determinant along row one and form the characteristic polynomial.",
          "equations": [
            "\\det A=-9(-11)-4(8)+4(-16)=3",
            "p(t)=t^3-t^2-5t-3=(t+1)^2(t-3)"
          ]
        },
        {
          "text": "Thus −1 is a double eigenvalue and 3 is simple. For an eigenvector v, applying the polynomial to A applies the same polynomial to its eigenvalue.",
          "equations": [
            "Av=\\lambda v\\implies(A^2+2A-I)v=(\\lambda^2+2\\lambda-1)v"
          ]
        },
        {
          "text": "Substitute both eigenvalues, counting multiplicities.",
          "equations": [
            "f(-1)=1-2-1=-2,\\qquad f(3)=9+6-1=14"
          ]
        }
      ],
      "final": {
        "text": "The eigenvalues of the requested matrix are",
        "equations": [
          "-2,\\quad-2,\\quad14"
        ]
      }
    }
  },
  {
    "id": "am1-kt-q5-vi",
    "paper": "KT 2025",
    "ref": "Q5(vi)",
    "number": 24,
    "marks": 5,
    "topic": "Homogeneous functions",
    "title": "If u = cos⁻¹((x²y − y²x)/(3x³)), find x²u_xx + 2xy u_xy + y²u_yy.",
    "solution": {
      "steps": [
        {
          "text": "Divide numerator and denominator of the inverse cosine argument by x³. The resulting function depends only on y/x.",
          "equations": [
            "t=y/x,\\qquad u=\\arccos\\left(\\frac{t-t^2}{3}\\right)"
          ]
        },
        {
          "text": "Scaling both coordinates by a positive constant leaves t and u unchanged. Hence u is homogeneous of degree zero. Euler’s theorem gives",
          "equations": [
            "xu_x+yu_y=0"
          ]
        },
        {
          "text": "Differentiate that identity once in x and once in y. The product rule supplies the first derivative terms.",
          "equations": [
            "u_x+xu_{xx}+yu_{xy}=0",
            "u_y+xu_{xy}+yu_{yy}=0"
          ]
        },
        {
          "text": "Multiply the first equation by x, the second by y, and add. Substitute the Euler identity again.",
          "equations": [
            "x^2u_{xx}+2xyu_{xy}+y^2u_{yy}=-(xu_x+yu_y)"
          ]
        }
      ],
      "final": {
        "text": "Where the derivatives exist, the requested value is",
        "equations": [
          "x^2u_{xx}+2xyu_{xy}+y^2u_{yy}=0"
        ]
      }
    }
  }
];
