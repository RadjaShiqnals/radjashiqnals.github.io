import type { ImageMetadata } from 'astro';
import type { BiString } from '../components/BiText.astro';

import profileImg from '../assets/about-me-profile2.jpg';
import qrisImg from '../assets/qris.png';

import medtrack1 from '../assets/projects/MedTrack1.png';
import medtrack2 from '../assets/projects/MedTrack2.png';
import medtrack3 from '../assets/projects/MedTrack3.png';
import medtrackLogo from '../assets/projects/MedTrackLogo.png';

import toko1 from '../assets/projects/TokoOnline.jpeg';
import toko2 from '../assets/projects/TokoOnline2.jpeg';
import toko3 from '../assets/projects/TokoOnline3.jpeg';
import toko4 from '../assets/projects/TokoOnline4.jpeg';

import javaCover from '../assets/projects/Java.png';
import java1 from '../assets/projects/Java1.png';
import java2 from '../assets/projects/Java2.png';
import java3 from '../assets/projects/Java3.png';

import edusoftFront from '../assets/certificates/edusoft-english-b2-front.jpg';
import edusoftBack from '../assets/certificates/edusoft-english-b2-back.jpg';
import telkomDday from '../assets/certificates/telkom-dday-becoming-unstoppable.jpg';
import hubLounge from '../assets/certificates/hub-lounge-data-scientist.png';

export const profile = {
  name: 'Radja Genta Saputra',
  monogram: 'RGS',
  handle: '@RadjaShiqnals',
  role: {
    id: 'Full-Stack Web Developer & Tech Lead',
    en: 'Full-Stack Web Developer & Tech Lead',
  } satisfies BiString,
  company: 'SIDIGS',
  companyUrl: 'https://sidigs.com',
  location: {
    id: 'Malang & Probolinggo, Jawa Timur',
    en: 'Malang & Probolinggo, East Java',
  } satisfies BiString,
  availability: {
    id: 'Terbuka untuk kolaborasi proyek',
    en: 'Open to project collaborations',
  } satisfies BiString,
  tagline: {
    id: 'Full-Stack Web Developer di SIDIGS. Ngerjain aplikasi web pakai Laravel, Vue 3, dan Astro.',
    en: 'Full-Stack Web Developer at SIDIGS building web apps with Laravel, Vue 3, and Astro.',
  } satisfies BiString,
  bio: {
    id: 'Saya Radja Genta Saputra, Full-Stack Web Developer & Tech Lead di SIDIGS, lulusan SMK Telkom Malang. Sehari-hari ngerjain aplikasi web sekolah pakai Laravel, Vue 3, dan MySQL, lalu pakai Astro kalau butuh web statis yang ringan. Untuk harian, saya pakai Linux (CachyOS) dan Neovim.',
    en: 'I am Radja Genta Saputra, a Full-Stack Web Developer and Tech Lead at SIDIGS and an SMK Telkom Malang graduate. Day to day I build school management web apps with Laravel, Vue 3, and MySQL, and use Astro for light static sites. My daily setup is Linux (CachyOS) with Neovim.',
  } satisfies BiString,
  portrait: profileImg,
  qris: qrisImg,
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/RadjaShiqnals',
      href: 'https://github.com/RadjaShiqnals',
    },
    {
      label: 'LinkedIn',
      handle: 'in/radja-genta-saputra',
      href: 'https://www.linkedin.com/in/radja-genta-saputra/',
    },
    {
      label: 'X / Twitter',
      handle: '@RadjaShiqnals',
      href: 'https://x.com/RadjaShiqnals',
    },
    {
      label: 'Instagram',
      handle: '@radjashiqnals',
      href: 'https://www.instagram.com/radjashiqnals/',
    },
  ],
  support: {
    saweria: 'https://saweria.co/radjashiqnals',
    kofi: 'https://ko-fi.com/radjashiqnals',
  },
};

