export type BannerSlide = {
  id: string;
  order: number;
  visible: boolean;
  startDateISO?: string;
  endDateISO?: string;
  theme: "navy" | "chalkboard" | "paper" | "cobalt";
  eyebrowEn: string;
  eyebrowHi: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  ctaLabelEn: string;
  ctaLabelHi: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
};

/**
 * Starter Home banner slides (max 5).
 * Admin can reorder, schedule (startDateISO/endDateISO), and hide (visible) from config or Firestore later.
 * Desktop artwork target: 1920 x 350 (~5.5:1). Separate mobile artwork: 1080 x 1350 (4:5).
 */
export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "class-6-8",
    order: 1,
    visible: true,
    theme: "paper",
    eyebrowEn: "Classes VI – VIII · Middle Stage",
    eyebrowHi: "कक्षा 6 – 8 · मिडिल स्टेज",
    titleEn: "All subjects, built calmly from day one.",
    titleHi: "सभी विषय — शुरुआत से साफ़ और मज़बूत।",
    subtitleEn:
      "NCERT Maths, Science, English, Social Science & Hindi in Avantika, Rohini Sector-1.",
    subtitleHi:
      "अवंतिका, रोहिणी सेक्टर-1 में गणित, विज्ञान, अंग्रेज़ी, सामाजिक विज्ञान और हिन्दी।",
    ctaLabelEn: "Explore Class VI–VIII",
    ctaLabelHi: "कक्षा 6–8 देखें",
    ctaHref: "/courses/class-6-8",
    desktopImage: "/images/dawn-notebook-still.jpg",
    mobileImage: "/images/hero-student.jpg",
    alt: "Open ruled school notebook resting on cloth-bound textbooks at dawn",
  },
  {
    id: "class-9-10",
    order: 2,
    visible: true,
    theme: "chalkboard",
    eyebrowEn: "Classes IX – X · Board Foundation",
    eyebrowHi: "कक्षा 9 – 10 · बोर्ड तैयारी",
    titleEn: "Maths & Science taught step by step on paper.",
    titleHi: "गणित और विज्ञान — कॉपी पर कदम-दर-कदम हल।",
    subtitleEn:
      "NCERT chapters, neat diagrams, and weekly revision before school pre-boards.",
    subtitleHi:
      "NCERT अध्याय, साफ़ आरेख और प्री-बोर्ड से पहले नियमित दोहराव।",
    ctaLabelEn: "See Class IX–X Syllabus",
    ctaLabelHi: "कक्षा 9–10 पाठ्यक्रम",
    ctaHref: "/courses/class-9-10",
    desktopImage: "/images/banner-science-wide.jpg",
    mobileImage: "/images/banner-science-mobile.jpg",
    alt: "Chalkboard green study backdrop with prism and science notebook",
  },
  {
    id: "class-11-12",
    order: 3,
    visible: true,
    theme: "navy",
    eyebrowEn: "Classes XI – XII · Senior Secondary",
    eyebrowHi: "कक्षा 11 – 12 · सीनियर सेकेंडरी",
    titleEn: "Maths, Science & Accounts without confusion.",
    titleHi: "गणित, विज्ञान और अकाउंट्स — बिना उलझन।",
    subtitleEn:
      "Rationalized NCERT & CBSE board preparation guided directly by Pankaj Kumar.",
    subtitleHi:
      "पंकज कुमार के सीधे मार्गदर्शन में NCERT और CBSE बोर्ड तैयारी।",
    ctaLabelEn: "View Class XI–XII",
    ctaLabelHi: "कक्षा 11–12 देखें",
    ctaHref: "/courses/class-11-12",
    desktopImage: "/images/banner-classes-wide.jpg",
    mobileImage: "/images/banner-classes-mobile.jpg",
    alt: "Deep navy backdrop with textbooks, open notebook, blue bookmark, and brass compass",
  },
  {
    id: "home-tuition",
    order: 4,
    visible: true,
    theme: "paper",
    eyebrowEn: "1-to-1 Home Tuition · Rohini",
    eyebrowHi: "होम ट्यूशन · रोहिणी",
    titleEn: "Quiet, focused teaching at your own table.",
    titleHi: "घर के शांत माहौल में व्यक्तिगत पढ़ाई।",
    subtitleEn:
      "Flexible scheduling across Avantika & nearby Rohini sectors. Call to check slots.",
    subtitleHi:
      "अवंतिका और आसपास के रोहिणी सेक्टरों में उपलब्ध। समय जानने के लिए कॉल करें।",
    ctaLabelEn: "Check Home Tuition",
    ctaLabelHi: "होम ट्यूशन विवरण",
    ctaHref: "/home-tuition",
    desktopImage: "/images/home-tuition.jpg",
    mobileImage: "/images/home-tuition.jpg",
    alt: "Illustrated mentor teaching a student at a sunlit home study table",
  },
  {
    id: "student-portal",
    order: 5,
    visible: true,
    theme: "cobalt",
    eyebrowEn: "Online & Offline Students",
    eyebrowHi: "ऑनलाइन व ऑफ़लाइन छात्र",
    titleEn: "Register online or open the Student ID portal.",
    titleHi: "ऑनलाइन रजिस्टर करें या Student ID पोर्टल खोलें।",
    subtitleEn:
      "One calm place for attendance, homework, marks, syllabus progress, and notices.",
    subtitleHi:
      "उपस्थिति, होमवर्क, अंक, पाठ्यक्रम और सूचनाएँ — एक शांत जगह।",
    ctaLabelEn: "Register Now",
    ctaLabelHi: "अभी रजिस्टर करें",
    ctaHref: "/signup",
    desktopImage: "/images/study-corner.jpg",
    mobileImage: "/images/banner-classes-mobile.jpg",
    alt: "Organized wooden study desk with geometry notebook and calculator",
  },
];

