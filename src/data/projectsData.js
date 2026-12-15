import managementLibraryImg from '../assets/img/projects/management_library/management-library.png';
import managementLibraryUI from '../assets/img/projects/management_library/ui_management_library.png';
import managementLibraryERD from '../assets/img/projects/management_library/erd_management_library.png';

import publicComplaintImg from '../assets/img/projects/public_complaint/public complaint.png';
import publicComplaintUI from '../assets/img/projects/public_complaint/ui_public_complaint.png';
import publicComplaintERD from '../assets/img/projects/public_complaint/erd_public_complaint.png';

import wgsCutiImg from '../assets/img/projects/wgs_cuti/wgs cuti.png';
import wgsCutiUI from '../assets/img/projects/wgs_cuti/ui_wgs_cuti.png';
import wgsCutiERD from '../assets/img/projects/wgs_cuti/erd_wgs_cuti.png';

import sibeningImg from '../assets/img/projects/sibening/sibening.png';
import sibeningUI from '../assets/img/projects/sibening/ui_sibening.png';
import sibeningERD from '../assets/img/projects/sibening/erd_sibening.png';

import bbmdStoreUI from '../assets/img/projects/bbmd_store/ui_bbmd_store.png';
import bbmdStoreERD from '../assets/img/projects/bbmd_store/erd_bbmd_store.png';

import safeMindUI from '../assets/img/projects/safe-mind/ui2_safe-mind.png';
import safeMindERD from '../assets/img/projects/safe-mind/erd_safe-mind.png';

import palugadaTechUI from '../assets/img/projects/palugadatech/ui_palugadatech.png';
import putraInteriorUI from '../assets/img/projects/putra_interior/ui_putra_Interior.png';

import berlian90UI from '../assets/img/projects/berlian90/ui_berlian90.png';
import berlian90DetailUI from '../assets/img/projects/berlian90/ui2_berlian90.png';
import berlian90ERD from '../assets/img/projects/berlian90/erd_berlian90.png';

import kenanginUI from '../assets/img/projects/kenangin/ui1_kenangin.png';
import kenanginDetailUI from '../assets/img/projects/kenangin/ui2_kenangin.png';

import percetakanUI from '../assets/img/projects/percetakan/ui1_percetakan.png';
import percetakanDetailUI from '../assets/img/projects/percetakan/ui2_percetakan.png';

