import type { Metadata } from 'next';
import ProjectCaseStudy, { type CaseStudyData } from '@/components/ProjectCaseStudy';

export const metadata: Metadata = {
  title: 'White Castle Motel Booking Platform | Isaac Gikaru',
  description:
    'Production booking and operations platform for White Castle Motel, Eldoret — six FastAPI microservices, a staff admin dashboard and a public booking website.',
};

const data: CaseStudyData = {
  eyebrow: '🏨 Hospitality Booking Platform',
  title: 'White Castle',
  titleHighlight: 'Motel Platform',
  subtitle:
    'A production booking and operations platform for White Castle Motel, Eldoret — 118 rooms managed across six microservices, a staff admin dashboard and a public booking website.',
  tags: ['FastAPI', 'PostgreSQL', 'Next.js 16', 'M-Pesa Workflows', 'Microservices'],
  coverImage: '/white-castle/cover.jpg',
  coverAlt: 'White Castle Motel, Eldoret public website',
  overview: [
    "White Castle Motel's digital platform replaces manual front-desk and booking processes with a unified system spanning online reservations, payment verification, guest records, housekeeping, catering and reporting.",
    'The backend is composed of six FastAPI microservices behind an Nginx gateway. Staff use a Next.js 16 admin dashboard with role-based access, while the public site at eldoretwhitecastle.com drives reservations with SEO-optimised content and structured business data.',
  ],
  quickFacts: [
    { label: 'Role', value: 'Backend Developer & Full-Stack Contributor' },
    { label: 'Backend', value: '6 FastAPI microservices + Nginx + PostgreSQL' },
    { label: 'Operations', value: '118 rooms, 6 staff role types, 10+ notification templates' },
    { label: 'Live', value: 'eldoretwhitecastle.com' },
  ],
  featureGroups: [
    {
      title: 'Booking & Front Desk',
      items: [
        'Availability search, room blocking, approval and rejection workflows',
        'Check-in, check-out, booking extensions and extra-person charges',
        'Automatic room status transitions between occupied, housekeeping and maintenance',
        'Blackout dates, occupancy tracking and booking QR codes',
      ],
    },
    {
      title: 'Payments & Notifications',
      items: [
        'M-Pesa and bank payment recording with evidence upload and staff verification',
        'Automated payment reminders and 10+ email notification templates',
        'Booking received, approved, rejected, pre-arrival and review-request emails',
        'Fire-and-forget delivery so notification failures never block booking actions',
      ],
    },
    {
      title: 'Guests & Compliance',
      items: [
        "Guest profiles with National ID capture aligned with Kenya's Hotels Act",
        'Blacklist and unblacklist management with full booking history',
        'Media and document versioning with branded PDF generation',
        'Audit logging across authentication and service actions',
      ],
    },
    {
      title: 'Operations & Reporting',
      items: [
        'Housekeeping tasks, maintenance issue reporting and B&B guest lists for catering',
        'Revenue, occupancy, bookings, guests, payments, cancellations and meal-plan reports',
        'Role permissions for super admin, admin, receptionist, finance, housekeeping and catering',
        'HTTP-only cookie JWT auth with refresh tokens and account lockout after failed attempts',
      ],
    },
  ],
  architecture: {
    title: 'Microservice Backend',
    description:
      'All services sit behind one Nginx domain with a shared PostgreSQL instance and schema separation, so auth cookies work seamlessly across the admin dashboard and APIs.',
    services: [
      { name: 'auth-service :4001', role: 'JWT auth, users, roles, account lockout and audit logs' },
      { name: 'bookings-service :8000', role: 'Rooms, availability, booking lifecycle, check-in/out, occupancy, QR codes' },
      { name: 'payments-service :8001', role: 'M-Pesa and bank records, evidence uploads, verification, reminders' },
      { name: 'notifications-service :8002', role: 'Email templates, delivery log and scheduler' },
      { name: 'guests-service :8003', role: 'Guest profiles, National ID capture, blacklist' },
      { name: 'motel-service', role: 'Motel settings, housekeeping, maintenance and reports' },
    ],
    notes: [
      'Shared PostgreSQL instance with a separate schema per service',
      'Role-based permissions enforced server-side across every endpoint',
      'Deployed behind Nginx with rate limiting on login and API routes',
      'Public site includes local-business structured data, maps and WhatsApp enquiry links',
    ],
  },
  stack: [
    {
      category: 'Backend & Infrastructure',
      items: ['FastAPI', 'Python', 'asyncpg', 'PostgreSQL', 'JWT', 'Nginx', 'Docker Compose'],
    },
    {
      category: 'Frontend',
      items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'TanStack Query', 'Zod'],
    },
    {
      category: 'Integrations',
      items: ['SMTP email', 'M-Pesa payment workflow', 'PDF document generation', 'SEO structured data'],
    },
  ],
  gallery: [
    {
      src: '/white-castle/cover.jpg',
      alt: 'White Castle Motel public homepage',
      caption: 'Public website at eldoretwhitecastle.com',
    },
    {
      src: '/white-castle/building.jpg',
      alt: 'Eldoret White Castle Motel building',
      caption: 'White Castle Motel — 118 rooms in Eldoret CBD',
    },
    {
      src: '/white-castle/room.jpg',
      alt: 'White Castle Motel deluxe room',
      caption: 'Accommodation showcase from the public site',
    },
  ],
  links: [
    { label: 'Visit eldoretwhitecastle.com', href: 'https://eldoretwhitecastle.com', kind: 'primary' },
    { label: 'Admin Dashboard on GitHub', href: 'https://github.com/Trans-Business-Machines/white-castle-admin', kind: 'github' },
    { label: 'Public Website on GitHub', href: 'https://github.com/Trans-Business-Machines/white-castle-homepage', kind: 'github' },
  ],
  linksNote: 'Backend repository is private (client project).',
};

export default function WhiteCastleProject() {
  return <ProjectCaseStudy data={data} />;
}
