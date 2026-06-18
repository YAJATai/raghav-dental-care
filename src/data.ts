export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  category: string;
  iconName: string;
}

export interface SmileTransformation {
  id: string;
  title: string;
  description: string;
  category: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const DENTAL_SERVICES: ServiceItem[] = [
  {
    id: "orthodontics",
    name: "Modern Orthodontics",
    description: "Precise teeth alignment treatments including modern clear aligners and subtle ceramic braces tailored to your bite.",
    duration: "45-60 mins",
    category: "Alignment",
    iconName: "Sparkles"
  },
  {
    id: "preventive",
    name: "Gentle General Care",
    description: "Thorough oral cleanings, comprehensive diagnostics, and pain-free cavity management using micro-dentistry tools.",
    duration: "30-45 mins",
    category: "Prevention",
    iconName: "Heart"
  },
  {
    id: "cosmetic",
    name: "Cosmetic Artistry",
    description: "Bespoke dental veneers, custom smile design, and porcelain crown restorations that mimic natural tooth aesthetics.",
    duration: "60-90 mins",
    category: "Cosmetics",
    iconName: "ShieldCheck"
  },
  {
    id: "whitening",
    name: "Premium Teeth Whitening",
    description: "Safe, chairside light-activated enamel brightening that safely transforms discolored teeth in a single gentle session.",
    duration: "45 mins",
    category: "Aesthetics",
    iconName: "Sun"
  },
  {
    id: "implant",
    name: "Advanced Dental Implants",
    description: "Premium titanium roots and precise digital prosthodontics for natural-feeling, robust single-tooth or full arch replacements.",
    duration: "90 mins",
    category: "Surgery",
    iconName: "Layers"
  }
];

export const SMILE_GALLERY: SmileTransformation[] = [
  {
    id: "case-1",
    title: "Orthodontic Realignment",
    description: "Correction of severe crowding and deep bite over 14 months using gentle, modern clear aligner therapy.",
    category: "Orthodontics",
    beforeLabel: "Crowded & Misaligned",
    afterLabel: "Symmetrical & Balanced"
  },
  {
    id: "case-2",
    title: "Porcelain Veneer Restructuring",
    description: "Restoration of chipped front teeth and spacing correction with custom digital aesthetic porcelain veneers.",
    category: "Cosmetic Artistry",
    beforeLabel: "Worn & Fractured",
    afterLabel: "Bright, Uniform Smile"
  },
  {
    id: "case-3",
    title: "Aesthetic Stain Removal",
    description: "Advanced peroxide-free whitening and micro-abrasion of heavy fluorosis staining from local drinking water.",
    category: "Brightening",
    beforeLabel: "Deep Discoloration",
    afterLabel: "Natural Pearlescent"
  }
];

export const DR_RAGHAV_BIO = {
  name: "Dr. Raghav Sharma",
  title: "Chief Orthodontist & Aesthetic Dentist",
  credentials: "BDS, MDS (Orthodontics & Dentofacial Orthopedics)",
  bio: "Dr. Raghav Sharma is a distinguished specialist dedicated to advanced orthodontics and designer smiles in Jaipur. With over a decade of clinical excellence, his practice centers on pain-free treatments, biomimetic restorations, and modern smile harmony. He blends strict clinical precision with an artistic touch, ensuring each patient achieves their most confident, healthy smile in an atmosphere of utter serenity.",
  achievements: [
    "Certified Invisalign Provider (India & International)",
    "Published Researcher in the Journal of Indian Orthodontic Society",
    "Specialist in Micro-Invasive Aesthetic Dentistry",
    "Over 5,000+ happy smiles designed in the Pink City"
  ],
  quote: "Your smile is a canvas where health meets personal art. We do not just align teeth; we elevate character."
};

export const CLINIC_CONTACT = {
  address: "Shop-FF05, Manglam, Aananda Rd, Sanganer, Jaipur, Rajasthan 302029",
  phone: "+91 98290 12345",
  secPhone: "+91 141 2724455",
  email: "care@raghavdentaljaipur.com",
  timings: "Monday - Saturday: 10:00 AM - 1:30 PM, 5:00 PM - 8:30 PM",
  closed: "Sunday (Emergencies Only)"
};

export interface FAQItem {
  question: string;
  answer: string;
}

export const CLINIC_FAQS: FAQItem[] = [
  {
    question: "Do you offer wireless clear aligners like Invisalign?",
    answer: "Yes, Dr. Raghav is a certified international Invisalign provider. We offer standard and teen clear aligner therapy utilizing modern 3D intraoral digital mapping. No messy physical moulds are required."
  },
  {
    question: "Are your dental treatment pathways painful?",
    answer: "Our dental philosophy is centered entirely on gentle, patient-first care. We use ultra-fine digital local anesthetic delivery and highly precise micro-invasive instruments to minimize or eliminate any discomfort during root canals or fillings."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "For your initial consult, please bring any existing dental X-rays or diagnostic reports from the last 12 months. Otherwise, our clinic in Sanganer, Jaipur, is fully equipped with low-radiation digital radiography for immediate onsite imaging."
  },
  {
    question: "How do I handle dental emergencies in Jaipur?",
    answer: "While we operate strictly scheduled clinic hours Monday through Saturday, we accommodate emergency knock-ins for severe dental trauma or toothaches. Please call our direct line at +91 98290 12345 immediately."
  }
];

