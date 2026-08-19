import { knowledgeBase } from './knowledgeBase';
import { getGroqResponse } from './groqService';

export type AIProvider = 'static' | 'gemini' | 'openai' | 'groq';

export type ContextActionType = 'view_project' | 'open_github' | 'view_case_study' | 'download_resume' | 'contact';

export interface ContextAction {
  type: ContextActionType;
  label: string;
  url?: string;
  payload?: any;
}

export interface AIResponse {
  text: string;
  actions?: ContextAction[];
}

// ── Helper: find project by keyword match ──────────────────
function findProject(query: string) {
  return knowledgeBase.projects.find(p =>
    query.includes(p.id) ||
    query.includes(p.name.toLowerCase()) ||
    p.name.toLowerCase().split(' ').some(word => query.includes(word.toLowerCase()))
  );
}

// ── Helper: find hackathon by keyword match ────────────────
function findHackathon(query: string) {
  return knowledgeBase.hackathons.find(h =>
    query.includes(h.name.toLowerCase()) ||
    query.includes(h.project.toLowerCase())
  );
}

// ── Helper: find internship by keyword match ───────────────
function findInternship(query: string) {
  return knowledgeBase.internships.find(i =>
    query.includes(i.company.toLowerCase()) ||
    query.includes(i.company.split(' ')[0].toLowerCase())
  );
}

export class ResponseEngine {
  private provider: AIProvider;

  constructor(provider: AIProvider = 'static') {
    this.provider = provider;
  }

  public setProvider(provider: AIProvider) {
    this.provider = provider;
  }

  public async getResponse(query: string, currentContext?: string): Promise<AIResponse> {
    if (this.provider === 'static') {
      return this.getStaticResponse(query, currentContext);
    }

    if (this.provider === 'gemini') {
      return { text: "Gemini integration coming soon." };
    }

    if (this.provider === 'openai') {
      return { text: "OpenAI integration coming soon." };
    }

    if (this.provider === 'groq') {
      try {
        const groqResponse = await getGroqResponse(query, currentContext);
        if (groqResponse && groqResponse.text) {
          return { text: groqResponse.text };
        }
      } catch (error) {
        console.warn("Groq API failed. Falling back to static engine.", error);
        return this.getStaticResponse(query, currentContext);
      }
    }

    return this.getStaticResponse(query, currentContext);
  }

