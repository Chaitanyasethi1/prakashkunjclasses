export type CourseSlug = "class-6-8" | "class-9-10" | "class-11-12";

export type SyllabusSubjectGroup = {
  classLabel: string;
  subjectName: string;
  bookTitle?: string;
  sourceLabel: string;
  sourceUrl: string;
  note?: string;
  chapters: string[];
};

export type CourseFaq = {
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
};

export type CourseConfig = {
  slug: CourseSlug;
  badgeEn: string;
  badgeHi: string;
  titleEn: string;
  titleHi: string;
  shortTitleEn: string;
  shortTitleHi: string;
  subjectsEn: string[];
  subjectsHi: string[];
  summaryEn: string;
  summaryHi: string;
  heroSubtitleEn: string;
  heroSubtitleHi: string;
  accent: "sky" | "sun" | "navy";
  approachEn: { title: string; body: string }[];
  approachHi: { title: string; body: string }[];
  syllabusNoteEn: string;
  syllabusNoteHi: string;
  syllabusSources: { label: string; url: string }[];
  syllabusGroups: SyllabusSubjectGroup[];
  faqs: CourseFaq[];
  seo: {
    title: string;
    description: string;
  };
};

export const NCERT_TEXTBOOK_URL = "https://ncert.nic.in/textbook.php";
export const CBSE_CURRICULUM_URL = "https://cbseacademic.nic.in/curriculum_2026.html";

