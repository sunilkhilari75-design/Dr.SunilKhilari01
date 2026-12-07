import type {
  AcademicProfileItem,
  AwardItem,
  DegreeBadgeItem,
  ExperienceItem,
  ImpactMetric,
  NationalRoleItem,
  ResearchFocusArea,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Dr. Sunil Khilari',
  brandLogoUrl: '/images/brand-logo.webp',
  domain: 'drsunilkhilari.co.in',
  domainHref: 'https://drsunilkhilari.co.in',
  tagline: 'Educator | Researcher | Technology Innovator',
  heroCredLine:
    'PhD, MCA, MBA | Associate Professor & PhD Research Guide (SPPU) | 30 years across industry and academia',
  heroMotto: 'Learn · Innovate · Transform',
  quote:
    'A computer-applications educator who built software for 14 years before teaching it — combining industry discipline with research in AI, IoT, data science and smart agriculture.',
  credentialsLine:
    'PhD · MCA · MBA · BSc · MCP · DSQM · IPPro · ITIL · PMP · LMISTE · MS-CIT',
  certificationsLine:
    'Certified Microsoft Innovative Educator · Google Certified Educator & Digital Teaching',
  innovationAmbassadorId: 'SIA2022163045',
  bosRole:
    "Board of Studies (BoS) Member: Rayat Shikshan Sanstha's Sadguru Gadage Maharaj College, Karad (Autonomous)",
  phdGuideRole:
    'Recognized PhD Research Guide in Computer Management — Savitribai Phule Pune University (SPPU)',
  email: 'sunilkhilari@hotmail.com',
  phoneDisplay: '+91 98509 79655',
  phoneHref: '+919850979655',
  institutionShort: 'Navsahyadri Group of Institutions, Pune, Maharashtra, India',
  cvDownloadUrl: '/cv/Dr-Sunil-Khilari-CV-2026.pdf',
  achievementsPdfUrl: '/assets/aistudio/Achievements_ccc7c687.pdf',
  teachingPdfUrl: '/assets/aistudio/Contribution_in_Teaching_d65dadbe.pdf',
  researchRegistryPdfUrl:
    '/assets/aistudio/Research_Papers_Details_By_Dr.Sunil_Khilari_-2027__2__0022cc01.pdf',
  ugcCareProofPdfUrl:
    '/assets/aistudio/Screenshot_of_UGC_Care_Proof_edfdc229.pdf',
  lastUpdated: 'Last updated: December 2026',
  grantsReconciliationNote:
    '₹52 Lakh core sponsored & institutional grant summary (itemized ledger reaches ₹71.14 lakh across all 12 consultancy & training projects, including SERB Govt. of India).',
} as const;

