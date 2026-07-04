import { DoctorSpecialist, FacilityItem, ReviewItem } from "./types";

export const SPECIALISTS: DoctorSpecialist[] = [
  {
    id: "med-spec",
    title: "Medical Specialist",
    department: "General Medicine",
    description: "Comprehensive diagnosis and non-surgical treatment of adult diseases, chronic conditions, and general wellness care.",
    iconName: "Stethoscope"
  },
  {
    id: "child-spec",
    title: "Child Specialist",
    department: "Pediatrics",
    description: "Compassionate, expert medical care for infants, children, and adolescents, including physical, behavioral, and mental health development.",
    iconName: "Baby"
  },
  {
    id: "gyne",
    title: "Gynecologist",
    department: "Obstetrics & Gynecology",
    description: "Advanced pregnancy tracking, prenatal care, safe child births, and complete female reproductive health services.",
    iconName: "Heart"
  },
  {
    id: "ortho",
    title: "Orthopedic Surgeon",
    department: "Orthopedic Surgery",
    description: "Expert treatment of musculoskeletal system disorders, bone fractures, spine issues, joint replacements, and sports injuries.",
    iconName: "Activity"
  },
  {
    id: "neuro",
    title: "Neuro Surgeon",
    department: "Neurosurgery",
    description: "Highly specialized surgical care for disorders of the brain, spinal cord, and peripheral nerves with extreme precision.",
    iconName: "Brain"
  },
  {
    id: "skin-spec",
    title: "Skin Specialist",
    department: "Dermatology",
    description: "Professional diagnosis and advanced treatment of skin, hair, and nail disorders, including therapeutic and aesthetic care.",
    iconName: "Sparkles"
  },
  {
    id: "dental",
    title: "Dental Surgeon",
    department: "Dentistry & Oral Surgery",
    description: "Complete family dental care, oral surgeries, fillings, root canals, crowns, and cosmetic teeth treatments.",
    iconName: "Smile"
  },
  {
    id: "physio",
    title: "Physiotherapist",
    department: "Physiotherapy & Rehab",
    description: "Post-surgery recovery, physical rehabilitation, customized therapeutic exercises, and targeted chronic pain relief therapies.",
    iconName: "Accessibility"
  }
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "fac-admission",
    name: "Admission Ward",
    category: "clinical",
    description: "Spacious, comfortable, and hygienic admission rooms to ensure peaceful patient recovery."
  },
  {
    id: "fac-ot",
    name: "2 State-of-the-Art Operation Theaters",
    category: "clinical",
    description: "Equipped with advanced surgical instruments, sterile air flows, and high-tech life support machines."
  },
  {
    id: "fac-lab",
    name: "Modern Diagnostic Laboratory",
    category: "diagnostic",
    description: "Fully automated biochemistry and hematology analyzers for rapid, accurate, and reliable reports."
  },
  {
    id: "fac-ecg",
    name: "Electrocardiography (ECG)",
    category: "diagnostic",
    description: "Precise cardiac monitoring to assess heart electrical activity in real-time."
  },
  {
    id: "fac-ctg",
    name: "Cardiotocography (CTG)",
    category: "diagnostic",
    description: "Advanced monitoring of fetal heartbeats and uterine contractions during pregnancy."
  },
  {
    id: "fac-ultrasound",
    name: "High-Resolution Ultrasound",
    category: "diagnostic",
    description: "Precise imaging for abdomen, pelvic, and obstetrics scans by certified radiologists."
  },
  {
    id: "fac-xray",
    name: "Digital X-Ray",
    category: "diagnostic",
    description: "Low-radiation modern radiography for precise skeletal and internal lung imaging."
  },
  {
    id: "fac-warmer",
    name: "Baby Warmer",
    category: "infrastructure",
    description: "Overhead heat sources to stabilize body temperatures in newborns instantly."
  },
  {
    id: "fac-phototherapy",
    name: "Baby Phototherapy",
    category: "infrastructure",
    description: "Blue light therapy system for treating neonatal jaundice safely and effectively."
  },
  {
    id: "fac-incubator",
    name: "Newborn Baby Incubators",
    category: "infrastructure",
    description: "Controlled warm micro-environments for premature babies with respiratory or temperature support."
  },
  {
    id: "fac-nursery",
    name: "Specialized Baby Nursery",
    category: "infrastructure",
    description: "A sterilized, safe, and comforting space dedicated entirely to newborn care."
  },
  {
    id: "fac-newborn-care",
    name: "Newborn Baby Full Care",
    category: "clinical",
    description: "24/7 observation, health check-ups, neonatal support, and pediatrician supervision."
  },
  {
    id: "fac-daycare",
    name: "Outpatient Daycare Unit",
    category: "clinical",
    description: "Quick recovery setups for minor surgeries, fluid infusions, and quick procedural observation."
  },
  {
    id: "fac-physiotherapy",
    name: "Physiotherapy Center",
    category: "clinical",
    description: "Equipped with ultrasound therapy, electrical stimulation, traction, and physical exercise tools."
  },
  {
    id: "fac-spirometry",
    name: "Spirometry Testing",
    category: "diagnostic",
    description: "Pulmonary function testing to evaluate asthma, COPD, and general lung capacity."
  },
  {
    id: "fac-nursing",
    name: "24/7 Experienced Nursing Staff",
    category: "support",
    description: "Compassionate, certified, and fully trained nursing coverage for continuous round-the-clock patient supervision."
  },
  {
    id: "fac-pharmacy",
    name: "In-House 24/7 Pharmacy",
    category: "support",
    description: "Stocked with complete authentic medicines, surgical disposables, and healthcare supplies."
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Zainab Bibi",
    rating: 5,
    text: "Excellent service. The pediatric department took outstanding care of our newborn. Staff is highly cooperative, and the baby nursery is clean and modern.",
    date: "2 months ago"
  },
  {
    id: "rev-2",
    author: "Asad Mehmood",
    rating: 4,
    text: "Very professional doctors, especially the orthopedic and neurosurgeons. The diagnostic lab gave us accurate reports within hours. Recommended for Attock citizens.",
    date: "3 weeks ago"
  },
  {
    id: "rev-3",
    author: "Sobia Khan",
    rating: 5,
    text: "The gynecologist at Alam Hospital is highly experienced. Made the entire delivery process smooth and tension-free. 24/7 active nursery and nurse response was amazing.",
    date: "1 month ago"
  },
  {
    id: "rev-4",
    author: "Imran Siddiqui",
    rating: 4,
    text: "Good facility on Kamra Road. They have all diagnostic tools like digital X-rays and ultrasound in one place. The 24/7 pharmacy is a life-saver in emergencies.",
    date: "2 months ago"
  }
];

export const CONTACT_INFO = {
  phoneLandline: "(057) 2541039",
  phoneMobile: "+92 332 9926555",
  whatsappNumber: "+923329926555",
  email: "alam.medical.center@gmail.com",
  address: "Kamra Rd, opp. to People's Colony, Darul Islam Colony Attock, 43600",
  addressShort: "Kamra Road, Attock",
  facebookUrl: "https://www.facebook.com/profile.php?id=100066693075442",
  googleMapsUrl: "https://maps.google.com/?q=Alam+Hospital+Kamra+Road+Attock",
  googleRating: "3.6",
  googleReviewCount: "69"
};
