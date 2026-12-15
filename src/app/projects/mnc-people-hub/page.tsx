import type { Metadata } from 'next';
import ProjectCaseStudy, { type CaseStudyData } from '@/components/ProjectCaseStudy';

export const metadata: Metadata = {
  title: 'MNCPeople & PropertyHub | Isaac Gikaru',
  description:
    'Unified HR, leave and property operations platform for Manga Capital — six FastAPI microservices, a Next.js 16 workspace, WhatsApp automation and an AI leave assistant.',
};

const data: CaseStudyData = {
  eyebrow: '👥 HR + Property Management Platform',
  title: 'MNCPeople &',
  titleHighlight: 'PropertyHub',
  subtitle:
    'A unified HR, leave and property operations platform for Manga Capital — six FastAPI microservices and a Next.js 16 workspace with WhatsApp automation and an AI leave assistant.',
  tags: ['FastAPI', 'PostgreSQL', 'Next.js 16', 'AWS EC2', 'WhatsApp AI'],
  coverImage: '/mnc/cover.jpg',
  coverAlt: 'MNCPeople and PropertyHub workspace preview',
  overview: [
    "MNCPeople + PropertyHub consolidates two connected sides of Manga Capital's operations into one role-based workspace: People (staff records, leave management, documents, announcements) and Property (properties, units, tenants, leases, rent, deposits, service charges, banking, invoices, receipts and maintenance).",
    'The backend is a six-service FastAPI/PostgreSQL system deployed on AWS EC2 behind Nginx. The Next.js 16 frontend provides 35+ pages across both workspaces, with WhatsApp automation for staff and tenants, Cloudflare R2 document storage and background notification jobs.',
  ],
  quickFacts: [
    { label: 'Role', value: 'Full-Stack Developer — backend + frontend' },
    { label: 'Backend', value: '6 FastAPI microservices, PostgreSQL, Nginx' },
    { label: 'Frontend', value: 'Next.js 16 portal with 35+ routes across two workspaces' },
    { label: 'Deployment', value: 'AWS EC2 backend + Vercel frontend — mnc-people-hub.vercel.app' },
  ],
  featureGroups: [
    {
      title: 'People & Leave Management',
      items: [
        'Staff directory with statutory IDs (National ID, NSSF, SHA, KRA PIN), insurance, beneficiaries and emergency contacts',
        'Kenya Employment Act leave rules: 21 working days annual leave, sick, emergency and unpaid leave, plus half-day and hourly leave',
        'Approval, rejection and recall workflow with automatic leave balances and public holidays excluded',
        'Leave calendar with .ics / Google / Outlook export, birthday and work-anniversary reminders',
      ],
    },
    {
      title: 'Property Operations',
      items: [
        'Properties, units, tenants, leases and occupancy tracking',
        'Rent collection, deposits, service charges, portfolio-wide rent payments and receipts',
        'Banking, invoices, reminders and needs-attention dashboards',
        'Maintenance reporting with WhatsApp-originated tickets and generated reference numbers',
      ],
    },
    {
      title: 'WhatsApp & AI Automation',
      items: [
        'Meta Cloud API webhook routes staff and tenants to separate flows based on phone number',
        'Tenants report maintenance issues through a guided WhatsApp conversation with photos',
        'Staff AI assistant (Groq LLM) answers leave balances, submits or recalls leave and lets managers review pending requests',
        'Staff inbox lets admins take over or resume AI responses inside the 24-hour messaging window',
      ],
    },
    {
      title: 'Platform & Security',
      items: [
        'Dynamic permission-based access for admin, manager, data steward and staff roles',
        '30-minute idle timeout and a configurable absolute session limit enforced server-side',
        'Cloudflare R2 document storage with role-based access and signed URLs',
        'Background jobs for rent reminders, lease expiry, deposit shortfall, birthdays and anniversaries',
      ],
    },
  ],
  architecture: {
    title: 'Microservice Architecture',
    description:
      'Six FastAPI services share a PostgreSQL cluster with schema separation and are exposed through a single Nginx gateway.',
    services: [
      { name: 'auth :4001', role: 'Login, JWT sessions, users, roles and permissions' },
      { name: 'staff :8000', role: 'Staff profiles, emergency contacts, leave balances, property assignments' },
      { name: 'leave :8001', role: 'Leave requests, approval workflow, policies and public holidays' },
      { name: 'notifications :8002', role: 'Email templates, WhatsApp sessions and delivery history' },
      { name: 'property :8004', role: 'Properties, units, tenants, leases, rent, invoices, banking' },
      { name: 'mnc :8006', role: 'Dashboard, documents, announcements, settings, background jobs' },
    ],
    notes: [
      'Deployed on AWS EC2 behind Nginx with services running under Docker Compose',
      'Server-side role-based authorization plus audit logging',
      'Unified portal with shared authentication across People and Property workspaces',
    ],
  },
  stack: [
    {
      category: 'Backend & Infrastructure',
      items: ['FastAPI', 'Python', 'PostgreSQL', 'asyncpg', 'JWT', 'Nginx', 'Docker Compose', 'AWS EC2'],
    },
    {
      category: 'Frontend',
      items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'TanStack Query'],
    },
    {
      category: 'Integrations',
      items: ['Meta WhatsApp Cloud API', 'Groq LLM', 'Cloudflare R2', 'SMTP email', 'PDF generation'],
    },
  ],
  gallery: [
    {
      src: '/mnc/cover.jpg',
      alt: 'MNCPeople and PropertyHub workspace preview',
      caption: 'People and Property workspaces unified in one portal',
    },
    {
      src: '/mnc/opengraph.jpg',
      alt: 'MNCPeople by Manga Capital logo',
      caption: 'MNCPeople by Manga Capital',
    },
    {
      src: '/mnc/propertyhub-logo.png',
      alt: 'PropertyHub logo',
      caption: 'PropertyHub — property operations for Manga Capital',
    },
  ],
  links: [
    { label: 'Open Staff Portal', href: 'https://mnc-people-hub.vercel.app/login', kind: 'primary' },
    { label: 'PropertyHub Workspace', href: 'https://mnc-people-hub.vercel.app/property', kind: 'secondary' },
  ],
  linksNote: 'Login required. Staff and administrators use the same portal; access is role-based.',
};

export default function MncPeopleHubProject() {
  return <ProjectCaseStudy data={data} />;
}