export const ACADEMIC_PROFILES: AcademicProfileItem[] = [
  {
    id: 'google-scholar',
    platform: 'Google Scholar',
    shortName: 'Scholar',
    identifierLabel: 'Author ID',
    identifierValue: 'gpHmKfMAAAAJ',
    url: 'https://scholar.google.com/citations?user=gpHmKfMAAAAJ&hl=en&oi=ao',
    category: 'Citation Index',
  },
  {
    id: 'scopus',
    platform: 'Elsevier Scopus',
    shortName: 'Scopus',
    identifierLabel: 'Scopus Author ID',
    identifierValue: '58486516400',
    url: 'https://www.scopus.com/authid/detail.uri?authorId=58486516400',
    category: 'Citation Index',
  },
  {
    id: 'orcid',
    platform: 'ORCID Registry',
    shortName: 'ORCID',
    identifierLabel: 'ORCID iD',
    identifierValue: '0000-0001-9197-0608',
    url: 'https://orcid.org/0000-0001-9197-0608',
    category: 'Author Registry',
  },
  {
    id: 'wos',
    platform: 'Web of Science',
    shortName: 'WoS',
    identifierLabel: 'ResearcherID',
    identifierValue: 'KGM-4175-2024',
    url: 'https://www.webofscience.com/wos/author/record/KGM-4175-2024',
    category: 'Citation Index',
  },
  {
    id: 'vidwan',
    platform: 'INFLIBNET Vidwan',
    shortName: 'Vidwan',
    identifierLabel: 'Vidwan ID',
    identifierValue: '658883',
    url: 'https://vidwan.inflibnet.ac.in/profile/658883',
    category: 'Author Registry',
  },
  {
    id: 'researchgate',
    platform: 'ResearchGate',
    shortName: 'ResearchGate',
    identifierLabel: 'Profile Handle',
    identifierValue: 'Sunil-Khilari-2',
    url: 'https://www.researchgate.net/profile/Sunil-Khilari-2?ev=prf_overview',
    category: 'Research Network',
  },
  {
    id: 'ssrn',
    platform: 'Elsevier SSRN',
    shortName: 'SSRN',
    identifierLabel: 'Author ID',
    identifierValue: '3986537',
    url: 'https://hq.ssrn.com/Participant.cfm?rectype=edit&partid=3986537&perinf=y',
    category: 'Citation Index',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    shortName: 'LinkedIn',
    identifierLabel: 'Profile ID',
    identifierValue: 'dr-sunil-khilari-b2233928',
    url: 'https://www.linkedin.com/in/dr-sunil-khilari-b2233928/',
    category: 'Research Network',
  },
];

export const HERO_KPI_METRICS: ImpactMetric[] = [
  {
    id: 'patents',
    value: '13',
    numericTarget: 13,
    label: 'Patents Granted',
    detail: '10 Published · India, UK, Germany, Australia',
    accent: 'green',
  },
  {
    id: 'papers',
    value: '71',
    numericTarget: 71,
    label: 'Research Papers Published',
    detail: 'Scopus 19 on top · 76 total in 2027 registry',
    accent: 'green',
  },
  {
    id: 'books',
    value: '15',
    numericTarget: 15,
    label: 'Books Published',
    detail: 'Nirali, Everest, Shroff, Scholar Press, SIPH',
    accent: 'green',
  },
  {
    id: 'grants',
    value: '52 Lakhs',
    numericTarget: 52,
    suffix: ' Lakhs',
    label: 'Research Project Grants',
    detail: 'AICTE, SERB, HPCL, MoRD DDU-GKY, Govt. of Maharashtra',
    accent: 'green',
  },
];

export const FRONT_PAGE_REACH_STATS: Array<{
  label: string;
  value: string;
  sublabel?: string;
}> = [
  { label: 'Patents Granted', value: '13 Nos.' },
  { label: 'Patents Published', value: '10 Nos.' },
  { label: 'Copyrights Registered', value: '6 Nos.' },
  { label: 'Trademark Registered', value: '1 No.' },
  { label: 'Research Papers Published', value: '71 Nos.', sublabel: '76 in Registry' },
  { label: 'Books Published', value: '15 Nos.' },
  { label: 'Research Project Grants', value: '52 Lakhs' },
  { label: 'Awards Received', value: '8 Nos.' },
  { label: 'Professional Bodies', value: '15 Nos.' },
  { label: 'Certifications', value: '62 Nos.' },
  { label: 'PhD Guided Scholars', value: '2 Nos.' },
  { label: 'Invited Talks', value: '33 Nos.' },
  { label: 'Seminars & Workshops', value: '40 Nos.' },
  { label: 'Alumni Connect', value: '4,700' },
  { label: 'Industry Connect', value: '65 Nos.' },
  { label: 'S/W Dev Projects Led', value: '11 Nos.' },
  { label: 'Students Placed', value: '61 Nos.' },
  { label: 'Students Mentored', value: '1,740' },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  ...HERO_KPI_METRICS,
  {
    id: 'ip',
    value: '6 + 1',
    numericTarget: 7,
    label: 'Copyrights & Trademarks',
    detail: '6 registered copyrights & 1 registered trademark in India',
    accent: 'gold',
  },
  {
    id: 'students',
    value: '1,740',
    numericTarget: 1740,
    label: 'Students Mentored on Projects',
    detail: '11 software development projects led · 61 students placed',
    accent: 'gold',
  },
  {
    id: 'awards',
    value: '8',
    numericTarget: 8,
    label: 'Awards Received',
    detail: 'Including Faculty of the Year — LEAP 2025, UK',
    accent: 'gold',
  },
  {
    id: 'experience',
    value: '30',
    numericTarget: 30,
    label: 'Years of Experience',
    detail: '14 in software industry · 16 in academia',
    accent: 'gold',
  },
];

