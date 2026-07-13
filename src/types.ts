export interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  duration: string;
  intensity: 'High' | 'Elite' | 'Maximum';
  benefits: string[];
  imageUrl: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  certifications: string[];
  experience: string;
  imageUrl: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  tag: string;
  badge?: string;
}

export interface Transformation {
  id: string;
  name: string;
  achievement: string;
  duration: string;
  beforeWeight: string;
  afterWeight: string;
  quote: string;
  beforeImage: string;
  afterImage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Facility' | 'Strength' | 'Cardio' | 'Recovery';
  imageUrl: string;
}

export interface ScheduleSession {
  id: string;
  className: string;
  time: string;
  duration: string;
  trainer: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  room: string;
  spotsLeft: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// ==================== PREMIUM STATIC DATA ====================

export const PROGRAMS: Program[] = [
  {
    id: 'strength',
    title: 'STRENGTH FORGING',
    category: 'Hypertrophy & Power',
    description: 'Sculpt dense muscle mass and break through physical plateaus using progressive overload.',
    longDescription: 'Our signature hypertrophy and foundational strength development course. Utilizing advanced barbell techniques, tailored progressive resistance, and detailed bio-mechanical tracking to forge raw physical dominance.',
    duration: '60 Mins',
    intensity: 'Elite',
    benefits: ['Substantial myofibrillar hypertrophy', 'Optimized hormone response', 'Refined bar path mechanics'],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'athletic',
    title: 'ELITE ATHLETICISM',
    category: 'Speed & Agility',
    description: 'Enhance your power-to-weight ratio, dynamic reaction speed, and functional stamina.',
    longDescription: 'Engineered for athletes seeking extreme performance. Integrates plyometrics, unilateral power application, and metabolic thresholds to enhance speed, agility, and split-second vertical explosion.',
    duration: '45 Mins',
    intensity: 'Maximum',
    benefits: ['Increased VO2 Max capacity', 'Enhanced neuromuscular agility', 'Rapid lactic acid recovery'],
    imageUrl: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'olympic',
    title: 'OLYMPIC POWERLIFTING',
    category: 'Max Strength',
    description: 'Master the Squat, Bench Press, and Deadlift under the guidance of national record-holders.',
    longDescription: 'A highly structured coaching syllabus designed around the three pillars of powerlifting. We focus heavily on kinetic chain alignment, explosive driving power, and heavy neural drive adaptability.',
    duration: '75 Mins',
    intensity: 'Elite',
    benefits: ['Uncompromising peak structural power', 'CNS efficiency conditioning', 'Elite competition preparation'],
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'combat',
    title: 'FORGE COMBAT & BOXING',
    category: 'Martial Arts & Stamina',
    description: 'Authentic heavy-bag drills, focus mitt sequences, and metabolic combat conditioning.',
    longDescription: 'High-intensity fight conditioning that sharpens technical striking, head movement, footwork, and core stiffness. Designed to incinerate calories while building explosive physical durability.',
    duration: '50 Mins',
    intensity: 'Maximum',
    benefits: ['Superior rotational core power', 'Flawless visual reflexes', 'Extreme cardiovascular output'],
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pilates',
    title: 'HIGH-INTENSITY REFORMER',
    category: 'Core Stability & Tone',
    description: 'Deep mechanical resistance training that enhances core strength and muscle length.',
    longDescription: 'A luxurious yet grueling modern reformer session. By applying constant eccentric tension, we target stabilization muscles, pelvic alignment, and posture lines to build an bulletproof athletic frame.',
    duration: '50 Mins',
    intensity: 'High',
    benefits: ['Impeccable structural posture', 'Deep abdominal wall stability', 'Injury resilience'],
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'recovery',
    title: 'KINETIC RECOVERY & YOGA',
    category: 'Decompression & Mobility',
    description: 'Therapeutic hyper-baric, fascia decompression, and dynamic mobility sequences.',
    longDescription: 'The critical counterweight to heavy lifting. Integrates neuromuscular stretching, myofascial release, and controlled breathing to accelerate tissue repair and restore joint spaces.',
    duration: '60 Mins',
    intensity: 'High',
    benefits: ['Reduced system inflammation', 'Restored joint mobility indexes', 'Parasympathetic nervous cooling'],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'marcus',
    name: 'MARCUS "THE ANVIL" VANCE',
    role: 'Head of Strength & Powerlifting',
    bio: 'Former Olympic weightlifter with 15+ years of coaching world-class athletes. Marcus specializes in mechanical precision and CNS adaptation.',
    specialties: ['Olympic Weightlifting', 'Powerlifting Comp', 'Fascia Biomechanics'],
    certifications: ['USAW National Coach Level 2', 'CSCS *D', 'B.S. Kinesiology'],
    experience: '15 Years',
    imageUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=500',
    socials: {
      instagram: 'https://instagram.com/marcus_anvil',
      twitter: 'https://twitter.com/marcus_anvil',
      linkedin: 'https://linkedin.com'
    }
  },
  {
    id: 'elena',
    name: 'DR. ELENA ROSTOVA',
    role: 'Director of Kinetic Recovery',
    bio: 'Specializing in neuro-muscular recovery and injury prevention, Elena blends athletic medicine with extreme performance programming.',
    specialties: ['Sports Physiotherapy', 'Fascial Release', 'Elite Mobility'],
    certifications: ['Doctorate of Physical Therapy', 'NASM-PES', 'FMS Level 2'],
    experience: '12 Years',
    imageUrl: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=500',
    socials: {
      instagram: 'https://instagram.com/dr_elena_rostova',
      linkedin: 'https://linkedin.com'
    }
  },
  {
    id: 'jaxson',
    name: 'JAXSON "STRIKER" THURNE',
    role: 'Lead Combat & Conditioning Specialist',
    bio: 'Retired cruiserweight competitor with deep knowledge of tactical physical prep. Known for pushing mental and cardiovascular limits.',
    specialties: ['Fight Conditioning', 'High-Velocity plyometrics', 'Metabolic Load'],
    certifications: ['WBC Certified Coach', 'ISSA Master Trainer', 'PES Certified'],
    experience: '9 Years',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500',
    socials: {
      instagram: 'https://instagram.com/jaxson_strikes',
      twitter: 'https://twitter.com/jaxson_strikes'
    }
  },
  {
    id: 'serena',
    name: 'SERENA CHEN',
    role: 'Master Reformer & Athletic Pilates',
    bio: 'Serena combines athletic core training with deep structural alignment to create explosive strength that radiates from the core.',
    specialties: ['Athletic Reformer', 'Postural Alignment', 'Kinetic Core Conditioning'],
    certifications: ['Stott Pilates Certified Lead', 'ACE Certified Personal Trainer'],
    experience: '8 Years',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=500',
    socials: {
      instagram: 'https://instagram.com/serena_reformer',
      linkedin: 'https://linkedin.com'
    }
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'forge-silver',
    name: 'IRON CLASSIC',
    price: '$99',
    period: 'monthly',
    description: 'Uncompromising access to the absolute best strength forging facility.',
    features: [
      'Full access to standard Forge gym floor',
      'Advanced biometric locker privileges',
      '2 introductory Olympic coaching clinics',
      'Complimentary chilled eucalyptus towels',
      'Premium custom mobile companion app',
      'Secure secure high-speed Wi-Fi network'
    ],
    popular: false,
    tag: 'ESSENTIALS'
  },
  {
    id: 'forge-gold',
    name: 'FORGE PREMIUM',
    price: '$179',
    period: 'monthly',
    description: 'Our most sought-after tier. Fully tailored programming and deep integration.',
    features: [
      'ALL Iron Classic privileges included',
      'Unlimited boutique classes (Combat, Reformer)',
      '1 dedicated monthly session with a Master Coach',
      'Ongoing 3D body scans & biometric assessments',
      'Premium recovery suite access (Sauna, Cold Plunge)',
      'Access to Elite hydration shake lounge',
      'Complimentary luxury laundry service'
    ],
    popular: true,
    tag: 'MOST WANTED',
    badge: 'POPULAR'
  },
  {
    id: 'forge-elite',
    name: 'FOUNDERS ELITE',
    price: '$349',
    period: 'monthly',
    description: 'Unrestricted premium physical mentorship. Private access, elite results.',
    features: [
      'ALL Forge Premium privileges included',
      'Unlimited 1-on-1 private Master Coach training',
      'Customized daily nutrition prep delivered to door',
      'VIP private suite booking and priority lockers',
      '2 complimentary guest VIP lounge passes daily',
      'Bi-weekly bio-chemistry & metabolic profile analyses',
      'Elite invitations to physical retreats & workshops'
    ],
    popular: false,
    tag: 'ULTIMATE'
  }
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'trans1',
    name: 'Vikram Malhotra',
    achievement: 'Gained 8.2 kg of Lean Muscle & Restored Shoulder Mobility',
    duration: '16 Weeks',
    beforeWeight: '72.4 kg',
    afterWeight: '80.6 kg',
    quote: "The personalized progressive loading and deep kinetic recovery at Iron Forge completely rewrote my physical capabilities. I look and lift better in my 40s than I did in my 20s.",
    beforeImage: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'trans2',
    name: 'Sarah Jenkins',
    achievement: 'Shed 12% Body Fat & Doubled Deadlift Peak Metric',
    duration: '12 Weeks',
    beforeWeight: '74.2 kg',
    afterWeight: '63.5 kg',
    quote: "Iron Forge is more than a gym; it's a performance lab. Under Jaxson and Marcus, my posture improved, my body fat plummeted, and my personal records are broken almost weekly.",
    beforeImage: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'trans3',
    name: 'David Kove',
    achievement: 'Elite Athletic Conditioning for Combat Readiness',
    duration: '24 Weeks',
    beforeWeight: '94.0 kg',
    afterWeight: '86.2 kg',
    quote: "As a competitive sparring partner, my stamina was holding me back. The VO2 Max conditioning and core power drills here gave me three extra gears in the later rounds.",
    beforeImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', title: 'Power Platform & Competition Racks', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600' },
  { id: 'g2', title: 'Cryo-Chamber & Compression Suite', category: 'Recovery', imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600' },
  { id: 'g3', title: 'Custom Plate Loading Arena', category: 'Strength', imageUrl: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=600' },
  { id: 'g4', title: 'Metabolic Conditioning Zone', category: 'Cardio', imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600' },
  { id: 'g5', title: 'Athletic Pilates & Core Reformers', category: 'Recovery', imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600' },
  { id: 'g6', title: 'State-of-the-Art Cardiovascular Deck', category: 'Cardio', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600' }
];

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  // MONDAY
  { id: 'm1', className: 'Strength Forging', time: '06:00 AM', duration: '60 Min', trainer: 'Marcus Vance', day: 'Monday', room: 'Arena Alpha', spotsLeft: 4 },
  { id: 'm2', className: 'Elite Athleticism', time: '08:30 AM', duration: '45 Min', trainer: 'Jaxson Thurne', day: 'Monday', room: 'Performance Hub', spotsLeft: 6 },
  { id: 'm3', className: 'Forge Combat & Boxing', time: '05:30 PM', duration: '50 Min', trainer: 'Jaxson Thurne', day: 'Monday', room: 'Combat Cage', spotsLeft: 8 },
  { id: 'm4', className: 'Kinetic Recovery', time: '07:00 PM', duration: '60 Min', trainer: 'Dr. Elena Rostova', day: 'Monday', room: 'Zen Sanctuary', spotsLeft: 12 },

  // TUESDAY
  { id: 't1', className: 'Olympic Powerlifting', time: '07:00 AM', duration: '75 Min', trainer: 'Marcus Vance', day: 'Tuesday', room: 'Arena Alpha', spotsLeft: 3 },
  { id: 't2', className: 'High-Intensity Reformer', time: '09:00 AM', duration: '50 Min', trainer: 'Serena Chen', day: 'Tuesday', room: 'Reformer Zone', spotsLeft: 5 },
  { id: 't3', className: 'Strength Forging', time: '06:00 PM', duration: '60 Min', trainer: 'Marcus Vance', day: 'Tuesday', room: 'Arena Alpha', spotsLeft: 2 },

  // WEDNESDAY
  { id: 'w1', className: 'Elite Athleticism', time: '06:00 AM', duration: '45 Min', trainer: 'Jaxson Thurne', day: 'Wednesday', room: 'Performance Hub', spotsLeft: 9 },
  { id: 'w2', className: 'High-Intensity Reformer', time: '08:30 AM', duration: '50 Min', trainer: 'Serena Chen', day: 'Wednesday', room: 'Reformer Zone', spotsLeft: 4 },
  { id: 'w3', className: 'Forge Combat & Boxing', time: '06:30 PM', duration: '50 Min', trainer: 'Jaxson Thurne', day: 'Wednesday', room: 'Combat Cage', spotsLeft: 5 },

  // THURSDAY
  { id: 'th1', className: 'Olympic Powerlifting', time: '07:00 AM', duration: '75 Min', trainer: 'Marcus Vance', day: 'Thursday', room: 'Arena Alpha', spotsLeft: 4 },
  { id: 'th2', className: 'Kinetic Recovery', time: '10:00 AM', duration: '60 Min', trainer: 'Dr. Elena Rostova', day: 'Thursday', room: 'Zen Sanctuary', spotsLeft: 14 },
  { id: 'th3', className: 'Strength Forging', time: '05:30 PM', duration: '60 Min', trainer: 'Marcus Vance', day: 'Thursday', room: 'Arena Alpha', spotsLeft: 1 },

  // FRIDAY
  { id: 'f1', className: 'Elite Athleticism', time: '06:00 AM', duration: '45 Min', trainer: 'Jaxson Thurne', day: 'Friday', room: 'Performance Hub', spotsLeft: 7 },
  { id: 'f2', className: 'High-Intensity Reformer', time: '09:00 AM', duration: '50 Min', trainer: 'Serena Chen', day: 'Friday', room: 'Reformer Zone', spotsLeft: 6 },
  { id: 'f3', className: 'Forge Combat & Boxing', time: '06:00 PM', duration: '50 Min', trainer: 'Jaxson Thurne', day: 'Friday', room: 'Combat Cage', spotsLeft: 8 },

  // SATURDAY
  { id: 's1', className: 'Supercharged Forging', time: '08:00 AM', duration: '90 Min', trainer: 'Marcus Vance', day: 'Saturday', room: 'Arena Alpha', spotsLeft: 5 },
  { id: 's2', className: 'Fascial Recovery Flow', time: '10:30 AM', duration: '75 Min', trainer: 'Dr. Elena Rostova', day: 'Saturday', room: 'Zen Sanctuary', spotsLeft: 15 },
  { id: 's3', className: 'Team Athletic Gauntlet', time: '12:00 PM', duration: '60 Min', trainer: 'Jaxson Thurne', day: 'Saturday', room: 'Performance Hub', spotsLeft: 18 },

  // SUNDAY
  { id: 'su1', className: 'Sunday Decompression', time: '09:00 AM', duration: '75 Min', trainer: 'Dr. Elena Rostova', day: 'Sunday', room: 'Zen Sanctuary', spotsLeft: 22 },
  { id: 'su2', className: 'Open Barbell Platform', time: '11:00 AM', duration: '120 Min', trainer: 'Marcus Vance', day: 'Sunday', room: 'Arena Alpha', spotsLeft: 30 }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Are class bookings included in all standard membership tiers?',
    answer: 'Standard entry classes are included in all levels. Specialty boutique classes like Elite Reformer Pilates and Forge Combat are included on an unlimited basis in our Forge Premium and Founders Elite memberships.'
  },
  {
    question: 'Can I trial the facility before committing to an active membership plan?',
    answer: 'Yes. We offer a private, fully escorted Guest Experience. You will receive a personalized tour, a biometric baseline reading, and full access to our main facilities for a full day. Contact our concierge to schedule yours.'
  },
  {
    question: 'What is the minimum commitment for your membership billing terms?',
    answer: 'To ensure a high-end experience for all, our standard agreements are structured on a month-to-month automatic renewal basis with a simple 30-day notice requirement for any termination or freezes.'
  },
  {
    question: 'Do you offer private parking and dedicated charging bays for electric vehicles?',
    answer: 'Absolutely. We feature a private, secure multi-level underground parking structure with dedicated, complimentary high-power EV charging terminals and full-time security concierge coverage.'
  },
  {
    question: 'Are your recovery suites (Infrared sauna, cold plunge, compression therapy) open 24/7?',
    answer: 'The physical recovery suite is accessible during all standard operating hours (Daily from 5:00 AM to 11:00 PM). Advanced compression sleeves, hyperbaric chambers, and cold plunges can be booked via our custom member app.'
  }
];