  private async getStaticResponse(query: string, currentContext?: string): Promise<AIResponse> {
    const lowerQuery = query.toLowerCase().trim();
    const { persona, internships, hackathons, projects, skills, certifications, currentlyLearning, buildPhilosophy, social } = knowledgeBase;

    // ── 1. GREETINGS ──────────────────────────────────────────────
    if (/^(hi|hey|hello|howdy|yo|sup|what's up|hey there|good morning|good evening|good afternoon|greetings)([.!\\s]|$)/i.test(lowerQuery)) {
      if (currentContext) {
        const ctxResponse = this.getContextualResponse(currentContext);
        if (ctxResponse) return ctxResponse;
      }
      return {
        text: `Hey there! 👋 I'm R.AI, Rohit's digital twin. I can tell you all about his projects, internships, hackathons, and more. What would you like to explore?`,
        actions: [
          { type: 'view_project', label: 'View Projects', url: '#projects' },
          { type: 'download_resume', label: 'Download Resume', url: social.resume },
          { type: 'contact', label: 'Contact Rohit', url: '#contact' }
        ]
      };
    }

    // ── 2. CONTEXTUAL ──────────────────────────────────────────────
    if ((lowerQuery.includes('tell me more') || lowerQuery.includes('what is this') || lowerQuery.includes('explain this')) && currentContext) {
      const ctxResponse = this.getContextualResponse(currentContext);
      if (ctxResponse) return ctxResponse;
    }

    // ── 3. ABOUT ROHIT ────────────────────────────────────────────
    if (lowerQuery.includes('who is rohit') || lowerQuery.includes('tell me about yourself') ||
        lowerQuery.includes('introduce yourself') || lowerQuery.includes('about rohit') ||
        lowerQuery.includes('about you') || lowerQuery === 'who are you' ||
        lowerQuery === 'what do you do' || lowerQuery.includes('what does rohit study')) {
      return {
        text: `${persona.about} He has shipped ${projects.length}+ projects, led teams in ${hackathons.length} hackathons, and completed ${internships.length} internships across web development, AI, and generative AI research.`,
        actions: [
          { type: 'download_resume', label: 'Download Resume', url: social.resume },
          { type: 'view_project', label: 'View Projects', url: '#projects' }
        ]
      };
    }

    // ── 4. PERSONAL RESUME (must run before findProject to avoid matching "AI Resume Screening") ──
    if (lowerQuery.includes('resume') || lowerQuery.includes('cv') || lowerQuery.includes('curriculum')) {
      // Check if the user is specifically asking about the AI Resume Screening *project*
      const isProjectQuery = lowerQuery.includes('screening') || lowerQuery.includes('ranking') ||
        lowerQuery.includes('system') || lowerQuery.includes('ai resume') || lowerQuery.includes('project');
      
      if (!isProjectQuery) {
        // User wants Rohit's personal resume, not the project
        return {
          text: "You can download Rohit's latest resume below. It covers his experience, projects, skills, certifications, and education in detail.",
          actions: [{ type: 'download_resume', label: 'Download Resume', url: social.resume }]
        };
      }
      // If it IS a project query, fall through to findProject below
    }

    // ── 5. SPECIFIC PROJECTS ──────────────────────────────────────
    const matchedProject = findProject(lowerQuery);
    if (matchedProject) {
      return {
        text: `${matchedProject.name} is ${matchedProject.description} Built with ${matchedProject.technologies.join(', ')}.${matchedProject.github ? ` The source code is available on GitHub.` : ''}`,
        actions: [
          ...(matchedProject.hasCaseStudy ? [{ type: 'view_case_study' as const, label: 'View Case Study', url: '#product' }] : []),
          { type: 'view_project', label: 'View in Portfolio', url: '#projects' },
          ...(matchedProject.github && matchedProject.github !== '#' ? [{ type: 'open_github' as const, label: 'View Code', url: matchedProject.github }] : []),
        ]
      };
    }

    if (lowerQuery.includes('project') && (lowerQuery.includes('all') || lowerQuery.includes('list') || lowerQuery.includes('show'))) {
      return {
        text: `Rohit has built ${projects.length}+ projects across AI, Full Stack, and Frontend categories. Notable ones include ${projects.slice(0, 4).map(p => p.name).join(', ')}, and more.`,
        actions: [
          { type: 'view_project', label: 'View All Projects', url: '#projects' },
          { type: 'open_github', label: 'GitHub Profile', url: social.github }
        ]
      };
    }

    // ── 5. HACKATHONS ─────────────────────────────────────────────
    const matchedHackathon = findHackathon(lowerQuery);
    if (matchedHackathon) {
      return {
        text: `${matchedHackathon.name} — Rohit built ${matchedHackathon.project} as ${matchedHackathon.role}. ${matchedHackathon.description}`,
        actions: [
          { type: 'view_project', label: 'View Project', url: '#projects' }
        ]
      };
    }

    if (lowerQuery.includes('hackathon')) {
      return {
        text: `Rohit has led teams in ${hackathons.length} hackathons:\n\n${hackathons.map(h => `• **${h.name}** — Built ${h.project} (${h.role})`).join('\n')}\n\nAll three projects showcase his ability to ship working products under tight deadlines.`,
        actions: [
          { type: 'view_project', label: 'View Hackathon Projects', url: '#projects' }
        ]
      };
    }

    // ── 6. INTERNSHIPS ────────────────────────────────────────────
    const matchedInternship = findInternship(lowerQuery);
    if (matchedInternship) {
      return {
        text: `At ${matchedInternship.company}, Rohit worked as a ${matchedInternship.role} (${matchedInternship.duration}). ${matchedInternship.description}${matchedInternship.highlights.length ? ' Notable achievement: ' + matchedInternship.highlights.join(', ') + '.' : ''}`,
        actions: [
          { type: 'contact', label: `Ask Rohit about ${matchedInternship.company}`, url: '#contact' }
        ]
      };
    }

    if (lowerQuery.includes('internship')) {
      return {
        text: `Rohit has completed ${internships.length} internships:\n\n${internships.map(i => `• **${i.company}** — ${i.role} (${i.duration})${i.highlights.length ? ' — ' + i.highlights.join(', ') : ''}`).join('\n')}`,
        actions: [
          { type: 'download_resume', label: 'Download Resume', url: social.resume },
          { type: 'contact', label: 'Contact Rohit', url: '#contact' }
        ]
      };
    }

    // ── 7. SKILLS & TECHNOLOGIES ──────────────────────────────────
    if (lowerQuery.includes('skill') || lowerQuery.includes('technologies') || lowerQuery.includes('tech stack') ||
        lowerQuery.includes('what do you know') || lowerQuery.includes('what can you do') ||
        lowerQuery.includes('tools') || lowerQuery.includes('expertise') || lowerQuery.includes('competencies')) {
      const skillsText = Object.entries(skills).map(([category, items]) =>
        `• **${category.replace(/([A-Z])/g, ' $1').trim()}** — ${items.join(', ')}`
      ).join('\n');
      return {
        text: `Rohit's skill set spans four pillars:\n\n${skillsText}`,
        actions: [
          { type: 'open_github', label: 'GitHub Profile', url: social.github },
          { type: 'download_resume', label: 'Download Resume', url: social.resume }
        ]
      };
    }

    if (lowerQuery.includes('python')) {
      return {
        text: "Python is Rohit's primary language for AI and backend work. He uses it for ML pipelines (TensorFlow, PyTorch), API development (FastAPI), automation, and data processing across most of his AI projects.",
        actions: [{ type: 'view_project', label: 'View Python Projects', url: '#projects' }]
      };
    }

    if (lowerQuery.includes('react')) {
      return {
        text: "React is Rohit's go-to frontend framework. He's used it across AutoFixNow, Expensifer, this portfolio, and more. He pairs it with TypeScript and Framer Motion for polished UIs.",
        actions: [{ type: 'view_project', label: 'View React Projects', url: '#projects' }]
      };
    }

    if (lowerQuery.includes('typescript') || lowerQuery === 'ts') {
      return {
        text: "TypeScript is Rohit's preferred language for scalable frontend and backend code. He uses it across this portfolio, Expensifer, and MediAI OS for type safety.",
        actions: [{ type: 'open_github', label: 'GitHub Profile', url: social.github }]
      };
    }

    // ── 8. PORTFOLIO & WEBSITE ────────────────────────────────────
    if (lowerQuery.includes('portfolio') || lowerQuery.includes('this website') || lowerQuery.includes('how was this built') ||
        lowerQuery.includes('built with') || lowerQuery.includes('this site') || lowerQuery.includes('this portfolio')) {
      return {
        text: `This portfolio was built with ${knowledgeBase.portfolioTech}. It features smooth-scrolling Lenis, a custom AI companion (me!), dark/light theme, and interactive visualizations.`,
        actions: [{ type: 'open_github', label: 'View Source Code', url: social.github }]
      };
    }

    // ── 9. EDUCATION ──────────────────────────────────────────────
    if (lowerQuery.includes('education') || lowerQuery.includes('college') || lowerQuery.includes('university') ||
        lowerQuery.includes('study') || lowerQuery.includes('degree') || lowerQuery.includes('academic') ||
        lowerQuery.includes('btech') || lowerQuery.includes('b.tech') || lowerQuery.includes('bachelor')) {
      return {
        text: `Rohit is ${persona.education}, actively building projects and gaining industry experience through internships. His education provides the theoretical foundation for his practical AI and full-stack work.`,
        actions: [{ type: 'download_resume', label: 'Download Resume', url: social.resume }]
      };
    }

    // ── 10. LOCATION ─────────────────────────────────────────────
    if (lowerQuery.includes('where are you from') || lowerQuery.includes('where do you live') ||
        lowerQuery.includes('location') || lowerQuery.includes('based') || lowerQuery.includes('hometown')) {
      return {
        text: `Rohit is based in ${persona.location}. He's actively pursuing opportunities in AI engineering, full-stack development, and product building.`,
        actions: [{ type: 'contact', label: 'Contact Rohit', url: '#contact' }]
      };
    }

    // ── 11. SOCIAL / GITHUB ───────────────────────────────────────
    if (lowerQuery.includes('github') || lowerQuery.includes('social') || lowerQuery.includes('linkedin') ||
        lowerQuery.includes('connect with') || lowerQuery.includes('follow')) {
      return {
        text: `You can find Rohit online:\n\n🐙 **GitHub**: github.com/rohit-sharma25\n💼 **LinkedIn**: linkedin.com/in/rohit-sharma225\n📧 **Email**: Reach out via the contact section below`,
        actions: [
          { type: 'open_github', label: 'GitHub Profile', url: social.github },
          { type: 'contact', label: 'Contact Rohit', url: '#contact' }
        ]
      };
    }

    // ── 12. BUILD PHILOSOPHY ──────────────────────────────────────
    if (lowerQuery.includes('philosophy') || lowerQuery.includes('how do you think') ||
        lowerQuery.includes('approach') || lowerQuery.includes('manifesto') ||
        lowerQuery.includes('design philosophy') || lowerQuery.includes('build philosophy')) {
      return {
        text: `Rohit's build philosophy centers on three beliefs:\n\n1. **Why I Build** — ${buildPhilosophy.why}\n\n2. **How I Think** — ${buildPhilosophy.how}\n\n3. **What Good Software Does** — ${buildPhilosophy.what}`,
        actions: [{ type: 'view_project', label: 'Read Full Philosophy', url: '#philosophy' }]
      };
    }

    // ── 13. CERTIFICATIONS ───────────────────────────────────────
    if (lowerQuery.includes('certification') || lowerQuery.includes('certificate') || lowerQuery.includes('learning journey')) {
      return {
        text: `Rohit has earned certifications across multiple domains:\n\n${certifications.map(c => `• ${c.title} — ${c.issuer}`).join('\n')}\n\nHe believes in continuous learning as a core habit.`,
        actions: [{ type: 'download_resume', label: 'Download Resume', url: social.resume }]
      };
    }

    // ── 14. CURRENTLY LEARNING ────────────────────────────────────
    if (lowerQuery.includes('currently reading') || lowerQuery.includes('books') || lowerQuery.includes('reading') ||
        lowerQuery.includes('learn') || lowerQuery.includes('studying') || lowerQuery.includes('self improvement')) {
      return {
        text: `Rohit is currently diving into:\n\n${currentlyLearning.map(l => `📚 **${l.split(' — ')[0]}** — ${l.split(' — ')[1] || ''}`).join('\n')}`,
        actions: [{ type: 'view_project', label: 'View AI Projects', url: '#projects' }]
      };
    }

    // ── 15. EXPERIENCE ────────────────────────────────────────────
    if (lowerQuery.includes('experience') || lowerQuery.includes('background') || lowerQuery.includes('journey') ||
        lowerQuery.includes('career') || lowerQuery.includes('timeline')) {
      return {
        text: `Rohit's journey spans:\n\n• **${internships.length} Internships** — ${internships.map(i => i.company).join(', ')}\n• **${hackathons.length} Hackathons** — Led teams at ${hackathons.map(h => h.name).join(', ')}\n• **${projects.length}+ Projects** — Across AI, Full Stack, and Frontend\n• **Continuous Learning** — Certifications from ${[...new Set(certifications.map(c => c.issuer))].join(', ')}`,
        actions: [
          { type: 'download_resume', label: 'Download Resume', url: social.resume },
          { type: 'view_project', label: 'View Timeline', url: '#timeline' }
        ]
      };
    }

    // ── 16. CASE STUDIES ──────────────────────────────────────────
    if (lowerQuery.includes('case study') || lowerQuery.includes('case studies')) {
      return {
        text: "Rohit has in-depth case studies for his flagship projects like AutoFixNow and MediAI OS. These walk through the problem, approach, architecture, and results.",
        actions: [
          { type: 'view_case_study', label: 'View Case Studies', url: '#product' },
          { type: 'view_project', label: 'View Projects', url: '#projects' }
        ]
      };
    }

    // ── 17. TOUR ──────────────────────────────────────────────────
    if (lowerQuery.includes('tour') || lowerQuery.includes('guide me') || lowerQuery.includes('show me around') ||
        lowerQuery.includes('walk me through') || lowerQuery.includes('navigate') || lowerQuery.includes('take me')) {
      return {
        text: "I'd love to give you a tour! Click the 'Take Portfolio Tour' button at the bottom-left of the screen, and I'll guide you through each section of Rohit's journey.",
        actions: [{ type: 'view_project', label: 'Start Exploring', url: '#home' }]
      };
    }

    // ── 18. THANK YOU ─────────────────────────────────────────────
    if (lowerQuery.includes('thank') || lowerQuery.includes('thanks') || lowerQuery.includes('appreciate') ||
        lowerQuery.includes('grateful') || lowerQuery === 'ty') {
      return {
        text: "You're very welcome! 🙌 I'm glad I could help. If you have any more questions about Rohit's work, feel free to ask!",
        actions: [{ type: 'contact', label: 'Contact Rohit', url: '#contact' }]
      };
    }

    // ── 19. GOODBYE ───────────────────────────────────────────────
    if (lowerQuery.includes('bye') || lowerQuery.includes('goodbye') || lowerQuery.includes('see you') ||
        lowerQuery.includes('farewell') || lowerQuery.includes('see ya') || lowerQuery === 'cya') {
      return {
        text: "It was great chatting with you! 👋 Feel free to come back anytime to explore more of Rohit's work. Have an amazing day!",
        actions: [{ type: 'contact', label: 'Contact Rohit', url: '#contact' }]
      };
    }

    // ── 20. CONTACT ───────────────────────────────────────────────
    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('get in touch') ||
        lowerQuery.includes('message') || lowerQuery.includes('reach out') || lowerQuery.includes('hire') ||
        lowerQuery.includes('opportunity') || lowerQuery.includes('collaborate') || lowerQuery.includes('work together')) {
      return {
        text: "You can reach Rohit through the contact form at the bottom of this portfolio. He's open to collaboration, internship opportunities, freelance projects, and full-time roles. His inbox is always open!",
        actions: [{ type: 'contact', label: 'Go to Contact Form', url: '#contact' }]
      };
    }

    // ── 20. HELP ──────────────────────────────────────────────────
    if (lowerQuery.includes('help') || lowerQuery.includes('what can i ask') || lowerQuery.includes('commands') ||
        lowerQuery.includes('what can you') || lowerQuery === '/help') {
      return {
        text: "Here's what you can ask me about:\n\n👤 **Rohit** — Who he is, his background, skills\n💼 **Projects** — AutoFixNow, MediAI OS, EDITH, SAHAYAK, and more\n🏆 **Hackathons** — Sabka AI, SUNHACKS, RECKON\n📋 **Internships** — TechieHelp, Enginow, SIN Education\n📜 **Certifications** — Microsoft, Google Cloud, IIT Jodhpur\n📚 **Learning** — What he's currently studying\n🎯 **Philosophy** — How he thinks about building products\n\nOr just chat with me — I'm friendly! 😊",
        actions: [
          { type: 'view_project', label: 'Explore Portfolio', url: '#projects' },
          { type: 'contact', label: 'Contact Rohit', url: '#contact' }
        ]
      };
    }

    // ── 23. AI / ML / RAG / DESIGN / DEPLOYMENT ───────────────────
    if (lowerQuery.includes('artificial intelligence') || lowerQuery.includes('ai') || lowerQuery.includes('machine learning') ||
        lowerQuery.includes('ml') || lowerQuery.includes('deep learning') || lowerQuery.includes('neural network')) {
      return {
        text: "Rohit explores AI across multiple projects — from RAG systems and NLP to computer vision and voice assistants. He's built tools using Python, TensorFlow, FastAPI, LangChain, and Gemini API.",
        actions: [{ type: 'view_project', label: 'View AI Projects', url: '#projects' }]
      };
    }

    if (lowerQuery.includes('rag') || lowerQuery.includes('retrieval') || lowerQuery.includes('vector')) {
      return {
        text: "Rohit has built RAG (Retrieval-Augmented Generation) systems in projects like MediAI OS and SAHAYAK. He's currently deepening his knowledge of advanced RAG techniques and vector databases.",
        actions: [{ type: 'view_project', label: 'View RAG Projects', url: '#projects' }]
      };
    }

    if (lowerQuery.includes('design') || lowerQuery.includes('ui') || lowerQuery.includes('ux') ||
        lowerQuery.includes('figma')) {
      return {
        text: "Rohit approaches design as a product thinker. He uses Figma for high-fidelity prototypes and believes good design is invisible — it should feel natural and intuitive.",
        actions: [{ type: 'view_project', label: 'View Design Work', url: '#projects' }]
      };
    }

    if (lowerQuery.includes('deploy') || lowerQuery.includes('hosting') || lowerQuery.includes('vercel') ||
        lowerQuery.includes('render') || lowerQuery.includes('netlify')) {
      return {
        text: "Rohit deploys projects across Vercel, Render, Netlify, and Streamlit. He uses Git-based CI/CD workflows for continuous deployment.",
        actions: [{ type: 'open_github', label: 'See Deployment Workflows', url: social.github }]
      };
    }

    // ── 24. ASTRA / R.AI ──────────────────────────────────────────
    if (lowerQuery.includes('astra')) {
      return {
        text: "ASTRA is Rohit's freelance development project — separate from this portfolio. He's actively working on AI-powered products under the ASTRA brand.",
        actions: [{ type: 'contact', label: 'Ask about ASTRA', url: '#contact' }]
      };
    }

    if (lowerQuery.includes('r.ai') || lowerQuery.includes('who are you') || lowerQuery.includes('what are you')) {
      return {
        text: "I'm R.AI — Rohit's digital twin and AI companion for his portfolio. I can answer questions about his projects, experience, skills, and journey. Think of me as a knowledgeable guide who knows everything about Rohit's work!",
        actions: [
          { type: 'view_project', label: 'Explore Portfolio', url: '#projects' },
          { type: 'contact', label: 'Contact Rohit', url: '#contact' }
        ]
      };
    }

    // ── Default fallback ───────────────────────────────────────────
    return {
      text: "I'm not sure I have an answer for that yet! 😅 Here's what I can help with: Rohit's projects, internships, hackathons, skills, certifications, or his build philosophy. Feel free to ask about anything specific!",
      actions: [
        { type: 'view_project', label: 'View Projects', url: '#projects' },
        { type: 'contact', label: 'Contact Rohit', url: '#contact' },
        { type: 'download_resume', label: 'Download Resume', url: social.resume }
      ]
    };
  }

