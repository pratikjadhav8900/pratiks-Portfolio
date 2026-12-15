export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  fullOverview: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  challenges: string;
  outcome: string;
  liveUrl?: string;
  githubUrl?: string;
  imagePlaceholder: string;
  windowTitle: string; // caption in the case study's browser-style frame
  badge?: string;
  highlights?: { label: string; value: string }[];
  showcase: ProjectShowcase;
}

/** Content for the full-screen project panels on the homepage. */
export interface ProjectShowcase {
  title: string;
  line: string;
  status: string;
  stack: string[];
  address: string; // text in the browser frame's address bar
  video: string;
  poster: string;
  phone?: string;
  note?: string;
  theme: { bg: string; fg: string };
}

export const projectsData: Project[] = [
  {
    slug: "tailoring-turba",
    number: "01",
    name: "TAILORING TURBA",
    category: "CLOTHING MANUFACTURING & BESPOKE E-COMMERCE",
    tagline: "Live bulk apparel manufacturing & bespoke custom tailoring e-commerce platform across India.",
    description:
      "A high-end clothing manufacturing and bespoke tailoring platform built from scratch with interactive customizers, real-time measurement inputs, and automated production pipelines.",
    fullOverview:
      "Tailoring Turba is a full-scale web platform built for a modern clothing manufacturing and custom tailoring brand. Engineered single-handedly from architectural design to cloud deployment, the platform powers the entire customer journey—from bespoke 3D/interactive garment customization and custom measurements to an intuitive admin management suite for catalogs, materials, and custom orders.",
    problem:
      "Traditional custom tailoring and garment manufacturing struggle with fragmented communication, inaccurate manual measurement collection, disconnected inventory & fabric tracking, and generic e-commerce templates that fail to capture the craftsmanship of bespoke luxury apparel.",
    solution:
      "Architected and developed a unified fashion platform featuring an interactive Garment Journey customizer, custom measurement calculation logic, material selection showcase, real-time order tracking, and an admin management dashboard for live product and order handling. Built using modern agentic AI-assisted development workflows for rapid iteration and high quality.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "Framer Motion",
      "Spline / 3D",
      "Node.js",
      "PostgreSQL / REST APIs",
      "Agentic AI (Sonnet & Gemini)",
    ],
    features: [
      "Interactive Garment Customizer & Material Selection with rich visual feedback",
      "Precision bespoke measurement input engine with validation and fit recommendations",
      "Admin management panel for product catalogs, custom order statuses, and pricing",
      "High-performance responsive UI with fluid page transitions & smooth micro-interactions",
      "Complete SEO architecture, custom metadata, and optimized Core Web Vitals",
      "End-to-end deployment with domain setup, automated testing, and production monitoring",
    ],
    challenges:
      "Balancing rich visual motion, high-resolution textile textures, and complex multi-step customizer state without compromising page load speeds or mobile responsiveness.",
    outcome:
      "Delivered and deployed a live, commercial-grade clothing manufacturing platform in ~2 months, enabling seamless bespoke garment ordering, reducing order ambiguity, and streamlining operational handoffs.",
    liveUrl: "https://tailoringturba.com",
    imagePlaceholder: "/images/projects/turba-preview.jpg",
    windowTitle: "tailoringturba.com — Interactive Customizer",
    badge: "LIVE PRODUCTION SITE",
    highlights: [
      { label: "Deployment", value: "Production Live" },
      { label: "Delivery Time", value: "~2 Months" },
      { label: "Architecture", value: "Full-Stack Next.js" },
      { label: "Customizer", value: "3D & Interactive" },
    ],
    showcase: {
      title: "Tailoring Turba",
      line: "Bulk apparel and custom tailoring store that I took from first design to live deployment.",
      status: "Live",
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      address: "tailoringturba.com",
      video: "/videos/tailoring-turba.mp4",
      poster: "/images/projects/tailoring-turba-poster.webp",
      phone: "/images/projects/tailoring-turba-phone.webp",
      theme: { bg: "#0d3b3e", fg: "#ffffff" },
    },
  },
  {
    slug: "coreg1",
    number: "02",
    name: "COREG1 INVENTORY SOFTWARE",
    category: "OFFLINE-FIRST INVENTORY MANAGEMENT & POS",
    tagline: "Commercial-grade offline-first inventory management, barcode billing & ERP desktop software built with Electron, React, and SQLite.",
    description:
      "A complete offline-first desktop management software for retail and wholesale businesses, featuring instant barcode billing, real-time stock valuation, credit sales ledgers, and automated daily backups.",
    fullOverview:
      "CoreG1 is a modern desktop inventory management software and Point of Sale (POS) system engineered for retail businesses, wholesalers, and supply chain operations. Built with Electron 28, React 18, and an embedded SQLite database engine, the software operates completely offline with instant sub-millisecond query responses, eliminating internet downtime during peak store hours. It provides end-to-end sales billing, automated batch-level stock depletion, low-inventory alerts, customer credit ledger tracking, vendor purchase returns, and automatic daily database backups.",
    problem:
      "Retailers and warehouse operators face long checkout queues, inventory discrepancies, stockouts, frequent credit sales, and volatile internet connections. Legacy MS-DOS/DBF inventory software is outdated, prone to data corruption, and difficult to operate, while modern cloud-only POS systems cause disastrous billing halts whenever internet connectivity drops.",
    solution:
      "Designed and built a resilient offline-first desktop architecture using Electron and SQLite, paired with a modern glassmorphic React UI. Implemented custom IPC handlers for high-speed barcode scanner inputs and thermal printing, an automated stock valuation and batch tracking engine, a customer credit management system with debt aging ledgers, and automated migration scripts to seamlessly convert legacy DBF data into relational SQLite schemas.",
    techStack: [
      "Electron 28",
      "React 18",
      "SQLite (Offline-First)",
      "Node.js",
      "JavaScript (ES6+)",
      "IPC Architecture",
      "Playwright & Jest",
      "NSIS Installer",
    ],
    features: [
      "High-Speed Barcode Checkout with keyboard-first shortcuts and automated GST/tax invoicing",
      "Real-Time Stock Valuation & Inventory Tracking with automated reorder alerts",
      "Customer Credit Sales Ledger with partial payment collection and debt balance aging",
      "Vendor Purchase Management with automated stock-in reconciliation and supplier ledgers",
      "Customer & Supplier Directory with full transaction histories and reference tracking",
      "Comprehensive Business Analytics: fast/slow-moving items, daily profit margins, and GST reports",
      "Automated Daily Database Backups and zero-configuration data recovery tools",
      "Legacy Data Migration Utility (DBF to SQLite) for seamless onboarding of existing retail stores",
      "Native Windows Installer (.exe) & Portable executable packaged via NSIS",
    ],
    challenges:
      "Achieving sub-10ms UI responsiveness during rapid multi-item barcode scanning while maintaining synchronous ACID database writes in SQLite across complex relational tables (Sales, Batches, Inventory, Ledger) without blocking the React main thread.",
    outcome:
      "Delivered a rock-solid, commercial-grade desktop inventory management system capable of operating 100% offline, reducing checkout time by over 50% and eliminating stock discrepancies with automated inventory reconciliation.",
    imagePlaceholder: "/images/projects/coreg1-preview.jpg",
    windowTitle: "CoreG1 — Enterprise Inventory & Control Center",
    badge: "OFFLINE-FIRST DESKTOP APPLICATION",
    highlights: [
      { label: "Environment", value: "100% Offline-First" },
      { label: "Framework", value: "Electron 28 + React 18" },
      { label: "Database", value: "Embedded SQLite" },
      { label: "Distribution", value: "Windows EXE & Portable" },
    ],
    showcase: {
      title: "CoreG1",
      line: "Billing and stock software for shops that keeps working without internet.",
      status: "Desktop app",
      stack: ["Electron", "React", "SQLite"],
      address: "CoreG1 for Windows",
      video: "/videos/coreg1.mp4",
      poster: "/images/projects/coreg1-poster.webp",
      note: "Sample data",
      theme: { bg: "#142a6b", fg: "#ffffff" },
    },
  },
  {
    slug: "oriental-sports",
    number: "03",
    name: "ORIENTAL SPORTS",
    category: "SPORTS RETAIL E-COMMERCE & COURT BUILDING",
    tagline: "Online store and court-construction site for a sports shop on MG Road, Pune, with its own admin dashboard.",
    description:
      "A live e-commerce store with 200+ sports products, a court cost estimator, and a separate admin app where the shop manages its catalogue, stock, and orders.",
    fullOverview:
      "Oriental Sports is a sports shop in Camp, Pune, that also builds courts. The website covers both sides of the business: a full online store across 12 categories, from cricket and badminton to gym equipment, and a courts section for pickleball, tennis, badminton, squash, and turf projects. Behind it is a separate admin app, connected to the same Supabase database, built so the shop can run the catalogue day to day.",
    problem:
      "The shop sells two very different things. A shuttlecock can be bought in one tap, but a commercial treadmill or a pickleball court starts with a conversation and a quote. Much of the catalogue also lived in supplier Excel sheets, so there was no single place to update products, prices, photos, and stock.",
    solution:
      "Built a React and TypeScript storefront with cart, checkout, and customer accounts, plus a quote flow for gym equipment and courts that hands over to WhatsApp. A Next.js admin app manages products, categories, brands, stock, and orders, and Supabase Realtime pushes catalogue changes to the storefront. Scripts extract product data and photos from the supplier workbooks, and Playwright checks every key page for broken images and sideways scrolling across 10 screen sizes.",
    techStack: [
      "React 18",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Vite",
      "Next.js (Admin)",
      "Framer Motion",
      "Razorpay",
      "Cloudinary",
      "Playwright",
      "Vercel",
    ],
    features: [
      "Catalogue of 200+ products with live search and sport, brand, and price filters",
      "Checkout with Razorpay, doorstep delivery or store pickup, and promo codes",
      "Customer accounts with Google sign-in, saved addresses, wishlist, order tracking, and printable GST invoices",
      "Court cost estimator for pickleball, tennis, badminton, squash, and turf, based on surface, lighting, and fencing",
      "Quote requests over WhatsApp for gym equipment and court projects",
      "Admin dashboard for products, categories, brands, stock adjustments, and orders, with new-order alerts",
      "AI-assisted SEO editor that drafts titles, descriptions, and image alt text for each product",
      "Per-page metadata, product structured data, and a sitemap generated on every build",
    ],
    challenges:
      "Product photos came in every shape, and square cards cropped tall bats and rackets. The fix was a per-product image fit setting in the admin, backed by a batch photo-import pipeline. Keeping the storefront in step with admin edits also needed a safety net, so a background poll covers any realtime update that gets missed.",
    outcome:
      "Live at orientalsports.in on the shop's own domain, bringing its retail catalogue and court-building work into one site that the team can update from the admin dashboard.",
    liveUrl: "https://www.orientalsports.in/",
    imagePlaceholder: "/images/projects/oriental-sports-preview.jpg",
    windowTitle: "orientalsports.in",
    badge: "LIVE PRODUCTION SITE",
    highlights: [
      { label: "Deployment", value: "Production Live" },
      { label: "Catalogue", value: "200+ Products" },
      { label: "Architecture", value: "Storefront + Admin" },
      { label: "Database", value: "Supabase Postgres" },
    ],
    showcase: {
      title: "Oriental Sports",
      line: "Online store with 200+ products, a court cost estimator, and its own admin dashboard.",
      status: "Live",
      stack: ["React", "Supabase", "Razorpay"],
      address: "orientalsports.in",
      video: "/videos/oriental-sports.mp4",
      poster: "/images/projects/oriental-sports-poster.webp",
      phone: "/images/projects/oriental-sports-phone.webp",
      theme: { bg: "#a80f1c", fg: "#ffffff" },
    },
  },
  {
    slug: "tara-metals",
    number: "04",
    name: "TARA METALS",
    category: "B2B WHOLESALE CATALOGUE & WHATSAPP QUOTES",
    tagline: "Wholesale catalogue for a brass, copper, and kansa supplier in Pune, where every product leads to a WhatsApp quote.",
    description:
      "A B2B catalogue site for brass, copper, and kansa cookware, idols, and pooja items. Buyers pick a product and quantity, then get a quote on WhatsApp.",
    fullOverview:
      "Tara Metals is a wholesale supplier of brass, copper, and kansa in Guruwar Peth, Pune. The site presents 33 products across cookware, kitchenware, idols, and pooja items to retailers, hotels, temples, and corporate gifting buyers. There is no cart, because wholesale prices depend on quantity and metal rates. Each product page opens a WhatsApp chat with the enquiry already written.",
    problem:
      "Wholesale buyers need a price for a specific size and quantity, and a standard online store can't give them one. Without a proper catalogue, every enquiry starts from zero: which product, which metal, what size, and how many.",
    solution:
      "Built a Next.js site around a quote-first flow. Every Get a Quote button opens WhatsApp with the product name, SKU, metal, size, and quantity filled in, so the first message already has what the seller needs. The catalogue runs from structured data files and can switch to Shopify as its source without changing the pages. Each product gets its own page, sitemap entry, and structured data automatically.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "React 18",
      "GSAP",
      "WhatsApp Click-to-Chat",
      "Shopify Storefront API (Ready)",
      "JSON-LD / SEO",
      "Vercel",
    ],
    features: [
      "Catalogue of 33 products in four categories, with tabs and search",
      "WhatsApp quote button on every product, with the enquiry details pre-filled",
      "3D photo corridor on the homepage, animated with GSAP",
      "Bulk orders and corporate gifting page for larger enquiries",
      "Filterable gallery with lightbox, FAQs, and a contact form that opens in WhatsApp",
      "Local SEO for Pune: structured data for the store, products, and FAQs, plus a 44-page sitemap",
      "Shopify catalogue connection built in, with local data as the fallback",
    ],
    challenges:
      "The brand moved from a black and gold look to a light cream and burgundy theme partway through. Keeping colours as CSS variables behind Tailwind meant the whole site could change direction while dark sections, such as the hero, kept their own palette. Product photos also arrived in batches, so every image falls back to matching artwork until the real photo is ready.",
    outcome:
      "Deployed on Vercel as a working catalogue that turns product browsing into ready-to-answer WhatsApp enquiries. New products can be added by editing a single data file.",
    liveUrl: "https://tara-metals-web.vercel.app/",
    imagePlaceholder: "/images/projects/tara-metals-preview.jpg",
    windowTitle: "Tara Metals — Pune",
    badge: "LIVE DEMO",
    highlights: [
      { label: "Business Model", value: "B2B Wholesale" },
      { label: "Catalogue", value: "33 Products" },
      { label: "Enquiries", value: "WhatsApp Quotes" },
      { label: "Framework", value: "Next.js 14" },
    ],
    showcase: {
      title: "Tara Metals",
      line: "Wholesale catalogue where every product opens a ready-written WhatsApp enquiry.",
      status: "Live demo",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      address: "tara-metals-web.vercel.app",
      video: "/videos/tara-metals.mp4",
      poster: "/images/projects/tara-metals-poster.webp",
      phone: "/images/projects/tara-metals-phone.webp",
      theme: { bg: "#fbf1e1", fg: "#4f0d1b" },
    },
  },
  {
    slug: "baba-ayurved",
    number: "05",
    name: "BABA AYURVED",
    category: "AYURVEDIC D2C STOREFRONT ON SHOPIFY",
    tagline: "Headless Shopify storefront for a family Ayurvedic pharmacy from Madhya Pradesh, built around daily rituals.",
    description:
      "A mobile-first storefront for an Ayurvedic pharmacy, with a custom Next.js front end and Shopify handling products, cart, checkout, and customer accounts.",
    fullOverview:
      "Baba Ayurved Pharmacy carries forward a family Ayurvedic practice from Gwalior, Madhya Pradesh, with its own manufacturing unit since 1999. The storefront presents its products as part of daily and seasonal rituals, with step-by-step pages for each one. The front end is custom-built in Next.js 16, while Shopify runs the commerce behind it. The site is currently a development preview ahead of launch.",
    problem:
      "Ayurvedic products are unfamiliar to many first-time buyers, and a plain product grid doesn't explain what to use or when. The brand needed a site that teaches the routine first, stays careful about health claims, and still works as a proper store.",
    solution:
      "Designed the shop around ritual kits and guided step pages, supported by a full catalogue with filters and product pages. Products, prices, and stock status come from the Shopify Storefront API, the cart is kept in a secure server-side cookie, and checkout hands over to Shopify. Customers sign in through Shopify's own account system. A matching Shopify theme in Liquid gives the brand a second route to launch.",
    techStack: [
      "Next.js 16",
      "React 19",
      "Shopify Storefront API",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "GSAP",
      "NextAuth (OAuth + PKCE)",
      "Shopify Liquid",
      "Vercel",
    ],
    features: [
      "Catalogue of 17 Ayurvedic products synced live from Shopify",
      "Ritual pages that walk through each routine one step at a time",
      "Cart drawer with Shopify-hosted checkout",
      "Customer login and order history through Shopify customer accounts",
      "Product pages with Sanskrit names, ingredients, classical references, and pack sizes",
      "Brand opening animation, short films, and a bottom navigation bar on mobile",
      "Custom design system for type, colour, and the brand's rosette motif",
      "Matching Shopify theme in Liquid, drafted alongside the Next.js site",
    ],
    challenges:
      "An early version used smooth scrolling and scroll-driven animation across the site, which slowed it down. That layer came out, and motion was rebuilt in smaller pieces that respect reduced-motion settings. Connecting Shopify's cart and customer accounts while keeping every access token on the server took equal care.",
    outcome:
      "Running as a development preview with the Shopify catalogue, cart, and account flows connected. Launch content is being finalised with the brand.",
    liveUrl: "https://baba-ayurved.vercel.app/",
    imagePlaceholder: "/images/projects/baba-ayurved-preview.jpg",
    windowTitle: "Baba Ayurved — Shop",
    badge: "DEVELOPMENT PREVIEW",
    highlights: [
      { label: "Status", value: "Pre-Launch Preview" },
      { label: "Commerce", value: "Headless Shopify" },
      { label: "Framework", value: "Next.js 16 + React 19" },
      { label: "Design", value: "Mobile-First" },
    ],
    showcase: {
      title: "Baba Ayurved",
      line: "Custom storefront for a family Ayurvedic pharmacy, with Shopify running the cart and checkout.",
      status: "Preview",
      stack: ["Next.js", "React", "Shopify API"],
      address: "baba-ayurved.vercel.app",
      video: "/videos/baba-ayurved.mp4",
      poster: "/images/projects/baba-ayurved-poster.webp",
      phone: "/images/projects/baba-ayurved-phone.webp",
      theme: { bg: "#2f3d2b", fg: "#f7ecdb" },
    },
  },
];