export const COURSES: CourseConfig[] = [
  {
    slug: "class-6-8",
    badgeEn: "Middle Stage",
    badgeHi: "मिडिल स्टेज",
    titleEn: "Class VI – VIII",
    titleHi: "कक्षा 6 – 8",
    shortTitleEn: "VI–VIII · All Subjects",
    shortTitleHi: "6–8 · सभी विषय",
    subjectsEn: ["All Subjects", "Maths", "Science", "English", "Social Science", "Hindi"],
    subjectsHi: ["सभी विषय", "गणित", "विज्ञान", "अंग्रेज़ी", "सामाजिक विज्ञान", "हिन्दी"],
    summaryEn:
      "Calm, structured all-subject guidance that builds curiosity, reading clarity, and steady daily study habits before high school.",
    summaryHi:
      "हाई स्कूल से पहले जिज्ञासा, पढ़ने की समझ और नियमित अभ्यास की मज़बूत आदत बनाने के लिए सभी विषयों में सरल मार्गदर्शन।",
    heroSubtitleEn:
      "Complete all-subject foundation tuition in Avantika, Rohini Sector-1 — aligned with NCERT middle-stage textbooks and available at the centre or as home tuition.",
    heroSubtitleHi:
      "अवंतिका, रोहिणी सेक्टर-1 में NCERT मिडिल-स्टेज पुस्तकों पर आधारित सभी विषयों की नींव मजबूत करने वाली कोचिंग — सेंटर पर या होम ट्यूशन में।",
    accent: "sky",
    approachEn: [
      {
        title: "Concept clarity before rote notes",
        body: "Each chapter starts with everyday examples so students understand the why behind definitions and rules.",
      },
      {
        title: "Balanced attention across subjects",
        body: "Steady coverage of Maths, Science, languages, and Social Science keeps school homework and unit tests on track.",
      },
      {
        title: "Writing & presentation habits",
        body: "Practice in neat step-by-step maths solutions and structured short answers helps build confidence early.",
      },
      {
        title: "Regular doubt check-ins",
        body: "Students are encouraged to pause and ask questions immediately rather than carrying confusion into exams.",
      },
    ],
    approachHi: [
      {
        title: "रटने से पहले अवधारणा की समझ",
        body: "हर अध्याय रोज़मर्रा के उदाहरणों से शुरू होता है ताकि छात्र नियमों के पीछे का कारण समझ सकें।",
      },
      {
        title: "सभी विषयों में संतुलित ध्यान",
        body: "गणित, विज्ञान, भाषाओं और सामाजिक विज्ञान का नियमित अभ्यास स्कूल होमवर्क और यूनिट टेस्ट में मदद करता है।",
      },
      {
        title: "साफ़ लिखावट और प्रस्तुति की आदत",
        body: "चरणबद्ध गणित हल और व्यवस्थित उत्तर लिखने का अभ्यास शुरू से आत्मविश्वास बढ़ाता है।",
      },
      {
        title: "नियमित शंका समाधान",
        body: "छात्र बिना झिझक सवाल पूछ सकते हैं ताकि कोई भी दुविधा परीक्षा तक न खिंचे।",
      },
    ],
    syllabusNoteEn:
      "NCERT has introduced NCF-SE 2023 aligned textbooks (such as Ganita Prakash for Maths and Curiosity for Science) across middle-stage classes. Because individual schools transition editions at different schedules, please share your child's school book list during enquiry. Representative NCERT chapters are shown below.",
    syllabusNoteHi:
      "NCERT ने मिडिल स्टेज कक्षाओं के लिए NCF-SE 2023 पर आधारित नई पुस्तकें (गणित के लिए Ganita Prakash और विज्ञान के लिए Curiosity) जारी की हैं। अलग-अलग स्कूल अपने क्रम से पुस्तकें अपनाते हैं, इसलिए पूछताछ के समय अपने स्कूल की पुस्तक सूची साझा करें। नीचे प्रमुख NCERT अध्याय दिए गए हैं।",
    syllabusSources: [
      { label: "Official NCERT Textbooks Portal (ncert.nic.in)", url: NCERT_TEXTBOOK_URL },
      { label: "CBSE Academic Curriculum Portal", url: CBSE_CURRICULUM_URL },
    ],
    syllabusGroups: [
      {
        classLabel: "Class VI",
        subjectName: "Mathematics",
        bookTitle: "Ganita Prakash",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Patterns in Mathematics",
          "Lines and Angles",
          "Number Play",
          "Data Handling and Presentation",
          "Prime Time",
          "Perimeter and Area",
          "Fractions",
          "Playing with Constructions",
          "Symmetry",
          "The Other Side of Zero",
        ],
      },
      {
        classLabel: "Class VI",
        subjectName: "Science",
        bookTitle: "Curiosity",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "The Wonderful World of Science",
          "Diversity in the Living World",
          "Mindful Eating: A Path to a Healthy Body",
          "Exploring Magnets",
          "Measurement of Length and Motion",
          "Materials Around Us",
          "Temperature and its Measurement",
          "A Journey through States of Water",
          "Methods of Separation in Everyday Life",
          "Living Creatures: Exploring their Characteristics",
          "Nature’s Treasures",
          "Beyond Earth",
        ],
      },
      {
        classLabel: "Class VII",
        subjectName: "Mathematics",
        bookTitle: "Ganita Prakash (Part I)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Part II chapters vary by school edition; confirm current textbook at enquiry.",
        chapters: [
          "Large Numbers",
          "Arithmetic Expressions",
          "A Peek Beyond the Point",
          "Expressions Using Letter-Numbers",
          "Parallel and Intersecting Lines",
          "Number Play",
          "A Tale of Three Intersecting Lines",
          "Working with Fractions",
        ],
      },
      {
        classLabel: "Class VII",
        subjectName: "Science",
        bookTitle: "Curiosity (Key Chapters)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Verify the full school-issued edition on ncert.nic.in.",
        chapters: [
          "The Ever-Evolving World of Science",
          "Exploring Substances: Acidic, Basic, and Neutral",
          "Electricity: Circuits and their Components",
          "The World of Metals and Non-metals",
          "Changes Around Us: Physical and Chemical",
          "Adolescence: A Stage of Growth and Change",
          "Heat Transfer in Nature",
        ],
      },
      {
        classLabel: "Class VIII",
        subjectName: "Mathematics",
        bookTitle: "Ganita Prakash (Part I)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Part II chapters vary by school edition; confirm current textbook at enquiry.",
        chapters: [
          "A Square and A Cube",
          "Power Play",
          "A Story of Numbers",
          "Quadrilateral",
          "Number Play",
          "We Distribute, Yet Things Multiply",
          "Proportional Reasoning-1",
        ],
      },
      {
        classLabel: "Class VIII",
        subjectName: "Science",
        bookTitle: "Curiosity (Key Chapters)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Verify the full 13-chapter school-issued edition on ncert.nic.in.",
        chapters: [
          "Exploring the Investigative World of Science",
          "The Invisible Living World: Beyond Our Naked Eye",
          "Health: The Ultimate Treasure",
          "Electricity: Magnetic and Heating Effects",
          "Exploring Forces",
          "Pressure, Winds, Storms, and Cyclones",
          "Our Home: Earth, a Unique Life Sustainer",
        ],
      },
    ],
    faqs: [
      {
        qEn: "Which subjects are covered for Class VI–VIII?",
        qHi: "कक्षा 6–8 में कौन से विषय पढ़ाए जाते हैं?",
        aEn: "All core school subjects are supported — including Mathematics, Science, English, Social Science, and Hindi. Share your child's school textbook list when enquiring.",
        aHi: "गणित, विज्ञान, अंग्रेज़ी, सामाजिक विज्ञान और हिन्दी सहित सभी मुख्य विषय पढ़ाए जाते हैं। पूछताछ के समय स्कूल की पुस्तक सूची साझा करें।",
      },
      {
        qEn: "Can we opt for home tuition instead of centre classes?",
        qHi: "क्या हम सेंटर के बजाय होम ट्यूशन चुन सकते हैं?",
        aEn: "Yes, home tuition is available. Contact Pankaj Kumar on WhatsApp (+91 8826539653) to discuss location and schedule availability in Rohini.",
        aHi: "जी हाँ, होम ट्यूशन उपलब्ध है। रोहिणी में क्षेत्र और समय की उपलब्धता जानने के लिए पंकज कुमार से व्हाट्सएप (+91 8826539653) पर बात करें।",
      },
      {
        qEn: "How do I know the batch timings and fee structure?",
        qHi: "बैच का समय और फीस कैसे जानें?",
        aEn: "Timings and fees depend on class, subjects, and study mode. Please call or WhatsApp +91 8826539653 for current details.",
        aHi: "समय और फीस कक्षा, विषय और पढ़ाई के माध्यम (सेंटर / होम ट्यूशन) पर निर्भर करती है। ताज़ा जानकारी के लिए +91 8826539653 पर कॉल या व्हाट्सएप करें।",
      },
    ],
    seo: {
      title: "Class 6–8 All Subjects Tuition in Rohini Sector 1 | Prakash Kunj",
      description:
        "All-subject foundation tuition for Class VI–VIII in Avantika, Rohini Sector-1, Delhi. NCERT aligned Maths, Science, English, Hindi & Social Science coaching plus home tuition.",
    },
  },
  {
    slug: "class-9-10",
    badgeEn: "Board Foundation",
    badgeHi: "बोर्ड फ़ाउंडेशन",
    titleEn: "Class IX – X",
    titleHi: "कक्षा 9 – 10",
    shortTitleEn: "IX–X · Maths & Science",
    shortTitleHi: "9–10 · गणित और विज्ञान",
    subjectsEn: ["Mathematics", "Science"],
    subjectsHi: ["गणित", "विज्ञान"],
    summaryEn:
      "Focused Maths and Science coaching that turns NCERT concepts, derivations, and board numericals into steady confidence.",
    summaryHi:
      "NCERT अवधारणाओं, फ़ॉर्मूलों और बोर्ड प्रश्नों में मज़बूत पकड़ के लिए गणित और विज्ञान की केंद्रित तैयारी।",
    heroSubtitleEn:
      "Class 9 and Class 10 Maths & Science tuition in Avantika, Rohini Sector-1 — structured chapter coverage, diagram & step-marking practice, and calm exam preparation.",
    heroSubtitleHi:
      "अवंतिका, रोहिणी सेक्टर-1 में कक्षा 9 और 10 के लिए गणित व विज्ञान कोचिंग — अध्यायवार अभ्यास, आरेख और बोर्ड उत्तर-लेखन की तैयारी।",
    accent: "sun",
    approachEn: [
      {
        title: "NCERT-first clarity",
        body: "Every concept, example, and in-text question is mastered thoroughly before moving to additional board-style problems.",
      },
      {
        title: "Step-marking & diagram discipline",
        body: "Students practice writing complete steps in Maths and neat labelled diagrams in Science to reduce avoidable exam mistakes.",
      },
      {
        title: "Numericals without anxiety",
        body: "Physics electricity, optics, and motion problems are broken down into Given → Formula → Substitution → Unit checks.",
      },
      {
        title: "Regular revision cycles",
        body: "Chapter-end tests and feedback sessions help identify weak spots well before school pre-boards and CBSE boards.",
      },
    ],
    approachHi: [
      {
        title: "NCERT पर आधारित स्पष्टता",
        body: "अतिरिक्त प्रश्नों से पहले हर अवधारणा, उदाहरण और NCERT अभ्यास प्रश्न को गहराई से समझाया जाता है।",
      },
      {
        title: "चरणबद्ध हल और साफ़ आरेख",
        body: "गणित में पूरे चरण और विज्ञान में नामांकित आरेख बनाने का अभ्यास परीक्षा की आम गलतियों को कम करता है।",
      },
      {
        title: "आसान तरीके से न्यूमेरिकल्स",
        body: "भौतिकी के प्रश्नों को ‘दिया है → सूत्र → मान रखना → इकाई जाँच’ के सरल क्रम में सिखाया जाता है।",
      },
      {
        title: "नियमित दोहराव और परीक्षण",
        body: "अध्याय-वार अभ्यास व फीडबैक से प्री-बोर्ड और बोर्ड से पहले ही कमज़ोर विषय सुधारने में मदद मिलती है।",
      },
    ],
    syllabusNoteEn:
      "Class 10 chapter structure follows the official CBSE/NCERT curriculum (Maths 041/241 and Science 086). Because NCERT has rolled out revised Class 9 editions alongside rationalized books, verify your school's current textbook edition on ncert.nic.in.",
    syllabusNoteHi:
      "कक्षा 10 के अध्याय आधिकारिक CBSE/NCERT पाठ्यक्रम (गणित 041/241 व विज्ञान 086) पर आधारित हैं। कक्षा 9 की संशोधित पुस्तकों के लिए कृपया अपने स्कूल की पुस्तक संस्करण ncert.nic.in पर अवश्य जाँचें।",
    syllabusSources: [
      { label: "CBSE Academic Curriculum (cbseacademic.nic.in)", url: CBSE_CURRICULUM_URL },
      { label: "Official NCERT Textbooks Portal (ncert.nic.in)", url: NCERT_TEXTBOOK_URL },
    ],
    syllabusGroups: [
      {
        classLabel: "Class X",
        subjectName: "Mathematics (041 / 241)",
        sourceLabel: "CBSE Official Syllabus",
        sourceUrl: CBSE_CURRICULUM_URL,
        chapters: [
          "Real Numbers",
          "Polynomials",
          "Pair of Linear Equations in Two Variables",
          "Quadratic Equations",
          "Arithmetic Progressions",
          "Triangles",
          "Coordinate Geometry",
          "Introduction to Trigonometry",
          "Some Applications of Trigonometry",
          "Circles",
          "Areas Related to Circles",
          "Surface Areas and Volumes",
          "Statistics",
          "Probability",
        ],
      },
      {
        classLabel: "Class X",
        subjectName: "Science (086)",
        sourceLabel: "NCERT Official Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Chemical Reactions and Equations",
          "Acids, Bases and Salts",
          "Metals and Non-Metals",
          "Carbon and its Compounds",
          "Life Processes",
          "Control and Coordination",
          "How Do Organisms Reproduce?",
          "Heredity and Evolution",
          "Light – Reflection and Refraction",
          "The Human Eye and the Colourful World",
          "Electricity",
          "Magnetic Effects of Electric Current",
          "Our Environment",
        ],
      },
      {
        classLabel: "Class IX",
        subjectName: "Mathematics (Rationalized NCERT)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Schools transitioning to the NCF-SE edition (Ganita Manjari) should share their chapter index during enquiry.",
        chapters: [
          "Number Systems",
          "Polynomials",
          "Coordinate Geometry",
          "Linear Equations in Two Variables",
          "Introduction to Euclid’s Geometry",
          "Lines and Angles",
          "Triangles",
          "Quadrilaterals",
          "Circles",
          "Heron’s Formula",
          "Surface Areas and Volumes",
          "Statistics",
        ],
      },
      {
        classLabel: "Class IX",
        subjectName: "Science (NCERT Exploration / Revised Edition)",
        sourceLabel: "NCERT Official Textbooks",
        sourceUrl: NCERT_TEXTBOOK_URL,
        note: "Check ncert.nic.in for your school's exact prescribed textbook edition.",
        chapters: [
          "Cell: The Building Block of Life",
          "Tissues in Action",
          "Describing Motion Around Us",
          "Exploring Mixtures and Their Separation",
          "How Forces Affect Motion",
          "Work, Energy, and Simple Machines",
          "Journey Inside the Atom",
          "Atomic Foundations of Matter",
          "Sound Waves: Characteristics and Applications",
          "Reproduction: How Life Continues",
          "Patterns in Life: Diversity and Classification",
          "Earth as a System: Energy, Matter and Life",
        ],
      },
    ],
    faqs: [
      {
        qEn: "Which subjects are taught for Class IX and X?",
        qHi: "कक्षा 9 और 10 में कौन से विषय पढ़ाए जाते हैं?",
        aEn: "We focus exclusively on Mathematics and Science for Class IX–X so students build strong conceptual depth for board exams and senior secondary streams.",
        aHi: "कक्षा 9–10 में विशेष रूप से गणित और विज्ञान पढ़ाए जाते हैं ताकि बोर्ड परीक्षा और आगे की कक्षाओं की नींव मज़बूत रहे।",
      },
      {
        qEn: "Do you cover both Standard (041) and Basic (241) Maths in Class 10?",
        qHi: "क्या कक्षा 10 में Standard (041) और Basic (241) दोनों गणित शामिल हैं?",
        aEn: "Both follow the same NCERT syllabus; practice depth is adapted to the student's chosen CBSE Maths track. Confirm details during enquiry.",
        aHi: "दोनों का NCERT पाठ्यक्रम समान है; छात्र के चुने हुए स्तर के अनुसार अभ्यास प्रश्नों पर ध्यान दिया जाता है।",
      },
      {
        qEn: "Is home tuition available for Class 10 Maths & Science in Rohini?",
        qHi: "क्या रोहिणी में कक्षा 10 गणित व विज्ञान के लिए होम ट्यूशन उपलब्ध है?",
        aEn: "Yes, home tuition is available. Call or WhatsApp Pankaj Kumar at +91 8826539653 to check slot availability.",
        aHi: "जी हाँ, होम ट्यूशन उपलब्ध है। समय की उपलब्धता जानने के लिए +91 8826539653 पर कॉल या व्हाट्सएप करें।",
      },
    ],
    seo: {
      title: "Class 10 Tuition in Rohini | Class 9–10 Maths & Science | Prakash Kunj",
      description:
        "Focused Class IX–X Maths and Science coaching in Avantika, Rohini Sector-1, Delhi. NCERT & CBSE board-aligned concept building, practice & home tuition.",
    },
  },
  {
    slug: "class-11-12",
    badgeEn: "Senior Secondary",
    badgeHi: "सीनियर सेकेंडरी",
    titleEn: "Class XI – XII",
    titleHi: "कक्षा 11 – 12",
    shortTitleEn: "XI–XII · Maths, Science, Accounts",
    shortTitleHi: "11–12 · गणित, विज्ञान, अकाउंट्स",
    subjectsEn: ["Mathematics", "Science (Physics, Chemistry, Biology)", "Accountancy"],
    subjectsHi: ["गणित", "विज्ञान (भौतिकी, रसायन, जीव विज्ञान)", "अकाउंटेंसी"],
    summaryEn:
      "Clear, rigorous support for senior secondary Maths, Science, and Accountancy — designed to keep pace with NCERT depth and CBSE boards.",
    summaryHi:
      "NCERT की गहराई और CBSE बोर्ड परीक्षा के अनुरूप कक्षा 11–12 गणित, विज्ञान और अकाउंटेंसी में व्यवस्थित और स्पष्ट मार्गदर्शन।",
    heroSubtitleEn:
      "Senior secondary tuition in Avantika, Rohini Sector-1 for Mathematics, Science, and Accountancy — built around conceptual clarity, problem-solving practice, and honest feedback.",
    heroSubtitleHi:
      "अवंतिका, रोहिणी सेक्टर-1 में गणित, विज्ञान और अकाउंटेंसी की सीनियर सेकेंडरी कोचिंग — स्पष्ट अवधारणाओं और नियमित अभ्यास के साथ।",
    accent: "navy",
    approachEn: [
      {
        title: "Concept-driven problem solving",
        body: "From calculus and vectors to electrostatics and partnership accounts, every formula is explained before practice begins.",
      },
      {
        title: "CBSE format & working-note clarity",
        body: "In Accountancy and Maths, neat working notes, journal formats, and logical steps make answers easier to verify and score.",
      },
      {
        title: "Balanced school + board pacing",
        body: "Structured chapter progression keeps students aligned with school periodic tests, practicals, and board timelines.",
      },
      {
        title: "Focused doubt resolution",
        body: "Individual questions on derivations, organic reactions, or balance sheets are addressed step by step.",
      },
    ],
    approachHi: [
      {
        title: "अवधारणा आधारित प्रश्न-हल",
        body: "कैलकुलस, वेक्टर, इलेक्ट्रोस्टैटिक्स या साझेदारी खातों — हर सूत्र को अभ्यास से पहले सरलता से समझाया जाता है।",
      },
      {
        title: "CBSE प्रारूप और साफ़ वर्किंग नोट्स",
        body: "अकाउंटेंसी और गणित में साफ़ वर्किंग नोट्स, जर्नल प्रारूप और चरणबद्ध हल उत्तर को अधिक प्रभावी बनाते हैं।",
      },
      {
        title: "स्कूल और बोर्ड का संतुलित क्रम",
        body: "अध्यायों की योजना स्कूल के पीरियॉडिक टेस्ट, प्रैक्टिकल और बोर्ड परीक्षा की समय-सीमा के अनुसार चलती है।",
      },
      {
        title: "व्यक्तिगत शंका समाधान",
        body: "डेरिवेशन, ऑर्गेनिक अभिक्रियाओं या बैलेंस शीट के कठिन प्रश्न चरण दर चरण हल किए जाते हैं।",
      },
    ],
    syllabusNoteEn:
      "Unit and chapter lists below reflect the official rationalized NCERT textbooks and CBSE Senior Secondary Curriculum (Codes: Maths 041, Physics 042, Chemistry 043, Biology 044, Accountancy 055). Always confirm optional/project components with your school.",
    syllabusNoteHi:
      "नीचे दिए गए अध्याय आधिकारिक रेशनलाइज़्ड NCERT पुस्तकों और CBSE सीनियर सेकेंडरी पाठ्यक्रम (गणित 041, भौतिकी 042, रसायन 043, जीव विज्ञान 044, अकाउंटेंसी 055) पर आधारित हैं। प्रोजेक्ट व वैकल्पिक भाग अपने स्कूल से अवश्य पुष्ट करें।",
    syllabusSources: [
      { label: "CBSE Senior Secondary Curriculum (cbseacademic.nic.in)", url: CBSE_CURRICULUM_URL },
      { label: "Official NCERT Textbooks Portal (ncert.nic.in)", url: NCERT_TEXTBOOK_URL },
    ],
    syllabusGroups: [
      {
        classLabel: "Class XI",
        subjectName: "Mathematics (041)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Sets",
          "Relations and Functions",
          "Trigonometric Functions",
          "Complex Numbers and Quadratic Equations",
          "Linear Inequalities",
          "Permutations and Combinations",
          "Binomial Theorem",
          "Sequences and Series",
          "Straight Lines",
          "Conic Sections",
          "Introduction to Three-Dimensional Geometry",
          "Limits and Derivatives",
          "Statistics",
          "Probability",
        ],
      },
      {
        classLabel: "Class XII",
        subjectName: "Mathematics (041)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Relations and Functions",
          "Inverse Trigonometric Functions",
          "Matrices",
          "Determinants",
          "Continuity and Differentiability",
          "Application of Derivatives",
          "Integrals",
          "Application of Integrals",
          "Differential Equations",
          "Vector Algebra",
          "Three Dimensional Geometry",
          "Linear Programming",
          "Probability",
        ],
      },
      {
        classLabel: "Class XI",
        subjectName: "Physics (042)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Units and Measurements",
          "Motion in a Straight Line",
          "Motion in a Plane",
          "Laws of Motion",
          "Work, Energy and Power",
          "System of Particles and Rotational Motion",
          "Gravitation",
          "Mechanical Properties of Solids",
          "Mechanical Properties of Fluids",
          "Thermal Properties of Matter",
          "Thermodynamics",
          "Kinetic Theory",
          "Oscillations",
          "Waves",
        ],
      },
      {
        classLabel: "Class XII",
        subjectName: "Physics (042)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Electric Charges and Fields",
          "Electrostatic Potential and Capacitance",
          "Current Electricity",
          "Moving Charges and Magnetism",
          "Magnetism and Matter",
          "Electromagnetic Induction",
          "Alternating Current",
          "Electromagnetic Waves",
          "Ray Optics and Optical Instruments",
          "Wave Optics",
          "Dual Nature of Radiation and Matter",
          "Atoms",
          "Nuclei",
          "Semiconductor Electronics: Materials, Devices and Simple Circuits",
        ],
      },
      {
        classLabel: "Class XI",
        subjectName: "Chemistry (043)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Some Basic Concepts of Chemistry",
          "Structure of Atom",
          "Classification of Elements and Periodicity in Properties",
          "Chemical Bonding and Molecular Structure",
          "Thermodynamics",
          "Equilibrium",
          "Redox Reactions",
          "Organic Chemistry: Some Basic Principles and Techniques",
          "Hydrocarbons",
        ],
      },
      {
        classLabel: "Class XII",
        subjectName: "Chemistry (043)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Solutions",
          "Electrochemistry",
          "Chemical Kinetics",
          "The d- and f-Block Elements",
          "Coordination Compounds",
          "Haloalkanes and Haloarenes",
          "Alcohols, Phenols and Ethers",
          "Aldehydes, Ketones and Carboxylic Acids",
          "Amines",
          "Biomolecules",
        ],
      },
      {
        classLabel: "Class XI",
        subjectName: "Biology (044)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "The Living World",
          "Biological Classification",
          "Plant Kingdom",
          "Animal Kingdom",
          "Morphology of Flowering Plants",
          "Anatomy of Flowering Plants",
          "Structural Organisation in Animals",
          "Cell: The Unit of Life",
          "Biomolecules",
          "Cell Cycle and Cell Division",
          "Photosynthesis in Higher Plants",
          "Respiration in Plants",
          "Plant Growth and Development",
          "Breathing and Exchange of Gases",
          "Body Fluids and Circulation",
          "Excretory Products and their Elimination",
          "Locomotion and Movement",
          "Neural Control and Coordination",
          "Chemical Coordination and Integration",
        ],
      },
      {
        classLabel: "Class XII",
        subjectName: "Biology (044)",
        sourceLabel: "NCERT Rationalized Textbook",
        sourceUrl: NCERT_TEXTBOOK_URL,
        chapters: [
          "Sexual Reproduction in Flowering Plants",
          "Human Reproduction",
          "Reproductive Health",
          "Principles of Inheritance and Variation",
          "Molecular Basis of Inheritance",
          "Evolution",
          "Human Health and Disease",
          "Microbes in Human Welfare",
          "Biotechnology: Principles and Processes",
          "Biotechnology and its Applications",
          "Organisms and Populations",
          "Ecosystem",
          "Biodiversity and Conservation",
        ],
      },
      {
        classLabel: "Class XI",
        subjectName: "Accountancy (055)",
        sourceLabel: "CBSE Official Syllabus",
        sourceUrl: CBSE_CURRICULUM_URL,
        chapters: [
          "Theoretical Framework: Introduction & Basic Accounting Terms",
          "Theory Base of Accounting, Principles & Standards",
          "Recording of Business Transactions (Journal, Ledger, Vouchers)",
          "Special Purpose Books (Cash Book & Subsidiary Books)",
          "Bank Reconciliation Statement (BRS)",
          "Trial Balance and Rectification of Errors",
          "Depreciation, Provisions, and Reserves",
          "Financial Statements of Sole Proprietorship (With & Without Adjustments)",
          "Incomplete Records (Single Entry System)",
          "Computers in Accounting",
        ],
      },
      {
        classLabel: "Class XII",
        subjectName: "Accountancy (055)",
        sourceLabel: "CBSE Official Syllabus",
        sourceUrl: CBSE_CURRICULUM_URL,
        chapters: [
          "Accounting for Partnership: Fundamentals",
          "Goodwill: Nature and Valuation",
          "Change in Profit Sharing Ratio among Existing Partners",
          "Admission of a Partner",
          "Retirement and Death of a Partner",
          "Dissolution of a Partnership Firm",
          "Accounting for Share Capital",
          "Accounting for Debentures",
          "Financial Statements of a Company (Schedule III)",
          "Comparative & Common Size Statements",
          "Accounting Ratios",
          "Cash Flow Statement (AS-3 Indirect Method)",
        ],
      },
    ],
    faqs: [
      {
        qEn: "Can students take a single subject like Maths or Accountancy?",
        qHi: "क्या छात्र केवल एक विषय जैसे गणित या अकाउंटेंसी ले सकते हैं?",
        aEn: "Yes, you can enquire about single-subject or combined Maths, Science, and Accounts options depending on current batch availability.",
        aHi: "जी हाँ, वर्तमान बैच उपलब्धता के अनुसार आप एक विषय या संयोजित विषयों की जानकारी ले सकते हैं।",
      },
      {
        qEn: "Which Science subjects are supported in Class XI–XII?",
        qHi: "कक्षा 11–12 में विज्ञान के कौन से विषय शामिल हैं?",
        aEn: "Reach out to Pankaj Kumar to confirm active subject slots across Physics, Chemistry, and Biology for the current session.",
        aHi: "वर्तमान सत्र में भौतिकी, रसायन और जीव विज्ञान के उपलब्ध स्लॉट जानने के लिए पंकज कुमार से संपर्क करें।",
      },
      {
        qEn: "Do you offer home tuition for Class 11–12 students?",
        qHi: "क्या कक्षा 11–12 के छात्रों के लिए होम ट्यूशन उपलब्ध है?",
        aEn: "Yes, home tuition is available subject to schedule and Rohini locality. Call or WhatsApp +91 8826539653.",
        aHi: "जी हाँ, समय और रोहिणी क्षेत्र की उपलब्धता के अनुसार होम ट्यूशन उपलब्ध है। +91 8826539653 पर संपर्क करें।",
      },
    ],
    seo: {
      title: "Class 11–12 Maths, Science & Accounts Tuition Rohini | Prakash Kunj",
      description:
        "Senior secondary coaching for Class XI–XII Maths, Science & Accountancy in Avantika, Rohini Sector-1, Delhi. Rationalized NCERT & CBSE syllabus coverage.",
    },
  },
];

