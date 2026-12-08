export const NBK_PORTFOLIO_CONFIG = {
  brand: {
    mark: 'NBK',
    name: 'Nirajan Khadka',
    headline: 'DESIGN. BUILD. LEAD.',
    subheadline:
      'Crafting interactive digital products, spatial web experiences, and scalable front-end systems.',
    location: 'Kathmandu • Remote',
  },
  accents: {
    background: '#050508',
    cyan: '#22D3EE',
    violet: '#A855F7',
  },
  navItems: [
    { id: 'intro', label: 'Intro' },
    { id: 'approach', label: 'Approach' },
    { id: 'works', label: 'Works' },
    { id: 'about', label: 'About' },
  ],
  heroGalleryCards: [
    { id: 'hero-gallery-card-01', title: 'Deep Cleaning Co.', tag: 'Web Platform', gradient: ['#06B6D4', '#3B82F6'] },
    { id: 'hero-gallery-card-02', title: 'Spatial Commerce', tag: '3D Experience', gradient: ['#8B5CF6', '#EC4899'] },
    { id: 'hero-gallery-card-03', title: 'FinTech Ledger', tag: 'Product UI', gradient: ['#10B981', '#06B6D4'] },
    { id: 'hero-gallery-card-04', title: 'Studio Archive', tag: 'Editorial', gradient: ['#F59E0B', '#EF4444'] },
    { id: 'hero-gallery-card-05', title: 'AI Workflow', tag: 'SaaS App', gradient: ['#6366F1', '#22D3EE'] },
    { id: 'hero-gallery-card-06', title: 'Soundscape', tag: 'Interactive', gradient: ['#EC4899', '#8B5CF6'] },
    { id: 'hero-gallery-card-07', title: 'Cloud Telemetry', tag: 'Dashboard', gradient: ['#14B8A6', '#0EA5E9'] },
    { id: 'hero-gallery-card-08', title: 'Design System', tag: 'Tokens & UI', gradient: ['#A855F7', '#6366F1'] },
  ],
  approach: {
    eyebrow: 'Approach',
    quote:
      'Every interface is a conversation between clarity, motion, and engineering discipline.',
    body:
      'From rapid prototyping to production-grade 3D web architecture, each project balances expressive visual craft with accessible, resilient performance.',
  },
  works: [
    {
      id: 'work-deep-cleaning-01',
      title: 'Deep Cleaning & Facility Platform',
      category: 'Web Application • UX/UI',
      year: '2025',
      description:
        'Streamlined booking flow, service-tier configurator, and responsive customer portal built for fast mobile conversion.',
      image: '/images/bright-hero.jpg',
      accent: '#22D3EE',
    },
    {
      id: 'work-spatial-02',
      title: 'Interactive 3D Product Showcase',
      category: 'WebGL • Motion',
      year: '2025',
      description:
        'Scroll-synchronized camera choreography and lightweight shader particles designed for 60fps storytelling.',
      image: '/images/ambience-rooftop.jpg',
      accent: '#A855F7',
    },
    {
      id: 'work-fintech-03',
      title: 'Real-Time Analytics Workspace',
      category: 'Design System • Front-End',
      year: '2024',
      description:
        'Modular component library with keyboard-first navigation, high-contrast dark mode, and accessible data views.',
      image: '/images/banquet-seating.jpg',
      accent: '#38BDF8',
    },
  ],
  about: {
    eyebrow: 'About',
    portraitSlot: 'about-portrait',
    portraitImage: '/images/about-chef.jpg',
    bio:
      'Nirajan Khadka (NBK) is a software engineer and creative technologist focused on building expressive, high-performance web applications.',
    ctaLabel: 'Start a conversation',
    ctaHref: 'mailto:hello@nbk.com.np',
  },
};