export const ui = {
  nav: {
    projects: { id: 'Proyek', en: 'Projects' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    certificates: { id: 'Sertifikat', en: 'Certificates' },
    stack: { id: 'Stack', en: 'Stack' },
    contact: { id: 'Kontak', en: 'Contact' },
  },
  hero: {
    ctaProjects: { id: 'Lihat Proyek', en: 'View Projects' },
    ctaCerts: { id: 'Sertifikat', en: 'Certificates' },
    ctaContact: { id: 'Kontak', en: 'Contact' },
    statTimelineLabel: { id: 'Linimasa', en: 'Timeline' },
    statTimelineValue: { id: 'Sejak 2020', en: 'Since 2020' },
    statFocusLabel: { id: 'Fokus', en: 'Focus' },
    statWorkLabel: { id: 'Proyek Pilihan', en: 'Selected Work' },
    statWorkValue: { id: '3 Proyek', en: '3 Projects' },
    statCertsLabel: { id: 'Sertifikasi', en: 'Credentials' },
    statCertsValue: { id: '6 Sertifikat', en: '6 Certificates' },
  },
  projects: {
    eyebrow: { id: '01 / Proyek Pilihan', en: '01 / Selected Work' },
    heading: { id: 'Proyek yang sudah jalan.', en: 'Projects I have built.' },
    galleryBtn: { id: 'Galeri', en: 'Gallery' },
  },
  experience: {
    eyebrow: { id: '02 / Perjalanan', en: '02 / Journey' },
    heading: { id: 'Pengalaman & Pendidikan.', en: 'Experience & Education.' },
  },
  certificates: {
    eyebrow: { id: '03 / Sertifikasi', en: '03 / Credentials' },
    heading: { id: 'Sertifikat.', en: 'Certificates.' },
    subtitle: { id: 'Preview dan unduh langsung', en: 'Direct preview and download' },
    previewBtn: { id: 'Preview', en: 'Preview' },
    openPdfBtn: { id: 'Buka PDF', en: 'Open PDF' },
    downloadBtn: { id: 'Unduh', en: 'Download' },
  },
  stack: {
    eyebrow: { id: '04 / Perkakas', en: '04 / Toolkit' },
    heading: { id: 'Stack & Lingkungan Kerja.', en: 'Stack & Environment.' },
  },
  contact: {
    eyebrow: { id: '05 / Kontak', en: '05 / Contact' },
    headingTop: { id: 'Mau diskusi atau', en: 'Want to talk or' },
    headingAccent: { id: 'kerja bareng?', en: 'build together?' },
    body: {
      id: 'Terbuka untuk kolaborasi pengembangan web, proyek lepas, atau ngobrol teknis seputar Laravel, Vue 3, dan Astro.',
      en: 'Open to web development collaborations, freelance projects, or technical discussions around Laravel, Vue 3, and Astro.',
    },
    footerRights: {
      id: 'Dibangun pakai Astro & Tailwind CSS.',
      en: 'Built with Astro & Tailwind CSS.',
    },
    supportBtn: { id: 'Dukungan / QRIS', en: 'Support / QRIS' },
    supportTitle: { id: 'QRIS & Tautan Langsung', en: 'QRIS & Direct Links' },
    supportDesc: {
      id: 'Bisa scan lewat e-wallet atau mobile banking Indonesia, atau dukung lewat:',
      en: 'Scan with any Indonesian e-wallet or mobile banking app, or support via:',
    },
  },
};

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: BiString;
  year: string;
  description: BiString;
  tags: string[];
  cover: ImageMetadata;
  gallery: { src: ImageMetadata; alt: string }[];
  link: string;
  linkLabel: BiString;
}

