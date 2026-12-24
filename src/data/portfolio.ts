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
    id: 'Software Engineer, Fullstack Web Developer',
    en: 'Software Engineer, Fullstack Web Developer',
  } satisfies BiString,
  company: 'SIDIGS',
  companyUrl: 'https://sidigs.com',
  email: 'radjagentasaputra@gmail.com',
  phone: '+62 812-7682-8568',
  phoneHref: 'tel:+6281276828568',
  location: {
    id: 'Probolinggo, Indonesia',
    en: 'Indonesia (Remote, UTC+7)',
  } satisfies BiString,
  availability: {
    id: 'Terbuka untuk kerja remote full time',
    en: 'Open to full time remote roles',
  } satisfies BiString,
  tagline: {
    id: 'Web Developer dan Software Engineer dengan pengalaman 2,5+ tahun membangun aplikasi web produksi.',
    en: 'Fullstack Web Developer and Software Engineer with 2.5+ years building production web apps.',
  } satisfies BiString,
  bio: {
    id: 'Web Developer dan Software Engineer dengan pengalaman 2,5+ tahun membangun aplikasi web produksi memakai Laravel, Next.js, React, dan Vue.js. Mulai dari magang lalu direkrut penuh waktu, terbiasa kerja mandiri secara remote dengan fokus ke kode yang rapi, database stabil, dan fitur yang langsung kepakai.',
    en: 'Fullstack Web Developer and Software Engineer with 2.5+ years of experience building production web apps using Laravel, Next.js, React, and Vue.js. Started as an intern and got hired full time. Comfortable working independently in remote teams, with a practical focus on clean code, stable databases, and shipping useful features.',
  } satisfies BiString,
  portrait: profileImg,
  qris: qrisImg,
  cv: [
    {
      code: 'ID',
      label: 'Bahasa Indonesia',
      filename: 'CVRadjaGentaSaputraID.pdf',
      href: '/cv/CVRadjaGentaSaputraID.pdf',
      note: {
        id: 'Versi Bahasa Indonesia (1 halaman PDF)',
        en: 'Indonesian version (1 page PDF)',
      } satisfies BiString,
    },
    {
      code: 'EN',
      label: 'English',
      filename: 'CVRadjaGentaSaputraEN.pdf',
      href: '/cv/CVRadjaGentaSaputraEN.pdf',
      note: {
        id: 'Versi Bahasa Inggris / Internasional (1 halaman PDF)',
        en: 'English / International version (1 page PDF)',
      } satisfies BiString,
    },
  ],
  contacts: [
    {
      label: 'Email',
      handle: 'radjagentasaputra@gmail.com',
      href: 'mailto:radjagentasaputra@gmail.com',
      external: false,
    },
    {
      label: 'Phone',
      handle: '+62 812-7682-8568',
      href: 'tel:+6281276828568',
      external: false,
    },
    {
      label: 'GitHub',
      handle: 'github.com/RadjaShiqnals',
      href: 'https://github.com/RadjaShiqnals',
      external: true,
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/radja-genta-saputra',
      href: 'https://www.linkedin.com/in/radja-genta-saputra/',
      external: true,
    },
    {
      label: 'Portfolio',
      handle: 'radjashiqnals.github.io',
      href: 'https://radjashiqnals.github.io/',
      external: true,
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
    ctaCv: { id: 'Unduh CV (ID / EN)', en: 'Download CV (ID / EN)' },
    ctaContact: { id: 'Kontak', en: 'Contact' },
    statExpLabel: { id: 'Pengalaman', en: 'Experience' },
    statExpValue: { id: '2,5+ Tahun', en: '2.5+ Years' },
    statFocusLabel: { id: 'Fokus', en: 'Focus' },
    statProdLabel: { id: 'Produksi', en: 'Production' },
    statProdValue: { id: '1.300+ Commit', en: '1,300+ Commits' },
    statCertsLabel: { id: 'Sertifikasi', en: 'Credentials' },
    statCertsValue: { id: '6 Sertifikat', en: '6 Certificates' },
  },
  cvModal: {
    eyebrow: { id: 'Curriculum Vitae', en: 'Curriculum Vitae' },
    title: { id: 'Pilih Versi CV', en: 'Choose CV Version' },
    desc: {
      id: 'Bebas pilih versi Bahasa Indonesia atau English sesuai kebutuhan Anda.',
      en: 'Pick either the Indonesian or English version regardless of your current site language.',
    },
    openBtn: { id: 'Buka PDF', en: 'Open PDF' },
    downloadBtn: { id: 'Unduh', en: 'Download' },
  },
  projects: {
    eyebrow: { id: '01 / Proyek Pilihan', en: '01 / Selected Work' },
    heading: { id: 'Proyek yang sudah jalan.', en: 'Projects I have built.' },
    archiveLabel: { id: 'Arsip Proyek', en: 'Archived Projects' },
    galleryBtn: { id: 'Galeri', en: 'Gallery' },
  },
  experience: {
    eyebrow: { id: '02 / Perjalanan', en: '02 / Journey' },
    heading: { id: 'Pengalaman & Pendidikan.', en: 'Experience & Education.' },
    atWord: { id: 'di', en: 'at' },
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
      id: 'Terbuka untuk kerja remote full time, kolaborasi pengembangan web, atau diskusi teknis seputar Laravel, Next.js, React, dan Vue.js.',
      en: 'Open to full time remote roles, web development collaborations, or technical discussions around Laravel, Next.js, React, and Vue.js.',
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

export interface FeaturedProject {
  id: string;
  num: string;
  title: string;
  category: BiString;
  description: BiString;
  tags: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'kadev-academy',
    num: '01',
    title: 'Kadev Academy',
    category: { id: 'Platform Kursus Online', en: 'Online Course Platform' },
    description: {
      id: 'Platform kursus personal branding fullstack dengan halaman member, panel admin, dan integrasi pembayaran Midtrans.',
      en: 'Fullstack personal branding online course platform with member pages, an admin panel, and Midtrans payment integration.',
    },
    tags: ['Laravel', 'Tailwind CSS', 'MySQL', 'Midtrans'],
  },
  {
    id: 'ai-automation-bot',
    num: '02',
    title: 'Bot Otomasi AI (Discord & WhatsApp)',
    category: { id: 'Bot Otomasi', en: 'Automation Bot' },
    description: {
      id: 'Bot pesan otomatis terhubung ke AI API untuk balasan otomatis dan membantu kerja harian.',
      en: 'Automated messaging bot connected to AI APIs for auto replies and daily workflow assistance.',
    },
    tags: ['Node.js', 'JavaScript', 'REST API'],
  },
];

export interface ArchivedProject {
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

export const archivedProjects: ArchivedProject[] = [
  {
    id: 'medtrack',
    num: '03',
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
    num: '04',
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
    num: '05',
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

export interface ExperienceItem {
  num: string;
  period: BiString;
  status?: BiString;
  role: BiString;
  org: string;
  location: BiString;
  highlights: BiString[];
}

export const experiences: ExperienceItem[] = [
  {
    num: '01',
    period: { id: 'Mei 2024 sampai sekarang', en: 'May 2024 to present' },
    status: {
      id: 'Full Time (Nov 2024 sampai sekarang), direkrut dari Magang (Mei sampai Okt 2024)',
      en: 'Full Time (Nov 2024 to present), hired from Internship (May to Oct 2024)',
    },
    role: {
      id: 'Software Engineer',
      en: 'Software Engineer',
    },
    org: 'SIDIGS',
    location: { id: 'Remote, Indonesia', en: 'Remote, Indonesia' },
    highlights: [
      {
        id: 'Ekosistem web manajemen sekolah multi aplikasi (Admin, CBT, Portal Siswa & Wali Murid, POS, CMS) memakai Laravel, Vue.js, Next.js, TypeScript, dan MySQL (1.300+ commit produksi).',
        en: 'Multi app school management web ecosystem (Admin, CBT, Student & Parent Portal, POS, CMS) built with Laravel, Vue.js, Next.js, TypeScript, and MySQL (1,300+ production commits).',
      },
      {
        id: 'Modul penerimaan siswa baru (SPMB): seleksi gelombang berbobot, rekap kuota, daftar ulang otomatis lewat scheduled command harian, serta ekspor Excel dan PDF.',
        en: 'Student admissions module (SPMB): weighted wave selection, quota recaps, automated re-enrollment via daily scheduled commands, plus Excel and PDF exports.',
      },
      {
        id: 'Feature Test (termasuk pengecekan anti N+1) dan perbaikan MySQL lock wait timeout saat impor data siswa massal (Dapodik).',
        en: 'Feature tests (including anti N+1 checks) and fixes for MySQL lock wait timeouts during bulk student data imports (Dapodik).',
      },
      {
        id: 'Fitur ujian daring (CBT): gambar dan rumus soal, pilih soal massal dari Bank Soal, serta cetak kartu ujian fisik (A6 dan CR80).',
        en: 'Online exam features (CBT): question images and formulas, bulk selection from Question Bank, and printable physical exam cards (A6 and CR80).',
      },
      {
        id: 'Transisi monolith ke microservice memakai Next.js dan PostgreSQL, serta mulai menangani perawatan aplikasi mobile Flutter.',
        en: 'Transition from monolith to microservices using Next.js and PostgreSQL, alongside initial maintenance for Flutter mobile apps.',
      },
    ],
  },
  {
    num: '02',
    period: { id: '2022 sampai 2025', en: '2022 to 2025' },
    role: {
      id: 'Rekayasa Perangkat Lunak (RPL)',
      en: 'Software Engineering (RPL)',
    },
    org: 'SMK Telkom Malang',
    location: { id: 'Malang, Indonesia', en: 'Malang, Indonesia' },
    highlights: [
      {
        id: 'Mempelajari dasar rekayasa perangkat lunak, pemrograman web, basis data relasional, dan OOP.',
        en: 'Studied software engineering fundamentals, web development, relational databases, and OOP.',
      },
      {
        id: 'Menyelesaikan uji kompetensi Full Stack Web Development dengan predikat Excellent.',
        en: 'Completed the Full Stack Web Development competency assessment with an Excellent predicate.',
      },
    ],
  },
  {
    num: '03',
    period: {
      id: '4 sampai 12 Jan 2024 (Terbit 14 Feb 2024)',
      en: 'Jan 4 to 12, 2024 (Issued Feb 14, 2024)',
    },
    role: {
      id: 'WordPress Developer & Hosting (19 Jam)',
      en: 'WordPress Developer & Hosting (19 Hours)',
    },
    org: 'Jagoan Hosting (Teaching Factory)',
    location: { id: 'Malang, Indonesia', en: 'Malang, Indonesia' },
    highlights: [
      {
        id: 'Program Teaching Factory mencakup panel web hosting, dasar WordPress, Elementor, UI/UX, dan optimasi WordPress.',
        en: 'Teaching Factory program covering web hosting panels, WordPress basics, Elementor, UI/UX, and WordPress optimization.',
      },
    ],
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
    badge: {
      id: 'Excellent · No. 1468/KUR/KL/TS-MLG/X/2024',
      en: 'Excellent · No. 1468/KUR/KL/TS-MLG/X/2024',
    },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/smk-telkom-fullstack-web-dev.pdf',
    downloadName: 'radja-smk-telkom-fullstack-web-dev.pdf',
  },
  {
    id: 'edusoft-b2',
    num: 'C02',
    title: 'English Discoveries Intermediate 3',
    issuer: 'Edusoft Ltd. / ETS',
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
    id: 'sekawan-media',
    num: 'C03',
    title: 'UKK Fullstack Developer',
    issuer: 'PT Sekawan Media Informatika',
    date: { id: 'Nov 2024', en: 'Nov 2024' },
    badge: { id: 'Predikat Good', en: 'Good Predicate' },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/sekawan-media-ukk-fullstack.pdf',
    downloadName: 'radja-sekawan-media-ukk-fullstack.pdf',
  },
  {
    id: 'jagoan-hosting',
    num: 'C04',
    title: 'WordPress Developer (Teaching Factory)',
    issuer: 'Jagoan Hosting',
    date: { id: '4 sampai 12 Jan 2024', en: 'Jan 4 to 12, 2024' },
    format: { id: 'PDF', en: 'PDF' },
    downloadUrl: '/certificates/jagoan-hosting-wordpress-tefa.pdf',
    downloadName: 'radja-jagoan-hosting-wordpress-tefa.pdf',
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
    name: { id: 'Bahasa Pemrograman', en: 'Languages' } satisfies BiString,
    items: ['PHP', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    num: '02',
    name: { id: 'Framework & Library', en: 'Frameworks & Libraries' } satisfies BiString,
    items: ['Laravel', 'Next.js', 'React', 'Vue.js', 'Tailwind CSS', 'Flutter'],
  },
  {
    num: '03',
    name: { id: 'Database, Tools & Environment', en: 'Databases, Tools & Environment' } satisfies BiString,
    items: [
      'MySQL',
      'PostgreSQL',
      'Git',
      'REST API',
      'Midtrans Payment Gateway',
      'Astro',
      'Linux (CachyOS)',
      'Neovim',
    ],
  },
];
