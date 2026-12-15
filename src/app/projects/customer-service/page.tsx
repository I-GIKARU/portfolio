import type { Metadata } from 'next';
import ProjectCaseStudy, { type CaseStudyData } from '@/components/ProjectCaseStudy';

export const metadata: Metadata = {
  title: 'TBM Customer Service Platform | Isaac Gikaru',
  description:
    'AI-assisted repair tracking and customer service platform for TBM — public ticket tracking, passwordless client portal, staff workflows and a LangChain-powered assistant.',
};

const data: CaseStudyData = {
  eyebrow: '🛠️ AI-Powered Repair Management',
  title: 'TBM Customer',
  titleHighlight: 'Service Platform',
  subtitle:
    'An AI-assisted repair tracking and customer service platform for TBM — public ticket tracking, passwordless client portal, staff workflows and a LangChain-powered support assistant.',
  tags: ['FastAPI', 'React 19', 'PostgreSQL', 'LangChain + Groq', 'Meta WhatsApp Cloud API'],
  coverImage: '/customer-service/cover.jpg',
  coverAlt: 'TBM repair tracking and support landing page',
  overview: [
    "Built for TBM — Kenya's IBM Platinum Business Partner and Lenovo authorised service centre — this platform manages the full lifecycle of device repairs: drop-off intake, diagnosis, parts, approvals, repair progress, customer communication and collection.",
    'It serves four surfaces from one platform: a public ticket tracker, a passwordless OTP client portal, a role-based staff portal and an AI support assistant. The backend is FastAPI with raw asyncpg SQL and 22 migrations; the frontend is React 19, Vite and Tailwind CSS v4.',
  ],
  quickFacts: [
    { label: 'Role', value: 'Full-Stack Developer' },
    { label: 'Backend', value: 'FastAPI, Python 3.12, asyncpg, PostgreSQL 15' },
    { label: 'Frontend', value: 'React 19, Vite, TypeScript, Tailwind CSS v4' },
    { label: 'Deployed', value: 'care.tbmlimited.com' },
  ],
  featureGroups: [
    {
      title: 'Repair Ticketing',
      items: [
        'Ticket lifecycle state machine with events audit trail and TBM-YYYY-XXXXXXXX ticket numbers',
        'Ticket types for drop-off repairs and onsite jobs with engineer assignment',
        'Photo and video uploads for issue, proof and repair-process steps',
        'Customer feedback (CSAT) capture and warranty tracking',
      ],
    },
    {
      title: 'Customer Portals',
      items: [
        'Public tracker — check repair status by ticket number or phone with no login required',
        'Passwordless client portal using a 6-digit OTP delivered via WhatsApp and email',
        'OTP expiry, attempt limits and generic responses to prevent user enumeration',
        'Real-time status timeline with diagnosis, parts, warranty details and portal chat widget',
      ],
    },
    {
      title: 'AI Support Assistant',
      items: [
        'Groq + LangChain agentic tool-calling assistant with 9 database-backed tools',
        'Answers questions about tickets, status, warranty and company info from live data',
        'Stateless portal chat keeps conversation history in the browser',
        'Explicit tool pattern means the LLM never guesses customer data',
      ],
    },
    {
      title: 'Operations & Security',
      items: [
        'Staff portal with role-based access and bcrypt password hashing',
        'Meta WhatsApp Cloud API and SMTP notifications for OTPs, confirmations and status updates',
        'HTTP-only cookie JWTs, refresh token rotation and SameSite=Lax CSRF protection',
        'ReportLab PDF reports, parts/inventory, knowledge base and settings',
      ],
    },
  ],
  architecture: {
    title: 'Architecture',
    description:
      'Single-host Docker deployment behind Nginx, with PostgreSQL persistence, raw asyncpg repositories and integrations to the Meta WhatsApp Cloud API, SMTP and Groq.',
    services: [
      { name: 'Nginx :80', role: 'Serves the React SPA and proxies /api to FastAPI' },
      { name: 'FastAPI :8000', role: 'REST API, AI assistant, PDF generation and uploads' },
      { name: 'PostgreSQL 15', role: '22 migrations: tickets, customers, users, inventory, feedback' },
      { name: 'Meta WhatsApp Cloud API', role: 'OTP delivery and repair status notifications' },
      { name: 'SMTP email', role: 'Email OTPs, confirmations and staff account emails' },
      { name: 'Groq + LangChain', role: 'Tool-calling AI support assistant' },
    ],
    notes: [
      'Deployed to an Ubuntu server behind host Nginx at care.tbmlimited.com',
      '22 SQL migrations run automatically on startup with a migrations tracker table',
      'Security: HTTP-only cookies, staff/client token separation and refresh-token rotation',
    ],
  },
  stack: [
    {
      category: 'Backend',
      items: ['FastAPI', 'Python 3.12', 'asyncpg', 'PostgreSQL 15', 'Pydantic', 'ReportLab', 'JWT', 'bcrypt'],
    },
    {
      category: 'Frontend',
      items: ['React 19', 'Vite', 'TypeScript', 'Tailwind CSS v4', 'React Router v7', 'Axios'],
    },
    {
      category: 'Integrations & Infra',
      items: ['LangChain', 'Groq', 'Meta WhatsApp Cloud API', 'SMTP email', 'Docker', 'Nginx'],
    },
  ],
  gallery: [
    {
      src: '/customer-service/cover.jpg',
      alt: 'TBM repair tracking public landing page',
      caption: 'Public repair tracking experience at care.tbmlimited.com',
    },
  ],
  links: [
    { label: 'Visit Public Tracker', href: 'https://care.tbmlimited.com', kind: 'primary' },
    { label: 'Staff Portal', href: 'https://care.tbmlimited.com/staff/login', kind: 'secondary' },
    { label: 'Client Portal', href: 'https://care.tbmlimited.com/portal/login', kind: 'secondary' },
  ],
  linksNote: 'Public tracker is open to everyone. Staff and client portals require authentication.',
};

export default function CustomerServiceProject() {
  return <ProjectCaseStudy data={data} />;
}
