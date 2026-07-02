export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  published: boolean;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  categoryId: string;
  tagIds: string[];
  featuredImage: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  views: number;
  likes: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Projects' | 'Programs' | 'Events' | 'Design & Media' | 'Partnerships';
  featured: boolean;
  image: string;
  gallery: string[];
  techStack: string[];
  partners: string[];
  timeline: string;
  metrics: { label: string; value: string }[];
  caseStudy?: string;
  githubUrl?: string;
  externalUrl?: string;
  status: 'Active' | 'Completed' | 'Upcoming';
}

export interface SpeakingEngagement {
  id: string;
  eventTitle: string;
  role: 'Keynote Speaker' | 'Panelist' | 'Workshop Facilitator' | 'Guest Speaker';
  description: string;
  date: string;
  location: string;
  category: 'Conferences' | 'Panel Discussions' | 'Workshops' | 'Training Sessions' | 'Webinars' | 'Podcast';
  slidesUrl?: string;
  videoUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  text: string;
  category: 'Colleagues' | 'Partners' | 'Mentors' | 'Clients' | 'Participants' | 'Friends' | 'Founders' | 'Community Members';
  avatar: string;
  linkedinUrl?: string;
  featured: boolean;
  videoUrl?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  rating: number;
  reviewText: string;
  progressPercent: number;
}

export interface ToolkitItem {
  id: string;
  name: string;
  category: 'Software' | 'AI Tools' | 'Hardware' | 'Productivity';
  description: string;
  logo: string;
  url?: string;
}

export interface FavoriteArticle {
  id: string;
  title: string;
  source: string;
  readTime: string;
  category: string;
  url: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  active: boolean;
}

export interface TimelineEntry {
  id: string;
  year: number;
  title: string;
  description: string;
}

export interface NowStatus {
  location: string;
  timeZone: string;
  focusMode: string;
  energyLevel: 'High' | 'Medium' | 'Low';
  currentSeason: string;
  latestReflection: string;
  currentlyReadingBookId?: string;
}

export interface SiteSettings {
  logoText: string;
  brandColors: {
    primary: string;
    secondary: string;
  };
  contactEmail: string;
  bioHeading: string;
  bioSubheading: string;
  bioDescription: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    github?: string;
    email?: string;
  };
}

export interface CustomStoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  description: string;
}

export interface AnalyticsSummary {
  metrics: {
    pageviews: number;
    subscribers: number;
    contacts: number;
    downloads: number;
  };
  popularArticles: { id: string; title: string; views: number; likes: number }[];
  popularProjects: { id: string; title: string; category: string }[];
  devices: { desktop: number; mobile: number; tablet: number };
  countries: { name: string; count: number }[];
  referrers: { name: string; count: number }[];
}

export interface MediaFile {
  name: string;
  url: string;
  size: number;
  createdAt: string;
}