export function getCourseBySlug(slug: CourseSlug): CourseConfig {
  const found = COURSES.find((c) => c.slug === slug);
  if (!found) {
    throw new Error(`Course not found: ${slug}`);
  }
  return found;
}

export const COURSE_FINDER_OPTIONS = [
  {
    id: "6",
    label: "Class VI",
    labelHi: "कक्षा 6",
    slug: "class-6-8" as CourseSlug,
    subjects: ["All Subjects", "Mathematics", "Science", "English", "Social Science", "Hindi"],
  },
  {
    id: "7",
    label: "Class VII",
    labelHi: "कक्षा 7",
    slug: "class-6-8" as CourseSlug,
    subjects: ["All Subjects", "Mathematics", "Science", "English", "Social Science", "Hindi"],
  },
  {
    id: "8",
    label: "Class VIII",
    labelHi: "कक्षा 8",
    slug: "class-6-8" as CourseSlug,
    subjects: ["All Subjects", "Mathematics", "Science", "English", "Social Science", "Hindi"],
  },
  {
    id: "9",
    label: "Class IX",
    labelHi: "कक्षा 9",
    slug: "class-9-10" as CourseSlug,
    subjects: ["Mathematics", "Science", "Maths & Science"],
  },
  {
    id: "10",
    label: "Class X",
    labelHi: "कक्षा 10",
    slug: "class-9-10" as CourseSlug,
    subjects: ["Mathematics", "Science", "Maths & Science"],
  },
  {
    id: "11",
    label: "Class XI",
    labelHi: "कक्षा 11",
    slug: "class-11-12" as CourseSlug,
    subjects: ["Mathematics", "Science", "Accountancy"],
  },
  {
    id: "12",
    label: "Class XII",
    labelHi: "कक्षा 12",
    slug: "class-11-12" as CourseSlug,
    subjects: ["Mathematics", "Science", "Accountancy"],
  },
];