export type AnnouncementConfig = {
  enabled: boolean; // OFF by default per spec
  id: string;
  expiryDateISO: string | null;
  titleEn: string;
  titleHi: string;
  batchEn: string;
  batchHi: string;
  startDateEn: string;
  startDateHi: string;
  highlightsEn: string[];
  highlightsHi: string[];
  feeNoteEn: string | null; // Optional — never invent fees!
  feeNoteHi: string | null;
  ctaLabelEn: string;
  ctaLabelHi: string;
  ctaHref: string;
};

export const ANNOUNCEMENT_CONFIG: AnnouncementConfig = {
  enabled: false, // Keep off until Pankaj Kumar configures a real batch announcement
  id: "draft-announcement-1",
  expiryDateISO: null,
  titleEn: "New Batch Notice",
  titleHi: "नए बैच की सूचना",
  batchEn: "To be configured by admin",
  batchHi: "एडमिन द्वारा सेट किया जाएगा",
  startDateEn: "",
  startDateHi: "",
  highlightsEn: [],
  highlightsHi: [],
  feeNoteEn: null,
  feeNoteHi: null,
  ctaLabelEn: "Write to Us",
  ctaLabelHi: "हमें लिखें",
  ctaHref: "/contact#write-to-us",
};

export type ChatbotTopic = {
  id: string;
  labelEn: string;
  labelHi: string;
  keywords: string[];
  answerEn: string;
  answerHi: string;
  action?: {
    labelEn: string;
    labelHi: string;
    href: string;
    external?: boolean;
  };
  unknown?: boolean;
};

/**
 * Rule-based help assistant: "Prakash Sahayak" (not generative AI).
 * Editable in one place; admin-managed Firestore override planned in Phase 4.
 */
