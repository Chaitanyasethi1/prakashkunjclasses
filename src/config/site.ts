export type ExamCountdownItem = {
  id: string;
  labelEn: string;
  labelHi: string;
  dateISO: string; // e.g. "2027-02-15"
};

export type GalleryItem = {
  id: string;
  src: string;
  captionEn: string;
  captionHi: string;
  category: "classroom" | "activities" | "notes";
};

export type ResultItem = {
  id: string;
  studentName: string;
  className: string;
  subject: string;
  score: string;
  year: string;
};

export const SITE_CONFIG = {
  name: "Prakash Kunj Education Institute",
  shortName: "Prakash Kunj",
  nameHi: "प्रकाश कुंज एजुकेशन इंस्टीट्यूट",
  taglineEn: "Strong basics. Confident exams.",
  taglineHi: "मज़बूत बुनियाद। आत्मविश्वास से भरी परीक्षाएँ।",
  contactPerson: "Pankaj Kumar",
  contactPersonHi: "पंकज कुमार",
  phonePrimary: "+91 7011262841",
  phonePrimaryHref: "tel:+917011262841",
  phoneWhatsApp: "+91 8826539653",
  phoneWhatsAppHref: "tel:+918826539653",
  whatsAppNumberDigits: "918826539653",
  email: "pankumar185@gmail.com",
  address: {
    line1: "C-185, Avantika",
    line2: "Rohini Sector-1, Delhi 110085",
    full: "C-185, Avantika, Rohini Sector-1, Delhi 110085",
    fullHi: "C-185, अवंतिका, रोहिणी सेक्टर-1, दिल्ली 110085",
    locality: "Rohini Sector-1",
    neighborhood: "Avantika",
    region: "Delhi",
    postalCode: "110085",
    country: "IN",
  },
  map: {
    query: "C-185, Avantika, Rohini Sector-1, Delhi 110085",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=C-185%2C+Avantika%2C+Rohini+Sector-1%2C+Delhi+110085",
    viewUrl:
      "https://www.google.com/maps/search/?api=1&query=C-185%2C+Avantika%2C+Rohini+Sector-1%2C+Delhi+110085",
    embedUrl:
      "https://maps.google.com/maps?q=Avantika%2C%20Rohini%20Sector-1%2C%20Delhi%20110085&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  /**
   * Replace with your deployed production URL (e.g. Vercel domain)
   */
  siteUrl: "https://prakashkunj.edu.in",
  /**
   * Honesty & owner-confirmation feature toggles.
   * Keep these off until real information is confirmed by Pankaj Kumar.
   */
  features: {
    showFreeDemo: false, // false => "Book Demo", true => "Book Free Demo"
    showResultsInNav: false, // reveal once verified results are added below
    showGalleryInNav: false, // reveal once real classroom photos are added below
    showDraftTimelineNotice: true, // draft notice for owner to confirm
  },
  /**
   * Add verified board/school exam dates here to automatically reveal
   * the Exam Countdown inside the Study Corner.
   * Example: { id: "cbse-10", labelEn: "CBSE Class 10 Boards", labelHi: "CBSE कक्षा 10 बोर्ड", dateISO: "2027-02-15" }
   */
  examDates: [] as ExamCountdownItem[],
  /**
   * Add real institute photos here and flip showGalleryInNav to true.
   */
  galleryItems: [] as GalleryItem[],
  /**
   * Add verified student results here and flip showResultsInNav to true.
   */
  results: [] as ResultItem[],
  /**
   * Placeholder for owner to add class timings, fees note, etc.
   */
  officeHoursNoteEn: "Contact Pankaj Kumar for current batch timings and availability.",
  officeHoursNoteHi: "वर्तमान बैच समय और उपलब्धता के लिए पंकज कुमार से संपर्क करें।",
} as const;

export function getDemoCtaLabel(lang: "en" | "hi" = "en"): string {
  if (lang === "hi") {
    return SITE_CONFIG.features.showFreeDemo ? "मुफ़्त डेमो बुक करें" : "डेमो बुक करें";
  }
  return SITE_CONFIG.features.showFreeDemo ? "Book Free Demo" : "Book Demo";
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.whatsAppNumberDigits}?text=${encoded}`;
}

export const NAV_LINKS = [
  { href: "/", labelEn: "Home", labelHi: "होम" },
  { href: "/home-tuition", labelEn: "Home Tuition", labelHi: "होम ट्यूशन" },
  { href: "/study-corner", labelEn: "Study Corner", labelHi: "स्टडी कॉर्नर" },
  { href: "/about", labelEn: "About", labelHi: "हमारे बारे में" },
  ...(SITE_CONFIG.features.showResultsInNav
    ? [{ href: "/results", labelEn: "Results", labelHi: "परिणाम" }]
    : []),
  ...(SITE_CONFIG.features.showGalleryInNav
    ? [{ href: "/gallery", labelEn: "Gallery", labelHi: "गैलरी" }]
    : []),
  { href: "/contact", labelEn: "Contact", labelHi: "संपर्क" },
];
