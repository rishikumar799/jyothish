export interface LineageMember {
  id: string;
  name: string;
  period: string;
  portrait: string;
  note: string;
}

export interface AstrologyService {
  id: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  detailedOverview: string;
  keyAspects: string[];
  idealFor: string;
  homeImage?: string;
  serviceIllustration?: string;
  illustrationType: 'image' | 'planetary' | 'muhurta' | 'prashna';
  featuredOnHome: boolean;
}

export type ArchiveCategory =
  | 'all'
  | 'political'
  | 'weather'
  | 'planetary'
  | 'marriage'
  | 'articles'
  | 'awards'
  | 'documents';

export interface ArchiveRecord {
  id: string;
  titleHindi?: string;
  titleEnglish: string;
  subtitle: string;
  description: string;
  outcomeNote?: string;
  date: string;
  source: string;
  category: Exclude<ArchiveCategory, 'all'>;
  secondaryCategories?: Exclude<ArchiveCategory, 'all'>[];
  categoryLabel: string;
  image: string;
  featured?: boolean;
  featuredType?: 'political' | 'weather' | 'award';
}

export const lineageMembers: LineageMember[] = [
  {
    id: 'ganesh-dev',
    name: 'Shri Ganesh Dev Junnarkar',
    period: '1881 – 1892',
    portrait: '/assets/extracted/lineage_1_ganesh.jpg',
    note: 'Early scholar of the Junnarkar Raj Jyotishiya tradition in Gwalior.',
  },
  {
    id: 'tryambakrao',
    name: 'Shri Tryambakrao Junnarkar',
    period: '1904 – 1918',
    portrait: '/assets/extracted/lineage_2_tryambakrao.jpg',
    note: 'Continued royal court Jyotish scholarship and traditional Panchang service.',
  },
  {
    id: 'vidyadhar',
    name: 'Shri Vidyadhar (Anna) Junnarkar',
    period: '1922 – 1941',
    portrait: '/assets/extracted/lineage_3_vidyadhar.jpg',
    note: 'Preserved classical Vedic astrological calculation and family manuscripts.',
  },
  {
    id: 'vishnu-vidyadhar',
    name: 'Shri Vishnu Vidyadhar Joshi Junnarkar',
    period: '1942 – 1949',
    portrait: '/assets/extracted/lineage_4_vishnu.jpg',
    note: 'Upheld the heritage of traditional Jyotish guidance and public service.',
  },
  {
    id: 'sunil-joshi',
    name: 'Pt. Sunil Joshi Junnarkar',
    period: 'Present',
    portrait: '/assets/extracted/lineage_5_sunil.jpg',
    note: 'Carrying forward nearly two centuries of Jyotish wisdom with 43 years of personal consultation experience.',
  },
];

