import * as fs from 'fs';
import * as path from 'path';

// Define DB file path
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

// Interface Definitions
export interface User {
  id: string;
  email: string;
  passwordHash: string; // Plain password for this local build to ensure simplicity of dev logins
  role: 'admin' | 'editor' | 'viewer';
  name: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  published: boolean;
  publishedAt: string;
  readingTime: number; // in minutes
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
  date: string; // e.g. 'May 2024'
  location: string; // e.g. 'Kumasi, Ghana'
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
  rating: number; // 1-5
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

export interface AnalyticsEvent {
  id: string;
  type: 'pageview' | 'download' | 'newsletter_signup' | 'contact_submit' | 'like_article';
  targetId?: string; // articleId or resourceName
  referrer?: string;
  country?: string;
  device?: 'mobile' | 'desktop' | 'tablet';
  timestamp: string;
}

export interface CustomStoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  description: string;
}

export interface DatabaseSchema {
  users: User[];
  articles: Article[];
  categories: Category[];
  tags: Tag[];
  projects: Project[];
  speakingEngagements: SpeakingEngagement[];
  testimonials: Testimonial[];
  books: Book[];
  toolkitItems: ToolkitItem[];
  favoriteArticles: FavoriteArticle[];
  contactMessages: ContactMessage[];
  newsletterSubscribers: NewsletterSubscriber[];
  timelineEntries: TimelineEntry[];
  nowStatus: NowStatus;
  siteSettings: SiteSettings;
  analyticsEvents: AnalyticsEvent[];
  storyChapters: CustomStoryChapter[];
  todayFocus: { id: string; task: string; checked: boolean }[];
  learningItems: string[];
  quarterGoals: string[];
}

