import otisimg from "./imgs/Project/otis.webp";
import anisetweb from "./imgs/Project/aniset_web.webp";
import satyakiranimg from "./imgs/Project/satyakiran.webp";
import student from "./imgs/Project/student.webp";
import anify_bg from "./imgs/Project/anify_bg.webp";
import anisetAppImg from "./imgs/Project/aniset_app.webp";
import guardianaiimg from "./imgs/Project/guardianai.webp";
import skdevWebImg from "./imgs/Project/skdev_web.svg";
import anifyWebImg from "./imgs/Project/anify_web.svg";
import pockioAppImg from "./imgs/Project/pockio_app.webp";
import pockioWebImg from "./imgs/Project/pockio_web.svg";
import gmritEventsImg from "./imgs/Project/gmrit_events.svg";
import mernshopImg from "./imgs/Project/mernshop.svg";
import foodscapeImg from "./imgs/Project/foodscape.svg";

export const projects = [
    {
      slug: "anify",
      title: "Anify - Ultimate Personalization",
      description:
        "Give your phone a complete makeover with Anify, the ultimate personalization app for Android. Get access to ready-to-use widgets, HD wallpapers, and trending ringtones—all in one app, with no KWGT required.",
      tags: ["Android App", "Widgets", "Wallpapers", "Ringtones", "Published on Play Store"],
      badge: "Google Play",
      playStore: true,
      actionLabel: "Get on Google Play",
      playStoreStats: {
        rating: "5.0",
        reviews: "22 reviews",
        downloads: "500+",
        release: "Free • IAP",
      },
      highlights: [
        "No KWGT required — native widgets out of the box",
        "Curated HD wallpapers and trending ringtones",
        "Production Android release on Google Play Store"
      ],
      caseStudy: {
        role: "Creator & Android Developer",
        architectureLayers: [
          { label: "Client", value: "Native Android (AppWidgetProvider)" },
          { label: "Media Pipeline", value: "Cached HD Wallpapers & Audio Loader" },
          { label: "Distribution", value: "Google Play Store (com.skdev.anify)" },
        ],
        problems: [
          "Most Android widget packs require paid third-party hosts like KWGT, adding cost and setup friction.",
          "Separating wallpapers, ringtones, and home-screen widgets across multiple apps bloated users' setup flow.",
        ],
        solutions: [
          "Engineered standalone native AppWidgetProviders requiring zero external launchers or paid hosts.",
          "Unified widgets, HD wallpapers, and trending ringtones into a single Play Store release with cached asset loading.",
        ],
        architecture: "Native Android app with built-in widget providers, optimized image caching for HD wallpapers, and cloud-synced ringtone/preset assets.",
        outcome: "500+ Downloads and a 5.0★ rating (22 reviews) on Google Play Store with zero external dependencies required."
      },
      image: anify_bg,
      projectLink: "https://play.google.com/store/apps/details?id=com.skdev.anify",
      category: "Mobile",
    },
    {
      slug: "aniset",
      title: "Aniset - Kwgt Widgets & Klwp",
      description:
        "Transform your Android Home Screen with Aniset - Anime KWGT Widgets & KLWP! Elevate your device customization to a whole new level with anime-inspired widgets and themes.",
      tags: ["Android App", "Kotlin", "JSON", "Firebase", "UI/UX", "Published on Play Store"],
      badge: "Google Play",
      playStore: true,
      actionLabel: "Get on Google Play",
      playStoreStats: {
        rating: "4.9",
        reviews: "15 reviews",
        downloads: "100+",
        release: "Google Play App",
      },
      highlights: [
        "Kotlin client with Firebase cloud asset sync",
        "Anime-inspired KWGT widgets & KLWP setups",
        "Production Android release on Google Play Store"
      ],
      caseStudy: {
        role: "Creator & Android Developer",
        architectureLayers: [
          { label: "Client", value: "Kotlin Android App" },
          { label: "Preset Engine", value: "JSON Manifests + KWGT/KLWP" },
          { label: "Cloud Sync", value: "Firebase Storage & Remote Updates" },
        ],
        problems: [
          "Anime home-screen customization lacked a cohesive pack of matching widgets and wallpaper themes.",
          "Requiring full Play Store APK rebuilds for every small preset update slowed content drops.",
        ],
        solutions: [
          "Designed 17+ cohesive anime-inspired widget presets & KLWP setups tailored for dark/AMOLED screens.",
          "Paired Kotlin Android UI with JSON manifests & Firebase cloud storage for streamlined preset updates.",
        ],
        architecture: "Kotlin-based Android client backed by Firebase cloud storage & JSON manifests for over-the-air preset additions.",
        outcome: "100+ Downloads and a 4.9★ rating (15 reviews) on Google Play Store with active long-term users."
      },
      image: anisetAppImg,
      projectLink: "https://play.google.com/store/apps/details?id=com.skdev.aniset",
      category: "Mobile",
    },
    {
      slug: "pockio",
      title: "Pockio - Offline Expense Tracker",
      description:
        "Fast, 100% offline expense, budget, and subscription tracker for Android — releasing soon on Google Play Store. Log entries in under 5 seconds with zero login, zero ads, zero INTERNET permission, on-device receipt OCR, 9 home-screen widgets, 18 languages, and AES-256-GCM encrypted backups.",
      tags: ["Android App", "Room SQLite", "ML Kit OCR", "Offline-First", "AES-256-GCM", "Releasing Soon on Play Store"],
      badge: "Releasing Soon • Play Store",
      playStore: false,
      actionLabel: "Visit Website",
      highlights: [
        "Releasing soon on Google Play Store (com.skdev.pockio)",
        "Under-5s Quick Add with bundled offline ML Kit receipt & UPI OCR",
        "Zero INTERNET permission, zero ads, zero login — all data local in Room SQLite",
        "Safe-to-Spend daily limit, subscription/trial alerts, budgets, goals & debt tracking",
        "9 home-screen widgets, 18 languages (with RTL), Biometric lock & encrypted JSON backups"
      ],
      caseStudy: {
        role: "Creator & Android Developer",
        architectureLayers: [
          { label: "Storage", value: "Local Room SQLite + App-Private Storage" },
          { label: "On-Device OCR", value: "Bundled Offline ML Kit Text Recognition" },
          { label: "Security & Export", value: "AES-256-GCM Backups, BiometricPrompt, CSV & PDF" },
          { label: "Distribution", value: "Google Play Store — Releasing Soon (com.skdev.pockio)" },
        ],
        problems: [
          "Most expense trackers require cloud accounts, display ads, or read SMS/emails, raising serious privacy concerns for personal finances.",
          "Logging daily UPI and cash spends often takes too many taps, causing users to stop tracking consistently.",
        ],
        solutions: [
          "Stripped the Android INTERNET permission via manifest merge rules and stored everything locally in Room SQLite with optional AES-256-GCM encrypted JSON backups.",
          "Built a keypad-first Quick Add flow with preselected account/category, offline ML Kit receipt/UPI scanning, 9 customizable home-screen widgets, and 18 localized languages (including RTL).",
        ],
        architecture: "100% offline Android 8.0+ application backed by Room SQLite, bundled ML Kit OCR, Android BiometricPrompt with FLAG_SECURE, Storage Access Framework backups (PBKDF2-HMAC-SHA256 + AES-256-GCM + SHA-256 checksums), RFC-4180 CSV/PDF export, and optional Play Billing tips.",
        outcome: "Releasing soon on Google Play Store (com.skdev.pockio, v1.0.1) for Android 8.0+ with every feature unlocked, zero ads or tracking. Companion site live at pockio.psatyakiran.in."
      },
      image: pockioAppImg,
      projectLink: "https://pockio.psatyakiran.in/",
      category: "Mobile",
    },
    {
      slug: "skdev",
      title: "SkDev App Showcase",
      description:
        "A modern, responsive web application serving as a centralized hub to showcase Android applications published on the Google Play Store. It also features news updates, FAQs, and a support/donation platform.",
      tags: ["React", "Vite", "React Router", "UI/UX"],
      badge: "App Hub",
      actionLabel: "Visit Showcase",
      githubRepo: "satyakiran29/skdev-web",
      highlights: [
        "Centralized showcase for published Google Play apps",
        "Release updates, FAQs, and community support links",
        "Responsive React + Vite single-page web app"
      ],
      caseStudy: {
        role: "Full-Stack Web Developer",
        architectureLayers: [
          { label: "Frontend", value: "React + Vite SPA" },
          { label: "Routing", value: "React Router" },
          { label: "Hosting", value: "skdev.psatyakiran.in" },
        ],
        problems: [
          "Users across Anify and Aniset needed one central portal for release changelogs, FAQs, and support links.",
          "Play Store listings alone couldn't host interactive FAQs or direct support channels.",
        ],
        solutions: [
          "Built a modular React + Vite hub linking every SkDev Android app, FAQ section, and update feed in one place.",
          "Designed mobile-first responsive cards for instant discovery across phones and desktop browsers.",
        ],
        architecture: "Modular React + Vite SPA with React Router navigation and responsive product showcase sections.",
        outcome: "Deployed live at skdev.psatyakiran.in as the official hub for SkDev Android apps."
      },
      image: skdevWebImg,
      projectLink: "https://skdev.psatyakiran.in/",
      githubLink: "https://github.com/satyakiran29/skdev-web",
      category: "Web",
    },
    {
      slug: "guardianai",
      title: "GuardianAI",
      description:
        "A B.Tech Full Stack Internship (FSI) demo prototype (not intended for public release) demonstrating an emergency safety and incident command workflow—combining an Android client (Java & XML) with a Django & Supabase prototype dashboard for panic triggers, GPS telemetry, and safety chat.",
      tags: ["Demo Prototype", "FSI Project", "Android", "Java", "Django", "Supabase"],
      badge: "Demo Prototype • FSI",
      actionLabel: "View Demo",
      githubRepo: "satyakiran29/GuardianAI",
      highlights: [
        "Academic B.Tech FSI demo prototype (not a public release)",
        "Android prototype client (Java & XML) + Django & Supabase backend",
        "Demonstrates shake/voice triggers, GPS telemetry, and safety chat"
      ],
      caseStudy: {
        role: "Lead Architect (B.Tech FSI Demo Prototype)",
        architectureLayers: [
          { label: "Mobile Client", value: "Android (Java + XML)" },
          { label: "API Layer", value: "Django REST Backend" },
          { label: "Realtime Data", value: "Supabase Realtime + GPS Telemetry" },
        ],
        problems: [
          "Academic safety systems often separate mobile SOS triggers from real-time dispatcher telemetry.",
          "Guardians needed role-isolated live location and safety chat during simulated alert flows.",
        ],
        solutions: [
          "Connected Android shake/voice SOS triggers to a Django REST API streaming live GPS coordinates.",
          "Built a web command prototype powered by Supabase Realtime for instant alert monitoring and chat.",
        ],
        architecture: "Android client (Java + XML) streaming telemetry and panic events to a Django REST backend backed by Supabase Realtime.",
        outcome: "Built and verified end-to-end as a B.Tech Full Stack Internship (FSI) prototype (not for public release)."
      },
      image: guardianaiimg,
      projectLink: "https://gai.psatyakiran.in/",
      githubLink: "https://github.com/satyakiran29/GuardianAI",
      category: "Mobile",
    },
    {
      slug: "anify-web",
      title: "Anify Website",
      description:
        "A sleek, premium, and dynamic landing page website for Anify Widgets showcasing beautifully crafted widget designs. Built with React and Vite, the website features a modern glassmorphic aesthetic, smooth animations, and a fully responsive layout.",
      tags: ["React.js", "Vite", "Web", "UI/UX"],
      caseStudy: {
        role: "Frontend & UI/UX Developer",
        architectureLayers: [
          { label: "UI", value: "React.js + Glassmorphism" },
          { label: "Bundler", value: "Vite" },
          { label: "Destination", value: "Play Store Conversion" },
        ],
        problems: [
          "Needed a dedicated showcase site to preview Anify widget packs clearly on mobile and desktop.",
        ],
        solutions: [
          "Built a fast responsive React + Vite landing page with curated widget previews and direct Play Store CTAs.",
        ],
        outcome: "Live companion showcase at anify.psatyakiran.in."
      },
      image: anifyWebImg,
      projectLink: "https://anify.psatyakiran.in/",
      githubLink: "https://github.com/satyakiran29/Anify_web",
      category: "Web",
    },
    {
      slug: "pockio-web",
      title: "Pockio Website",
      description:
        "Official showcase website for Pockio featuring an interactive app walkthrough, Dark/Light Glass dashboard toggle, 20-second trailer with chapters, live 18-language & numeral formatting preview, privacy policy, and changelog.",
      tags: ["React 19", "Vite", "Web", "UI/UX"],
      actionLabel: "Visit Website",
      githubRepo: "satyakiran29/Pockio-Web",
      highlights: [
        "Interactive Dark Glass & Light Glass dashboard preview",
        "8-screen walkthrough, chaptered trailer, privacy policy & changelog",
        "Live 18-language preview with Indian/Western grouping & RTL mirroring"
      ],
      caseStudy: {
        role: "Frontend & UI/UX Developer",
        architectureLayers: [
          { label: "Frontend", value: "React 19 + Lucide React" },
          { label: "Bundler", value: "Vite 6" },
          { label: "Hosting", value: "pockio.psatyakiran.in" },
        ],
        problems: [
          "Needed a fast, transparent product site to explain Pockio's offline-first architecture, widgets, privacy guarantees, and multi-language formatting before users install.",
        ],
        solutions: [
          "Built a React 19 + Vite showcase with interactive Dark/Light Glass previews, a chaptered trailer, live numeral/language demos across 18 locales, and dedicated Privacy and Changelog pages.",
        ],
        architecture: "React 19 + Vite 6 static web app with interactive walkthrough data, Lucide icons, and dedicated privacy.html and changelog.html views.",
        outcome: "Deployed live at pockio.psatyakiran.in as the official website for the Pockio Android app."
      },
      image: pockioWebImg,
      projectLink: "https://pockio.psatyakiran.in/",
      githubLink: "https://github.com/satyakiran29/Pockio-Web",
      category: "Web",
    },
    {
      slug: "aniset-web",
      title: "Aniset - WebSite",
      description:
        "To Showcase About Aniset Android App and it's widgets website",
      tags: ["Website", "ReactJs", "Css", "UI/UX"],
      caseStudy: {
        role: "Frontend Developer",
        architectureLayers: [
          { label: "Frontend", value: "React.js + Custom CSS" },
          { label: "Media", value: "Preset Showcase Gallery" },
          { label: "Hosting", value: "aniset.vercel.app" },
        ],
        problems: [
          "Visitors needed a dedicated web gallery to browse Aniset widgets before installing on Android.",
        ],
        solutions: [
          "Created a visual preset gallery and overview portal deployed on Vercel at aniset.vercel.app.",
        ],
        outcome: "Live showcase linking web visitors directly to Aniset on Google Play."
      },
      image: anisetweb,
      projectLink: "https://aniset.vercel.app/",
      githubLink: "https://github.com/satyakiran29/Aniset_Web",
      category: "Web",
    },
    {
      slug: "gmrit-events",
      title: "GMRIT Student Event Management System",
      description:
        "The GMRIT Student Event Management System is a lightweight, web-based platform tailored for tracking, managing, and registering for events across various student chapters. Built using PHP and MySQL, it provides a centralized portal for students to discover opportunities and for administrators to oversee chapter activities.",
      tags: ["PHP", "MySQL", "Web", "Hackathon 2025"],
      caseStudy: {
        role: "Full-Stack Developer (Hackathon 2025)",
        architectureLayers: [
          { label: "Frontend", value: "HTML / CSS / JS" },
          { label: "Backend", value: "PHP" },
          { label: "Database", value: "MySQL" },
        ],
        problems: [
          "Student chapter events and registrations were scattered without one centralized campus portal.",
        ],
        solutions: [
          "Built a PHP & MySQL portal for event discovery, student registration tracking, and chapter admin views.",
        ],
        outcome: "Delivered during Hackathon 2025 with centralized student registration and admin management."
      },
      image: gmritEventsImg,
      projectLink: "#",
      githubLink: "https://github.com/satyakiran29/hackthon_2025_Web",
      category: "Web",
    },
    {
      slug: "mernshop",
      title: "MernShop - Full Stack eCommerce Platform",
      description:
        "A modern, responsive, and feature-rich complete MERN-stack eCommerce platform. Built with React.js, Tailwind CSS, Vite for the frontend, and Node.js, Express.js, MongoDB for the backend. It offers an exceptionally fast, fluid, and premium shopping experience for both customers and administrators.",
      tags: ["React.js", "Tailwind CSS", "Vite", "Node.js", "Express.js", "MongoDB"],
      caseStudy: {
        role: "Full-Stack Developer",
        architectureLayers: [
          { label: "Frontend", value: "React + Tailwind CSS + Vite" },
          { label: "Backend API", value: "Node.js + Express.js REST" },
          { label: "Database", value: "MongoDB" },
        ],
        problems: [
          "Needed a fast end-to-end storefront and inventory panel with clean customer/admin separation.",
        ],
        solutions: [
          "Built a React + Tailwind CSS storefront wired to Express.js APIs and MongoDB collections for products, cart, and admin controls.",
        ],
        architecture: "React + Tailwind CSS + Vite frontend paired with Express.js REST APIs and MongoDB persistence.",
        outcome: "Deployed live at mernshop.psatyakiran.in with full product catalog, cart, and admin management."
      },
      image: mernshopImg,
      projectLink: "https://mernshop.psatyakiran.in/",
      githubLink: "https://github.com/satyakiran29/MernShop",
      category: "Web",
    },
    {
      slug: "portfolio",
      title: "Satya Kiran Portfolio",
      description:
        "A personal portfolio website built using React.js and CSS, showcasing full-stack web apps, Play Store releases, UI/UX presets, Blender 3D renders, and contact channels.",
      tags: ["Website", "React.js", "CSS", "UI/UX"],
      caseStudy: {
        role: "Designer & Full-Stack Developer",
        architectureLayers: [
          { label: "Frontend", value: "React 19 + React Router" },
          { label: "Build & DX", value: "Vite + Command Palette (Ctrl+K)" },
          { label: "Hosting", value: "Vercel Edge (satyakiran.vercel.app)" },
        ],
        problems: [
          "Needed one unified home for Android Play Store apps, web builds, UI designs, Blender art, and freelance inquiries.",
        ],
        solutions: [
          "Built a dark/light themeable SPA with deep-linkable modals, Ctrl+K search navigation, and dedicated /freelance, /bio, and /mygamelist routes.",
        ],
        outcome: "Hosted live at satyakiran.vercel.app with structured SEO schemas and fast client-side navigation."
      },
      image: satyakiranimg,      
      projectLink: "https://satyakiran.vercel.app/",
      githubLink: "https://github.com/satyakiran29/satyakiran29.github.io",
      category: "Web",
    },
    {
      slug: "student-results",
      title: "Student Results Management System",
      description:
        "A web application for managing student results, built using Php and Mysql. The application allows teachers to input and manage student results efficiently.",
      tags: ["Website", "CSS", "HTML", "PHP", "MySQL"],
      caseStudy: {
        role: "Full-Stack Developer",
        architectureLayers: [
          { label: "Frontend", value: "HTML + CSS" },
          { label: "Backend", value: "PHP" },
          { label: "Database", value: "MySQL" },
        ],
        problems: [
          "Manual result entry and lookup created bottlenecks for teachers and students.",
        ],
        solutions: [
          "Built structured PHP forms backed by MySQL tables for storing, editing, and viewing student marks.",
        ],
        outcome: "Hosted at web.skdev.rf.gd for streamlined student results entry and lookup."
      },
      image: student,
      projectLink: "https://web.skdev.rf.gd/",
      githubLink: "https://github.com/satyakiran29/Student_mangement_system",
      category: "Web",
    },
    {
      slug: "otis",
      title: "Online Temple Information System",
      description:
        "Built as a B.Tech 3rd Year (6th Semester) Mini Project — a comprehensive information portal featuring a dynamic landing page and developer profiles, with secure role-based login functionality to manage access controls across user tiers.",
      tags: ["Mini Project", "B.Tech 3rd Year • 6th Sem", "React.js", "Node.js", "Express.js"],
      caseStudy: {
        role: "Full-Stack Developer (B.Tech 6th Sem Mini Project)",
        architectureLayers: [
          { label: "Frontend", value: "React.js UI" },
          { label: "Backend", value: "Node.js + Express.js" },
          { label: "Access Control", value: "Role-Based Auth Tiers" },
        ],
        problems: [
          "Visitors and temple administrators needed separated access tiers and structured portal pages.",
        ],
        solutions: [
          "Built a React.js portal connected to an Express.js backend enforcing role-based authentication across user tiers.",
        ],
        architecture: "React.js frontend integrated with a Node.js + Express.js backend handling authenticated role-based routes.",
        outcome: "Delivered as a B.Tech 3rd Year (6th Semester) Mini Project and hosted at otis.psatyakiran.in."
      },
      image: otisimg,
      githubLink: "https://github.com/satyakiran29/OTIS",
      projectLink: "https://otis.psatyakiran.in/",
      category: "Web",
    },
    {
      slug: "foodscape",
      title: "Foodscape Web Application",
      description:
        "Developed a MERN stack web application featuring a highly engaging reels-style video feed integration. Built efficient RESTful APIs to manage content delivery and user interactions in projects.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      caseStudy: {
        role: "MERN Stack Developer",
        architectureLayers: [
          { label: "Frontend", value: "React.js Video Feed UI" },
          { label: "API", value: "Node.js + Express.js REST" },
          { label: "Database", value: "MongoDB" },
        ],
        problems: [
          "Short-form food discovery needed smooth vertical feed playback tied to fast API delivery.",
        ],
        solutions: [
          "Implemented RESTful Express.js + MongoDB APIs powering a reels-style React video feed and user interactions.",
        ],
        outcome: "Completed end-to-end MERN prototype supporting interactive reels-style media feeds."
      },
      image: foodscapeImg,
      githubLink: "#",
      category: "Web",
    }
];

export const testimonies = [
    {
      title: "선배야쿠자",
      description:
        "This widget is best in Play Store and it's a game-changer! It's sleek, customizable, and makes app discovery and management a breeze. The developer support for this widget is top-notch. Any questions or issues I had were quickly resolved, and he is very responsive and helpful. It's clear that he is dedicated to providing a great user experience. Great job!",
      tags: ["User Feedback", "5 Star", "Aniset User"],
      image: "https://play-lh.googleusercontent.com/a-/ALV-UjWBZULZPa2XhPg5AoC28foZVYMFp3etyrbSyXyYM-uVwjJJtude=s32-rw",
    },
    {
      title: "Gaurav Kumar",
      description:
        "Using it since one year and really like it's widgets. And developer thank you for your efforts.",
      tags: ["User Feedback", "5 Star", "Aniset User"],
      image: "https://play-lh.googleusercontent.com/a-/ALV-UjVsxs5270RailQPpjfZGkr57R_3HBL4ywgw0JT5Dd_hHyq2yuvd=s32-rw",
    },
];