export const astrologyServices: AstrologyService[] = [
  {
    id: 'vedic-astrology',
    title: 'Vedic Astrology',
    shortTitle: 'Vedic Astrology',
    shortDescription:
      'Birth chart reading, planetary positions, yogas, dashas, transits and life-path analysis.',
    detailedOverview:
      'Rooted in classical Parashari and traditional Jyotish principles, a comprehensive Vedic Astrology reading examines the natal chart, planetary dignities, yogas, Mahadasha cycles, and major transits to provide clear direction across life stages.',
    keyAspects: [
      'Complete Lagna, Navamsha, and divisional chart evaluation',
      'Analysis of key planetary yogas, strengths, and karmic patterns',
      'Vimshottari Dasha periods and major Gochar (transit) timelines',
      'Practical, Dharma-aligned guidance and remedies',
    ],
    idealFor:
      'Individuals seeking holistic clarity on life direction, upcoming planetary periods, and major personal transitions.',
    homeImage: '/assets/extracted/home_svc_vedic.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_vedic.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'kundli-analysis',
    title: 'Kundli / Birth Chart Analysis',
    shortTitle: 'Kundli Analysis',
    shortDescription:
      'Detailed horoscope assessment for strengths, challenges, timing and traditional remedies.',
    detailedOverview:
      'An in-depth Janma Kundli study evaluating all twelve Bhavas (houses), planetary aspects, doshas, and timing windows. Designed to answer specific personal questions with traditional accuracy and practical clarity.',
    keyAspects: [
      'House-by-house review of health, wealth, family, and intellect',
      'Identification of planetary doshas and supportive yogas',
      'Year-by-year timing highlights for key milestones',
      'Clear, grounded recommendations without fear or superstition',
    ],
    idealFor:
      'Newborn naming charts, annual reviews, or individuals seeking a thorough foundation reading of their Janma Kundli.',
    homeImage: '/assets/extracted/home_svc_kundli.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_kundli.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'vastu-consultation',
    title: 'Vastu Consultation',
    shortTitle: 'Vastu Consultation',
    shortDescription:
      'Traditional Vastu Shastra guidance for residential homes, offices and commercial spaces.',
    detailedOverview:
      'Balanced spatial alignment according to classical Vastu Shastra principles. Guidance is tailored practically for existing homes, new constructions, offices, and commercial establishments to foster harmony and stability.',
    keyAspects: [
      'Directional assessment of entrances, rooms, kitchen, and prayer space',
      'Commercial layout evaluation for offices, shops, and workplaces',
      'Practical non-structural adjustments wherever possible',
      'Alignment of spatial zones with natural elements and light',
    ],
    idealFor:
      'Homeowners, architects, families moving into a new residence, and business owners setting up workspaces.',
    homeImage: '/assets/extracted/home_svc_vastu.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_vastu.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'numerology',
    title: 'Numerology',
    shortTitle: 'Numerology',
    shortDescription:
      'Name, date of birth and number-based analysis for harmony, clarity and balanced decisions.',
    detailedOverview:
      'Traditional Ank Jyotish evaluates the interplay between birth numbers, destiny numbers, and name vibrations alongside planetary correspondences to support balanced personal and professional choices.',
    keyAspects: [
      'Evaluation of Mulank (birth number) and Bhagyank (destiny number)',
      'Personal and business name harmony assessment',
      'Favourable dates and number combinations for key undertakings',
      'Integrated view alongside natal planetary influences',
    ],
    idealFor:
      'Naming consultations, venture launches, and individuals exploring Ank Jyotish insights.',
    homeImage: '/assets/extracted/home_svc_numerology.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_numerology.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'marriage-compatibility',
    title: 'Marriage & Compatibility',
    shortTitle: 'Marriage Guidance',
    shortDescription:
      'Horoscope matching, compatibility analysis and auspicious timing for marriage.',
    detailedOverview:
      'Comprehensive Vivah Kundli Milan going well beyond surface Gun Milan scores. Evaluates emotional harmony, longevity of partnership, Navamsha alignment, Manglik considerations, and favourable timing for marriage.',
    keyAspects: [
      'Detailed Ashtakoota Gun Milan and Navamsha compatibility study',
      'Assessment of Manglik and seventh-house planetary factors',
      'Timing windows for marriage prospects and family harmony',
      'Sensitive, confidential guidance for couples and families',
    ],
    idealFor:
      'Families evaluating marriage alliances, couples seeking compatibility clarity, and individuals inquiring about marriage timing.',
    homeImage: '/assets/extracted/home_svc_marriage.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_marriage.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'career-business',
    title: 'Career & Business Guidance',
    shortTitle: 'Career & Business',
    shortDescription:
      'Guidance for career growth, job opportunities, business expansion and financial stability.',
    detailedOverview:
      'Focused evaluation of the tenth house, Dashamsha chart, and wealth-generating planetary periods to guide profession selection, career transitions, partnerships, and commercial timing.',
    keyAspects: [
      'Suitability assessment for service, independent practice, or enterprise',
      'Timing of promotions, role changes, and business expansion',
      'Partnership compatibility and financial risk periods',
      'Strategic alignment of key decisions with supportive Dashas',
    ],
    idealFor:
      'Professionals planning career moves, entrepreneurs launching ventures, and students choosing long-term fields.',
    homeImage: '/assets/extracted/home_svc_career.jpg',
    serviceIllustration: '/assets/extracted/svc_illus_career.jpg',
    illustrationType: 'image',
    featuredOnHome: true,
  },
  {
    id: 'planetary-analysis',
    title: 'Planetary Analysis',
    shortTitle: 'Planetary Analysis',
    shortDescription:
      'Focused study of Navagraha strength, Shani Sade Sati, Rahu-Ketu transits and planetary yogas.',
    detailedOverview:
      'A specialised examination of major planetary shifts—including Saturn (Shani), Jupiter (Guru), Mars (Mangal), and the nodal axis (Rahu–Ketu)—to understand how upcoming celestial cycles influence personal well-being and decision-making.',
    keyAspects: [
      'Shani Sade Sati, Dhaiya, and Guru transit impact assessment',
      'Detailed Shadbala and planetary dignity evaluation',
      'Rahu–Ketu axis shifts across natal houses',
      'Calm, practical preparation for transformative planetary cycles',
    ],
    idealFor:
      'Seekers navigating demanding planetary periods or wanting clarity on specific transit effects.',
    illustrationType: 'planetary',
    featuredOnHome: false,
  },
  {
    id: 'muhurta-timing',
    title: 'Muhurta & Auspicious Timing',
    shortTitle: 'Muhurta Timing',
    shortDescription:
      'Traditional Panchang-based selection of auspicious dates and times for important milestones.',
    detailedOverview:
      'Drawing upon the Junnarkar family’s traditional Panchang scholarship, Muhurta consultation identifies harmonious Tithi, Nakshatra, Vara, Yoga, and Lagna combinations tailored to the participants’ birth charts.',
    keyAspects: [
      'Vivah (marriage), Griha Pravesh (housewarming), and Bhoomi Pujan timings',
      'Business inauguration, property registration, and contract signing dates',
      'Personalised Muhurta aligned with individual Tara Bala and Chandra Bala',
      'Clear written schedule of favourable windows',
    ],
    idealFor:
      'Families and businesses planning sacred ceremonies, property purchases, or major beginnings.',
    illustrationType: 'muhurta',
    featuredOnHome: false,
  },
  {
    id: 'prashna-jyotish',
    title: 'Prashna Jyotish',
    shortTitle: 'Prashna Jyotish',
    shortDescription:
      'Horary Vedic astrology answering urgent questions even when exact birth details are unavailable.',
    detailedOverview:
      'Classical Prashna Shastra casts a chart for the exact moment a sincere question is asked. It provides timely, focused insight into immediate situations, unresolved matters, or cases where accurate birth time is unknown.',
    keyAspects: [
      'Chart erected for the precise moment of inquiry',
      'Focused answer to a specific pressing decision or situation',
      'Valuable when exact birth time or Janma Kundli is unavailable',
      'Cross-checked with traditional Prashna principles and planetary horas',
    ],
    idealFor:
      'Anyone seeking clarity on a time-sensitive question or lacking verified birth-time records.',
    illustrationType: 'prashna',
    featuredOnHome: false,
  },
];