export const DEGREES_LIST: DegreeBadgeItem[] = [
  {
    badge: 'PhD',
    title: 'Computer Application',
    institution: 'Bharati Vidyapeeth Deemed University, Pune',
    meritNote: 'Doctoral Framework in Knowledge Management for Computational Chemistry',
  },
  {
    badge: 'MCA',
    title: 'Master of Computer Application',
    institution: 'Govt. College of Engineering, Shivaji University, Kolhapur',
    meritNote: 'First Class (67.50%)',
  },
  {
    badge: 'MBA',
    title: 'Master of Business Administration (Marketing)',
    institution: 'Savitribai Phule Pune University (SPPU)',
    meritNote: 'Distinction (77%)',
  },
  {
    badge: 'BSc',
    title: 'Bachelor of Science',
    institution: 'Willingdon College of Science, Sangli',
    meritNote: 'First Class (64%)',
  },
];

export const CERTIFICATIONS_DETAIL = [
  {
    title: 'Microsoft Innovative Educator',
    issuer: 'Microsoft Education',
    domain: 'Digital Pedagogy',
  },
  {
    title: 'Google Certified Educator & Digital Teaching',
    issuer: 'Google for Education',
    domain: 'Educational Technology',
  },
  {
    title: "Innovation Ambassador (Foundation & Advanced)",
    issuer: "MoE's Innovation Cell (MIC) & AICTE · ID SIA2022163045",
    domain: 'IPR & Incubation',
  },
  {
    title: 'PMP — Project Management Professional',
    issuer: 'Simplilearn SUPSKILL',
    domain: 'Project Delivery',
  },
  {
    title: 'ITIL Trainer (Information Technology Infrastructure Library)',
    issuer: 'Awarded by Wipro Ltd.',
    domain: 'IT Service Management',
  },
  {
    title: 'IPPro — Intellectual Property Professional',
    issuer: 'FICCI (Federation of Indian Chambers of Commerce & Industry)',
    domain: 'Patents & Copyrights',
  },
  {
    title: 'ISTQB CTFL — Certified Software Tester (Foundation Level)',
    issuer: 'International Software Testing Qualifications Board',
    domain: 'Software Quality',
  },
  {
    title: 'MCP — Microsoft Certified Professional',
    issuer: 'Microsoft Corporation',
    domain: 'Software Systems',
  },
  {
    title: 'DSQM — Diploma in Software Quality Management',
    issuer: 'Govt. College of Engineering, Pune',
    domain: 'Quality Assurance',
  },
  {
    title: 'NITTT — Orientation Towards Technical Education & Curriculum',
    issuer: 'Ministry of Education (MoE), 2021',
    domain: 'Academic Governance',
  },
] as const;