export const SUBJECT_EXPLORER_TABS = [
  {
    id: "maths",
    labelEn: "Maths",
    labelHi: "गणित",
    classesEn: "Classes VI – XII",
    classesHi: "कक्षा 6 – 12",
    headlineEn: "Step-by-step clarity from fractions to calculus",
    headlineHi: "भिन्न से कैलकुलस तक चरणबद्ध स्पष्टता",
    bodyEn:
      "We focus on understanding why a formula works, writing neat steps for board credit, and solving problems without fear of numbers.",
    bodyHi:
      "सूत्र कैसे काम करता है, यह समझकर साफ़ चरणों में हल लिखने और संख्याओं का डर दूर करने पर विशेष ध्यान दिया जाता है।",
    highlightsEn: [
      "Algebra, Geometry & Mensuration foundations (VI–VIII)",
      "Trigonometry, Quadratics, AP & Circles (IX–X)",
      "Calculus, Matrices, Vectors & Probability (XI–XII)",
      "Board-aligned step-marking & error checks",
    ],
    highlightsHi: [
      "बीजगणित, ज्यामिति व क्षेत्रमिति की नींव (6–8)",
      "त्रिकोणमिति, द्विघात समीकरण, AP व वृत्त (9–10)",
      "कैलकुलस, मैट्रिक्स, वेक्टर व प्रायिकता (11–12)",
      "बोर्ड अनुरूप चरण-अंकन व त्रुटि जाँच",
    ],
    relatedSlug: "class-9-10" as CourseSlug,
  },
  {
    id: "science",
    labelEn: "Science",
    labelHi: "विज्ञान",
    classesEn: "Classes VI – XII",
    classesHi: "कक्षा 6 – 12",
    headlineEn: "Curiosity, clean diagrams & structured numericals",
    headlineHi: "जिज्ञासा, साफ़ आरेख और सरल न्यूमेरिकल्स",
    bodyEn:
      "From everyday science observations in middle school to Physics, Chemistry, and Biology in senior secondary, concepts stay visual and connected.",
    bodyHi:
      "मिडिल स्कूल के प्रयोगों से लेकर सीनियर सेकेंडरी की भौतिकी, रसायन और जीव विज्ञान तक — हर विषय को दृश्य और सरल रूप में जोड़ा जाता है।",
    highlightsEn: [
      "Curiosity textbook themes & everyday examples (VI–VIII)",
      "Light, Electricity, Chemical Reactions & Life Processes (IX–X)",
      "Physics numericals, Chemistry equations & Biology concepts (XI–XII)",
      "Labelled diagrams & concise scientific answers",
    ],
    highlightsHi: [
      "दैनिक जीवन के उदाहरणों सहित विज्ञान (6–8)",
      "प्रकाश, विद्युत, रासायनिक अभिक्रियाएँ व जैव प्रक्रम (9–10)",
      "भौतिकी न्यूमेरिकल्स, रसायन समीकरण व जीव विज्ञान (11–12)",
      "नामांकित आरेख और सटीक उत्तर लेखन",
    ],
    relatedSlug: "class-9-10" as CourseSlug,
  },
  {
    id: "accounts",
    labelEn: "Accounts",
    labelHi: "अकाउंट्स",
    classesEn: "Classes XI – XII",
    classesHi: "कक्षा 11 – 12",
    headlineEn: "Logical bookkeeping, clean formats & balanced sheets",
    headlineHi: "तार्किक लेखांकन, साफ़ प्रारूप और सटीक बैलेंस शीट",
    bodyEn:
      "Accountancy becomes simple when every debit and credit makes logical sense. Students build discipline in working notes, ratios, and formats.",
    bodyHi:
      "जब हर डेबिट और क्रेडिट के पीछे का तर्क समझ आ जाए, तो अकाउंटेंसी आसान हो जाती है। वर्किंग नोट्स और प्रारूप पर विशेष अभ्यास।",
    highlightsEn: [
      "Journal, Ledger, Cash Book & BRS (Class XI)",
      "Trial Balance, Depreciation & Final Accounts (Class XI)",
      "Partnership Firms, Share Capital & Debentures (Class XII)",
      "Accounting Ratios & Cash Flow Statement AS-3 (Class XII)",
    ],
    highlightsHi: [
      "जर्नल, लेज़र, कैश बुक और BRS (कक्षा 11)",
      "ट्रायल बैलेंस, मूल्यह्रास व अंतिम खाते (कक्षा 11)",
      "साझेदारी, शेयर पूँजी और डिबेंचर (कक्षा 12)",
      "लेखांकन अनुपात व कैश फ्लो स्टेटमेंट AS-3 (कक्षा 12)",
    ],
    relatedSlug: "class-11-12" as CourseSlug,
  },
  {
    id: "all",
    labelEn: "All Subjects",
    labelHi: "सभी विषय",
    classesEn: "Classes VI – VIII",
    classesHi: "कक्षा 6 – 8",
    headlineEn: "Steady middle-school habits across every textbook",
    headlineHi: "हर विषय में नियमित और आत्मविश्वास भरी पढ़ाई",
    bodyEn:
      "Class VI–VIII students receive unified academic support across Maths, Science, English, Social Science, and Hindi so no subject falls behind.",
    bodyHi:
      "कक्षा 6–8 के छात्रों को गणित, विज्ञान, अंग्रेज़ी, सामाजिक विज्ञान और हिन्दी में एक साथ संतुलित सहयोग मिलता है।",
    highlightsEn: [
      "Maths & Science foundations aligned with NCERT",
      "Reading comprehension & grammar clarity in English and Hindi",
      "Structured note-taking for Social Science",
      "Calm homework & unit-test guidance",
    ],
    highlightsHi: [
      "NCERT के अनुरूप गणित और विज्ञान की मज़बूत नींव",
      "अंग्रेज़ी और हिन्दी में समझ व व्याकरण पर पकड़",
      "सामाजिक विज्ञान के व्यवस्थित नोट्स और उत्तर",
      "होमवर्क और यूनिट टेस्ट के लिए नियमित मार्गदर्शन",
    ],
    relatedSlug: "class-6-8" as CourseSlug,
  },
];