export const CHATBOT_CONFIG = {
  name: "Prakash Sahayak",
  nameHi: "प्रकाश सहायक",
  greetingDelayMs: 15000,
  greetingEn: "Namaste! Have a quick question about classes, address, or registration?",
  greetingHi: "नमस्ते! कक्षा, पता या रजिस्ट्रेशन से जुड़ा कोई सवाल है?",
  topics: [
    {
      id: "classes",
      labelEn: "Classes & subjects",
      labelHi: "कक्षाएँ और विषय",
      keywords: ["class", "subject", "maths", "science", "accounts", "english", "hindi", "syllabus", "6", "7", "8", "9", "10", "11", "12", "कक्षा", "विषय", "गणित", "विज्ञान"],
      answerEn:
        "We teach Class VI–VIII (All subjects), Class IX–X (Maths & Science), and Class XI–XII (Maths, Science & Accounts). Please confirm exact active XI–XII Science subjects on call or WhatsApp.",
      answerHi:
        "यहाँ कक्षा 6–8 (सभी विषय), कक्षा 9–10 (गणित व विज्ञान) और कक्षा 11–12 (गणित, विज्ञान व अकाउंट्स) पढ़ाई जाती है।",
      action: { labelEn: "View courses", labelHi: "कोर्स देखें", href: "/courses/class-9-10" },
    },
    {
      id: "address",
      labelEn: "Address & map",
      labelHi: "पता और लोकेशन",
      keywords: ["address", "where", "location", "map", "direction", "avantika", "rohini", "sector", "पता", "कहाँ", "रोहिणी"],
      answerEn:
        "C-185, Avantika, Rohini Sector-1, Delhi 110085. You can open directions directly in Google Maps.",
      answerHi: "C-185, अवंतिका, रोहिणी सेक्टर-1, दिल्ली 110085।",
      action: {
        labelEn: "Get Directions",
        labelHi: "दिशा-निर्देश",
        href: "https://www.google.com/maps/dir/?api=1&destination=C-185%2C+Avantika%2C+Rohini+Sector-1%2C+Delhi+110085",
        external: true,
      },
    },
    {
      id: "timings",
      labelEn: "Batch timings",
      labelHi: "बैच का समय",
      keywords: ["time", "timing", "schedule", "batch", "morning", "evening", "hour", "open", "समय", "टाइम", "बैच"],
      answerEn:
        "Batch timings are not published online yet because they vary by class and subject. Please call Pankaj Kumar at +91 7011262841, message on WhatsApp (+91 8826539653), or send a quick query.",
      answerHi:
        "बैच का समय कक्षा व विषय के अनुसार बदलता है और अभी ऑनलाइन सूचीबद्ध नहीं है। कृपया पंकज कुमार को +91 7011262841 पर कॉल करें या व्हाट्सएप (+91 8826539653) करें।",
      action: { labelEn: "Write to Us", labelHi: "हमें लिखें", href: "/contact#write-to-us" },
      unknown: true,
    },
    {
      id: "home-tuition",
      labelEn: "Home tuition",
      labelHi: "होम ट्यूशन",
      keywords: ["home", "tuition", "tutor", "house", "1-to-1", "होम", "घर", "ट्यूशन"],
      answerEn:
        "Yes, home tuition is available in Avantika and nearby sectors of Rohini subject to schedule. Share your class and locality to confirm.",
      answerHi:
        "जी हाँ, अवंतिका और आसपास के रोहिणी सेक्टरों में समय की उपलब्धता के अनुसार होम ट्यूशन उपलब्ध है।",
      action: { labelEn: "Home Tuition page", labelHi: "होम ट्यूशन देखें", href: "/home-tuition" },
    },
    {
      id: "fees",
      labelEn: "Fees",
      labelHi: "फ़ीस",
      keywords: ["fee", "fees", "cost", "charge", "price", "money", "payment", "फ़ीस", "फीस", "खर्च"],
      answerEn:
        "We don't list fee amounts online because they depend on class, subjects, and centre vs home tuition. Please call +91 7011262841, WhatsApp +91 8826539653, or use Write to Us.",
      answerHi:
        "फ़ीस कक्षा, विषय और सेंटर/होम ट्यूशन पर निर्भर करती है, इसलिए यहाँ अनुमानित राशि नहीं दी गई है। कृपया +91 7011262841 पर कॉल या +91 8826539653 पर व्हाट्सएप करें।",
      action: { labelEn: "Write to Us", labelHi: "हमें लिखें", href: "/contact#write-to-us" },
      unknown: true,
    },
    {
      id: "demo",
      labelEn: "Demo class",
      labelHi: "डेमो कक्षा",
      keywords: ["demo", "trial", "visit", "first class", "डेमो", "ट्रायल"],
      answerEn:
        "You can request a demo slot directly via WhatsApp (+91 8826539653) or the Write to Us form, and Pankaj Kumar will confirm availability.",
      answerHi:
        "आप व्हाट्सएप (+91 8826539653) या Write to Us फॉर्म से डेमो स्लॉट का अनुरोध कर सकते हैं।",
      action: { labelEn: "Request demo", labelHi: "डेमो पूछें", href: "/contact#write-to-us" },
    },
    {
      id: "register",
      labelEn: "How to register",
      labelHi: "रजिस्ट्रेशन कैसे करें",
      keywords: ["register", "admission", "join", "enroll", "signup", "sign up", "form", "दाखिला", "रजिस्टर"],
      answerEn:
        "Fill the 3-step Registration form (student details, parent details, parental consent). Your application gets a reference number and goes to admin approval.",
      answerHi:
        "3-चरणीय रजिस्ट्रेशन फॉर्म (छात्र विवरण, अभिभावक विवरण, सहमति) भरें। आपको एक रेफ़रेंस नंबर मिलेगा और आवेदन एडमिन स्वीकृति के लिए जाएगा।",
      action: { labelEn: "Open Registration", labelHi: "रजिस्ट्रेशन खोलें", href: "/signup" },
    },
    {
      id: "student-id",
      labelEn: "Student ID & password",
      labelHi: "Student ID और पासवर्ड",
      keywords: ["id", "password", "forgot", "offline", "login", "sign in", "लॉगिन", "पासवर्ड"],
      answerEn:
        "Offline students receive a printed Student ID and temporary password from Pankaj Kumar (required to change at first login). If lost, contact +91 7011262841.",
      answerHi:
        "ऑफ़लाइन छात्रों को पंकज कुमार से प्रिंटेड Student ID और अस्थायी पासवर्ड मिलता है। खो जाने पर +91 7011262841 पर संपर्क करें।",
      action: { labelEn: "Offline Student Portal", labelHi: "ऑफ़लाइन पोर्टल", href: "/offline-portal" },
    },
    {
      id: "live-class",
      labelEn: "Joining a live class",
      labelHi: "लाइव क्लास कैसे जुड़ें",
      keywords: ["live", "zoom", "meet", "online class", "join class", "लिंक", "ऑनलाइन"],
      answerEn:
        "Once portals launch in Phase 7, enrolled students see their Meet/Zoom link inside Today View strictly 10 minutes before the class starts.",
      answerHi:
        "पोर्टल लाइव होने पर नामांकित छात्रों को क्लास शुरू होने से 10 मिनट पहले Meet/Zoom लिंक दिखेगा।",
    },
    {
      id: "human",
      labelEn: "Talk to a person",
      labelHi: "शिक्षक से बात करें",
      keywords: ["talk", "human", "person", "call", "pankaj", "phone", "number", "whatsapp", "email", "बात", "कॉल", "पंकज"],
      answerEn:
        "Reach Pankaj Kumar directly:\n• Call: +91 7011262841\n• WhatsApp: +91 8826539653\n• Email: pankumar185@gmail.com",
      answerHi:
        "पंकज कुमार से सीधा संपर्क:\n• कॉल: +91 7011262841\n• व्हाट्सएप: +91 8826539653\n• ईमेल: pankumar185@gmail.com",
      action: { labelEn: "Write to Us", labelHi: "हमें लिखें", href: "/contact#write-to-us" },
    },
  ] as ChatbotTopic[],
};

