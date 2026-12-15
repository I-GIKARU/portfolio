export default function Resume() {
  const experience = [
    {
      title: "Full Stack Developer",
      company: "Trans Business Machines (TBM)",
      period: "2026 – Present",
      location: "Kenya",
      bullets: [
        "Built CHRYSOLYTE FirmControl — a 7-service FastAPI microservices platform with dynamic RBAC, project-scoped JWTs and a 35+ route Next.js 16 admin portal for a design-and-build firm.",
        "Engineered the White Castle Motel booking platform — 6 FastAPI microservices, M-Pesa/bank payment verification, guest compliance and a public booking website for 118 rooms.",
        "Built MNCPeople + PropertyHub — a unified HR, leave and property operations platform with six microservices, WhatsApp automation, an AI leave assistant and R2 document storage.",
        "Developed the TBM Customer Service Platform — AI-assisted repair tracking with passwordless OTP portals, WhatsApp automation via the Meta WhatsApp Cloud API and a 24/7 LangChain + Groq support assistant.",
        "Created Tender Scout & TenderCRM — an AI procurement intelligence agent scoring 500+ tenders per run plus a collaborative bid-management CRM with document vault and RBAC.",
      ],
    },
  ];

  const projects = [
    {
      title: "CHRYSOLYTE FirmControl",
      tech: "FastAPI • PostgreSQL • Next.js 16 • React 19 • Docker • Nginx",
      description:
        "Enterprise operating system for a Kenyan design-and-build firm: 7 FastAPI microservices, schema-per-service PostgreSQL, dynamic permission-based RBAC with project-scoped JWTs, procurement, finance, people/KPI and a 35+ route admin portal. Live at chrysolyt.com.",
    },
    {
      title: "White Castle Motel Booking Platform",
      tech: "FastAPI • PostgreSQL • Next.js 16 • M-Pesa workflows • Docker",
      description:
        "Production booking and operations platform for White Castle Motel, Eldoret: 6 microservices covering bookings, payments, guests, notifications, motel operations and auth, plus role-based staff dashboard and public booking site at eldoretwhitecastle.com.",
    },
    {
      title: "MNCPeople & PropertyHub",
      tech: "FastAPI • PostgreSQL • Next.js 16 • WhatsApp Cloud API • Groq • AWS EC2",
      description:
        "Unified HR, leave and property operations platform for Manga Capital: six microservices, Kenya Employment Act leave management, properties/tenants/leases/rent, WhatsApp tenant maintenance reporting, an AI leave assistant and background notification jobs.",
    },
    {
      title: "TBM Customer Service Platform",
      tech: "FastAPI • PostgreSQL • React 19 • Vite • LangChain • Groq • Meta WhatsApp Cloud API",
      description:
        "AI-assisted repair tracking and customer service for TBM: public ticket tracker, passwordless OTP client portal, staff portal, 22 SQL migrations, PDF reporting, WhatsApp automation via the Meta WhatsApp Cloud API and a 24/7 LangChain + Groq support assistant with 9 database-backed tools. Deployed at care.tbmlimited.com.",
    },
    {
      title: "Tender Scout & TenderCRM",
      tech: "Python • Playwright • httpx • Groq LLM • FastAPI • PostgreSQL • React 19",
      description:
        "AI procurement intelligence agent scraping 500+ EGP tenders, 120+ UNGM notices and 10,000+ procurement-plan items per run, scoring opportunities with Groq LLM (BID/REVIEW/SKIP), plus TenderCRM — a microservices bid workspace with vault, tasks and RBAC/ReBAC.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 py-10">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10 pb-6 border-b-4 border-blue-600">
          <h1 className="text-5xl font-bold text-blue-900 mb-3">ISAAC GIKARU</h1>
          <p className="text-xl text-gray-600 mb-4">Full-Stack Developer | AI &amp; Automation Engineer</p>
          <div className="flex justify-center gap-8 flex-wrap text-sm">
            <div className="flex items-center gap-2">
              <span>📧</span>
              <span>aizohgikaru@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📱</span>
              <span>+254 743 335 552</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🔗</span>
              <span>github.com/I-GIKARU</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🌐</span>
              <a href="https://portfolio-itqm.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                portfolio-itqm.vercel.app
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>Kenya</span>
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">
            Full Stack Developer with hands-on experience building production microservices platforms and
            AI-powered automation. Currently engineering enterprise systems at Trans Business Machines (TBM)
            across construction operations, hospitality, HR &amp; property management, customer service and
            procurement intelligence. Skilled in FastAPI, Next.js, PostgreSQL, React, Python and TypeScript,
            with a strong focus on scalable architecture, security and practical business impact.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Backend & Data", skills: ["FastAPI", "Python", "PostgreSQL", "asyncpg", "JWT", "SQLite", "Redis"] },
              { title: "Frontend", skills: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zustand"] },
              { title: "AI & Automation", skills: ["LangChain", "Groq", "Tool Calling", "Playwright", "LLM Integration"] },
              { title: "Cloud & DevOps", skills: ["AWS EC2", "Docker", "Docker Compose", "Nginx", "Git"] },
              { title: "Systems & Security", skills: ["Microservices", "Dynamic RBAC", "API Gateways", "OTP Auth", "Audit Logging"] },
              { title: "Integrations", skills: ["Meta WhatsApp Cloud API", "Cloudflare R2", "M-Pesa Workflows", "SMTP Email"] },
              { title: "Languages", skills: ["Python", "TypeScript", "JavaScript", "SQL"] }
            ].map((category, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-600">
                <h4 className="text-blue-900 font-semibold mb-2">{category.title}</h4>
                <div className="flex flex-wrap gap-1">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Experience</h2>
          <div className="space-y-5">
            {experience.map((job, index) => (
              <div key={index} className="bg-gray-50 p-5 rounded-lg border-l-4 border-blue-600">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">{job.title}</h3>
                    <p className="text-gray-600 text-sm">{job.company} · {job.location}</p>
                  </div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">{job.period}</span>
                </div>
                <ul className="mt-3 space-y-2 text-gray-700 text-sm leading-relaxed">
                  {job.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Featured Projects</h2>
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-50 p-5 rounded-lg border-l-4 border-blue-600">
                <h3 className="text-lg font-bold text-blue-900 mb-1">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{project.tech}</p>
                <p className="text-gray-700 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Education</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 p-5 rounded-lg border-l-4 border-blue-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                <h3 className="text-lg font-bold text-blue-900">National Diploma in Information Communication Technology</h3>
                <span className="text-sm text-gray-600 whitespace-nowrap">2021 – 2024</span>
              </div>
              <p className="text-gray-600 mb-2">The Nyeri National Polytechnic · Kenya</p>
              <p className="text-gray-700">
                Diploma covering programming, web development, database management, computer networks,
                computer hardware, and systems analysis and design.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-lg border-l-4 border-blue-600">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                <h3 className="text-lg font-bold text-blue-900">Full Stack Software Development</h3>
                <span className="text-sm text-gray-600 whitespace-nowrap">Completed August 2025</span>
              </div>
              <p className="text-gray-600 mb-2">Moringa School · Kenya</p>
              <p className="text-gray-700">
                Comprehensive software development program covering full-stack web development,
                database management, API integration, and modern software engineering practices.
              </p>
            </div>
          </div>
        </div>

        {/* Key Achievements */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4 pb-2 border-b-2 border-gray-200">Key Achievements</h2>
          <div className="bg-gray-50 p-5 rounded-lg border-l-4 border-blue-600">
            <ul className="space-y-2 text-gray-700">
              <li>✓ Delivered 5 production platforms across construction ERP, hospitality, HR &amp; property, customer service and procurement intelligence</li>
              <li>✓ Designed 7-service and 6-service FastAPI microservices architectures with PostgreSQL, Nginx and dynamic RBAC</li>
              <li>✓ Built a 7-service enterprise platform with 35+ permission-aware admin routes</li>
              <li>✓ Integrated Meta WhatsApp Cloud API, AI assistants and LLM scoring into live business workflows</li>
              <li>✓ Automated procurement discovery and LLM scoring for 500+ tenders and 10,000+ procurement-plan items per run</li>
              <li>✓ Deployed and operated applications on AWS EC2, Docker and Nginx</li>
            </ul>
          </div>
        </div>

        {/* Back to Portfolio */}
        <div className="text-center mt-10">
          <a 
            href="/" 
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            ← Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
