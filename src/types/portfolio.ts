export type NavSectionId =
  | 'home'
  | 'about'
  | 'research'
  | 'innovation'
  | 'publications'
  | 'achievements'
  | 'nobel-laureates'
  | 'teaching'
  | 'testimonials'
  | 'student-community'
  | 'gallery'
  | 'contact';

export type ResearchTopic =
  | 'All'
  | 'AI & IoT'
  | 'Smart Agriculture'
  | 'Data Science & BI'
  | 'Cyber Security'
  | 'Knowledge Management'
  | 'Digital Education';

export type PublicationType =
  | 'All'
  | 'Research Paper'
  | 'Book Chapter'
  | 'Conference Publication';

export interface ResearchFocusArea {
  id: Exclude<ResearchTopic, 'All'>;
  title: string;
  description: string;
  accent: 'green' | 'gold';
}

export interface ImpactMetric {
  id: string;
  value: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  accent: 'green' | 'gold';
}

export type IndexingSource = 'Scopus' | 'WoS' | 'UGC-CARE' | 'Peer Reviewed';

export interface AcademicProfileItem {
  id: string;
  platform: string;
  shortName: string;
  identifierLabel: string;
  identifierValue: string;
  url: string;
  category: 'Citation Index' | 'Author Registry' | 'Research Network';
}

export interface PublicationItem {
  id: number;
  title: string;
  venue: string;
  publisher?: string;
  pubType?: Exclude<PublicationType, 'All'>;
  indexing?: IndexingSource;
  monthYear?: string;
  doi?: string;
  issnOrIsbn: string;
  year: number;
  topic: Exclude<ResearchTopic, 'All'>;
  primaryUrl?: string;
  secondaryUrl?: string;
  urlVerifiedNote?: string;
}

export interface PatentItem {
  sn: number;
  patentNo: string;
  year: number | null;
  title: string;
  field: string;
  date: string;
  country: string;
  status: 'Granted' | 'Published';
  inventors?: string;
}

export interface CopyrightItem {
  sn: number;
  copyrightNo: string;
  year: number;
  title: string;
  field: string;
  date: string;
  country: string;
  details: string;
}

export interface TrademarkItem {
  sn: number;
  trademarkNo: string;
  year: number;
  classNo: string;
  field: string;
  date: string;
  country: string;
}

export interface BookItem {
  sn: number;
  title: string;
  publisher: string;
  shortPublisher: string;
  year: string;
  shortYear: string;
  isbn: string;
  audience: string;
  coverImage?: string;
  featured?: boolean;
}

export interface ConsultancyProject {
  sn: number;
  year: string;
  body: string;
  grant: string;
  title: string;
  details: string;
  technologies?: string[];
  outcome?: string;
  photoSrc?: string;
  referenceCode?: string;
}

export type TestimonialCategory =
  | 'MCA & PhD Students'
  | 'Faculty & Co-Authors'
  | 'Research & Alumni';

export interface StudentTestimonialItem {
  id: string;
  author: string;
  role: string;
  channel: 'WhatsApp' | 'LinkedIn' | 'Email';
  category: TestimonialCategory;
  dateLabel?: string;
  contextLabel: string;
  quote: string;
  translationNote?: string;
  screenshotSrc: string;
  featured?: boolean;
}

export type CommunityTheme =
  | 'Classroom & Lab Mentorship'
  | 'School & Rural Outreach'
  | 'Seminars, FDPs & IIT Bombay'
  | 'Field Tours & Celebrations';

export interface CommunityMomentItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  theme: CommunityTheme;
  year?: string;
  location: string;
}

export interface ExperienceItem {
  yearLabel: string;
  employer: string;
  role: string;
  highlights: string;
  accent: 'green' | 'gold';
}

export interface DegreeBadgeItem {
  badge: string;
  title: string;
  institution: string;
  meritNote?: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
  category: 'International' | 'National' | 'Institutional' | 'Civic';
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface NationalRoleItem {
  id: string;
  title: string;
  description: string;
  accent: 'green' | 'gold';
}

export interface TeachingContributionGroup {
  category: string;
  items: string[];
}

export type GalleryCategory =
  | 'All'
  | 'Awards and Recognition'
  | 'Nobel Laureate Science Conclave'
  | 'Teaching and Workshops'
  | 'Academic Conferences'
  | 'Industry Visits'
  | 'Student Activities'
  | 'Innovation Activities'
  | 'Research Activities'
  | 'Social Contributions'
  | 'Professional Moments';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  year: string;
  location: string;
  aspect: 'square' | 'landscape';
}
