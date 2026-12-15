export const resumeData = {
  personalInfo: {
    name: "Isaac Gikaru",
    email: "aizohgikaru@gmail.com",
    phone: "+254 743 335 552",
    github: "github.com/I-GIKARU",
    linkedin: "linkedin.com/in/isaac-gikaru",
    portfolio: "portfolio-six-pi-34.vercel.app",
    location: "Kenya"
  },

  education: {
    institution: "Moringa School",
    program: "Software Development",
    description: "Comprehensive software development program covering full-stack web development, mobile application development, database management, and modern software engineering practices."
  },

  summary: "Full Stack Developer with hands-on experience building production microservices platforms, AI-powered automation and mobile applications. Currently engineering enterprise systems at Trans Business Machines (TBM) across construction operations, hospitality, HR & property management and procurement intelligence. Skilled in FastAPI, Next.js, PostgreSQL, React, Python, TypeScript and Kotlin, with a strong focus on scalable architecture, security and practical business impact.",

  experience: [
    {
      title: "Full Stack Developer",
      company: "Trans Business Machines (TBM)",
      location: "Kenya",
      period: "2026 – Present",
      responsibilities: [
        "Built CHRYSOLYTE FirmControl — a 7-service FastAPI microservices platform with dynamic RBAC, project-scoped JWTs and a 35+ route Next.js 16 admin portal for a design-and-build firm",
        "Engineered the White Castle Motel booking platform — 6 FastAPI microservices, M-Pesa/bank payment verification, guest compliance and a public booking website for 118 rooms",
        "Built MNCPeople + PropertyHub — a unified HR, leave and property operations platform with six microservices, WhatsApp automation, an AI leave assistant and Cloudflare R2 document storage",
        "Developed the TBM Customer Service Platform — an AI-assisted repair tracking system with passwordless OTP portals, Meta WhatsApp Cloud API notifications and a LangChain + Groq support assistant",
        "Created Tender Scout & TenderCRM — an AI procurement intelligence agent scoring 500+ tenders per run plus a collaborative bid-management CRM with document vault and RBAC"
      ]
    },
    {
      title: "Frontend & Mobile Developer",
      company: "ShopEasy Technologies",
      location: "Kenya",
      period: "2025 – Present",
      responsibilities: [
        "Developed web platform connecting retailers and suppliers across Kenya's supply chain ecosystem",
        "Built mobile application for B2B marketplace enabling businesses to order products and manage inventory",
        "Created company website showcasing platform capabilities and business solutions",
        "Designed user-friendly dashboards for different business roles (suppliers, retailers, administrators)",
        "Implemented secure user authentication, order processing, and payment systems across all platforms"
      ]
    },
    {
      title: "Business Automation Specialist",
      company: "Autonomous AI Systems Development",
      location: "Kenya",
      period: "2025 – Present",
      responsibilities: [
        "Developed intelligent WhatsApp assistant that automatically responds to customer inquiries 24/7",
        "Built AI system that understands business context and generates appropriate responses for real estate and e-commerce",
        "Created mobile app that monitors incoming messages and sends professional replies without human intervention",
        "Implemented smart filtering system ensuring only high-quality responses are sent automatically",
        "Deployed business automation solution reducing manual customer service workload by 80%"
      ]
    }
  ],

  skills: {
    "Backend & Data": ["FastAPI", "Python", "PostgreSQL", "asyncpg", "Node.js", "JWT", "SQLite", "Redis"],
    "Frontend": ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zustand"],
    "AI & Automation": ["LangChain", "LangGraph", "CrewAI", "Groq", "OpenAI", "Gemini", "Tool Calling", "Playwright"],
    "Mobile Development": ["Android", "Kotlin", "Jetpack Compose", "Flutter", "Firebase"],
    "Cloud & DevOps": ["AWS EC2", "Docker", "Nginx", "GCP", "Azure", "Git", "Docker Compose"],
    "Systems & Security": ["Microservices", "Dynamic RBAC", "API Gateways", "OTP Auth", "HTTP-only JWT", "Audit Logging"],
    "Programming Languages": ["Python", "TypeScript", "JavaScript", "Kotlin", "Go", "SQL"]
  },

  projects: [
    {
      title: "CHRYSOLYTE FirmControl",
      technologies: ["FastAPI", "PostgreSQL", "Next.js 16", "React 19", "TypeScript", "Docker", "Nginx"],
      description: "A microservices operating system for a Kenyan design-and-build firm — unifying projects, finance, people, procurement, design and client collaboration behind dynamic permission-based RBAC.",
      link: "/projects/chrysolyte",
      live: "https://chrysolyt.com",
      features: [
        "7 FastAPI microservices behind an Nginx API gateway with schema-per-service PostgreSQL",
        "Dynamic permission-based RBAC with 8 role types and project-scoped JWT claims",
        "Procurement 8-stage workflow, stores, financials, staff KPI, safety & quality and design portal",
        "35+ route Next.js 16 admin portal with permission-aware navigation and media library"
      ]
    },
    {
      title: "White Castle Motel Booking Platform",
      technologies: ["FastAPI", "PostgreSQL", "Next.js 16", "React 19", "TypeScript", "Docker", "Nginx"],
      description: "Production booking and operations platform for White Castle Motel, Eldoret — 118 rooms managed across six microservices, a role-based staff dashboard and a public booking website.",
      link: "/projects/white-castle",
      live: "https://eldoretwhitecastle.com",
      features: [
        "6 FastAPI microservices: auth, bookings, guests, motel, notifications and payments",
        "M-Pesa and bank payment verification with evidence uploads and automated reminders",
        "Guest profiles with National ID capture, blacklist management and 10+ notification templates",
        "Admin reporting for revenue, occupancy, bookings, guests, payments and cancellations"
      ]
    },
    {
      title: "MNCPeople & PropertyHub",
      technologies: ["FastAPI", "PostgreSQL", "Next.js 16", "React 19", "TypeScript", "Meta WhatsApp Cloud API", "Groq", "Cloudflare R2", "AWS EC2"],
      description: "Unified HR, leave and property operations platform for Manga Capital — six FastAPI microservices and a 35-page Next.js workspace with WhatsApp automation and an AI leave assistant.",
      link: "/projects/mnc-people-hub",
      features: [
        "Staff records, Kenya Employment Act leave rules, balances and calendar exports",
        "Properties, units, tenants, leases, rent collection, deposits, invoices and receipts",
        "WhatsApp tenant maintenance reporting and a Groq-powered staff leave assistant",
        "Background jobs for rent reminders, lease expiry, deposit shortfall and work anniversaries"
      ]
    },
    {
      title: "TBM Customer Service Platform",
      technologies: ["FastAPI", "Python", "PostgreSQL", "React 19", "Vite", "TypeScript", "LangChain", "Groq", "Meta WhatsApp Cloud API", "ReportLab"],
      description: "AI-assisted repair tracking and customer service platform for TBM — public ticket tracking, passwordless OTP client portal, role-based staff workflows and a LangChain-powered support assistant.",
      link: "/projects/customer-service",
      live: "http://care.tbmlimited.com",
      features: [
        "Ticket lifecycle with events audit trail, media uploads, feedback and warranty tracking",
        "Public tracker plus passwordless client portal using OTP via WhatsApp and email",
        "LangChain + Groq assistant with 9 database-backed tools for ticket and warranty questions",
        "22 SQL migrations, HTTP-only cookie JWT auth, refresh rotation and PDF reports"
      ]
    },
    {
      title: "Tender Scout & TenderCRM",
      technologies: ["Python", "asyncio", "Playwright", "httpx", "Groq LLM", "FastAPI", "PostgreSQL", "React 19", "Vite", "TypeScript"],
      description: "AI procurement intelligence agent that discovers and scores Kenyan and UN tenders, paired with a collaborative bid-management CRM for TBM.",
      link: "/projects/tender-scout",
      features: [
        "Scrapes 500+ EGP tenders, 120+ UNGM notices and 10,000+ procurement-plan items per run",
        "Keyword pre-filter removes ~92% of noise before Groq LLM scoring with BID/REVIEW/SKIP reasoning",
        "SQLite deduplication, daily email digests and a React dashboard with search and filters",
        "TenderCRM microservices with approval-gated pipeline, document vault, tasks and RBAC/ReBAC"
      ]
    },
    {
      title: "AI-Powered Real-Time Chat Platform",
      technologies: ["Next.js", "FastAPI", "Kotlin", "Google Gemini", "WebSocket"],
      description: "Multi-platform AI assistant with web interface and Android app featuring voice interactions. Built with WebSocket real-time messaging, speech recognition, text-to-speech capabilities, and Google Gemini AI integration for intelligent responses.",
      github: "https://github.com/I-GIKARU/AI-Chatbot-Assistant"
    },
    {
      title: "ShopEasy B2B Marketplace Platform",
      technologies: ["React.js", "Kotlin", "Jetpack Compose", "Next.js", "Ant Design"],
      description: "Comprehensive B2B marketplace ecosystem connecting retailers and suppliers across Kenya. Built web portal, Android application, and company portfolio website with multi-role dashboards and complete e-commerce functionality.",
      features: [
        "Web portal for supplier-retailer connections",
        "Android mobile app with inventory management",
        "Multi-role dashboards (admin, manufacturer, distributor, retailer)",
        "Secure authentication and payment integration"
      ]
    },
    {
      title: "AI-Powered Cybersecurity Agent",
      technologies: ["LangGraph", "Multi-Agent AI", "Python", "FastAPI"],
      description: "Enterprise-grade autonomous AI security platform with multi-agent architecture, real-time threat detection using LangGraph and intelligent incident response.",
      link: "/projects/cybersecurity-agent"
    },
    {
      title: "AI-Powered WhatsApp Auto-Reply System",
      technologies: ["Android", "Kotlin", "LangGraph", "FastAPI", "Jetpack Compose", "Google Gemini AI"],
      description: "Production-ready AI assistant that automatically responds to WhatsApp messages using intelligent automation, business context awareness and smart confidence filtering.",
      github: "https://github.com/I-GIKARU/whatsapp-ai-assistant",
      link: "/projects/whatsapp-auto-reply"
    },
    {
      title: "AI Data Analysis Platform",
      technologies: ["FastAPI", "Next.js", "Machine Learning", "Pandas", "Scikit-learn", "RAG Systems"],
      description: "Full-stack data science platform with drag-and-drop CSV upload, automated data cleaning, machine learning analysis, advanced visualizations and AI-powered insights generation.",
      link: "/projects/data-analysis"
    },
    {
      title: "AI Task Management & Productivity Suite",
      technologies: ["CrewAI", "FastAPI", "Multi-Agent AI", "Google Gemini", "Microservices"],
      description: "Multi-agent AI productivity platform with specialized autonomous agents for code review, resume building, finance analysis and intelligent email assistance.",
      link: "/projects/task-management"
    }
  ],

  certifications: [
    "Full Stack Software Developer – Moringa School, 2025"
  ],

  achievements: [
    "Shipped 5 production platforms at TBM spanning construction ERP, hospitality, HR & property, customer service and procurement intelligence",
    "Designed and built multi-service FastAPI backends with PostgreSQL, Nginx gateways, JWT auth and dynamic RBAC",
    "Integrated LLMs, WhatsApp automation and AI assistants into real business workflows",
    "Built a 7-service enterprise platform (CHRYSOLYTE FirmControl) with 35+ admin routes",
    "Developed autonomous WhatsApp AI assistant reducing manual customer service by 80%",
    "Implemented secure authentication and payment systems for e-commerce platforms"
  ],

  availability: {
    status: "Available for opportunities",
    interests: ["Full Stack Development", "AI-Powered Applications", "Microservices Architecture", "Business Automation"],
    preferredContact: "email"
  }
};