export const projects: ProjectItem[] = [
  {
    id: 'medtrack',
    num: '01',
    title: 'MedTrack Clinic OS',
    category: { id: 'UI/UX & Kesehatan', en: 'UI/UX & Health' },
    year: '2024',
    description: {
      id: 'Prototipe portal klinik dan pengingat jadwal minum obat yang saya desain di Figma, mencakup layar jadwal obat sampai informasi layanan klinik.',
      en: 'A clinic portal and medication reminder prototype designed in Figma, covering medication schedules and clinic service screens.',
    },
    tags: ['Figma', 'UI/UX Design', 'Healthcare', 'Clinic Portal'],
    cover: medtrack1,
    gallery: [
      { src: medtrack1, alt: 'MedTrack Clinic OS dashboard screen' },
      { src: medtrack2, alt: 'MedTrack medication schedule view' },
      { src: medtrack3, alt: 'MedTrack clinic pharmacy interface' },
      { src: medtrackLogo, alt: 'MedTrack brand identity logo' },
    ],
    link: 'https://www.figma.com/design/lsYYkr3WivyFrGkZNYAWK5/MedTrack--nai-archive?node-id=0-1&node-type=CANVAS&t=Q0nZ34F9n1mB65PE-0',
    linkLabel: { id: 'Buka Figma', en: 'Open Figma' },
  },
  {
    id: 'toko-online',
    num: '02',
    title: 'Toko Online',
    category: { id: 'Aplikasi Web', en: 'Web Application' },
    year: '2024',
    description: {
      id: 'Aplikasi web toko online pakai PHP dan MySQL. Sudah mencakup login user, CRUD produk, keranjang belanja, transaksi, dan panel admin.',
      en: 'An online shop web app built with PHP and MySQL, covering user login, product CRUD, shopping cart, checkout, and an admin panel.',
    },
    tags: ['PHP', 'MySQL', 'CRUD', 'Authentication', 'Admin Panel'],
    cover: toko1,
    gallery: [
      { src: toko1, alt: 'Toko Online storefront overview' },
      { src: toko2, alt: 'Toko Online product catalog page' },
      { src: toko3, alt: 'Toko Online cart and transaction flow' },
      { src: toko4, alt: 'Toko Online admin management panel' },
    ],
    link: 'https://github.com/RadjaShiqnals/TokoOnline',
    linkLabel: { id: 'Lihat GitHub', en: 'View GitHub' },
  },
  {
    id: 'java-project',
    num: '03',
    title: 'Java Geometric Calculator',
    category: { id: 'Aplikasi Desktop', en: 'Desktop App' },
    year: '2023',
    description: {
      id: 'Aplikasi desktop Java berbasis OOP untuk menghitung luas permukaan, keliling, dan volume beberapa bangun ruang.',
      en: 'A Java desktop application using OOP inheritance to calculate surface area, perimeter, and volume for 3D shapes.',
    },
    tags: ['Java', 'OOP', 'Algorithms', 'Desktop'],
    cover: javaCover,
    gallery: [
      { src: javaCover, alt: 'Java Geometric Calculator main window' },
      { src: java1, alt: 'Java geometry calculation input screen' },
      { src: java2, alt: 'Java 3D shape formula result view' },
      { src: java3, alt: 'Java inheritance project output' },
    ],
    link: 'https://github.com/RadjaShiqnals/JavaProject',
    linkLabel: { id: 'Lihat GitHub', en: 'View GitHub' },
  },
];

