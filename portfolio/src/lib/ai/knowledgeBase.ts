/**
 * Canonical Knowledge Base — Single Source of Truth
 * 
 * This file is the ONLY place where portfolio facts are defined.
 * Both the static response engine and the Groq prompt builder consume this data.
 * Do NOT duplicate facts in other files.
 */

export const knowledgeBase = {
  // ── PERSONA ──────────────────────────────────────────────
  persona: {
    name: 'Rohit Sharma',
    title: 'Computer Science Student',
    positioning: ['AI Explorer', 'Full Stack Developer', 'Product Builder'],
    about: 'B.Tech Computer Science student at JIET College, Jodhpur, passionate about building AI-powered products and real-world software. Exploring intelligent systems, full-stack development, and freelance work at ASTRA.',
    email: 'rohit.sharma.rnks@gmail.com',
    location: 'India',
    education: 'B.Tech Computer Science student at JIET College, Jodhpur (under Rajasthan Technical University)',
  },

  // ── SOCIAL LINKS ─────────────────────────────────────────
  social: {
    github: 'https://github.com/rohit-sharma25',
    linkedin: 'https://www.linkedin.com/in/rohit-sharma225/',
    instagram: 'https://www.instagram.com/rohiittt.s/',
    email: 'mailto:rohit.sharma.rnks@gmail.com',
    resume: '/resume.pdf',
  },

  // ── INTERNSHIPS ──────────────────────────────────────────
  internships: [
    {
      company: 'TechieHelp',
      role: 'Web Development Intern',
      duration: 'July 2025 – August 2025',
      highlights: ['3rd Best Intern of the Month'],
      description: 'Spearheaded frontend web development, building responsive UI components and ensuring cross-browser compatibility.',
    },
    {
      company: 'Enginow',
      role: 'Artificial Intelligence Intern',
      duration: 'January 2026 – February 2026',
      highlights: [],
      description: 'Focused on data preprocessing, model training, evaluation, and API integration for machine learning pipelines.',
    },
    {
      company: 'SIN Education & Technologies',
      role: 'Generative AI Market & Development Research Intern',
      duration: 'May 2026 – August 2026',
      highlights: [],
      description: 'Explored Large Language Models (LLMs), RAG architectures, and analyzed the market viability of upcoming AI products.',
    },
  ],

  // ── HACKATHONS ───────────────────────────────────────────
  hackathons: [
    {
      name: 'SUNHACKS-2K25',
      project: 'TCP10',
      role: 'Team Leader',
      description: 'Built TCP10, a location-based civic engagement platform enabling users to report issues directly to authorities with tracking capabilities.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Maps API'],
    },
    {
      name: 'Sabka AI',
      project: 'AutoFixNow',
      role: 'Team Leader',
      description: 'AutoFixNow was pitched during the Sabka AI Hackathon. An AI-powered roadside assistance platform that geolocates users and matches them with the nearest available emergency service provider.',
      technologies: ['React Native', 'Node.js', 'Python', 'MongoDB', 'WebSockets'],
    },
    {
      name: 'RECKON 2026',
      project: 'Expensifer',
      role: 'Team Leader',
      description: 'Expensifer is a smart, AI-driven expense management platform designed to simplify budgeting and financial tracking with visual analytics.',
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Chart.js', 'Tailwind CSS'],
    },
  ],

  // ── PROJECTS ─────────────────────────────────────────────
  projects: [
    {
      id: 'autofixnow',
      name: 'AutoFixNow',
      category: 'AI',
      hasCaseStudy: true,
      github: 'https://github.com/rohit-sharma25/AutoFixNow',
      live: 'https://autofixnow.onrender.com',
      description: 'AI-powered roadside assistance platform connecting users with nearby mechanics.',
      technologies: ['React Native', 'Node.js', 'Python', 'MongoDB', 'WebSockets'],
    },
    {
      id: 'mediai',
      name: 'MediAI OS',
      category: 'AI',
      hasCaseStudy: true,
      github: 'https://github.com/rohit-sharma25/MediAI-OS',
      live: 'https://medi-ai-os.vercel.app/',
      description: 'Multi-agent healthcare AI platform orchestrating specialized medical agents.',
      technologies: ['FastAPI', 'Gemini API', 'Python', 'RAG'],
    },
    {
      id: 'sahayak',
      name: 'SAHAYAK',
      category: 'AI',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/AIIMS_Hospital_Query-bot',
      description: 'AI-powered patient assistance platform for AIIMS Jodhpur using RAG and NLP.',
      technologies: ['Python', 'NLP', 'Firebase', 'FastAPI'],
    },
    {
      id: 'interactive-learning',
      name: 'Interactive Learning Platform',
      category: 'Full Stack',
      hasCaseStudy: false,
      description: 'Transforms YouTube videos and PDFs into structured learning experiences with quizzes and flashcards.',
      technologies: ['Gradio', 'Python', 'Generative AI'],
    },
    {
      id: 'faceinsight',
      name: 'FaceInsight',
      category: 'AI',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/Face-Recognition',
      live: 'https://face-recognition-orpin-ten.vercel.app/',
      description: 'Computer vision application that detects human faces and predicts key facial attributes.',
      technologies: ['Python', 'TensorFlow', 'Computer Vision', 'OpenCV'],
    },
    {
      id: 'emotionanalyzer',
      name: 'Emotion Analyzer',
      category: 'AI',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/Emotion-Analyzer',
      live: 'https://emotion-analyzer1.streamlit.app/',
      description: 'NLP-based emotion detection system that classifies text into emotional categories.',
      technologies: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    },
    {
      id: 'airesume',
      name: 'AI Resume Screening',
      category: 'AI',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/Resume-Ranking-System',
      live: 'https://ai-ranking-system.streamlit.app/',
      description: 'Automated resume screening tool using NLP and ML to rank candidates.',
      technologies: ['Python', 'NLP', 'TF-IDF', 'Streamlit'],
    },
    {
      id: 'edith',
      name: 'EDITH Virtual Assistant',
      category: 'AI',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/EDITH-personal-AI-voice-agent',
      live: 'https://rohit-sharma25.github.io/EDITH-personal-AI-voice-agent/',
      description: 'Personal AI voice assistant capable of understanding and responding to spoken commands.',
      technologies: ['Python', 'Voice AI', 'STT/TTS', 'Gemini API'],
    },
    {
      id: 'luminaai',
      name: 'Lumina AI',
      category: 'AI',
      hasCaseStudy: false,
      description: 'Mobile-based personal AI assistant using Groq ultra-fast inference with local storage.',
      technologies: ['Flutter', 'Dart', 'Groq API'],
    },
    {
      id: 'doom3d',
      name: 'Doom 3D Experience',
      category: 'Frontend',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/Dr.DOOM-3D',
      live: 'https://drdooms.netlify.app/',
      description: 'Cinematic web experience built with 160+ hand-sequenced GSAP scroll animation frames.',
      technologies: ['React', 'GSAP', 'JavaScript'],
    },
    {
      id: 'expensifer',
      name: 'Expensifer',
      category: 'Full Stack',
      hasCaseStudy: false,
      github: 'https://github.com/rohit-sharma25/Expensifier',
      live: 'https://expensifier-ashy.vercel.app/',
      description: 'Intelligent expense tracking with automated categorization and insights.',
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Chart.js'],
    },
    {
      id: 'tcp10',
      name: 'TCP10',
      category: 'Full Stack',
      hasCaseStudy: false,
      description: 'Location-based civic engagement platform for reporting civic issues.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    },
  ],

  // ── SKILLS ───────────────────────────────────────────────
  skills: {
    aiEngineering: ['Python', 'TensorFlow', 'PyTorch', 'FastAPI', 'RAG', 'LangChain', 'Gemini API', 'NLP', 'Computer Vision', 'Speech Recognition'],
    fullStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'REST APIs', 'Authentication'],
    productDesign: ['Figma', 'UI/UX', 'Wireframing', 'Interaction Design', 'Motion Design', 'Accessibility'],
    deployment: ['Git', 'GitHub', 'Vercel', 'Render', 'Netlify', 'VS Code'],
  },

  // ── CERTIFICATIONS ───────────────────────────────────────
  certifications: [
    { title: 'Capture The Flags', issuer: 'IIT Jodhpur' },
    { title: 'RAG-based Agent', issuer: 'Microsoft' },
    { title: 'C Programming', issuer: 'Infosys' },
    { title: 'Generative AI', issuer: 'Google Cloud' },
    { title: 'Front-End Development', issuer: 'JIET' },
    { title: 'Cybersecurity Analyst', issuer: 'Forage' },
    { title: 'Accenture Development', issuer: 'Forage' },
    { title: 'Web Dev Internship', issuer: 'TechieHelp' },
  ],

  // ── CURRENTLY LEARNING ───────────────────────────────────
  currentlyLearning: [
    'Agentic AI — Multi-agent systems and autonomous workflows',
    'MCP (Model Context Protocol) — Standardizing AI context management',
    'Advanced RAG — Improving retrieval-augmented generation pipelines',
    'AI Workflows — Productionizing end-to-end AI systems',
  ],

  // ── BUILD PHILOSOPHY ─────────────────────────────────────
  buildPhilosophy: {
    why: 'Technology should be invisible magic that solves human friction.',
    how: 'Design is how it works, empathy drives architecture decisions.',
    what: 'Good software respects your time, evokes emotional response, and feels right.',
  },

  // ── PORTFOLIO TECH STACK ─────────────────────────────────
  portfolioTech: 'React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, GSAP, Lenis',

  // ── CONTEXTUAL INSIGHTS ──────────────────────────────────
  contextualInsights: {
    hero: "Hi, I'm R.AI. I know everything about Rohit's projects, experience, and journey. Feel free to explore or take a Portfolio Tour.",
    autofixnow: "AutoFixNow was pitched during the Sabka AI Hackathon. Rohit served as Team Leader and led product planning and presentation.",
    experience: "Rohit completed 3 internships and participated in multiple hackathons while building AI and full-stack products.",
    ai_engineering: "AI Engineering is one of Rohit's focus areas, including RAG systems, NLP, AI Agents, and automation.",
    projects: "Rohit has built 12+ projects across AI, Full Stack, and Frontend categories.",
    contact: "Still here? Let's build something together. Rohit is always open to interesting conversations and collaborations.",
  },
};

export type KnowledgeBase = typeof knowledgeBase;