export const CAREER_TIMELINE: ExperienceItem[] = [
  {
    yearLabel: 'Jan 1996 – Jun 1996',
    employer: 'Gharda Chemicals Ltd, Chiplun',
    role: 'Software Project Trainee',
    highlights: 'Software development and engineering modules in C and C++.',
    accent: 'green',
  },
  {
    yearLabel: 'Jun 1996 – Sep 2010',
    employer: 'Raymond IT (JK Files & Tools)',
    role: 'EDP Manager · 14 Years Industry',
    highlights:
      'Designed enterprise ERP systems — Goods Dispatch, Payroll, Material Management, Financial Accounting, Production Planning, and Energy Monitoring — in Visual Basic with MS-SQL.',
    accent: 'green',
  },
  {
    yearLabel: 'Sep 2010 – Jan 2024',
    employer: 'Sinhgad Institute of Management, Pune',
    role: 'Associate Professor (MCA) · 13+ Years',
    highlights:
      'Pioneered the institute IPR drive (25+ patents, 25+ copyrights, 2 trademarks), coordinated IIT Bombay FOSSEE & Spoken Tutorial, and led NAAC/NBA Criteria II & III.',
    accent: 'green',
  },
  {
    yearLabel: 'Feb 2024 – Present',
    employer: 'Navsahyadri Group of Institutions, Pune',
    role: 'Associate Professor & PhD Research Guide',
    highlights:
      'Leading postgraduate computer application teaching, sponsored research, MoE IIC innovation mentorship, and SPPU PhD supervision.',
    accent: 'gold',
  },
];

export const RESEARCH_FOCUS_AREAS: ResearchFocusArea[] = [
  {
    id: 'AI & IoT',
    title: 'Artificial Intelligence & IoT',
    description:
      'Robot of Things (RoT), Drone of Things (DoT), M2M sensor communication, AI-enabled healthcare, and mental stress detection.',
    accent: 'green',
  },
  {
    id: 'Smart Agriculture',
    title: 'Smart Agriculture',
    description:
      'Farming-as-a-Service (FaaS 4.0), sensory IoT ecosystems, solar vertical hydroponics, and Generative AI decision support for farmers.',
    accent: 'gold',
  },
  {
    id: 'Cyber Security',
    title: 'Cybersecurity & Dark Cloud',
    description:
      'Information-security controls for the dark cloud, IoT security architectures, digital safety, and cyber-hygiene education.',
    accent: 'gold',
  },
  {
    id: 'Digital Education',
    title: 'Digital Education & Emerging Tech',
    description:
      'Cloud ERP for higher education, Moodle LMS national FDPs, online Python interpreters, and IIT Bombay FOSSEE open-source pedagogy.',
    accent: 'green',
  },
  {
    id: 'Data Science & BI',
    title: 'Data Science & Analytics',
    description:
      'Market-basket rule mining, machine learning in software testing & QA, composite material prediction, and Power BI / Tableau visualization.',
    accent: 'green',
  },
  {
    id: 'Knowledge Management',
    title: 'Knowledge Management',
    description:
      'Doctoral research: Ontology-driven problem, solution, and implementation spaces framework for computational chemistry (KMinCC.Online).',
    accent: 'gold',
  },
];

export const PAPERS_BY_PERIOD = [
  { period: '2011–14', count: 12 },
  { period: '2015–18', count: 11 },
  { period: '2019–22', count: 20 },
  { period: '2023–26', count: 33 },
] as const;

export const SELECTED_PUBLICATIONS = [
  {
    title: 'Robot of Things and Drone of Things for revolutionising agriculture',
    venue: 'Springer Nature · IIT Patna, 2023',
    paperId: 1,
  },
  {
    title: 'Sensory IoT for a sustainable agriculture ecosystem',
    venue: 'Springer LNNS · SmartCom 2023',
    paperId: 2,
  },
  {
    title: 'AI-enabled healthcare for the next generation',
    venue: 'Taylor & Francis (CRC), 2023',
    paperId: 3,
  },
  {
    title: 'Farming-as-a-Service: an innovative Farm Management System 4.0',
    venue: 'IGI Global, 2021',
    paperId: 4,
  },
  {
    title: 'ML algorithms in software testing and quality assurance',
    venue: 'Web of Science · Naturalista Campano, 2024',
    paperId: 52,
  },
  {
    title: 'Raising maize productivity with AI-enabled technologies',
    venue: 'ACM JETC, 2025',
    paperId: 59,
  },
] as const;

export const PATENTS_BY_COUNTRY = [
  { country: 'India', count: 17, color: '#0B1D48' },
  { country: 'UK', count: 3, color: '#B8794B' },
  { country: 'Germany', count: 2, color: '#641E32' },
  { country: 'Australia', count: 1, color: '#475569' },
] as const;