export const experiences = [
  {
    num: '01',
    period: { id: '2023 sampai sekarang', en: '2023 to present' } satisfies BiString,
    role: {
      id: 'Full-Stack Web Developer & Tech Lead',
      en: 'Full-Stack Web Developer & Tech Lead',
    } satisfies BiString,
    org: 'SIDIGS',
    location: { id: 'Lawang, Malang', en: 'Lawang, Malang, Indonesia' } satisfies BiString,
    highlights: [
      {
        id: 'Membangun dan merawat fitur web manajemen sekolah di beberapa repo Laravel dan Vue 3.',
        en: 'Build and maintain school management features across Laravel and Vue 3 repositories.',
      },
      {
        id: 'Membuat REST API, migrasi database, dan merapikan query lambat agar aplikasi tetap nyaman dipakai sekolah.',
        en: 'Write REST APIs, database migrations, and query fixes to keep the platform responsive for schools.',
      },
      {
        id: 'Review pull request, menjaga kerapian kode tim, dan membantu menyelesaikan task sprint sesuai target.',
        en: 'Review pull requests, maintain codebase conventions, and help ship sprint tasks on schedule.',
      },
    ] satisfies BiString[],
  },
  {
    num: '02',
    period: { id: '2020 sampai 2023', en: '2020 to 2023' } satisfies BiString,
    role: {
      id: 'Rekayasa Perangkat Lunak (RPL)',
      en: 'Software Engineering (RPL)',
    } satisfies BiString,
    org: 'SMK Telkom Malang',
    location: { id: 'Malang, Jawa Timur', en: 'Malang, East Java, Indonesia' } satisfies BiString,
    highlights: [
      {
        id: 'Mempelajari dasar rekayasa perangkat lunak, pemrograman web, basis data relasional, dan OOP.',
        en: 'Studied software engineering fundamentals, web development, relational databases, and OOP.',
      },
      {
        id: 'Mengerjakan beberapa proyek tugas akhir berupa aplikasi web dan software desktop.',
        en: 'Completed capstone web applications and desktop software projects.',
      },
    ] satisfies BiString[],
  },
];

export interface CertificateItem {
  id: string;
  num: string;
  title: string;
  issuer: string;
  date: BiString;
  badge?: BiString;
  format: BiString;
  downloadUrl: string;
  secondaryDownloadUrl?: string;
  secondaryDownloadLabel?: BiString;
  secondaryDownloadName?: string;
  downloadName: string;
  previews?: { src: ImageMetadata; label: BiString; alt: string }[];
}

export const certificates: CertificateItem[] = [
  {
    id: 'smk-telkom',
    num: 'C01',
    title: 'Full Stack Web Development',
    issuer: 'SMK Telkom Malang',
    date: { id: 'Okt 2024', en: 'Oct 2024' },
    badge: { id: 'Predikat Excellent', en: 'Excellent Predicate' },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/smk-telkom-fullstack-web-dev.pdf',
    downloadName: 'radja-smk-telkom-fullstack-web-dev.pdf',
  },
  {
    id: 'sekawan-media',
    num: 'C02',
    title: 'UKK Fullstack Developer',
    issuer: 'PT Sekawan Media Informatika',
    date: { id: '28 Nov 2024', en: 'Nov 28, 2024' },
    badge: { id: 'Predikat Good', en: 'Good Predicate' },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/sekawan-media-ukk-fullstack.pdf',
    downloadName: 'radja-sekawan-media-ukk-fullstack.pdf',
  },
  {
    id: 'jagoan-hosting',
    num: 'C03',
    title: 'WordPress Developer (Teaching Factory)',
    issuer: 'Jagoan Hosting',
    date: { id: '4 sampai 12 Jan 2024', en: 'Jan 4 to 12, 2024' },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/jagoan-hosting-wordpress-tefa.pdf',
    downloadName: 'radja-jagoan-hosting-wordpress-tefa.pdf',
  },
  {
    id: 'edusoft-b2',
    num: 'C04',
    title: 'English Discoveries Intermediate 3',
    issuer: 'Edusoft',
    date: { id: '2025', en: '2025' },
    badge: { id: 'CEFR B2 (Skor 82)', en: 'CEFR B2 (Score 82)' },
    format: { id: 'JPG (2 sisi)', en: 'JPG (2 sides)' },
    downloadUrl: '/certificates/edusoft-english-b2-front.jpg',
    secondaryDownloadUrl: '/certificates/edusoft-english-b2-back.jpg',
    secondaryDownloadLabel: { id: 'Sisi Belakang', en: 'Back Side' },
    secondaryDownloadName: 'radja-edusoft-english-b2-back.jpg',
    downloadName: 'radja-edusoft-english-b2-front.jpg',
    previews: [
      {
        src: edusoftFront,
        label: { id: 'Depan', en: 'Front' },
        alt: 'Edusoft English Discoveries Intermediate 3 CEFR B2 certificate front side',
      },
      {
        src: edusoftBack,
        label: { id: 'Belakang', en: 'Back' },
        alt: 'Edusoft English Discoveries Intermediate 3 CEFR B2 certificate back side',
      },
    ],
  },
  {
    id: 'hub-lounge',
    num: 'C05',
    title: 'Webinar Hub Lounge Part #3: Data Scientist',
    issuer: 'Hub Academy INAGATA',
    date: { id: '26 Nov 2022', en: 'Nov 26, 2022' },
    format: { id: 'PDF + PNG', en: 'PDF + PNG' },
    downloadUrl: '/certificates/inagata-kunjungan-industri.pdf',
    downloadName: 'radja-hub-lounge-data-scientist.pdf',
    secondaryDownloadUrl: '/certificates/hub-lounge-data-scientist.png',
    secondaryDownloadLabel: { id: 'Unduh PNG', en: 'Download PNG' },
    secondaryDownloadName: 'radja-hub-lounge-data-scientist.png',
    previews: [
      {
        src: hubLounge,
        label: { id: 'Sertifikat', en: 'Certificate' },
        alt: 'Hub Lounge Data Scientist webinar certificate',
      },
    ],
  },
  {
    id: 'telkom-dday',
    num: 'C06',
    title: 'D-Day Becoming Unstoppable',
    issuer: 'Telkom Indonesia',
    date: { id: '27 Sep 2023', en: 'Sep 27, 2023' },
    format: { id: 'JPG', en: 'JPG' },
    downloadUrl: '/certificates/telkom-dday-becoming-unstoppable.jpg',
    downloadName: 'radja-telkom-dday-becoming-unstoppable.jpg',
    previews: [
      {
        src: telkomDday,
        label: { id: 'Sertifikat', en: 'Certificate' },
        alt: 'Telkom Indonesia D-Day Becoming Unstoppable certificate',
      },
    ],
  },
];

