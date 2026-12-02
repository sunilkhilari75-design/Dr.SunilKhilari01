import type { GalleryCategory, GalleryPhoto, TeachingContributionGroup } from '../types/portfolio';

export const TEACHING_CONTRIBUTIONS: TeachingContributionGroup[] = [
  {
    category: 'Institutional & Pedagogical Leadership',
    items: [
      'Paper setter for 6 MCA/MBA subjects across SPPU, Bharati Vidyapeeth University, MIT Pune, Sri Sai Balaji University, and SGM College Karad.',
      'Syllabus revision committee contributor for Software Testing & Quality Assurance, Information Security & Audit, and Computer Organization & Architecture.',
      'Direct software development project guide for 1,500+ students out of 4,800+ MCA graduates.',
      'Subjects taught: ISA, STQA, SPM, PPMOB, Data Science, R-Programming, CRM-SCM, BPD, CO&A, and Research Methodology.',
      'Guided 270 research papers authored by MCA Batch-2022 students during the pandemic through Research Methodology mentorship.',
      'Problem-based learning, case studies, and 100% admissions for 14 consecutive years.',
    ],
  },
  {
    category: 'University & National Academic Roles',
    items: [
      'Recognized PhD Research Guide in Computer Management — Savitribai Phule Pune University (SPPU).',
      'IIT Bombay Spoken Tutorial, FOSSEE & TBC Project Coordinator — 200+ MCA students visited IITB and 250+ completed R-Programming certification.',
      'NAAC Head for Criteria-II (Teaching-Learning & Evaluation) and Criteria-III (Research, Innovation & Extension); NBA Research & Extension Head.',
      'SPPU Deputed Exam Squad / Vigilance Team Leader overseeing 259 colleges in North Pune (2025).',
      'Test Centre Administrator (CAT) for online examinations and RTI Appellate Officer for LIC Committee audits.',
      'FDP on Moodle LMS conducted at national level in association with IIT Bombay for 110 faculty members.',
    ],
  },
  {
    category: 'Industry–Institute & Innovation Ecosystem',
    items: [
      'Led Institute Innovation Council (IIC) for 5+ years, achieving 3-Star Rating from MoE MIC & AICTE for 4 consecutive years.',
      'Initiated first IPR drive at SIOM yielding 25+ patents, 25+ copyrights, and 2 registered trademarks.',
      'Coordinated Industry–Institute visits for 182 MCA students to Infosys Mysore and Bangalore.',
      'Delivered technical semiconductor & SDLC training to Japanese client Toshiba Information Systems (generated ₹8 Lakh institutional revenue).',
      'Executed MoUs with international & national institutions including London School of Digital Business (LSDB), UK.',
      'ARIIA Ranking Band-Performing rank achieved for Atal Ranking of Institutions on Innovation (2021).',
    ],
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Awards and Recognition',
  'Nobel Laureate Science Conclave',
  'Teaching and Workshops',
  'Academic Conferences',
  'Industry Visits',
  'Student Activities',
  'Innovation Activities',
  'Research Activities',
  'Social Contributions',
  'Professional Moments',
];

export const GALLERY_HIGHLIGHT_GROUPS: Array<{
  category: Exclude<GalleryCategory, 'All'>;
  summary: string;
}> = [
  {
    category: 'Awards and Recognition',
    summary: 'Dronacharya Award, Cyber Crime Helpline, Best Faculty & IIT Bombay',
  },
  {
    category: 'Nobel Laureate Science Conclave',
    summary: 'IIIT Allahabad plenary & direct dialogues with Nobel & Turing Laureates',
  },
  {
    category: 'Teaching and Workshops',
    summary: 'C/C++ & Python labs, school PC outreach, IPR faculty talks & seminars',
  },
  {
    category: 'Industry Visits',
    summary: 'Infosys Mysore & Bangalore, Cybage, MESCO & Toshiba Japan',
  },
  {
    category: 'Innovation Activities',
    summary: 'MoE Innovation Ambassador, Toycathon 6-Ministry Evaluation & Startups',
  },
  {
    category: 'Research Activities',
    summary: 'IIT Patna, IIM Ahmedabad, PhD convocation & FOSSEE open-source R',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Awards and Recognition
  {
    id: 'award-dronacharya',
    src: '/images/profile-gallery/award-dronacharya.webp',
    title: 'Dronacharya Award for Industry–Institute Interaction',
    caption:
      'Honored on stage by Global IT Commune (GIC) and MITOS Pune for bridging academia and enterprise IT.',
    category: 'Awards and Recognition',
    year: '2017',
    location: 'Pune, Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'award-iitb-frame',
    src: '/images/profile-gallery/award-iitb-frame.webp',
    title: 'IIT Bombay Best Spoken Tutorial Promoting Award',
    caption:
      'Knowledge Tree — IIT Bombay appreciation plaque for advancing Free & Open Source Software across Maharashtra.',
    category: 'Awards and Recognition',
    year: '2024',
    location: 'IIT Bombay, Mumbai',
    aspect: 'landscape',
  },
  {
    id: 'award-cybercrime-plaque',
    src: '/images/gallery/cybercrime-helpline-award.webp',
    title: '24x7 Cyber Crime Helpline Award',
    caption:
      'Awarded by MITOS, DTF & Cyber Crime Helpline Pune Police for commitment to digital safety awareness.',
    category: 'Awards and Recognition',
    year: '2017',
    location: 'MITSOT, Pune',
    aspect: 'landscape',
  },
  {
    id: 'award-best-teacher-conf',
    src: '/images/profile-gallery/award-best-teacher-conf.webp',
    title: 'Best Faculty Award at International Conference',
    caption:
      'Conferred at the International Conference on Multidisciplinary Research & Global Transformation.',
    category: 'Awards and Recognition',
    year: '2022',
    location: 'International Conference',
    aspect: 'landscape',
  },
  {
    id: 'award-nashik-ceremony',
    src: '/images/profile-gallery/award-nashik-ceremony.webp',
    title: 'Maharashtra Bhushan Shikshak Prerna Award',
    caption:
      'State-level felicitation ceremony honoring educators and environmental champions in Maharashtra.',
    category: 'Awards and Recognition',
    year: '2021',
    location: 'Nashik, Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'award-fossee-trophy',
    src: '/images/gallery/fossee-trophy-plaque.webp',
    title: 'IIT Bombay FOSSEE Appreciation Plaque',
    caption:
      'Institutional recognition trophy conferred by IIT Bombay FOSSEE & Spoken Tutorial project.',
    category: 'Awards and Recognition',
    year: '2024',
    location: 'IIT Bombay',
    aspect: 'landscape',
  },
  {
    id: 'award-aicte-medals',
    src: '/images/profile-gallery/award-aicte-medals.webp',
    title: 'MoE MIC & AICTE Commemorative Recognition',
    caption:
      'Official MoE Innovation Cell & AICTE Innovation Ambassador medallions and honors.',
    category: 'Awards and Recognition',
    year: '2022',
    location: 'MoE Innovation Cell, New Delhi',
    aspect: 'landscape',
  },
  {
    id: 'beyond-cybercrime-stage',
    src: '/images/profile-gallery/beyond-cybercrime-stage.webp',
    title: 'Cyber Crime Helpline Awards Felicitation Stage',
    caption:
      'Stage felicitation recognizing faculty leadership in cyber hygiene and community security education.',
    category: 'Awards and Recognition',
    year: '2017',
    location: 'Pune, Maharashtra',
    aspect: 'landscape',
  },

  // Nobel Laureate Science Conclave
  {
    id: 'nobel-conclave-plenary',
    src: '/images/profile-gallery/nobel-conclave-plenary.webp',
    title: '6th Nobel Laureate Science Conclave Plenary, IIIT Allahabad',
    caption:
      'Selected participant at IIIT Allahabad alongside 8 Nobel Laureates and Turing Awardees for doctoral research discussions.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-joseph-sifakis',
    src: '/images/profile-gallery/nobel-joseph-sifakis.webp',
    title: 'Prof. Joseph Sifakis, Turing Award 2007',
    caption:
      'Direct scholarly interaction with Turing Award Laureate Prof. Joseph Sifakis on computational research.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-serge-haroche',
    src: '/images/profile-gallery/nobel-serge-haroche.webp',
    title: 'Prof. Serge Haroche, Nobel Physics 2012',
    caption:
      'Discussing PhD research perspectives with Nobel Prize in Physics laureate Prof. Serge Haroche.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-jayant-narlikar',
    src: '/images/profile-gallery/nobel-jayant-narlikar.webp',
    title: 'Prof. Jayant Narlikar, Padma Vibhushan',
    caption:
      'Meeting renowned Indian astrophysicist Prof. Jayant Narlikar at the Science Conclave.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-harold-kroto',
    src: '/images/profile-gallery/nobel-harold-kroto.webp',
    title: 'Prof. Sir Harold Kroto, Nobel Chemistry 1996',
    caption:
      'Research conversation with Nobel Laureate in Chemistry Prof. Sir Harold Kroto.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-walter-kohn',
    src: '/images/gallery/nobel-walter-kohn.webp',
    title: 'Prof. Walter Kohn, Nobel Chemistry 1998',
    caption:
      'PhD computational chemistry research interaction with Prof. Walter Kohn at IIIT Allahabad.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },
  {
    id: 'nobel-conclave-iiit',
    src: '/images/gallery/nobel-conclave-iiit.webp',
    title: 'IIIT Allahabad Science Conclave Session',
    caption:
      'Interaction during the 6th Science Conclave of Nobel Laureates & Eminent Scientists.',
    category: 'Nobel Laureate Science Conclave',
    year: '2014',
    location: 'IIIT Allahabad',
    aspect: 'landscape',
  },

  // Teaching and Workshops
  {
    id: 'workshop-c-cpp-lab',
    src: '/images/profile-gallery/workshop-c-cpp-lab.webp',
    title: 'C/C++ Practical Session for MCA Students',
    caption:
      'Spoken Tutorial and IIT Bombay practical laboratory training session for postgraduate computer application cohorts.',
    category: 'Teaching and Workshops',
    year: '2015',
    location: 'SIOM Computer Lab, Pune',
    aspect: 'landscape',
  },
  {
    id: 'workshop-school-girls',
    src: '/images/profile-gallery/workshop-school-girls.webp',
    title: 'PC Training for School Girls, Pune',
    caption:
      'Digital literacy and personal computer fundamentals session conducted for school girls in Pune.',
    category: 'Teaching and Workshops',
    year: '2016',
    location: 'Pune School Outreach',
    aspect: 'landscape',
  },
  {
    id: 'workshop-mca-handson',
    src: '/images/profile-gallery/workshop-mca-handson.webp',
    title: 'Hands-on Workshop for MCA Students',
    caption:
      'Interactive classroom workshop focused on Python, R-Programming, and problem-based software engineering.',
    category: 'Teaching and Workshops',
    year: '2019',
    location: 'Pune, Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'workshop-ipr-sknssm',
    src: '/images/profile-gallery/workshop-ipr-sknssm.webp',
    title: 'IPR Workshop for SKNSSM Faculty, Pune',
    caption:
      'Expert session guiding faculty members through patent drafting, software copyrighting, and trademark filing.',
    category: 'Teaching and Workshops',
    year: '2021',
    location: 'SKNSSM, Pune',
    aspect: 'landscape',
  },
  {
    id: 'workshop-seminar-inaug',
    src: '/images/profile-gallery/workshop-seminar-inaug.webp',
    title: 'National Technical Seminar Inauguration',
    caption:
      'Traditional lamp-lighting ceremony inaugurating a national technical seminar on IT and management.',
    category: 'Teaching and Workshops',
    year: '2018',
    location: 'Pune Auditorium',
    aspect: 'landscape',
  },

  // Academic Conferences
  {
    id: 'conf-iit-patna',
    src: '/images/profile-gallery/conf-iit-patna.webp',
    title: 'Research Paper Presentation, IIT Patna',
    caption:
      'Presenting IoT for Sustainable Agricultural Ecosystem at ICIoTCT 2022, IIT Patna (published by Springer Nature).',
    category: 'Academic Conferences',
    year: '2022',
    location: 'IIT Patna (Springer ICIoTCT)',
    aspect: 'landscape',
  },
  {
    id: 'conf-iim-2011',
    src: '/images/profile-gallery/conf-iim-2011.webp',
    title: 'First Research Paper Presentation, IIM Ahmedabad',
    caption:
      'Presenting "Innovative IT: Green IT" at the 8th AIMS International Conference at IIM Ahmedabad.',
    category: 'Academic Conferences',
    year: '2011',
    location: 'IIM Ahmedabad',
    aspect: 'landscape',
  },
  {
    id: 'conf-rwanda-delegates',
    src: '/images/profile-gallery/conf-rwanda-delegates.webp',
    title: 'International Conference with Rwandan Delegates',
    caption:
      'Academic exchange with visiting researchers and delegates from Rwanda during an international ICT symposium.',
    category: 'Academic Conferences',
    year: '2015',
    location: 'Pune, India',
    aspect: 'landscape',
  },
  {
    id: 'conf-maryland-siom',
    src: '/images/profile-gallery/conf-maryland-siom.webp',
    title: 'Visiting Professor from Maryland University',
    caption:
      'International guest lecture and research interaction with visiting faculty from the University of Maryland.',
    category: 'Academic Conferences',
    year: '2016',
    location: 'SIOM, Pune',
    aspect: 'landscape',
  },
  {
    id: 'conf-mobile-cloning',
    src: '/images/profile-gallery/conf-mobile-cloning.webp',
    title: 'Conference Keynote on Mobile Cloning & Security',
    caption:
      'Delivering an interactive conference keynote addressing mobile cloning threats and personal cyber security.',
    category: 'Academic Conferences',
    year: '2016',
    location: 'Global IT Commune, Pune',
    aspect: 'landscape',
  },
  {
    id: 'conf-pune-speech',
    src: '/images/profile-gallery/conf-pune-speech.webp',
    title: 'Conference Address in Pune',
    caption:
      'Engaging an enthusiastic hall of faculty, researchers, and students during a technology conference in Pune.',
    category: 'Academic Conferences',
    year: '2019',
    location: 'Pune Auditorium',
    aspect: 'landscape',
  },

  // Industry Visits
  {
    id: 'industry-infosys-mysore',
    src: '/images/profile-gallery/industry-infosys-mysore.webp',
    title: 'MCA Students at Infosys, Mysore',
    caption:
      'Coordinating corporate immersion and FOSSEE open-source orientation with faculty and MCA students.',
    category: 'Industry Visits',
    year: '2016',
    location: 'Infosys Training Centre, Mysore',
    aspect: 'landscape',
  },
  {
    id: 'industry-infosys-bangalore',
    src: '/images/gallery/infosys-itc-bangalore.webp',
    title: 'Infosys Bangalore Student Immersion',
    caption:
      'Faculty and student delegation welcomed at the Infosys ITC campus in Bangalore.',
    category: 'Industry Visits',
    year: '2016',
    location: 'Infosys Campus, Bangalore',
    aspect: 'landscape',
  },
  {
    id: 'industry-cybage',
    src: '/images/profile-gallery/industry-cybage.webp',
    title: 'Industry Visit to Cybage Software, Pune',
    caption:
      'MCA student cohort visiting Cybage Software campus in Pune for enterprise SDLC exposure.',
    category: 'Industry Visits',
    year: '2017',
    location: 'Cybage Software, Pune',
    aspect: 'landscape',
  },
  {
    id: 'industry-mesco',
    src: '/images/profile-gallery/industry-mesco.webp',
    title: 'MESCO Industry Visit with MCA Students',
    caption:
      'Hands-on visit with postgraduate students to Maharashtra Ex-Servicemen Corporation (MESCO) Software Training Centre.',
    category: 'Industry Visits',
    year: '2017',
    location: 'MESCO, Pune',
    aspect: 'landscape',
  },
  {
    id: 'industry-toshiba-japan',
    src: '/images/profile-gallery/industry-toshiba-japan.webp',
    title: 'Toshiba Information Systems (Japan) Technical Training',
    caption:
      'Industry–academia technical training briefing for Japanese delegates from Toshiba Information Systems.',
    category: 'Industry Visits',
    year: '2017',
    location: 'Pune, India',
    aspect: 'landscape',
  },
  {
    id: 'industry-semiconductor-ookura',
    src: '/images/profile-gallery/industry-semiconductor-ookura.webp',
    title: 'Semiconductor Consultancy for Mr. Ookura, Japan',
    caption:
      'Specialized hardware architecture and semiconductor manufacturing consultancy session with Mr. Ookura.',
    category: 'Industry Visits',
    year: '2017',
    location: 'Pune Lab',
    aspect: 'landscape',
  },
  {
    id: 'teaching-infosys-mysore-group',
    src: '/images/profile-gallery/teaching-infosys-mysore.webp',
    title: '182-Student Infosys Mysore Academic Tour',
    caption:
      'Postgraduate computer application students alongside faculty at the Infosys global training campus.',
    category: 'Industry Visits',
    year: '2016',
    location: 'Mysore, Karnataka',
    aspect: 'landscape',
  },

  // Student Activities
  {
    id: 'student-project-comp',
    src: '/images/profile-gallery/student-project-comp.webp',
    title: 'MCA Software Project Competition',
    caption:
      'Mentoring winning MCA software engineering teams with certificates of merit at the institutional showcase.',
    category: 'Student Activities',
    year: '2018',
    location: 'SIOM Campus, Pune',
    aspect: 'landscape',
  },
  {
    id: 'student-ethical-hacking',
    src: '/images/profile-gallery/student-ethical-hacking.webp',
    title: 'Ethical Hacking Arena Winners',
    caption:
      'Celebrating student winners of the Ethical Hacking Arena cybersecurity challenge.',
    category: 'Student Activities',
    year: '2019',
    location: 'Pune Campus',
    aspect: 'landscape',
  },
  {
    id: 'student-techtonic',
    src: '/images/profile-gallery/student-techtonic.webp',
    title: 'Techtonic — Sinhgad Karandak Innovation Festival',
    caption:
      'Faculty and student organizers at the Techtonic 2K20 inter-collegiate innovation festival.',
    category: 'Student Activities',
    year: '2020',
    location: 'SIOM, Pune',
    aspect: 'landscape',
  },
  {
    id: 'student-digital-knowledge',
    src: '/images/profile-gallery/student-digital-knowledge.webp',
    title: 'Digital Knowledge International Competition',
    caption:
      'Virtual international competition session uniting student innovators and faculty jury members.',
    category: 'Student Activities',
    year: '2021',
    location: 'Online International Event',
    aspect: 'landscape',
  },

  // Innovation Activities
  {
    id: 'innovation-ambassador-seal',
    src: '/images/profile-gallery/innovation-ambassador-seal.webp',
    title: 'MoE Innovation Ambassador Seal (SIA2022163045)',
    caption:
      'Official Ministry of Education Innovation Cell (MIC) and AICTE Innovation Ambassador credential.',
    category: 'Innovation Activities',
    year: '2022',
    location: 'MoE Innovation Cell',
    aspect: 'square',
  },
  {
    id: 'innovation-toycathon-award',
    src: '/images/gallery/toycathon-evaluator-award.webp',
    title: 'Toycathon National Evaluator Citation (6 Union Ministries)',
    caption:
      'Letter of appreciation signed by 6 Union Ministries of the Government of India for national prototype evaluation.',
    category: 'Innovation Activities',
    year: '2021',
    location: 'Government of India',
    aspect: 'landscape',
  },
  {
    id: 'student-amrut-juice',
    src: '/images/profile-gallery/student-amrut-juice.webp',
    title: 'Student Startup Pitch: Amrut Juice (IIC)',
    caption:
      'Mentoring student entrepreneurship and prototype pitching under the 3-Star Institution Innovation Council.',
    category: 'Innovation Activities',
    year: '2021',
    location: 'IIC Seminar Hall, Pune',
    aspect: 'landscape',
  },

  // Research Activities
  {
    id: 'research-phd-convocation',
    src: '/images/gallery/phd-convocation-bvp.webp',
    title: 'PhD Award — Bharati Vidyapeeth 19th Convocation',
    caption:
      'Conferred Doctorate in Computer Application for Knowledge Management Framework in Computational Chemistry.',
    category: 'Research Activities',
    year: '2018',
    location: 'Bharati Vidyapeeth University, Pune',
    aspect: 'landscape',
  },
  {
    id: 'research-fossee-team',
    src: '/images/gallery/fossee-appreciation-team.webp',
    title: 'IIT Bombay FOSSEE & Spoken Tutorial Coordinator Team',
    caption:
      'With IIT Bombay FOSSEE team advancing open-source R-Programming migration and national Moodle FDP.',
    category: 'Research Activities',
    year: '2024',
    location: 'IIT Bombay, Mumbai',
    aspect: 'landscape',
  },
  {
    id: 'research-fossee-iitb',
    src: '/images/gallery/fossee-iit-bombay.webp',
    title: 'Receiving IIT Bombay Knowledge Tree Award',
    caption:
      'Receiving appreciation plaque from IIT Bombay for open-source R-Language lab migration and faculty training.',
    category: 'Research Activities',
    year: '2024',
    location: 'IIT Bombay',
    aspect: 'landscape',
  },

  // Social Contributions
  {
    id: 'milestone-kargani-panchayat',
    src: '/images/profile-gallery/milestone-kargani-panchayat.webp',
    title: 'Civic Appreciation from Kargani Gram Panchayat',
    caption:
      'Civic felicitation from his native village Kargani Gram Panchayat for educational and community service.',
    category: 'Social Contributions',
    year: '2021',
    location: 'Kargani, Sangli',
    aspect: 'landscape',
  },
  {
    id: 'milestone-tree-plantation',
    src: '/images/profile-gallery/milestone-tree-plantation.webp',
    title: 'Rural Afforestation & Tree Plantation Drive',
    caption:
      'Community afforestation and nature conservation drive across rural Maharashtra hillsides.',
    category: 'Social Contributions',
    year: '2016',
    location: 'Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'milestone-food-serving',
    src: '/images/profile-gallery/milestone-food-serving.webp',
    title: 'Community Meal Distribution for Homeless Citizens',
    caption:
      'Direct community outreach distributing meals to homeless citizens in Pune.',
    category: 'Social Contributions',
    year: '2023',
    location: 'Pune, Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'beyond-tree-plantation',
    src: '/images/profile-gallery/beyond-tree-plantation.webp',
    title: 'Green Initiative & Environmental Awareness',
    caption:
      'Student and faculty tree plantation program linking ecological responsibility with academic service.',
    category: 'Social Contributions',
    year: '2019',
    location: 'Pune Hills',
    aspect: 'landscape',
  },

  // Professional Moments
  {
    id: 'milestone-bos-felicitation',
    src: '/images/profile-gallery/milestone-bos-felicitation.webp',
    title: 'Board of Studies (BoS) Felicitation at SGM College, Karad',
    caption:
      'Felicitated for academic governance as Board of Studies Member at Rayat Shikshan Sanstha’s SGM College.',
    category: 'Professional Moments',
    year: '2023',
    location: 'Karad, Maharashtra',
    aspect: 'landscape',
  },
  {
    id: 'portrait-campus',
    src: '/images/portraits/portrait-campus.webp',
    title: 'Dr. Sunil Khilari — Executive Academic Portrait',
    caption: 'Educator, Researcher & Technology Innovator across 30 years in industry and academia.',
    category: 'Professional Moments',
    year: '2026',
    location: 'Pune, Maharashtra',
    aspect: 'square',
  },
  {
    id: 'portrait-keynote',
    src: '/images/portraits/portrait-keynote.webp',
    title: 'Keynote Address on Innovation & Digital Education',
    caption: 'Delivering keynote sessions on AI, IoT, IPR, and technology-enabled education.',
    category: 'Professional Moments',
    year: '2025',
    location: 'Academic Conference',
    aspect: 'square',
  },
  {
    id: 'portrait-office',
    src: '/images/portraits/portrait-office.webp',
    title: 'Academic Leadership & Research Mentorship',
    caption: 'Guiding doctoral scholars, patent filings, and funded consultancy projects.',
    category: 'Professional Moments',
    year: '2025',
    location: 'Pune, Maharashtra',
    aspect: 'square',
  },
  {
    id: 'portrait-award',
    src: '/images/portraits/portrait-award.webp',
    title: 'Academic Excellence Recognition',
    caption: 'Honored with national and international citations for teaching and research impact.',
    category: 'Professional Moments',
    year: '2025',
    location: 'Pune, India',
    aspect: 'square',
  },
];