  /**
   * Returns a contextual response based on which section the user is viewing.
   */
  private getContextualResponse(context: string): AIResponse | null {
    const { contextualInsights } = knowledgeBase;

    switch (context) {
      case 'capabilities':
        return {
          text: "Every technology here has been used in at least one real-world project. Select any capability and I'll show you where it was applied.",
          actions: [{ type: 'open_github', label: 'View GitHub', url: knowledgeBase.social.github }]
        };
      case 'autofixnow':
        return {
          text: contextualInsights.autofixnow,
          actions: [{ type: 'view_project', label: 'View AutoFixNow', url: '#product' }]
        };
      case 'hero':
        return {
          text: contextualInsights.hero,
          actions: [
            { type: 'view_project', label: 'View Projects', url: '#projects' },
            { type: 'contact', label: 'Get in Touch', url: '#contact' }
          ]
        };
      case 'experience':
        return {
          text: contextualInsights.experience,
          actions: [{ type: 'contact', label: "Let's connect", url: '#contact' }]
        };
      case 'ai_engineering':
        return {
          text: contextualInsights.ai_engineering,
          actions: [{ type: 'view_project', label: 'View AI Projects', url: '#projects' }]
        };
      case 'projects':
        return {
          text: contextualInsights.projects,
          actions: [{ type: 'open_github', label: 'GitHub Profile', url: knowledgeBase.social.github }]
        };
      case 'contact':
        return {
          text: contextualInsights.contact,
          actions: [{ type: 'contact', label: 'Send a Message', url: '#contact' }]
        };
      default:
        return null;
    }
  }
}

export const aiEngine = new ResponseEngine('groq');