export const projectsData = {
  "percetakan": {
    name: "Percetakan",
    role: "Desktop App Developer",
    image: percetakanUI,
    uiImage: percetakanDetailUI,
    tags: ["C#", ".NET", "Avalonia", "EF Core", "SQLite"],
    problem: "Printing businesses need to manage cashier operations, orders, invoices, payments, receivables, and production progress across machines without relying on disconnected manual records.",
    solution: "Percetakan is a desktop application built with C#, .NET, Avalonia, EF Core, and SQLite to centralize cashier workflows, order and invoice recording, payment processing, and receivables tracking with local data storage. It also manages production through machine-specific SPKs, work queues, progress and deadline monitoring dashboards, plus HWID-based system locking for single-device activation supported by an internal license issuance utility.",
    impact: "Creates a more structured and traceable printing operation, from incoming orders and payments to machine-level production. The system improves visibility of receivables, work progress, and deadlines while protecting application activation through controlled device-based licensing.",
  },
  "kenangin": {
    name: "Kenangin",
    role: "Full-stack Developer",
    image: kenanginUI,
    uiImage: kenanginDetailUI,
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Upstash Redis", "Midtrans"],
    liveLink: "https://kenangin.biz.id",
    problem: "Event organizers and hosts often lose authentic candid moments because guest photos remain scattered across personal phones, get compressed in chaotic WhatsApp groups, or go unshared due to the friction of downloading dedicated apps and creating accounts.",
    solution: "Kenangin is a web-based Digital Memory Album SaaS that streamlines crowd-sourced event photography through a single QR Code—requiring zero app installations or guest sign-ups. It features an in-browser aesthetic filtered camera, real-time live shared gallery, automated print-ready table QR flyers, unlimited full-resolution uploads, and a centralized host dashboard with one-click ZIP export.",
    impact: "Eliminates guest participation friction to maximize candid photo collection from every angle, centralizes all event memories into a single real-time album, and simplifies host workflows from event setup to bulk post-event media retrieval.",
  },
  "berlian-90": {
    name: "Berlian 90",
    role: "Full-stack Developer",
    image: berlian90UI,
    uiImage: berlian90DetailUI,
    detailImage: berlian90DetailUI,
    erdImage: berlian90ERD,
    tags: ["Next.js", "TypeScript", "MySQL", "Tailwind CSS"],
    liveLink: "https://berlian90.com/",
    problem: "Many loyalty programs suffer from 'Passive Participation' due to boring point mechanisms, lack of personal interaction, and complex manual administration at the store level.",
    solution: "Berlian 90 is a comprehensive CRM and loyalty ecosystem that integrates directly with POS (Point of Sale) systems, featuring a tiered membership engine, gamified 'Berlian Blast' engagement, and centralized branch management intelligence.",
    impact: "Boosts customer retention through progression-based loyalty, enables data-driven marketing with accurate behavior tracking, and improves operational efficiency by digitizing rewards and branch monitoring.",
  },
  "putra-interior": {
    name: "Putra Interior",
    role: "Front-end Developer",
    image: putraInteriorUI,
    uiImage: putraInteriorUI,
    tags: ["React.js", "Tailwind CSS"],
    github: "",
    liveLink: "https://putra-interior.vercel.app/",
    problem: "Interior designers need a visually compelling way to showcase their portfolios so that potential clients can easily judge the quality, composition, and personal feel of their designs.",
    solution: "Putra Interior is a clean, modern portfolio website designed to highlight residential projects with a focus on neat details, material aesthetics, and a warm atmosphere, facilitating better client engagement.",
    impact: "Provides a professional platform for showcasing interior work, making it easier for potential clients to appreciate the designer's personal approach and execution quality.",
  },
  "palugada-tech": {
    name: "palugada.tech",
    role: "Front-end Developer",
    image: palugadaTechUI,
    uiImage: palugadaTechUI,
    tags: ["React.js", "Tailwind CSS"],
    github: "",
    liveLink: "https://palugadatech.my.id/",
    problem: "Small businesses and local SMEs often lack a professional online presence, making it difficult to reach digital customers and build brand trust.",
    solution: "palugada.tech provides high-quality web development services tailored for SMEs, utilizing a proactive prototype-first approach and AI-driven content creation to deliver impactful digital solutions.",
    impact: "Helping local businesses transition to the digital era with modern, responsive websites that increase brand awareness and customer engagement.",
  },
  "safe-mind": {
    name: "Safe Mind",
    role: "AI Engineer | Full-stack Developer",
    image: safeMindUI,
    uiImage: safeMindUI,
    erdImage: safeMindERD,
    tags: ["TypeScript", "Next.js", "Supabase", "Google Gemini AI"],
    github: "https://github.com/BramaAntoro/safe-mind",
    liveLink: "https://safe-mind-palugadatech.vercel.app/",
    problem: "Many individuals struggle with maintaining their mental well-being and often lack a private, accessible, and intelligent tool to reflect on their daily emotions and receive constructive psychological guidance.",
    solution: "Safe Mind is a full-stack web application that integrates Google Gemini AI as a digital psychology assistant. It provides deep reflections and personalized suggestions by analyzing user journals, built with a secure infrastructure using Supabase and a modern interface with Next.js.",
    impact: "Provides users with AI-driven insights for self-reflection and emotional awareness, making psychological support more accessible and encouraging consistent mental health monitoring.",
  },
  "bbmd-store": {
    name: "BBMD Store",
    role: "Full-stack Developer",
    image: bbmdStoreUI,
    uiImage: bbmdStoreUI,
    erdImage: bbmdStoreERD,
    tags: ["TypeScript", "Next.js", "Supabase", "Tailwind CSS"],
    github: "https://github.com/BramaAntoro/bbmd-store",
    liveLink: "https://bbmd-store.vercel.app/",
    note: "Login required to access store features",
    problem: "Small retail businesses often struggle with manual inventory management and limited customer reach without a professional online presence.",
    solution: "BBMD Store is a Point of Sale (POS) solution that simplifies operational workflows as well as product and sales management through a stable and efficient system infrastructure.",
    impact: "Providing scalable solutions for local businesses to manage products and sales digitally, improve sales efficiency, and data-driven decision making.",
  },
  "wgs-cuti": {
    name: "WGS Cuti",
    role: "Back-end Developer",
    image: wgsCutiUI,
    uiImage: wgsCutiUI,
    erdImage: wgsCutiERD,
    tags: ["JavaScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
    problem: "The leave management process at PT Walden Global Services was previously carried out manually through email and calculations by HR, making data tracking difficult, causing inaccuracies in leave balances, and leaving employees with no transparency regarding their leave entitlement.",
    solution: "WGS Cuti is a web application that simplifies leave submission, approval, and record-keeping in a single centralized system. This application allows employees to apply for leave independently and provides direct access to view remaining leave entitlements, while HR can manage all data more neatly and efficiently.",
    impact: "WGS Leave has a significant impact, making the leave administration process much faster, more accurate, and transparent. HR no longer needs to perform manual calculations, and employees can monitor their leave entitlement. This system is now used internally and is planned to become part of the WGS Super Apps.",
  },
  "management-library": {
    name: "Management Library",
    role: "Full-stack Developer",
    image: managementLibraryUI,
    uiImage: managementLibraryUI,
    erdImage: managementLibraryERD,
    tags: ["PHP", "Laravel", "Livewire", "MySQL"],
    problem: "The management of books, members, and transactions in the library was previously still manual, making data tracking difficult and often causing service delays.",
    solution: "Management Library is a web-based application designed to simplify integrated library data management. This application provides features for managing books, members, and borrowing/return transactions, making administrative processes more efficient and structured.",
    impact: "With this application, libraries can manage collections and services more quickly, accurately, and easily accessible by both librarians and members.",
  },
  "public-complaint": {
    name: "Public Complaint",
    role: "Full-stack Developer",
    image: publicComplaintUI,
    uiImage: publicComplaintUI,
    erdImage: publicComplaintERD,
    tags: ["React.js", "Laravel", "MySQL"],
    problem: "Previous community reports were often slow to be responded to due to a system that was still manual and lacked transparency.",
    solution: "Public Complaints is a web-based application designed to make it easier for the public to submit complaints online, while also assisting authorities in verifying, processing, and following up on these reports efficiently.",
    impact: "With this application, the process of handling public complaints becomes faster, more transparent, and well-structured.",
  },
  "sibening": {
    name: "SiBening (Sistem informasi Bimbingan Elektronik & Konseling)",
    role: "Back-end Developer",
    image: sibeningUI,
    uiImage: sibeningUI,
    erdImage: sibeningERD,
    tags: ["PHP", "Laravel", "MySQL"],
    problem: "The counseling process in schools is still limited to face-to-face interactions, making it difficult for students to convey their problems quickly and in a structured manner due to limitations of time, place, and opportunity.",
    solution: "SiBening is a web-based information system that provides a platform for students to communicate with counselor teachers more easily, while also making it easier for teachers to monitor and handle student issues in an organized manner.",
    impact: "With this application, the counseling process becomes faster, more transparent, and provides a more effective communication space between students and teachers.",
  }
};