export const whyConsultPillars = [
  {
    title: 'Rich Family Heritage',
    detail:
      'Rooted in a nearly 200-year Raj Jyotishiya lineage historically associated with the princely state of Gwalior.',
    icon: 'heritage' as const,
  },
  {
    title: 'Decades of Experience',
    detail:
      '43 years of dedicated personal consulting across career, marriage, family well-being, Vastu, and Panchang.',
    icon: 'experience' as const,
  },
  {
    title: 'Traditional & Practical Approach',
    detail:
      'Classical Vedic calculations translated into calm, clear, and practical guidance for modern life decisions.',
    icon: 'approach' as const,
  },
  {
    title: 'Trusted & Confidential Guidance',
    detail:
      'Every horoscope and personal enquiry is studied with patience, dignity, and strict confidentiality.',
    icon: 'confidential' as const,
  },
];

export const archiveCategories: {
  id: ArchiveCategory;
  label: string;
  shortLabel: string;
}[] = [
  { id: 'all', label: 'All Records', shortLabel: 'All Records' },
  { id: 'political', label: 'Political Predictions', shortLabel: 'Political' },
  { id: 'weather', label: 'Weather & Rainfall', shortLabel: 'Rainfall & Weather' },
  { id: 'planetary', label: 'Planetary Research', shortLabel: 'Planetary Research' },
  { id: 'marriage', label: 'Marriage & Family', shortLabel: 'Marriage & Family' },
  { id: 'articles', label: 'Published Articles', shortLabel: 'Published Articles' },
  { id: 'awards', label: 'Awards & Recognition', shortLabel: 'Awards' },
  { id: 'documents', label: 'Historical Documents', shortLabel: 'Documents' },
];

