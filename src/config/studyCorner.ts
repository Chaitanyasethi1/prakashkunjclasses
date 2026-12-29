export type QuizClassKey = "vi-viii" | "ix-x" | "xi-xii";

export type QuizQuestion = {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type FormulaItem = {
  title: string;
  formula: string;
  note: string;
};

export type FormulaSection = {
  id: string;
  subject: "Maths" | "Science";
  level: string;
  topic: string;
  items: FormulaItem[];
};

export const STUDY_QUIZZES: Record<QuizClassKey, { label: string; subtitle: string; questions: QuizQuestion[] }> = {
  "vi-viii": {
    label: "Class VI – VIII",
    subtitle: "Maths & Science foundations",
    questions: [
      {
        id: "q68-1",
        subject: "Maths",
        question: "What is the value of (−7) + 12 − (−3)?",
        options: ["2", "8", "18", "−22"],
        correctIndex: 1,
        explanation: "Subtracting −3 means adding 3. So (−7) + 12 + 3 = 5 + 3 = 8.",
      },
      {
        id: "q68-2",
        subject: "Science",
        question: "Which part of a plant primarily absorbs water and minerals from the soil?",
        options: ["Leaf", "Stem", "Root hairs", "Flower"],
        correctIndex: 2,
        explanation: "Root hairs greatly increase the surface area of roots to absorb water and dissolved minerals from the soil.",
      },
      {
        id: "q68-3",
        subject: "Maths",
        question: "A rectangle has length 14 cm and breadth 9 cm. What is its perimeter?",
        options: ["23 cm", "46 cm", "126 cm", "63 cm"],
        correctIndex: 1,
        explanation: "Perimeter of a rectangle = 2 × (length + breadth) = 2 × (14 + 9) = 2 × 23 = 46 cm.",
      },
      {
        id: "q68-4",
        subject: "Science",
        question: "Which type of heat transfer takes place without any material medium?",
        options: ["Conduction", "Convection", "Radiation", "Evaporation"],
        correctIndex: 2,
        explanation: "Radiation transfers heat via electromagnetic waves and does not require a medium — that is how sunlight reaches Earth.",
      },
      {
        id: "q68-5",
        subject: "Maths",
        question: "Which of the following numbers is a prime number?",
        options: ["21", "27", "29", "33"],
        correctIndex: 2,
        explanation: "29 has exactly two positive factors (1 and 29). 21 = 3×7, 27 = 3×9, and 33 = 3×11.",
      },
    ],
  },
  "ix-x": {
    label: "Class IX – X",
    subtitle: "Maths & Science board concepts",
    questions: [
      {
        id: "q910-1",
        subject: "Maths",
        question: "If the discriminant D = b² − 4ac of a quadratic equation is equal to 0, the roots are:",
        options: [
          "Two distinct real roots",
          "Two equal real roots",
          "No real roots",
          "Always positive integers",
        ],
        correctIndex: 1,
        explanation: "When D = 0, the quadratic formula x = (−b ± √D)/(2a) gives x = −b/(2a), so both real roots are equal.",
      },
      {
        id: "q910-2",
        subject: "Science",
        question: "Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?",
        options: ["9 Ω", "4.5 Ω", "2 Ω", "1.5 Ω"],
        correctIndex: 2,
        explanation: "In parallel, 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2. Therefore R = 2 Ω.",
      },
      {
        id: "q910-3",
        subject: "Maths",
        question: "What is the exact value of sin²30° + cos²30°?",
        options: ["1/2", "√3/2", "1", "2"],
        correctIndex: 2,
        explanation: "By the Pythagorean identity sin²θ + cos²θ = 1 for every angle θ. Check: (1/2)² + (√3/2)² = 1/4 + 3/4 = 1.",
      },
      {
        id: "q910-4",
        subject: "Science",
        question: "A solution turns red litmus paper blue. What is its likely pH value?",
        options: ["2", "5", "7", "10"],
        correctIndex: 3,
        explanation: "Basic (alkaline) solutions turn red litmus blue and have a pH greater than 7. Among the options, only 10 is basic.",
      },
      {
        id: "q910-5",
        subject: "Maths",
        question: "In an Arithmetic Progression 5, 9, 13, 17, …, what is the 10th term?",
        options: ["37", "41", "45", "49"],
        correctIndex: 1,
        explanation: "Here a = 5 and common difference d = 4. Using aₙ = a + (n − 1)d: a₁₀ = 5 + 9×4 = 5 + 36 = 41.",
      },
    ],
  },
  "xi-xii": {
    label: "Class XI – XII",
    subtitle: "Maths, Physics & Accountancy",
    questions: [
      {
        id: "q1112-1",
        subject: "Maths",
        question: "What is the derivative of f(x) = 3x⁴ − 5x + 7 with respect to x?",
        options: ["12x³ − 5", "12x³ − 5x", "3x³ − 5", "12x⁴ − 5"],
        correctIndex: 0,
        explanation: "Using d/dx(xⁿ) = n·xⁿ⁻¹ and d/dx(constant) = 0: d/dx(3x⁴ − 5x + 7) = 12x³ − 5.",
      },
      {
        id: "q1112-2",
        subject: "Physics",
        question: "A body of mass 2 kg moves with a velocity of 3 m/s. What is its kinetic energy?",
        options: ["3 J", "6 J", "9 J", "18 J"],
        correctIndex: 2,
        explanation: "Kinetic energy K = ½mv² = ½ × 2 × 3² = 1 × 9 = 9 joules.",
      },
      {
        id: "q1112-3",
        subject: "Accountancy",
        question: "According to the fundamental accounting equation, Assets are equal to:",
        options: [
          "Liabilities − Capital",
          "Liabilities + Capital",
          "Capital − Liabilities",
          "Revenue + Expenses",
        ],
        correctIndex: 1,
        explanation: "Every resource (Asset) owned by a business is funded either by outsiders (Liabilities) or owners (Capital): Assets = Liabilities + Capital.",
      },
      {
        id: "q1112-4",
        subject: "Maths",
        question: "If A is a 2×2 matrix with det(A) = 5, what is the value of det(3A)?",
        options: ["15", "30", "45", "135"],
        correctIndex: 2,
        explanation: "For an n×n matrix, det(kA) = kⁿ·det(A). Here n = 2 and k = 3, so det(3A) = 3² × 5 = 9 × 5 = 45.",
      },
      {
        id: "q1112-5",
        subject: "Accountancy",
        question: "Current Ratio is calculated as:",
        options: [
          "Current Liabilities / Current Assets",
          "Current Assets / Current Liabilities",
          "Total Debt / Shareholders’ Equity",
          "Gross Profit / Net Revenue",
        ],
        correctIndex: 1,
        explanation: "Current Ratio measures short-term liquidity and equals Current Assets divided by Current Liabilities.",
      },
    ],
  },
};

export const FORMULA_SHEETS: FormulaSection[] = [
  {
    id: "maths-algebra",
    subject: "Maths",
    level: "Class VIII – X",
    topic: "Algebraic Identities & Quadratics",
    items: [
      { title: "Square of a sum", formula: "(a + b)² = a² + 2ab + b²", note: "Useful for expansion & factorisation" },
      { title: "Square of a difference", formula: "(a − b)² = a² − 2ab + b²", note: "Keep middle term negative" },
      { title: "Difference of squares", formula: "a² − b² = (a − b)(a + b)", note: "Fast mental & board calculation" },
      { title: "Quadratic formula", formula: "x = (−b ± √(b² − 4ac)) / (2a)", note: "For ax² + bx + c = 0, a ≠ 0" },
      { title: "Discriminant rule", formula: "D = b² − 4ac", note: "D > 0 real & distinct · D = 0 equal · D < 0 no real roots" },
    ],
  },
  {
    id: "maths-ap-coord",
    subject: "Maths",
    level: "Class IX – X",
    topic: "AP, Coordinate Geometry & Trigonometry",
    items: [
      { title: "nth term of an AP", formula: "aₙ = a + (n − 1)d", note: "a = first term, d = common difference" },
      { title: "Sum of first n terms", formula: "Sₙ = (n/2)[2a + (n − 1)d]", note: "Also Sₙ = (n/2)(a + l) when last term l is known" },
      { title: "Distance formula", formula: "d = √((x₂ − x₁)² + (y₂ − y₁)²)", note: "Distance between (x₁, y₁) and (x₂, y₂)" },
      { title: "Section formula (internal)", formula: "((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))", note: "Ratio m₁ : m₂" },
      { title: "Pythagorean identity", formula: "sin²θ + cos²θ = 1", note: "Also 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ" },
    ],
  },
  {
    id: "maths-mensuration",
    subject: "Maths",
    level: "Class IX – X",
    topic: "Mensuration (Surface Areas & Volumes)",
    items: [
      { title: "Curved surface area of cylinder", formula: "CSA = 2πrh", note: "TSA = 2πr(r + h) · Volume = πr²h" },
      { title: "Cone slant height & CSA", formula: "l = √(r² + h²),  CSA = πrl", note: "Volume = (1/3)πr²h" },
      { title: "Sphere surface area & volume", formula: "SA = 4πr²,  V = (4/3)πr³", note: "Hemisphere: CSA = 2πr², TSA = 3πr², V = (2/3)πr³" },
      { title: "Heron’s formula (triangle)", formula: "Area = √(s(s − a)(s − b)(s − c))", note: "Semi-perimeter s = (a + b + c)/2" },
    ],
  },
  {
    id: "maths-calculus",
    subject: "Maths",
    level: "Class XI – XII",
    topic: "Core Calculus Quick Reference",
    items: [
      { title: "Power rule (derivative)", formula: "d/dx (xⁿ) = n·xⁿ⁻¹", note: "For any real constant n" },
      { title: "Product rule", formula: "d/dx (u·v) = u(dv/dx) + v(du/dx)", note: "Keep signs carefully" },
      { title: "Power rule (integral)", formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C", note: "Valid for n ≠ −1; for n = −1, ln|x| + C" },
      { title: "Fundamental theorem", formula: "∫ₐᵇ f(x) dx = F(b) − F(a)", note: "Where F′(x) = f(x)" },
    ],
  },
  {
    id: "science-motion-force",
    subject: "Science",
    level: "Class IX – XI",
    topic: "Motion, Force & Energy",
    items: [
      { title: "First equation of motion", formula: "v = u + at", note: "Uniform acceleration a" },
      { title: "Second equation of motion", formula: "s = ut + ½at²", note: "Displacement in time t" },
      { title: "Third equation of motion", formula: "v² − u² = 2as", note: "Time-independent relation" },
      { title: "Newton’s second law", formula: "F = ma", note: "SI unit: Newton (N = kg·m/s²)" },
      { title: "Work & Kinetic Energy", formula: "W = F·s·cosθ,  KE = ½mv²", note: "Gravitational PE = mgh · SI unit: Joule (J)" },
    ],
  },
  {
    id: "science-electricity-optics",
    subject: "Science",
    level: "Class X – XII",
    topic: "Electricity & Optics",
    items: [
      { title: "Ohm’s Law", formula: "V = I·R", note: "Voltage (V) = Current (A) × Resistance (Ω)" },
      { title: "Electric Power", formula: "P = V·I = I²R = V²/R", note: "SI unit: Watt (W)" },
      { title: "Joule’s law of heating", formula: "H = I²Rt", note: "Heat energy in joules" },
      { title: "Mirror formula", formula: "1/f = 1/v + 1/u", note: "Follow Cartesian sign convention" },
      { title: "Lens formula", formula: "1/f = 1/v − 1/u", note: "Power P = 1/f (f in metres), unit: Dioptre (D)" },
    ],
  },
  {
    id: "science-chemistry",
    subject: "Science",
    level: "Class IX – XII",
    topic: "Chemistry Fundamentals",
    items: [
      { title: "Number of moles", formula: "n = m / M", note: "Given mass (g) divided by molar mass (g/mol)" },
      { title: "Molarity", formula: "M = n / V(L)", note: "Moles of solute per litre of solution" },
      { title: "Ideal gas equation", formula: "PV = nRT", note: "R = 8.314 J/(mol·K) or 0.0821 L·atm/(mol·K)" },
      { title: "pH relation", formula: "pH = −log₁₀[H⁺]", note: "At 25°C: pH < 7 acidic, = 7 neutral, > 7 basic" },
    ],
  },
];

export type PlannerSlot = {
  id: string;
  time: string;
  task: string;
  subject: string;
};

export const DEFAULT_PLANNER_SLOTS: PlannerSlot[] = [
  { id: "p1", time: "06:30 – 07:15", task: "Formula & theory revision", subject: "Maths" },
  { id: "p2", time: "16:30 – 17:30", task: "School homework & neat notes", subject: "Core" },
  { id: "p3", time: "17:45 – 18:45", task: "Practice numericals / exercises", subject: "Science" },
  { id: "p4", time: "19:30 – 20:15", task: "Doubts review & mistake log", subject: "Self-Check" },
  { id: "p5", time: "20:30 – 21:00", task: "Light reading / recap for tomorrow", subject: "Revision" },
];