/**
 * Only add real verified URLs here; empty array renders zero social icons in Footer.
 */
export const SOCIAL_LINKS: { label: string; href: string; id: "instagram" | "youtube" | "facebook" }[] = [];

export type AdmissionTestClassGroup =
  | "VI–VIII"
  | "IX–X"
  | "XI–XII Science"
  | "XI–XII Commerce";

export type AdmissionTestConfig = {
  enabled: boolean; // Admin can switch the entire section off
  tagEn: string;
  tagHi: string;
  headlineEn: string;
  headlineHi: string;
  sublineEn: string;
  sublineHi: string;
  chipsEn: string[];
  chipsHi: string[];
  originalPrice: string; // e.g. "₹299" — struck through
  finalPrice: string; // e.g. "₹0 (FREE)"
  testDates: string[]; // Admin sets real dates (e.g. "Sun, 10 Jan 2027 · 10:00 AM"); empty by default
  classGroups: AdmissionTestClassGroup[];
  modes: ("Online" | "Offline")[];
  ctaLabelEn: string;
  ctaLabelHi: string;
};

/**
 * Editable default config for the top-of-home "Book Your Test" section.
 * Overridable from Firestore `settings/admission_test` in the Admin portal (Phase 4).
 * Honesty rule: zero scholarship percentages, zero student counts, zero invented dates.
 */
export const ADMISSION_TEST_CONFIG: AdmissionTestConfig = {
  enabled: true,
  tagEn: "Admission Test 2027",
  tagHi: "एडमिशन टेस्ट 2027",
  headlineEn: "Apna level jaano. Book Your Test",
  headlineHi: "अपना लेवल जानो। टेस्ट बुक करें",
  sublineEn:
    "A short diagnostic paper in Avantika, Rohini Sector-1 (or online) to understand where your basics stand before the new session.",
  sublineHi:
    "नए सत्र से पहले अपनी तैयारी समझने के लिए एक सरल टेस्ट — अवंतिका, रोहिणी सेक्टर-1 में या ऑनलाइन।",
  chipsEn: ["Class VI–XII", "Online & Offline", "Maths / Science / Accounts"],
  chipsHi: ["कक्षा 6–12", "ऑनलाइन व ऑफ़लाइन", "गणित / विज्ञान / अकाउंट्स"],
  originalPrice: "₹299",
  finalPrice: "₹0 (FREE)",
  testDates: [],
  classGroups: ["VI–VIII", "IX–X", "XI–XII Science", "XI–XII Commerce"],
  modes: ["Online", "Offline"],
  ctaLabelEn: "Book Free Test",
  ctaLabelHi: "फ्री टेस्ट बुक करें",
};