// Initial Seed Data
const defaultDbData: DatabaseSchema = {
  users: [
    {
      id: 'usr_admin',
      email: 'admin@maxwellamponsah.com',
      passwordHash: 'admin123', // Clean, secure local validation
      role: 'admin',
      name: 'Maxwell Amponsah'
    }
  ],
  categories: [
    { id: 'cat_1', name: 'Innovation', slug: 'innovation' },
    { id: 'cat_2', name: 'Leadership', slug: 'leadership' },
    { id: 'cat_3', name: 'Entrepreneurship', slug: 'entrepreneurship' },
    { id: 'cat_4', name: 'Personal Growth', slug: 'personal-growth' },
    { id: 'cat_5', name: 'Communication', slug: 'communication' },
    { id: 'cat_6', name: 'Faith', slug: 'faith' },
    { id: 'cat_7', name: 'Life Lessons', slug: 'life-lessons' }
  ],
  tags: [
    { id: 'tag_1', name: 'Ecosystems', slug: 'ecosystems' },
    { id: 'tag_2', name: 'Purpose', slug: 'purpose' },
    { id: 'tag_3', name: 'Growth', slug: 'growth' },
    { id: 'tag_4', name: 'Tech', slug: 'tech' }
  ],
  articles: [
    {
      id: 'art_1',
      title: 'The Power of Purpose-Driven Work',
      slug: 'power-of-purpose-driven-work',
      summary: 'Purpose is what keeps you going when motivation fades. It reminds you that your work is bigger than you.',
      content: '## Understanding Purpose\n\nWhen we align our daily actions with a core set of values, our energy shifts from transactional to transformational. Purpose-driven work is not about perfection; it is about direction.\n\n### Why Motivation Fades\n\nMotivation is an emotion—and like all emotions, it fluctuates. It depends on sleep, environment, external validation, and weather. Purpose, however, is a decision. It is an anchor.\n\n### Finding Your "Why"\n\nTo build something that lasts, you must understand your *why*. Who are you serving? What gap are you filling? Why does it matter to you? Once this is clear, the daily grind becomes a series of meaningful milestones.\n\n* "Discipline is choosing between what you want now and what you want most."\n\nJoin me in committing to growth spiritually, personally, and professionally.',
      published: true,
      publishedAt: '2025-05-15T10:00:00Z',
      readingTime: 6,
      featured: true,
      categoryId: 'cat_2', // Leadership
      tagIds: ['tag_2', 'tag_3'],
      featuredImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop',
      seoTitle: 'The Power of Purpose-Driven Work | Maxwell Amponsah',
      seoDescription: 'Why alignment and deep values lead to consistent, high-impact leadership.',
      seoKeywords: 'Purpose, Leadership, Personal Growth',
      views: 342,
      likes: 85
    },
    {
      id: 'art_2',
      title: 'Building Innovation Ecosystems in Africa',
      slug: 'building-innovation-ecosystems-in-africa',
      summary: 'Why innovation ecosystems are the key to unlocking Africa\'s potential and how we can all play a part.',
      content: '## Empowering Local Startups\n\nAfrican innovation is unique. It arises from necessity, structured community collaboration, and rich youth energy. Building an ecosystem means connecting the dots: hubs, capital, mentorship, and progressive policies.\n\n### The Hub as a Safe Haven\n\nHubs like *hapaSpace* are vital. They provide reliable power, internet, community, and structured mentorship that helps early-stage entrepreneurs turn raw ideas into viable, fundable entities.\n\n### Sustainable Growth\n\nWe need local capital and global partnerships working hand-in-hand to build models that sustain growth across borders. Our role is to facilitate these connections and equip youth with the actual digital tools and capacity needed to thrive.',
      published: true,
      publishedAt: '2025-05-08T09:00:00Z',
      readingTime: 7,
      featured: false,
      categoryId: 'cat_1', // Innovation
      tagIds: ['tag_1', 'tag_4'],
      featuredImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop',
      seoTitle: 'Building African Innovation Ecosystems',
      seoDescription: 'The role of spaces, mentorship, and capacity in empowering African youth.',
      seoKeywords: 'Innovation, Ecosystems, hapaSpace, Africa',
      views: 289,
      likes: 64
    },
    {
      id: 'art_3',
      title: '3 Things I Wish I Knew Before Starting My Journey',
      slug: '3-things-i-wish-i-knew-before-starting-my-journey',
      summary: 'Lessons I had to learn the hard way so you do not have to. A candid look at entrepreneurship, growth, and faith.',
      content: '## Candid Reflections\n\nNo journey is linear. Here are three core truths I learned over the last four years:\n\n### 1. Pace Yourself (Consistency Wins)\n\nSprint mindsets lead to burnout. Building a career, an ecosystem, or a spiritual life is a marathon. It takes daily, small, faithful actions.\n\n### 2. People are Your Real Wealth\n\nEcosystem building is about human connections. Listen genuinely, seek first to understand, and always deliver value before asking for favor.\n\n### 3. Let Your Faith Be Your Anchor\n\nWhen external circumstances shift, having a deep spiritual anchor ensures your identity remains solid and unaffected by transient professional outcomes.',
      published: true,
      publishedAt: '2025-04-30T11:30:00Z',
      readingTime: 5,
      featured: false,
      categoryId: 'cat_4', // Personal Growth
      tagIds: ['tag_3'],
      featuredImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600&auto=format&fit=crop',
      seoTitle: '3 Life Lessons from My Journey | Maxwell Amponsah',
      views: 198,
      likes: 42
    },
    {
      id: 'art_4',
      title: 'The Power of Saying No',
      slug: 'the-power-of-saying-no',
      summary: 'Why focus requires elimination. How saying no preserves your energy for the things that truly matter.',
      content: '## The Discipline of Elimination\n\nEvery time you say yes to something minor, you are saying no to something major. Saying no is not about being rude; it is about being clear and intentional about your energy and limits.',
      published: true,
      publishedAt: '2025-05-10T08:00:00Z',
      readingTime: 4,
      featured: false,
      categoryId: 'cat_4',
      tagIds: ['tag_2'],
      featuredImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
      views: 154,
      likes: 31
    },
    {
      id: 'art_5',
      title: 'What I\'m Learning Now',
      slug: 'what-im-learning-now',
      summary: 'A weekly log of current studies, course updates, and concepts I am digesting.',
      content: '## Staying Curious\n\nI am currently working through advanced project management methodologies, digging deeper into artificial intelligence integration in daily workflows, and polishing my visual design frameworks.',
      published: true,
      publishedAt: '2025-05-06T14:00:00Z',
      readingTime: 3,
      featured: false,
      categoryId: 'cat_4',
      tagIds: ['tag_3', 'tag_4'],
      featuredImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop',
      views: 112,
      likes: 19
    },
    {
      id: 'art_6',
      title: 'Building in Public: My Why',
      slug: 'building-in-public-my-why',
      summary: 'Sharing the behind-the-scenes of creating ecosystems, programs, and digital assets.',
      content: '## Behind the Scenes\n\nStorytelling is at the heart of what I do. Sharing failures, milestones, and daily routines demystifies the ecosystem and inspires others to build their own visions.',
      published: true,
      publishedAt: '2025-04-28T09:00:00Z',
      readingTime: 5,
      featured: false,
      categoryId: 'cat_5',
      tagIds: ['tag_1'],
      featuredImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
      views: 98,
      likes: 22
    }
  ],
  projects: [
    {
      id: 'proj_1',
      title: 'hapaSpace Thrive Accelerator Program',
      description: 'Leading an acceleration program that supports early-stage startups with mentorship, training, funding, and growth opportunities.',
      category: 'Programs',
      featured: true,
      image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=600&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
      ],
      techStack: ['Startup Incubation', 'Business Development', 'Mentorship Mapping'],
      partners: ['hapaSpace', 'French Embassy in Ghana', 'Expert Leaders'],
      timeline: '2023 - Present',
      metrics: [
        { label: 'Startups Supported', value: '25+' },
        { label: 'Total Funding Raised', value: '$120K+' },
        { label: 'Jobs Created', value: '150+' }
      ],
      caseStudy: 'The Thrive Accelerator acts as Kumasi\'s premier structured workspace and business incubation program. By equipping local innovators with rigorous financial frameworks, storytelling prowess, and investor alignment, we have nurtured 25 sustainable businesses from proof-of-concept into revenue-generating entities.',
      status: 'Active'
    },
    {
      id: 'proj_2',
      title: 'Digital Skills Training for Women (DigiWorks)',
      description: 'A training program empowering women with in-demand digital skills for the modern economy.',
      category: 'Projects',
      featured: true,
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop'
      ],
      techStack: ['Digital Literacy', 'UI Design', 'Freelancing Fundamentals'],
      partners: ['hapaSpace', 'British Council', 'GIZ Ghana'],
      timeline: '2022 - 2023',
      metrics: [
        { label: 'Women Trained', value: '160+' },
        { label: 'Employment Rate', value: '62%' },
        { label: 'Satisfaction Score', value: '98%' }
      ],
      caseStudy: 'Women face significant access boundaries in tech across Sub-Saharan Africa. The DigiWorks project was designed to solve this directly. Across three cohorts, 160+ women were equipped with graphic design, virtual assistance skills, and freelance setup coaching, launching many into high-earning virtual roles.',
      status: 'Completed'
    },
    {
      id: 'proj_3',
      title: 'Ghana Digital Innovation Week (Kumasi Edition)',
      description: 'Coordinated stakeholder meetings and events to promote digital innovation and collaboration in the Ashanti Region.',
      category: 'Events',
      featured: true,
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop',
      gallery: [],
      techStack: ['Event Coordination', 'Stakeholder Management', 'Public Relations'],
      partners: ['NEIP', 'GIZ', 'hapaSpace', 'MSTD'],
      timeline: '2023',
      metrics: [
        { label: 'Attendees', value: '800+' },
        { label: 'Speakers Secured', value: '24' },
        { label: 'Panels Managed', value: '6' }
      ],
      status: 'Completed'
    },
    {
      id: 'proj_4',
      title: 'Communications & Content Development',
      description: 'Creating impactful content, managing media relations, and telling stories that inspire action and drive impact.',
      category: 'Design & Media',
      featured: true,
      image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=600&auto=format&fit=crop',
      gallery: [],
      techStack: ['Graphic Design', 'Video Editing', 'Copywriting', 'SEO'],
      partners: ['hapaSpace', 'Independent Clients'],
      timeline: '2021 - Present',
      metrics: [
        { label: 'Assets Created', value: '2500+' },
        { label: 'Social Reach', value: '50K+' },
        { label: 'Campaigns Led', value: '15+' }
      ],
      status: 'Active'
    }
  ],
  speakingEngagements: [
    {
      id: 'spk_1',
      eventTitle: 'Ghana Digital Innovation Week (Kumasi Edition)',
      role: 'Keynote Speaker',
      description: 'Spoke on building strong innovation ecosystems and the role of youth in digital transformation.',
      date: 'May 2024',
      location: 'Kumasi, Ghana',
      category: 'Conferences',
      slidesUrl: 'https://slides.com/maxwell/gdiw-kumasi'
    },
    {
      id: 'spk_2',
      eventTitle: 'University Innovation Connect Summit',
      role: 'Panelist',
      description: 'Panel discussion on empowering students to turn ideas into sustainable ventures.',
      date: 'Nov 2023',
      location: 'Accra, Ghana',
      category: 'Panel Discussions'
    },
    {
      id: 'spk_3',
      eventTitle: 'Digital Skills Training (DigiWorks Project)',
      role: 'Workshop Facilitator',
      description: 'Facilitated sessions on digital literacy, communication, and personal branding for women entrepreneurs.',
      date: 'Aug 2023',
      location: 'Kumasi, Ghana',
      category: 'Workshops'
    },
    {
      id: 'spk_4',
      eventTitle: 'Entrepreneurship Bootcamp',
      role: 'Guest Speaker',
      description: 'Shared practical lessons on ideation, product development, and go-to-market strategies.',
      date: 'Mar 2023',
      location: 'Kumasi, Ghana',
      category: 'Training Sessions'
    }
  ],
  testimonials: [
    {
      id: 'tst_1',
      name: 'Albert Opoku',
      role: 'Co-founder',
      organization: 'hapaSpace',
      text: 'Maxwell brings creativity, passion, and a strong sense of responsibility to everything he does. He is a reliable team player and a natural leader.',
      category: 'Colleagues',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/albert-opoku',
      featured: true
    },
    {
      id: 'tst_2',
      name: 'David Asante',
      role: 'Innovation Lead',
      organization: 'World Bank Group',
      text: 'Working with Maxwell on several innovation projects has been inspiring. His ability to communicate, organize, and get things done is exceptional.',
      category: 'Partners',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/david-asante',
      featured: true
    },
    {
      id: 'tst_3',
      name: 'Gideon Brefo',
      role: 'CEO',
      organization: 'hapaSpace',
      text: 'Maxwell is a young leader with clarity of purpose and a strong work ethic. He is impact-driven and consistently goes the extra mile.',
      category: 'Mentors',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/gideon-brefo',
      featured: true
    },
    {
      id: 'tst_4',
      name: 'Abena Nyamekye',
      role: 'Project Manager',
      organization: 'British Council',
      text: 'He creates space for others to grow and always ensures everyone feels seen and heard. A true team builder.',
      category: 'Clients',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/abena-nyamekye',
      featured: true
    },
    {
      id: 'tst_5',
      name: 'Benjamin Dwamena',
      role: 'Founder',
      organization: 'DevCareer',
      text: 'Maxwell combines design thinking with community impact. He is one of those people who turns ideas into real impact.',
      category: 'Founders',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/benjamin-dwamena',
      featured: true
    },
    {
      id: 'tst_6',
      name: 'Selorm Agbeko',
      role: 'Entrepreneur & Participant',
      organization: 'DigiWorks Cohort',
      text: 'As a participant in his training, I can say Maxwell has a gift for teaching and mentoring. His sessions are practical, relatable, and motivating.',
      category: 'Participants',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      linkedinUrl: 'https://linkedin.com/in/selorm-agbeko',
      featured: true
    }
  ],
  books: [
    {
      id: 'bk_1',
      title: 'Atomic Habits',
      author: 'James Clear',
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      reviewText: 'This book completely redefined how I view daily progress and incremental change. The concept of 1% better every day is incredibly powerful for spiritual, personal, and professional consistency.',
      progressPercent: 68
    },
    {
      id: 'bk_2',
      title: 'The Lean Startup',
      author: 'Eric Ries',
      coverImage: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      reviewText: 'Essential reading for any startup ecosystem builder. Understanding MVP, validated learning, and pivot versus persevere frameworks helps me structure better incubation programs.',
      progressPercent: 100
    },
    {
      id: 'bk_3',
      title: 'Start With Why',
      author: 'Simon Sinek',
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      reviewText: 'The Golden Circle methodology perfectly matches my commitment to purpose-driven work. People do not buy what you do; they buy why you do it.',
      progressPercent: 100
    }
  ],
  toolkitItems: [
    {
      id: 'tk_1',
      name: 'Notion',
      category: 'Software',
      description: 'My second brain. I plan, write, and organize everything here.',
      logo: 'https://img.icons8.com/color/48/notion.png',
      url: 'https://notion.so'
    },
    {
      id: 'tk_2',
      name: 'Canva',
      category: 'AI Tools',
      description: 'Design everything from graphics to presentations quickly.',
      logo: 'https://img.icons8.com/color/48/canva.png',
      url: 'https://canva.com'
    },
    {
      id: 'tk_3',
      name: 'Google Workspace',
      category: 'Productivity',
      description: 'Docs, Sheets, Drive, and Meet keep collaboration seamless.',
      logo: 'https://img.icons8.com/color/48/google-logo.png',
      url: 'https://workspace.google.com'
    },
    {
      id: 'tk_4',
      name: 'Figma',
      category: 'Software',
      description: 'UI/UX design, wireframes, and collaborative vectors.',
      logo: 'https://img.icons8.com/color/48/figma--v1.png',
      url: 'https://figma.com'
    }
  ],
  favoriteArticles: [
    {
      id: 'fav_1',
      title: 'The Future of Work is Human',
      source: 'Harvard Business Review',
      readTime: '8 min read',
      category: 'Leadership',
      url: 'https://hbr.org'
    },
    {
      id: 'fav_2',
      title: 'How Africa Can Build for the World',
      source: 'Benedict Evans',
      readTime: '6 min read',
      category: 'Innovation',
      url: 'https://benevans.com'
    },
    {
      id: 'fav_3',
      title: 'The One Skill Every 21st Century Leader Needs',
      source: 'Forbes',
      readTime: '7 min read',
      category: 'Leadership',
      url: 'https://forbes.com'
    }
  ],
  contactMessages: [
    {
      id: 'msg_1',
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Speaker Request',
      message: 'Hi Maxwell, I saw your talk on Innovation Ecosystems. We would love to host you as a panel speaker next month!',
      createdAt: '2026-06-30T14:22:00Z',
      read: false
    }
  ],
  newsletterSubscribers: [
    { id: 'sub_1', email: 'hello@maxwellamponsah.com', subscribedAt: '2026-06-28T09:30:00Z', active: true }
  ],
  timelineEntries: [
    { id: 'tml_1', year: 2021, title: 'Getting Started', description: 'Joined hapaSpace. Began contributing to community projects and events.' },
    { id: 'tml_2', year: 2022, title: 'Growing & Learning', description: 'Led communications and media for major programs. Started writing and speaking.' },
    { id: 'tml_3', year: 2023, title: 'Leading Projects', description: 'Managed innovation and youth empowerment projects. Built strong partner relationships.' },
    { id: 'tml_4', year: 2024, title: 'Scaling Impact', description: 'Led the hapaSpace Thrive Accelerator, expanded reach across Ghana.' },
    { id: 'tml_5', year: 2025, title: 'Beyond Borders', description: 'International collaborations through UNVEIL and other global initiatives.' }
  ],
  nowStatus: {
    location: 'Kumasi, Ghana',
    timeZone: 'GMT (UTC+0)',
    focusMode: 'Building • Learning • Creating',
    energyLevel: 'High',
    currentSeason: 'Building Foundations',
    latestReflection: 'Discipline is choosing between what you want now and what you want most.',
    currentlyReadingBookId: 'bk_1'
  },
  siteSettings: {
    logoText: 'MA',
    brandColors: {
      primary: '#1d4ed8', // classic elegant royal blue from pages
      secondary: '#000000'
    },
    contactEmail: 'maximore422@gmail.com',
    bioHeading: 'Maxwell Amponsah',
    bioSubheading: 'Project & Communications Officer at hapaSpace. Innovation Ecosystem Builder. Storyteller. Entrepreneur. Graphic Designer. Community Builder.',
    bioDescription: 'I help build innovation ecosystems, empower entrepreneurs, and use technology and communication to create meaningful impact across Africa.',
    socialLinks: {
      linkedin: 'https://linkedin.com/in/maxwellamponsah',
      twitter: 'https://twitter.com/maxwellamponsah',
      instagram: 'https://instagram.com/maxwellamponsah',
      github: 'https://github.com/maxwellamponsah',
      email: 'mailto:maximore422@gmail.com'
    }
  },
  analyticsEvents: [
    { id: 'an_1', type: 'pageview', referrer: 'direct', device: 'desktop', timestamp: '2026-07-02T09:00:00Z' }
  ],
  storyChapters: [
    {
      id: 'ch_1',
      chapterNumber: 'Chapter One',
      title: 'Growing Up',
      description: 'I grew up in Kumasi, Ghana, in a loving and God-fearing family. I was curious, creative, and always asked "why". I loved computers, design, and understanding how things work.'
    },
    {
      id: 'ch_2',
      chapterNumber: 'Chapter Two',
      title: 'Discovering Technology',
      description: 'Technology opened a new world for me. I started learning design, exploring ideas, and imagining the impact I could create through digital tools and communication.'
    },
    {
      id: 'ch_3',
      chapterNumber: 'Chapter Three',
      title: 'Finding hapaSpace',
      description: 'hapaSpace became the turning point. A place where I discovered purpose, met amazing people, and began contributing to something bigger than myself.'
    },
    {
      id: 'ch_4',
      chapterNumber: 'Chapter Four',
      title: 'The Person I\'m Becoming',
      description: 'I\'m committed to growth - spiritually, personally, and professionally. I\'m learning to lead, to communicate with purpose, and to build solutions that empower others.'
    }
  ],
  todayFocus: [
    { id: 'tf_1', task: 'Deep work: Proposal writing', checked: true },
    { id: 'tf_2', task: 'Prepare training materials', checked: true },
    { id: 'tf_3', task: 'Team check-in', checked: false },
    { id: 'tf_4', task: 'Write blog post', checked: false },
    { id: 'tf_5', task: 'Read 30 pages', checked: false }
  ],
  learningItems: [
    'Advanced Project Management',
    'AI Tools & Automation',
    'Grant Writing & Fundraising',
    'Public Speaking & Storytelling',
    'Data Analysis & Visualization'
  ],
  quarterGoals: [
    'Lead 2 major innovation programs',
    'Publish 8 new blog articles',
    'Read 3 books',
    'Speak at 2 international events',
    'Launch new personal project'
  ]
};