export const FEATURED_GRANTED_PATENTS = [
  {
    title: 'AI-based mental stress detection device',
    meta: 'India · Patent 477569-001 · 2025',
  },
  {
    title: 'Multilingual online encyclopedia in organic fertilisers',
    meta: 'India · Patent 567456 · 2025',
  },
  {
    title: 'DeFi innovations on the blockchain',
    meta: 'UK · Design 6329666 · 2024',
  },
  {
    title: 'Computer webcam with motion-detection unit',
    meta: 'UK · Design 6308357 · 2023',
  },
  {
    title: 'Robotic device to detect flood zones',
    meta: 'Germany · Design 202023100121 · 2023',
  },
  {
    title: 'Device to identify fish ethology',
    meta: 'Australia · Design 202217558 · 2022',
  },
  {
    title: 'Smart nanotech-integrated aquaponic system',
    meta: 'India · Design 379163-001 · 2023',
  },
  {
    title: 'Smart IoT-based payment device',
    meta: 'India · Design 381774-001 · 2023',
  },
] as const;

export const GRANTS_CHART_DATA = [
  { label: 'HPCL Samavesh IT training (2011)', amount: 36 },
  { label: 'DDU-GKY skill training, MoRD (2016)', amount: 17 },
  { label: 'Centre of Excellence, Govt. of Maharashtra (2023)', amount: 10 },
  { label: 'AICTE conference grant (2021)', amount: 4 },
  { label: 'SERB Govt. of India Organic Fertilizer App (2023)', amount: 2.6 },
  { label: 'Seven smaller industry & academic projects', amount: 1.5 },
] as const;

export const FUNDING_PARTNERS = [
  {
    category: 'Government',
    partners: 'AICTE · SERB (DST) · MoRD (DDU-GKY) · Govt. of Maharashtra · VAMNICOM',
    accent: 'green' as const,
  },
  {
    category: 'Industry',
    partners: 'HPCL · Toshiba Information Systems, Japan · Softbridge Solutions',
    accent: 'gold' as const,
  },
  {
    category: 'Academia',
    partners: 'IIT Bombay FOSSEE · Symbiosis International · Pratibha Institute',
    accent: 'green' as const,
  },
] as const;