export const skillGroups = [
  {
    num: '01',
    name: { id: 'Backend & Sistem', en: 'Backend & Systems' } satisfies BiString,
    items: [
      { name: 'PHP / Laravel', detail: { id: 'REST API, multi-tenant, queue', en: 'REST APIs, multi-tenant apps, queues' } },
      { name: 'MySQL', detail: { id: 'Skema database, migrasi, query tuning', en: 'Schema design, migrations, query tuning' } },
      { name: 'Node.js / Python', detail: { id: 'Script otomasi & CLI tools', en: 'Automation scripts & CLI tooling' } },
      { name: 'Linux (CachyOS)', detail: { id: 'OS harian, Wayland, tuning sistem', en: 'Daily OS, Wayland, system tuning' } },
    ],
  },
  {
    num: '02',
    name: { id: 'Frontend & Antarmuka', en: 'Frontend & Interfaces' } satisfies BiString,
    items: [
      { name: 'Vue.js 3', detail: { id: 'Composition API & UI reaktif', en: 'Composition API & reactive UI' } },
      { name: 'Astro', detail: { id: 'Web statis ringan & optimasi WebP', en: 'Light static sites & WebP pipelines' } },
      { name: 'Tailwind CSS', detail: { id: 'Utility styling & grid responsif', en: 'Utility styling & responsive grids' } },
      { name: 'HTML / CSS / JS', detail: { id: 'Native web API & aksesibilitas', en: 'Native web APIs & accessibility' } },
    ],
  },
  {
    num: '03',
    name: { id: 'Alur Kerja & Tooling', en: 'Workflow & Tooling' } satisfies BiString,
    items: [
      { name: 'Neovim (NvChad)', detail: { id: 'Editor kode utama harian', en: 'Primary daily code editor' } },
      { name: 'Git & GitHub', detail: { id: 'PR review, CI/CD Actions, rilis', en: 'PR reviews, CI/CD Actions, releases' } },
      { name: 'Bruno / Postman', detail: { id: 'Pengujian API & QA', en: 'API testing & QA' } },
      { name: 'Docker', detail: { id: 'Container lokal & deployment', en: 'Local containers & deployment' } },
    ],
  },
];
