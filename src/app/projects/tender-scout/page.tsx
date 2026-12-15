import type { Metadata } from 'next';
import ProjectCaseStudy, { type CaseStudyData } from '@/components/ProjectCaseStudy';

export const metadata: Metadata = {
  title: 'Tender Scout & TenderCRM | Isaac Gikaru',
  description:
    'AI procurement intelligence agent that discovers and scores Kenyan and UN tenders, plus a collaborative bid-management CRM — built for TBM.',
};

const data: CaseStudyData = {
  eyebrow: '🎯 AI Procurement Intelligence',
  title: 'Tender Scout &',
  titleHighlight: 'TenderCRM',
  subtitle:
    'An AI procurement intelligence agent that discovers and scores Kenyan and UN tenders, plus a collaborative bid-management CRM — built for TBM.',
  tags: ['Python', 'FastAPI', 'Groq LLM', 'Playwright', 'React 19'],
  coverImage: '/tender-scout/cover.jpg',
  coverAlt: 'Tender Scout and TenderCRM dashboard preview',
  overview: [
    'Tender Scout automatically monitors EGP Kenya and UNGM every day, pulling 500+ active tenders, 120+ UN notices and 274 procurement plans with 10,000+ ICT line items. A keyword pre-filter removes about 92% of noise before an LLM scores each opportunity with BID / REVIEW / SKIP recommendations and reasoning.',
    'TenderCRM extends discovery into a full bid workspace: microservices for auth, tenders, document vault, entities and notifications, paired with a React 19 / Vite frontend covering pipeline stages, approvals, compliance, task assignments, credential folders and dynamic RBAC/ReBAC.',
  ],
  quickFacts: [
    { label: 'Role', value: 'Full-Stack Developer & AI Engineer — Tender Scout author' },
    { label: 'Discovery volume', value: '500+ EGP tenders, 120+ UNGM notices, 10,000+ plan items per run' },
    { label: 'Backend', value: 'Python async scrapers + FastAPI microservices + PostgreSQL' },
    { label: 'LLM', value: 'Groq (Qwen 3.8 27B) with multi-key rotation' },
  ],
  featureGroups: [
    {
      title: 'Automated Tender Discovery',
      items: [
        'Concurrent EGP Kenya + UNGM scrapers using Playwright and httpx with XSRF session capture',
        'Procurement plan intelligence reveals planned ICT purchases months before tenders are published',
        'SQLite deduplication tracks new, sent and updated tenders across runs',
        'Daily email digest plus React dashboard with search, filters and sorting',
      ],
    },
    {
      title: 'LLM Scoring & Filtering',
      items: [
        'Word-boundary keyword pre-filter cuts about 92% of irrelevant tenders before LLM spend',
        'Groq LLM scores each tender 0–10 with reasoning and matched keywords',
        'BID / REVIEW / SKIP recommendations with score badges and deadline sorting',
        'Automatic API key rotation on rate limits; 8–12 minute end-to-end run',
      ],
    },
    {
      title: 'TenderCRM Bid Workspace',
      items: [
        'Microservices for auth, tenders, vault, entities and notifications behind Nginx',
        'Controlled bid pipeline stages with approvals and compliance gates',
        'Organisation-wide document and credential vault with folders, previews and search',
        'Task assignment with due dates and email alerts; access-request collaboration',
      ],
    },
    {
      title: 'Security & Platform',
      items: [
        'Dynamic RBAC + ReBAC collaboration with permission-based navigation',
        'Forced password change, 8-hour session expiry and lockout after five failed attempts',
        'Password reset flow and built-in searchable user guide',
        'PostgreSQL per-service schemas and Docker Compose deployment',
      ],
    },
  ],
  architecture: {
    title: 'Two-Part Platform',
    description:
      'Tender Scout handles autonomous discovery and scoring; TenderCRM manages the human workflow from qualification to submission.',
    services: [
      { name: 'EGP Kenya scraper', role: 'REST API + XSRF session for tenders and procurement plans' },
      { name: 'UNGM scraper', role: 'Playwright + HTTP for East Africa notices with 429 backoff' },
      { name: 'Tender Scout pipeline', role: 'Dedup → keyword filter → LLM scoring → dashboard and email' },
      { name: 'TenderCRM auth', role: 'Users, roles, dynamic RBAC/ReBAC and session management' },
      { name: 'TenderCRM tenders', role: 'Bid pipeline, approvals, compliance and tasks' },
      { name: 'TenderCRM vault & entities', role: 'Documents, credentials, organisations and notifications' },
    ],
    notes: [
      'Tender Scout author and maintainer — documented in SYSTEM.md and ROADMAP.md',
      'TenderCRM frontend built with React 19, Vite, TanStack Query, Zustand and dnd-kit',
      'Designed for real TBM bid workflows on Kenyan public tenders and donor tenders',
    ],
  },
  stack: [
    {
      category: 'AI & Data',
      items: ['Python', 'asyncio', 'Playwright', 'httpx', 'SQLite', 'Groq LLM', 'SMTP email'],
    },
    {
      category: 'Backend',
      items: ['FastAPI', 'PostgreSQL', 'asyncpg', 'JWT', 'Nginx', 'Docker Compose'],
    },
    {
      category: 'Frontend',
      items: ['React 19', 'Vite', 'TypeScript', 'Tailwind CSS v4', 'TanStack Query', 'Zustand', 'dnd-kit'],
    },
  ],
  gallery: [
    {
      src: '/tender-scout/cover.jpg',
      alt: 'Tender Scout and TenderCRM dashboard preview',
      caption: 'Scored tender feed with BID / REVIEW recommendations and run metrics',
    },
    {
      src: '/tender-scout/scout-icon.png',
      alt: 'Tender Scout logo',
      caption: 'Tender Scout brand mark from the dashboard',
    },
  ],
  links: [
    { label: 'Open TenderCRM', href: 'https://tendercrm-tbm.vercel.app', kind: 'primary' },
  ],
  linksNote: 'TenderCRM live login. Tender Scout dashboard runs on TBM\'s internal network — no public link.',
};

export default function TenderScoutProject() {
  return <ProjectCaseStudy data={data} />;
}
