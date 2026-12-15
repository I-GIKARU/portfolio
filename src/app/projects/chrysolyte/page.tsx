import type { Metadata } from 'next';
import ProjectCaseStudy, { type CaseStudyData } from '@/components/ProjectCaseStudy';

export const metadata: Metadata = {
  title: 'CHRYSOLYTE FirmControl | Isaac Gikaru',
  description:
    'Microservices operating system for a Kenyan design-and-build firm — projects, finance, people, procurement, design and client collaboration.',
};

const data: CaseStudyData = {
  eyebrow: '🏗️ Enterprise Construction OS',
  title: 'CHRYSOLYTE',
  titleHighlight: 'FirmControl',
  subtitle:
    'A microservices operating system for a Kenyan design-and-build firm — unifying projects, finance, people, procurement, design and client collaboration in one platform.',
  tags: ['FastAPI', 'PostgreSQL', 'Next.js 16', 'Microservices', 'Dynamic RBAC'],
  coverImage: '/chrysolyte/cover.jpg',
  coverAlt: 'CHRYSOLYTE Design + Build Kenya public website',
  overviewTitle: 'Project Overview',
  overview: [
    'CHRYSOLYTE FirmControl is the central operating system for CHRYSOLYTE ENTERPRISES LIMITED, a Kenya-based design-and-build studio. It connects everything from site reports and procurement to people, finance and client communication behind a single, permission-aware portal.',
    'I built the seven-service FastAPI backend behind an Nginx API gateway, with a PostgreSQL schema per service, dynamic permission-based RBAC and project-scoped JWT claims. I also worked across the Next.js 16 admin portal and public marketing site, which loads its media library live from the portal API.',
  ],
  quickFacts: [
    { label: 'Role', value: 'Full-Stack Developer — backend lead & admin portal' },
    { label: 'Backend', value: '7 FastAPI microservices + Nginx API gateway' },
    { label: 'Access control', value: '8 role types, permission slugs, project-scoped JWTs' },
    { label: 'Deployment', value: 'Docker Compose, PostgreSQL, live at chrysolyt.com' },
  ],
  featureGroups: [
    {
      title: 'Microservices Architecture',
      items: [
        'Seven FastAPI services — auth, projects, people, finance, firmcontrol, notifications and audit',
        'Nginx API gateway with schema-per-service PostgreSQL isolation',
        'Service-to-service authentication via X-Service-Key',
        'Automatic SQL migrations and Docker Compose orchestration',
      ],
    },
    {
      title: 'Dynamic RBAC & Security',
      items: [
        'Permission-based authorization: roles are bundles of permission slugs checked server-side',
        'Project-scoped JWT claims restrict supervisors, project managers, consultants and clients to assigned projects',
        'Client portal with OTP login, 30-minute idle timeout and absolute session limits',
        'Immutable audit trail plus auth event logging with CSV export',
      ],
    },
    {
      title: 'Construction Operations',
      items: [
        'Projects, milestones and weighted progress calculation; site reports with photos, approval and PDF output',
        'Procurement 8-stage workflow with suppliers, quotations, purchase orders and GRNs; stores and equipment tracking',
        'Finance transactions, budgets, invoices plus PDF payroll and payslips',
        'Safety & quality: toolbox talks, PPE, incidents, NCRs, inspections; technical module for drawings, RFIs and variations',
      ],
    },
    {
      title: 'People, Design & Insight',
      items: [
        'Staff KPI scoring, leave requests and daily attendance with a database-enforced Saturday Sabbath rule',
        'Design portal for drawings, revisions and deliverables; COO operations view; board analysis',
        'Permission-aware Next.js 16 portal with 35+ routes, media library, notification centre and searchable user guide',
        'Public website at chrysolyt.com fetches site images from the portal media library API',
      ],
    },
  ],
  architecture: {
    title: 'System Architecture',
    description:
      'Each service owns its schema and is reachable only through the gateway, with authentication claims and permissions flowing through every request.',
    services: [
      { name: 'auth :4001', role: 'Login, JWT, dynamic RBAC, users, roles, audit log' },
      { name: 'projects :8000', role: 'Projects, milestones, site reports, procurement, stores, RFIs, variations' },
      { name: 'people :8001', role: 'Staff records, attendance, KPIs, wages, leave requests' },
      { name: 'finance :8003', role: 'Transactions, budgets and invoices' },
      { name: 'notifications :8002', role: 'Templated notifications, delivery logs and retries' },
      { name: 'firmcontrol :8006', role: 'Executive dashboard, board analysis and client portal' },
      { name: 'audit :8007', role: 'Immutable cross-service audit events' },
      { name: 'PostgreSQL :5434', role: 'Schema per service: auth, projects, people, finance, audit' },
      { name: 'Nginx :80', role: 'Single API gateway routing /api/* to each service' },
    ],
    notes: [
      'Project progress is never manually overridden — it is derived from weighted milestones',
      'Next.js 16 admin portal has 30+ functional modules behind permission-aware route guards',
      'Documentation was generated from the running codebase and tested end-to-end across roles',
    ],
  },
  stack: [
    {
      category: 'Frontend',
      items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Zod'],
    },
    {
      category: 'Backend & Data',
      items: ['FastAPI', 'Python', 'asyncpg', 'PostgreSQL 16', 'JWT', 'Nginx', 'Docker Compose'],
    },
    {
      category: 'Engineering',
      items: ['Microservices', 'Dynamic RBAC', 'API gateway', 'PDF generation', 'Audit logging', 'Background jobs'],
    },
  ],
  gallery: [
    {
      src: '/chrysolyte/cover.jpg',
      alt: 'CHRYSOLYTE homepage screenshot',
      caption: 'chrysolyt.com marketing site — imagery managed from the FirmControl portal',
    },
    {
      src: '/chrysolyte/hero.jpg',
      alt: 'CHRYSOLYTE design and build project',
      caption: 'A CHRYSOLYTE design-and-build project featured on the public site',
    },
  ],
  links: [
    { label: 'Visit chrysolyt.com', href: 'https://chrysolyt.com', kind: 'primary' },
    { label: 'Admin Portal on GitHub', href: 'https://github.com/I-GIKARU/chrysolyte-admin', kind: 'github' },
    { label: 'Public Site on GitHub', href: 'https://github.com/I-GIKARU/chrysolyte', kind: 'github' },
  ],
  linksNote: 'Backend repository is private. The live admin portal requires authorised credentials.',
};

export default function ChrysolyteProject() {
  return <ProjectCaseStudy data={data} />;
}
