/* ------------------------------------------------------------------ */
/* Selected Work — case-study content                                  */
/* Screenshots live in /public/work/ (see `cover` and `gallery` paths). */
/* ------------------------------------------------------------------ */

/** `live` = public demo anyone can open; `demo-gated` = login-protected, access on request. */
export type ProjectStatus = 'live' | 'demo-gated';

export type ProjectIcon = 'building' | 'utensils' | 'school';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short name shown in tight spaces (cards, breadcrumbs). */
  name: string;
  category: string;
  icon: ProjectIcon;
  status: ProjectStatus;
  liveUrl: string;
  summary: string;
  /** Back-of-card copy on the homepage: 1–2 short paragraphs (the 2nd is hidden where cards are narrow). */
  cardBlurb: [string, string?];
  problem: string;
  features: string[];
  /** Card image and case-study hero. */
  cover: string;
  gallery: ProjectScreenshot[];
}

const shot = (slug: string, name: string, alt: string, caption: string): ProjectScreenshot => ({
  src: `/work/${slug}-${name}.png`,
  alt,
  caption,
});

export const PROJECTS: Project[] = [
  {
    slug: 'zameen-real-estate',
    title: 'Zameen.com — Full-Stack Real Estate Marketplace & Admin SaaS',
    name: 'Zameen.com',
    category: 'Real Estate SaaS',
    icon: 'building',
    status: 'live',
    liveUrl: 'https://zameen-com-nine.vercel.app/',
    summary:
      'Multi-city property marketplace with PKR search filters, housing project listings, role-based dashboards, and built-in monetization.',
    cardBlurb: [
      'A multi-city property marketplace where buyers filter Buy and Rent listings by city, property type and PKR price, and sellers post properties, track inquiries and save favorites.',
      'Behind it, an admin panel moderates listings, projects, users and reports, while a revenue dashboard tracks subscriptions, pending payments and monthly growth.',
    ],
    problem:
      'Property portals need fast filtering for buyers and sellers alongside strict listing moderation and revenue tracking for admins—most small builds only ship static listings.',
    features: [
      'Buy / Rent search filters by city, property type, and PKR min/max price',
      'Property posting flow (+ Post Property), Favorites, My inquiries, and Notifications',
      'Admin Moderation panel with Overview, Listings, Projects, Users, Reports, and Packages tabs',
      'Live KPIs for users (agents/buyers), property statuses (live/rejected/sold), pending review queue, and open reports',
      'Revenue dashboard tracking all-time revenue, monthly growth, pending payments, active subscriptions, and payment-method breakdown',
    ],
    cover: '/work/zameen.com.png',
    gallery: [
      shot('zameen-real-estate', 'search', 'Buy and rent search with city, type and PKR price filters', 'Buy / Rent search filters'),
      shot('zameen-real-estate', 'moderation', 'Admin moderation panel with listings and review queue', 'Admin moderation panel'),
      shot('zameen-real-estate', 'revenue', 'Revenue dashboard with monthly growth and payment breakdown', 'Revenue dashboard'),
    ],
  },
  {
    slug: 'scan2serve',
    title: 'Scan2Serve — QR Table Ordering & Kitchen Management System',
    name: 'Restaurant QR Ordering System',
    category: 'Restaurant QR System',
    icon: 'utensils',
    status: 'demo-gated',
    liveUrl: 'https://scan2serve-demo-git-main-osamaiftikharalburhan-5215.vercel.app/staff/kababjees-fried-chicken',
    summary:
      'End-to-end restaurant ordering system where guests scan table QR codes while kitchen and staff manage live orders in real time.',
    cardBlurb: [
      'Guests scan a table QR code to browse the menu and order, and every order lands instantly on a live kitchen board that moves from New to Preparing to Ready.',
      'Staff see open orders locked to each table until paid or cancelled, review daily order history, and print QR codes for every table, so peak hours run without waiter back-and-forth.',
    ],
    problem:
      'Traditional waiter-based ordering slows down peak hours and creates miscommunication between tables and the kitchen.',
    features: [
      'Live Kitchen board with status flow (New → Preparing → Ready)',
      'Customer menu preview showing exactly what guests see after scanning a table QR',
      'Open orders tracker locking each table to its active order until paid or cancelled',
      'Daily Order history for closed orders',
      'Tables & QR codes module to view and print QR codes for 10+ tables',
    ],
    cover: '/work/scan2server.png',
    gallery: [
      shot('scan2serve', 'kitchen-board', 'Live kitchen board with New, Preparing and Ready columns', 'Live kitchen board'),
      shot('scan2serve', 'customer-menu', 'Customer menu as guests see it after scanning a table QR', 'Customer menu preview'),
      shot('scan2serve', 'tables-qr', 'Tables and QR codes module with printable codes', 'Tables & QR codes'),
    ],
  },
  {
    slug: 'school-management-system',
    title: 'School Management System — Fees, Payroll & Finance Management Portal',
    name: 'School Management System',
    category: 'School ERP',
    icon: 'school',
    status: 'demo-gated',
    liveUrl: 'https://school-management-system-eight-inky.vercel.app/login',
    summary:
      'Full-stack school finance and operations portal replacing paper registers with live fee tracking, defaulter alerts, staff payroll, and expense reporting.',
    cardBlurb: [
      'A finance and operations portal that replaces paper registers: owners see fees collected, defaulters, net balance, bills and salaries for any month at a glance.',
      'Quick actions cover the daily work of recording sales, adding bills, paying salaries and managing staff, with dedicated modules for collections, expenses, payroll and reports.',
    ],
    problem:
      'Schools managing fees, defaulters, bills, and salaries on paper or scattered spreadsheets lose visibility into monthly cash flow.',
    features: [
      'Owner dashboard with monthly filter and real-time KPIs (Fee Collected, Defaulters, Net Balance, Paid online, Bills & Expenses, Salaries Paid)',
      'Quick actions for See sales, Add a bill, Pay salary, Staff, and Reports',
      'Dedicated sidebar modules: Sales & Collections, Bills & Expenses, Salaries, Staff, Reports, and Settings',
    ],
    cover: '/work/schoolmanagment.png',
    gallery: [
      shot('school-management-system', 'dashboard', 'Owner dashboard with monthly fee and expense KPIs', 'Owner dashboard'),
      shot('school-management-system', 'collections', 'Sales and collections module with fee records', 'Sales & Collections'),
      shot('school-management-system', 'salaries', 'Staff salaries module with payroll records', 'Salaries'),
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
