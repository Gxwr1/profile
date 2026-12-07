export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SideProject {
  title: string;
  tagline: string;
  year: string;
  stack: string[];
  href: string;
  badge: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  photo?: string;
  photoLabel?: string;
  photoContain?: boolean;
  photoBg?: string;
}

export interface EducationEntry {
  period: string;
  institution: string;
  degree: string;
  score: string;
  level: string;
  photo?: string;
  photoLabel?: string;
  photoContain?: boolean;
}

export interface CertificateGroup {
  issuer: string;
  topics: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const siteConfig = {
  meta: {
    siteName: 'Gowri Sankar V S (Gxwr1) — AI/ML & Full-Stack Developer',
    description:
      'Portfolio of Gowri Sankar V S (Gxwr1): B.E CSE (AI & ML) undergraduate building real-world AI systems, computer vision pipelines, and full-stack web applications.',
    url: 'https://gxwr1.dev',
  },
  profile: {
    firstName: 'Gowri',
    lastName: 'Sankar',
    fullName: 'Gowri Sankar V S',
    handle: 'Gxwr1',
    role: 'AI/ML Engineer · Software & Full-Stack Developer',
    degree: 'B.E CSE (AI & ML) | 3rd Year · CGPA 8.35',
    statement:
      'Focused on building and experimenting with real-world systems using modern web and AI technologies. Driven by solving problems through implementation and turning ideas into working solutions.',
    location: 'Tamil Nadu, India',
    timezone: 'IST (UTC+5:30)',
    availability: 'Open to Internships, AI/ML & Full-Stack Roles',
    email: 'gxwr143@gmail.com',
    phone: '+91 9486202263',
    whatsapp: '9486202263',
    whatsappUrl: 'https://wa.me/919486202263',
    instagramHandle: '/gxwr1',
    instagramUrl: 'https://instagram.com/gxwr1',
    resumeUrl: '/document/Gowri Sankar.pdf',
    portraits: {
      base: '/img/Profile.avif',
      coat: '/img/Profile-Coat.avif',
      about: '/img/Professional red.avif',
      casual: '/img/Casual.webp',
    },
  },
  preloader: {
    word: 'Gxwr1',
    fontVariants: [
      { family: '"Plus Jakarta Sans", sans-serif', weight: '700', style: 'normal', tracking: '-0.04em' },
      { family: '"Instrument Serif", serif', weight: '400', style: 'italic', tracking: '0em' },
      { family: '"JetBrains Mono", monospace', weight: '500', style: 'normal', tracking: '-0.02em' },
      { family: '"Syne", sans-serif', weight: '800', style: 'normal', tracking: '-0.03em' },
      { family: '"Playfair Display", serif', weight: '700', style: 'italic', tracking: '-0.01em' },
      { family: '"Bebas Neue", sans-serif', weight: '400', style: 'normal', tracking: '0.08em' },
      { family: '"Space Grotesk", sans-serif', weight: '600', style: 'normal', tracking: '-0.03em' },
      { family: '"Unbounded", sans-serif', weight: '700', style: 'normal', tracking: '-0.02em' },
    ],
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  services: [
    {
      index: '01',
      title: 'AI & LLM Systems',
      description:
        'Hybrid online/offline AI workflows combining local Ollama models with OpenAI, Gemini, and Grok APIs plus custom ML pipelines.',
      deliverables: ['Ollama & LLMs', 'PyTorch / Keras', 'Prompt Engineering'],
    },
    {
      index: '02',
      title: 'Computer Vision',
      description:
        'Real-time visual inspection, object detection, and automated alerting pipelines using YOLO and OpenCV in Python.',
      deliverables: ['YOLO', 'OpenCV', 'Defect Detection'],
    },
    {
      index: '03',
      title: 'Full-Stack Web Apps',
      description:
        'Low-latency multi-user web applications, real-time dashboards, and polished UI/UX built with React, Node.js, and modern databases.',
      deliverables: ['React & Vite/Expo', 'Node.js / Express', 'Convex & MongoDB'],
    },
  ] satisfies ServiceItem[],
  skills: [
    { category: 'Languages', items: ['Python', 'Java', 'C'] },
    {
      category: 'Web Development',
      items: ['HTML', 'CSS', 'JavaScript', 'React (Vite/Expo)', 'Node.js', 'Express.js', 'Angular'],
    },
    { category: 'AI & LLMs', items: ['Ollama', 'OpenAI', 'Gemini', 'Prompt Engineering'] },
    {
      category: 'Machine Learning & Vision',
      items: ['PyTorch', 'Keras', 'Scikit-learn', 'Pandas', 'YOLO', 'OpenCV'],
    },
    { category: 'Databases', items: ['MongoDB Atlas', 'Convex DB', 'Firebase'] },
    {
      category: 'Tools & Design',
      items: ['GitHub', 'Vercel', 'Android Studio', 'Google Colab', 'Figma', 'Canva'],
    },
  ] satisfies SkillGroup[],
  coreStrengths: [
    'Problem Solving',
    'Rapid Prototyping using AI Tools',
    'Full-Stack Application Development',
    'UI/UX Design',
  ],
  sideProjects: [
    {
      title: 'SIH Team Leadership (2 Years)',
      tagline:
        'Led Smart India Hackathon teams across ideation, technical architecture coordination, discussions, and final presentations.',
      year: '2024–2025',
      stack: ['Leadership', 'Prototyping', 'Pitching'],
      href: '/about',
      badge: 'Hackathon',
    },
    {
      title: 'GDG DevFests & Tech Communities',
      tagline:
        'Active participant in GDG DevFests (Madurai, Salem), CNCF, Microsoft Tech events, and JVM-focused developer meetups.',
      year: 'Ongoing',
      stack: ['GDG', 'CNCF', 'Microsoft', 'JVM'],
      href: '/about',
      badge: 'Community',
    },
    {
      title: 'Real-Time ADAS Monitoring',
      tagline:
        'Embedded systems real-time Advanced Driver-Assistance monitoring implementation built during EMERTXE internship.',
      year: 'Internship',
      stack: ['Embedded C', 'ADAS', 'Real-Time'],
      href: '/about',
      badge: 'Embedded',
    },
    {
      title: 'NPTEL & Verified Certifications',
      tagline:
        'Completed NPTEL coursework in Large Language Models, Data Science, and Data Mining for Decision Making, plus Udemy ML/JS.',
      year: '2024–2026',
      stack: ['LLMs', 'Data Science', 'Python'],
      href: '/about',
      badge: 'Credentials',
    },
  ] satisfies SideProject[],
  timeline: [
    {
      period: 'Current',
      role: 'Artificial Intelligence Intern (1 Month)',
      company: 'CODEC Technologies',
      location: 'India',
      summary:
        'Developing applied AI workflows, experimenting with model training, and integrating intelligent automation solutions.',
      photo: '/img/org/codec-brand.png',
      photoLabel: 'CODEC Technologies · Company Logo',
      photoContain: true,
      photoBg: 'bg-[#0d0d12]',
    },
    {
      period: 'Internship',
      role: 'Embedded Systems Intern — ADAS Monitoring',
      company: 'EMERTXE',
      location: 'India',
      summary:
        'Built a real-time Embedded Systems ADAS monitoring system focused on reliable sensor/state telemetry and deterministic behavior.',
      photo: '/img/org/emertxe-logo.png',
      photoLabel: 'EMERTXE · Company Logo',
      photoContain: true,
      photoBg: 'bg-white',
    },
    {
      period: 'Internship',
      role: 'Frontend UI Intern',
      company: 'TVK Technologies',
      location: 'India',
      summary:
        'Built user interfaces using Angular and delivered frontend optimizations and responsive layout improvements.',
      photo: '/img/org/tvk-logo.png',
      photoLabel: 'TVK Technologies · Company Logo',
      photoContain: true,
      photoBg: 'bg-white',
    },
  ] satisfies TimelineEntry[],
  education: [
    {
      period: '2023 — 2027',
      level: 'College',
      institution: 'Adhiparasakthi Engineering College, Melmaruvathur',
      degree: 'B.E. Computer Science & Engineering (AI & ML) · 3rd Year',
      score: 'CGPA: 8.35',
      photo: '/img/org/apec-campus.jpg',
      photoLabel: 'Adhiparasakthi Engineering College Campus',
    },
    {
      period: 'Till 2023',
      level: 'School',
      institution: 'V.K.M. Vidhyalaya School (CBSE)',
      degree: 'Higher Secondary (12th Grade)',
      score: '65%',
      photo: '/img/org/vkm-emblem.jpg',
      photoLabel: 'V.K.M. Vidhyalaya Official Crest',
      photoContain: true,
    },
  ] satisfies EducationEntry[],
  certificates: [
    {
      issuer: 'NPTEL',
      topics: 'Large Language Models, Data Science, Data Mining for Decision Making',
    },
    {
      issuer: 'Udemy',
      topics: 'Python, Machine Learning, JavaScript',
    },
    {
      issuer: 'LinkedIn Learning',
      topics: 'Soft Skills, WordPress, Presentation',
    },
  ] satisfies CertificateGroup[],
  contact: {
    provider: 'formsubmit' as 'formspree' | 'formsubmit' | 'netlify',
    actionUrl: 'https://formsubmit.co/ajax/gxwr143@gmail.com',
    responseTime: 'Usually replies within 24 hours',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/gxwr1', handle: '/gxwr1' },
    { label: 'WhatsApp', href: 'https://wa.me/919486202263', handle: '9486202263' },
    { label: 'GitHub', href: 'https://github.com', handle: 'Gxwr1' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'Gowri Sankar V S' },
    { label: 'LeetCode', href: 'https://leetcode.com', handle: 'LeetCode' },
    { label: 'HackerRank', href: 'https://hackerrank.com', handle: 'HackerRank' },
  ] satisfies SocialLink[],
};