export const AWARDS_LIST: AwardItem[] = [
  {
    title: 'Faculty of the Year — LEAP 2025',
    issuer: 'International Educational Awards, London School of Digital Business (LSDB), UK',
    year: '2025',
    category: 'International',
    description:
      'International recognition for efforts taken to elevate the collective discourse around excellence in digital education.',
    imageSrc: '/images/portraits/portrait-award.webp',
    imageAlt: 'Dr. Sunil Khilari recognized for digital education and academic leadership',
  },
  {
    title: 'Best Employee Award',
    issuer: 'Navsahyadri Group of Institutions, Pune',
    year: '2025',
    category: 'Institutional',
    description:
      'Awarded on the 76th Republic Day (26 January 2025) for outstanding academic performance, teaching, and research leadership during 2024–25.',
    imageSrc: '/images/profile-gallery/milestone-bos-felicitation.webp',
    imageAlt: 'Academic felicitation ceremony',
  },
  {
    title: 'Best Spoken Tutorial Promoting Award',
    issuer: 'IIT Bombay — Open Source GIS Day',
    year: '2024',
    category: 'National',
    description:
      'Conferred by IIT Bombay on 15 September 2024 for advancing Free & Open Source Software (FOSS) certifications across Maharashtra.',
    imageSrc: '/images/profile-gallery/award-iitb-frame.webp',
    imageAlt: 'Knowledge Tree IIT Bombay Spoken Tutorial appreciation plaque',
  },
  {
    title: 'Best Faculty Award',
    issuer: 'Research Education Solutions & Sidvi Foundation, Haryana',
    year: '2022',
    category: 'International',
    description:
      'Conferred at the International Conference on Multidisciplinary Research and Global Transformation (Nov 2022).',
    imageSrc: '/images/profile-gallery/award-best-teacher-conf.webp',
    imageAlt: 'Best Faculty Award certificate presentation',
  },
  {
    title: 'Maharashtra Bhushan Shikshak Prerna Award',
    issuer: 'Maharashtra State Chatrapati Shivaji Maharaj Vanshri / Nisarg Mitra Samitee',
    year: '2021',
    category: 'Civic',
    description:
      'Recognized at Nashik for inspiring nature conservation across Gram Panchayats, agriculture, and educational communities.',
    imageSrc: '/images/profile-gallery/award-nashik-ceremony.webp',
    imageAlt: 'Award ceremony at Nashik for environmental and educational contribution',
  },
  {
    title: 'Best Researcher Award',
    issuer: 'IOSRD 94th International Research Awards on Engineering, Science & Management',
    year: '2018',
    category: 'International',
    description:
      'Honored for multidisciplinary computational research publications and intellectual property initiatives.',
    imageSrc: '/images/profile-gallery/award-aicte-medals.webp',
    imageAlt: 'Research and innovation medals and recognition',
  },
  {
    title: 'Dronacharya Award',
    issuer: 'Global IT Commune (GIC) & MITOS, Pune',
    year: '2017',
    category: 'National',
    description:
      'Recognized for Industry–Academia Interface and mentoring students to align with enterprise software engineering standards.',
    imageSrc: '/images/profile-gallery/award-dronacharya.webp',
    imageAlt: 'Dr. Sunil Khilari receiving Dronacharya Award on stage',
  },
  {
    title: 'Cyber Crime Helpline Award',
    issuer: 'MITOS, DTF & Cyber Crime Helpline, Pune Police',
    year: '2017',
    category: 'Civic',
    description:
      'Awarded for caliber and commitment to public cyber-crime awareness and digital safety outreach campaigns.',
    imageSrc: '/images/gallery/cybercrime-helpline-award.webp',
    imageAlt: '24x7 Cyber Crime Helpline Award plaque',
  },
];

export const NATIONAL_ROLES: NationalRoleItem[] = [
  {
    id: 'phd-guide',
    title: 'PhD Research Guide (SPPU)',
    description:
      'Officially recognized by Savitribai Phule Pune University for Computer Management doctoral supervision.',
    accent: 'green',
  },
  {
    id: 'bos',
    title: 'Board of Studies (BoS) Member',
    description:
      "Rayat Shikshan Sanstha's Sadguru Gadage Maharaj College, Karad (Autonomous, Shivaji University).",
    accent: 'green',
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon & Toycathon Evaluator',
    description:
      'National-level idea evaluator (2021, 2022, 2023), jury member for Maharashtra Student Innovation Challenge 2023, appreciated by 6 Union Ministries.',
    accent: 'gold',
  },
  {
    id: 'iic',
    title: '3-Star Institution Innovation Council (IIC) Lead',
    description:
      "Built and led SIOM's IIC ecosystem for 5+ years achieving 3-Star ratings for 4 consecutive years and ARIIA 'Band Performer' rank (2021).",
    accent: 'gold',
  },
  {
    id: 'sppu',
    title: 'SPPU Exam Vigilance Team Leader',
    description:
      'Deputed as Examination Squad & Vigilance Team Leader covering 259 colleges across North Pune (2025).',
    accent: 'green',
  },
  {
    id: 'nobel',
    title: '6th Nobel Laureate Science Conclave',
    description:
      'Selected participant at IIIT Allahabad; discussed PhD research directly with Nobel laureates and a Turing Award winner.',
    accent: 'green',
  },
];