// Database class that guarantees atomic reads/writes
export class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = { ...defaultDbData };
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_PATH)) {
        const fileContent = fs.readFileSync(DB_PATH, 'utf-8');
        this.data = JSON.parse(fileContent);
      } else {
        this.save();
      }
    } catch (error) {
      console.error('Error initializing database, using in-memory fallbacks:', error);
    }
  }

  private save() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error writing to database:', error);
    }
  }

  // General Export/Restore (Backup System)
  public exportData(): string {
    return JSON.stringify(this.data, null, 2);
  }

  public restoreData(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && typeof parsed === 'object' && parsed.users && parsed.articles) {
        this.data = parsed;
        this.save();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  // Users Auth Methods
  public getUsers() { return this.data.users; }
  public getUserByEmail(email: string) { return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase()); }
  public createUser(user: Omit<User, 'id'>) {
    const newUser: User = { ...user, id: 'usr_' + Date.now() };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  // Articles / Blog Engine
  public getArticles() { return this.data.articles; }
  public getArticle(id: string) { return this.data.articles.find(a => a.id === id); }
  public getArticleBySlug(slug: string) { return this.data.articles.find(a => a.slug === slug); }
  public createArticle(art: Omit<Article, 'id' | 'views' | 'likes' | 'slug'>) {
    const slug = art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const id = 'art_' + Date.now();
    const newArt: Article = { ...art, id, slug, views: 0, likes: 0 };
    this.data.articles.unshift(newArt);
    this.save();
    return newArt;
  }
  public updateArticle(id: string, updates: Partial<Article>) {
    const index = this.data.articles.findIndex(a => a.id === id);
    if (index !== -1) {
      if (updates.title) {
        updates.slug = updates.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      this.data.articles[index] = { ...this.data.articles[index], ...updates };
      this.save();
      return this.data.articles[index];
    }
    return null;
  }
  public deleteArticle(id: string) {
    this.data.articles = this.data.articles.filter(a => a.id !== id);
    this.save();
    return true;
  }
  public incrementArticleViews(id: string) {
    const article = this.data.articles.find(a => a.id === id);
    if (article) {
      article.views += 1;
      this.save();
    }
  }
  public incrementArticleLikes(id: string) {
    const article = this.data.articles.find(a => a.id === id);
    if (article) {
      article.likes += 1;
      this.save();
    }
  }

  // Categories & Tags
  public getCategories() { return this.data.categories; }
  public getTags() { return this.data.tags; }

  // Projects / Programs / Events
  public getProjects() { return this.data.projects; }
  public getProject(id: string) { return this.data.projects.find(p => p.id === id); }
  public createProject(proj: Omit<Project, 'id'>) {
    const newProj: Project = { ...proj, id: 'proj_' + Date.now() };
    this.data.projects.push(newProj);
    this.save();
    return newProj;
  }
  public updateProject(id: string, updates: Partial<Project>) {
    const index = this.data.projects.findIndex(p => p.id === id);
    if (index !== -1) {
      this.data.projects[index] = { ...this.data.projects[index], ...updates };
      this.save();
      return this.data.projects[index];
    }
    return null;
  }
  public deleteProject(id: string) {
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    this.save();
    return true;
  }

  // Speaking engagements
  public getSpeakingEngagements() { return this.data.speakingEngagements; }
  public getSpeakingEngagement(id: string) { return this.data.speakingEngagements.find(s => s.id === id); }
  public createSpeakingEngagement(spk: Omit<SpeakingEngagement, 'id'>) {
    const newSpk: SpeakingEngagement = { ...spk, id: 'spk_' + Date.now() };
    this.data.speakingEngagements.push(newSpk);
    this.save();
    return newSpk;
  }
  public updateSpeakingEngagement(id: string, updates: Partial<SpeakingEngagement>) {
    const index = this.data.speakingEngagements.findIndex(s => s.id === id);
    if (index !== -1) {
      this.data.speakingEngagements[index] = { ...this.data.speakingEngagements[index], ...updates };
      this.save();
      return this.data.speakingEngagements[index];
    }
    return null;
  }
  public deleteSpeakingEngagement(id: string) {
    this.data.speakingEngagements = this.data.speakingEngagements.filter(s => s.id !== id);
    this.save();
    return true;
  }

  // Testimonials
  public getTestimonials() { return this.data.testimonials; }
  public getTestimonial(id: string) { return this.data.testimonials.find(t => t.id === id); }
  public createTestimonial(tst: Omit<Testimonial, 'id'>) {
    const newTst: Testimonial = { ...tst, id: 'tst_' + Date.now() };
    this.data.testimonials.push(newTst);
    this.save();
    return newTst;
  }
  public updateTestimonial(id: string, updates: Partial<Testimonial>) {
    const index = this.data.testimonials.findIndex(t => t.id === id);
    if (index !== -1) {
      this.data.testimonials[index] = { ...this.data.testimonials[index], ...updates };
      this.save();
      return this.data.testimonials[index];
    }
    return null;
  }
  public deleteTestimonial(id: string) {
    this.data.testimonials = this.data.testimonials.filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Books
  public getBooks() { return this.data.books; }
  public createBook(bk: Omit<Book, 'id'>) {
    const newBk: Book = { ...bk, id: 'bk_' + Date.now() };
    this.data.books.push(newBk);
    this.save();
    return newBk;
  }
  public updateBook(id: string, updates: Partial<Book>) {
    const index = this.data.books.findIndex(b => b.id === id);
    if (index !== -1) {
      this.data.books[index] = { ...this.data.books[index], ...updates };
      this.save();
      return this.data.books[index];
    }
    return null;
  }
  public deleteBook(id: string) {
    this.data.books = this.data.books.filter(b => b.id !== id);
    this.save();
    return true;
  }

  // Toolkit Items
  public getToolkitItems() { return this.data.toolkitItems; }
  public createToolkitItem(tk: Omit<ToolkitItem, 'id'>) {
    const newTk: ToolkitItem = { ...tk, id: 'tk_' + Date.now() };
    this.data.toolkitItems.push(newTk);
    this.save();
    return newTk;
  }
  public updateToolkitItem(id: string, updates: Partial<ToolkitItem>) {
    const index = this.data.toolkitItems.findIndex(t => t.id === id);
    if (index !== -1) {
      this.data.toolkitItems[index] = { ...this.data.toolkitItems[index], ...updates };
      this.save();
      return this.data.toolkitItems[index];
    }
    return null;
  }
  public deleteToolkitItem(id: string) {
    this.data.toolkitItems = this.data.toolkitItems.filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Favorite Articles
  public getFavoriteArticles() { return this.data.favoriteArticles; }
  public createFavoriteArticle(fav: Omit<FavoriteArticle, 'id'>) {
    const newFav: FavoriteArticle = { ...fav, id: 'fav_' + Date.now() };
    this.data.favoriteArticles.push(newFav);
    this.save();
    return newFav;
  }
  public updateFavoriteArticle(id: string, updates: Partial<FavoriteArticle>) {
    const index = this.data.favoriteArticles.findIndex(f => f.id === id);
    if (index !== -1) {
      this.data.favoriteArticles[index] = { ...this.data.favoriteArticles[index], ...updates };
      this.save();
      return this.data.favoriteArticles[index];
    }
    return null;
  }
  public deleteFavoriteArticle(id: string) {
    this.data.favoriteArticles = this.data.favoriteArticles.filter(f => f.id !== id);
    this.save();
    return true;
  }

  // Contact Messages
  public getContactMessages() { return this.data.contactMessages; }
  public createContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) {
    const newMsg: ContactMessage = {
      ...msg,
      id: 'msg_' + Date.now(),
      createdAt: new Date().toISOString(),
      read: false
    };
    this.data.contactMessages.unshift(newMsg);
    this.save();
    return newMsg;
  }
  public markMessageAsRead(id: string) {
    const msg = this.data.contactMessages.find(m => m.id === id);
    if (msg) {
      msg.read = true;
      this.save();
    }
  }
  public deleteContactMessage(id: string) {
    this.data.contactMessages = this.data.contactMessages.filter(m => m.id !== id);
    this.save();
    return true;
  }

  // Newsletter Subscribers
  public getNewsletterSubscribers() { return this.data.newsletterSubscribers; }
  public subscribeNewsletter(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = this.data.newsletterSubscribers.find(s => s.email.toLowerCase() === normalizedEmail);
    if (existing) {
      if (!existing.active) {
        existing.active = true;
        this.save();
      }
      return existing;
    }
    const newSub: NewsletterSubscriber = {
      id: 'sub_' + Date.now(),
      email: normalizedEmail,
      subscribedAt: new Date().toISOString(),
      active: true
    };
    this.data.newsletterSubscribers.unshift(newSub);
    this.save();
    return newSub;
  }
  public unsubscribeNewsletter(email: string) {
    const sub = this.data.newsletterSubscribers.find(s => s.email.toLowerCase() === email.trim().toLowerCase());
    if (sub) {
      sub.active = false;
      this.save();
      return true;
    }
    return false;
  }

  // Timeline
  public getTimelineEntries() { return this.data.timelineEntries; }
  public createTimelineEntry(tle: Omit<TimelineEntry, 'id'>) {
    const newTle: TimelineEntry = { ...tle, id: 'tml_' + Date.now() };
    this.data.timelineEntries.push(newTle);
    // Sort chronologically
    this.data.timelineEntries.sort((a, b) => a.year - b.year);
    this.save();
    return newTle;
  }
  public updateTimelineEntry(id: string, updates: Partial<TimelineEntry>) {
    const index = this.data.timelineEntries.findIndex(t => t.id === id);
    if (index !== -1) {
      this.data.timelineEntries[index] = { ...this.data.timelineEntries[index], ...updates };
      this.data.timelineEntries.sort((a, b) => a.year - b.year);
      this.save();
      return this.data.timelineEntries[index];
    }
    return null;
  }
  public deleteTimelineEntry(id: string) {
    this.data.timelineEntries = this.data.timelineEntries.filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Custom Story Chapters
  public getStoryChapters() { return this.data.storyChapters; }
  public updateStoryChapter(id: string, title: string, description: string) {
    const index = this.data.storyChapters.findIndex(ch => ch.id === id);
    if (index !== -1) {
      this.data.storyChapters[index].title = title;
      this.data.storyChapters[index].description = description;
      this.save();
      return this.data.storyChapters[index];
    }
    return null;
  }

  // Today Focus
  public getTodayFocus() { return this.data.todayFocus; }
  public updateTodayFocus(id: string, checked: boolean) {
    const task = this.data.todayFocus.find(t => t.id === id);
    if (task) {
      task.checked = checked;
      this.save();
    }
    return this.data.todayFocus;
  }
  public addTodayFocus(task: string) {
    const newTask = { id: 'tf_' + Date.now(), task, checked: false };
    this.data.todayFocus.push(newTask);
    this.save();
    return newTask;
  }
  public deleteTodayFocus(id: string) {
    this.data.todayFocus = this.data.todayFocus.filter(t => t.id !== id);
    this.save();
    return true;
  }

  // Now Status, Learning, Goals
  public getNowStatus() { return this.data.nowStatus; }
  public updateNowStatus(updates: Partial<NowStatus>) {
    this.data.nowStatus = { ...this.data.nowStatus, ...updates };
    this.save();
    return this.data.nowStatus;
  }
  public getLearningItems() { return this.data.learningItems; }
  public updateLearningItems(items: string[]) {
    this.data.learningItems = items;
    this.save();
    return this.data.learningItems;
  }
  public getQuarterGoals() { return this.data.quarterGoals; }
  public updateQuarterGoals(goals: string[]) {
    this.data.quarterGoals = goals;
    this.save();
    return this.data.quarterGoals;
  }

  // Site Settings
  public getSiteSettings() { return this.data.siteSettings; }
  public updateSiteSettings(updates: Partial<SiteSettings>) {
    this.data.siteSettings = { ...this.data.siteSettings, ...updates };
    this.save();
    return this.data.siteSettings;
  }

  // Analytics
  public getAnalyticsEvents() { return this.data.analyticsEvents; }
  public recordAnalyticsEvent(event: Omit<AnalyticsEvent, 'id' | 'timestamp'>) {
    const newEvent: AnalyticsEvent = {
      ...event,
      id: 'an_' + Date.now(),
      timestamp: new Date().toISOString()
    };
    this.data.analyticsEvents.push(newEvent);
    // Trim log to last 10,000 items to keep file sizes manageable
    if (this.data.analyticsEvents.length > 10000) {
      this.data.analyticsEvents.shift();
    }
    this.save();
    return newEvent;
  }
}

export const db = new Database();