export const archiveRecords: ArchiveRecord[] = [
  {
    id: 'pm-prediction-2014',
    titleHindi: 'सच निकली जुननरकर की भविष्यवाणी',
    titleEnglish: 'Prime Minister Prediction',
    subtitle: 'Published in Swadesh (स्वदेश) ahead of the 2014 national verdict',
    description:
      'Predicted that Narendra Modi would become Prime Minister of India based on Shankh Yoga analysis.',
    outcomeNote: 'Proven accurate — Narendra Modi became Prime Minister in May 2014.',
    date: '8 May 2014',
    source: 'Swadesh (स्वदेश)',
    category: 'political',
    secondaryCategories: ['articles'],
    categoryLabel: 'Political Prediction',
    image: '/assets/extracted/featured_pm_2014.jpg',
    featured: true,
    featuredType: 'political',
  },
  {
    id: 'continuity-2019-2024',
    titleHindi: '2019 और 2024 की भविष्यवाणी',
    titleEnglish: '2019 and 2024 Continuity Prediction',
    subtitle: 'Long-range political continuity analysis published in 2016',
    description:
      'Predicted that Narendra Modi would continue as Prime Minister in 2019 and again in 2024.',
    outcomeNote: 'Proven accurate — Re-elected in 2019 and 2024.',
    date: '18 September 2016',
    source: 'Newspaper Coverage',
    category: 'political',
    secondaryCategories: ['articles'],
    categoryLabel: 'Political Analysis',
    image: '/assets/extracted/featured_2019_2024.jpg',
    featured: true,
    featuredType: 'political',
  },
  {
    id: 'barsaat-2004',
    titleHindi: "सच निकली 'बरसात' की भविष्यवाणी",
    titleEnglish: 'Accurate Rainfall Prediction',
    subtitle: 'मौसम वैज्ञानिकों का अनुमान झुठलाया, पं. जुननरकर की सफल गणना ने',
    description:
      'Published newspaper report highlighting Pt. Sunil Joshi Junnarkar’s traditional astrological rainfall calculation proving accurate against prevailing meteorological expectations.',
    outcomeNote: 'Documented accurate monsoon and rainfall forecast — June 2004.',
    date: 'Jun 2004',
    source: 'Local Newspaper',
    category: 'weather',
    secondaryCategories: ['articles'],
    categoryLabel: 'Rainfall & Weather',
    image: '/assets/extracted/clip_barsaat_2004.jpg',
    featured: true,
    featuredType: 'weather',
  },
  {
    id: 'mausam-swadesh-2004',
    titleHindi: 'मौसम और वर्षा का विश्लेषण',
    titleEnglish: 'Early Monsoon & Rainfall Analysis',
    subtitle: 'मौसम वैज्ञानिकों का अनुमान झुठलाया पं. जुननरकर की सफल गणना ने',
    description:
      'Swadesh newspaper coverage documenting Pt. Sunil Joshi Junnarkar’s astrological calculation of early monsoon and rainfall patterns.',
    outcomeNote: 'Published rainfall analysis in Swadesh — 25 June 2004.',
    date: '25 Jun 2004',
    source: 'Swadesh',
    category: 'weather',
    secondaryCategories: ['articles'],
    categoryLabel: 'Weather Analysis',
    image: '/assets/extracted/clip_mausam_2004.jpg',
    featured: true,
    featuredType: 'weather',
  },
  {
    id: 'manas-vandan-award',
    titleEnglish: '“Manas Vandan” Recognition',
    subtitle: 'Public honour for contribution to Vedic Astrology',
    description:
      'Pt. Sunil Joshi Junnarkar was honoured with the ‘Manas Vandan’ award for his significant contribution to Vedic Astrology and public guidance through predictions.',
    date: 'Archival Photograph',
    source: 'Manas Vandan Honour',
    category: 'awards',
    secondaryCategories: ['documents'],
    categoryLabel: 'Awards & Recognition',
    image: '/assets/extracted/award_manas_vandan.jpg',
    featured: true,
    featuredType: 'award',
  },
  {
    id: 'vivah-2006',
    titleHindi: 'विवाह कब और कहाँ?',
    titleEnglish: 'Marriage Timing & Astrological Guidance',
    subtitle: 'Published feature on Vedic astrological timing of marriage',
    description:
      'Editorial newspaper article in Dainik Khabar examining classical astrological indicators for marriage timing, compatibility, and direction.',
    date: 'May 2006',
    source: 'Dainik Khabar',
    category: 'marriage',
    secondaryCategories: ['articles'],
    categoryLabel: 'Marriage & Family',
    image: '/assets/extracted/clip_vivah_2006.jpg',
  },
  {
    id: 'mangal-2004',
    titleHindi: 'मंगल पर जीवन : 200 वर्ष पूर्व की जानकारी',
    titleEnglish: 'Early Astrological Knowledge of Mars',
    subtitle: 'Published planetary research article in Punjab Kesari',
    description:
      'Published research write-up discussing traditional Indian astronomical and astrological insights concerning Mars documented centuries prior.',
    date: 'Mar 2004',
    source: 'Punjab Kesari',
    category: 'planetary',
    secondaryCategories: ['articles'],
    categoryLabel: 'Planetary Research',
    image: '/assets/extracted/clip_mangal_2004.jpg',
  },
  {
    id: 'satta-parivartan-2004',
    titleHindi: 'प्रदेश में सत्ता परिवर्तन की भविष्यवाणी सिद्ध हुई',
    titleEnglish: 'Prediction on Government Change',
    subtitle: 'Published political prediction report in Nagar Samachar',
    description:
      'Press clipping recording the fulfilment of Pt. Sunil Joshi Junnarkar’s astrological prediction regarding a change of government in the state.',
    date: '6 Dec 2004',
    source: 'Nagar Samachar',
    category: 'political',
    secondaryCategories: ['documents'],
    categoryLabel: 'Political Prediction',
    image: '/assets/extracted/clip_satta_2004.jpg',
  },
  {
    id: 'pm-leadership-may2014',
    titleHindi: 'सच हुई भविष्यवाणी — प्रधानमंत्री बनने की भविष्यवाणी',
    titleEnglish: 'On Narendra Modi’s Leadership',
    subtitle: 'Press coverage following the May 2014 election result',
    description:
      'Newspaper feature highlighting the fulfilled prediction regarding Narendra Modi becoming Prime Minister of India.',
    date: '16 May 2014',
    source: 'Press Coverage',
    category: 'political',
    secondaryCategories: ['articles'],
    categoryLabel: 'Political Prediction',
    image: '/assets/extracted/clip_pm_may2014.jpg',
  },
  {
    id: 'pmo-congratulatory-letter',
    titleHindi: 'प्रधानमंत्री कार्यालय से शुभकामना पत्र',
    titleEnglish: 'Congratulatory Communication from PMO',
    subtitle: 'आपकी बधाई और शुभकामनाओं के लिए धन्यवाद — हार्दिक शुभकामनाओं सहित',
    description:
      'Original acknowledgement letter received from the Prime Minister’s Office expressing gratitude and warm wishes.',
    date: 'Archival Document',
    source: "Prime Minister's Office",
    category: 'documents',
    secondaryCategories: ['awards'],
    categoryLabel: 'Historical Document',
    image: '/assets/extracted/clip_pmo_letter.jpg',
  },
  {
    id: 'jyotish-prediction-2011',
    titleHindi: 'सच साबित हुई ज्योतिषाचार्य जुननरकर की भविष्यवाणी',
    titleEnglish: 'Published Astrological Prediction',
    subtitle: 'Documented prediction coverage in Dainik Patrika',
    description:
      'Newspaper record documenting the accuracy of Jyotishacharya Pt. Sunil Joshi Junnarkar’s published astrological prediction.',
    date: 'Mar 2011',
    source: 'Dainik Patrika',
    category: 'articles',
    secondaryCategories: ['documents'],
    categoryLabel: 'Published Article',
    image: '/assets/extracted/clip_jyotish_2011.jpg',
  },
];

export function matchesArchiveCategory(
  record: ArchiveRecord,
  category: ArchiveCategory
): boolean {
  if (category === 'all') return true;
  if (record.category === category) return true;
  return Boolean(record.secondaryCategories?.includes(category));
}