export const NOBEL_LAUREATES_MEET = [
  {
    src: '/images/profile-gallery/nobel-joseph-sifakis.webp',
    caption: 'Prof. Joseph Sifakis, Turing Award 2007',
  },
  {
    src: '/images/profile-gallery/nobel-serge-haroche.webp',
    caption: 'Prof. Serge Haroche, Nobel Physics 2012',
  },
  {
    src: '/images/profile-gallery/nobel-jayant-narlikar.webp',
    caption: 'Prof. Jayant Narlikar, Padma Vibhushan',
  },
  {
    src: '/images/profile-gallery/nobel-harold-kroto.webp',
    caption: 'Prof. Sir Harold Kroto, Nobel Chemistry 1996',
  },
] as const;

export const TEACHING_STATS = [
  {
    value: '1,500+',
    caption: 'students guided directly on software development projects',
    dark: true,
  },
  {
    value: '270',
    caption: 'research papers authored by one MCA batch during the pandemic',
    dark: false,
  },
  {
    value: '250',
    caption: 'students certified in R Programming via IIT Bombay FOSSEE',
    dark: false,
  },
  {
    value: '110',
    caption: 'faculty members trained in a national Moodle LMS FDP with IIT Bombay',
    dark: false,
  },
] as const;

export const SUBJECTS_TAUGHT: string[] = [
  'Data Science',
  'Python Programming',
  'R Programming',
  'Information Security & Audit',
  'Software Testing & Quality Assurance',
  'Software Project Management',
  'Research Methodology',
  'CRM & SCM',
  'Computer Organization & Architecture',
  'Business Process Domain & ERP',
];

export const TEACHING_HIGHLIGHTS: string[] = [
  'Industry immersion visits coordinated for 182 MCA students to Infosys Mysore and Bangalore',
  'Problem-based learning, live software architecture sprints, and industry case studies in every course',
  'Consistent 100% MCA admission track record sustained across 14 consecutive academic years',
  'IIT Bombay Spoken Tutorial & FOSSEE Coordinator; received indigenous Vidyut digital notebook recognition',
];

export const BEYOND_CLASSROOM_ITEMS = [
  {
    id: 'orphanages',
    text: 'Digital literacy & IT motivation sessions at Ajol Anath Mulanchi Shala and ZP rural schools',
    accent: 'green' as const,
  },
  {
    id: 'homeless',
    text: 'Direct community outreach serving food to the homeless and hillside tree-plantation drives',
    accent: 'gold' as const,
  },
  {
    id: 'cyber-talks',
    text: 'Public workshops on cyber hygiene, IPR patent literacy, and rural youth skill empowerment',
    accent: 'green' as const,
  },
] as const;

export const SERVICE_PILLARS = [
  {
    id: 'memberships',
    title: 'Professional Memberships',
    accent: 'green' as const,
    items: [
      'Life Member, Indian Society for Technical Education (LMISTE)',
      'Decision Sciences Institute (DSI), USA',
      'AIMS International · I2OR · ORCID Community',
      'CII Confederation of Indian Industry — Cyber Security Tracker',
      'Maharashtra State Innovation Society (MSInS)',
      'Science & Technology Park, Pune',
      'C-DAC Patent Management System Active Member',
    ],
  },
  {
    id: 'editorial',
    title: 'Editorial & Academic Review',
    accent: 'gold' as const,
    items: [
      'Editorial Board Member, PriMera Scientific Engineering (ISSN: 2834-2550)',
      'Reviewer, American Journal of Computer Science & Technology (AJCST)',
      'Reviewer, International Journal of Advanced ICT (IJAICT)',
      'Paper setter for 6 MCA/MBA subjects across SPPU, BVP, MIT, SSBU & SGM',
      'Syllabus Revision Contributor: STQA, Information Security & COA',
    ],
  },
  {
    id: 'leadership',
    title: 'Institutional Leadership',
    accent: 'green' as const,
    items: [
      'NAAC Criteria II (Teaching-Learning) & III (Research & Extension) Head',
      'NBA Research, Innovation & Extension Criteria Head',
      'Research Cell, IPR Cell & IIC Coordinator',
      'IIT Bombay Spoken Tutorial, FOSSEE & TBC Project Coordinator',
      'International Industry-Academia MoU Lead (including LSDB, UK)',
    ],
  },
] as const;
