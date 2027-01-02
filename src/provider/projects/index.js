import purse from "../../assets/purse.png";
import ogSitecanvas from "../../assets/projects/og-sitecanvas.jpg";
import ogFoundspec from "../../assets/projects/og-foundspec.jpg";
import ogWorkproof from "../../assets/projects/og-workproof.jpg";
import ogProofark from "../../assets/projects/og-proofark.jpg";
import ogSunnahcompanion from "../../assets/projects/og-sunnahcompanion.jpg";
import ogAdssembly from "../../assets/projects/og-adssembly.jpg";
import ogSabinow from "../../assets/projects/og-sabinow.jpg";
import ogTulupaydocs from "../../assets/projects/og-tulupaydocs.jpg";
import ogDobbiz from "../../assets/projects/og-dobbiz.jpg";
import ogNoorspath from "../../assets/projects/og-noorspath.jpg";
import ogDashboard from "../../assets/projects/og-dashboard.jpg";
import ogQynvar from "../../assets/projects/og-qynvar.jpg";

const Projects = [
  {
    id: 1,
    title: "SiteCanvas - AI Open Graph Image Generator",
    details:
      "AI-powered Open Graph image generator — enter any website URL to extract its brand identity and generate professional social preview images with a live editor, platform previews and export-ready metadata.",
    tools: "Next.js React TypeScript Tailwind CSS Canvas API",
    repo: null,
    url: "https://website-to-open-grap-dej5.bolt.host/",
    img: ogSitecanvas,
    featured: true,
    status: "live",
  },
  {
    id: 2,
    title: "FoundSpec - Product Discovery",
    details:
      "Product discovery platform where people explore new launches, follow what makers are shipping, and see what the community is backingd product specifications before building.",
    tools: "React TypeScript Supabase Tailwind CSS",
    repo: null,
    url: "https://foundspec-product-di-qyq3.bolt.host/",
    img: ogFoundspec,
    featured: true,
    status: "live",
  },
  {
    id: 3,
    title: "WorkProof - Proof of Work Platform",
    details:
      "SaaS that keeps the people giving and doing the work aligned — share scope, photos, progress, approvals and invoices in one record per job, so clients know what is happening and you know exactly what is owed.",
    tools: "Next.js React TypeScript Tailwind CSS",
    repo: null,
    url: "https://workproof-saas-appli-v4y2.bolt.host/",
    img: ogWorkproof,
    featured: true,
    status: "live",
  },
  {
    id: 4,
    title: "ProofArk - Certificate Generator",
    details:
      "Professional certificate generator with canvas manipulation, real-time preview, drag-and-drop editing, custom styling, and high-resolution PDF export.",
    tools: "Next.js TypeScript Fabric.js Supabase Tailwind CSS Canvas API",
    repo: null,
    url: "https://proofark.vercel.app/",
    img: ogProofark,
    featured: true,
    status: "live",
  },
  {
    id: 5,
    title: "Sunnah Companion - Islamic Learning Platform",
    details:
      "A calm Islamic companion bringing prayer times, Quran reading, adhkar, stories and interactive quizzes together in one responsive, installable web app.",
    tools: "Next.js TypeScript Supabase OpenAI API Tailwind CSS",
    repo: null,
    url: "https://sunnahcompanion.vercel.app/",
    img: ogSunnahcompanion,
    featured: true,
    status: "live",
  },
  {
    id: 6,
    title: "Adssembly - Ad Creative Platform",
    details:
      "Ad creative platform for assembling, customizing, and exporting campaign creatives for digital marketing.",
    tools: "React Vite TypeScript Supabase Tailwind CSS Framer Motion",
    repo: null,
    url: "https://adssembly.vercel.app",
    img: ogAdssembly,
    featured: true,
    status: "live",
  },
  {
    id: 7,
    title: "SabiNow",
    details:
      "Language and communication platform focused on helping users understand and express ideas naturally, without unnecessary grammar complexity.",
    tools: "React Vite Tailwind CSS Framer Motion React Router",
    repo: null,
    url: "https://sabinow.vercel.app",
    img: ogSabinow,
    featured: true,
    status: "live",
  },
  {
    id: 8,
    title: "Tulupay Documentation",
    details:
      "Developer documentation platform for Tulupay's payment API, featuring searchable content, clear documentation, interactive examples, and a responsive interface.",
    tools: "Next.js JavaScript Tailwind CSS REST API",
    repo: null,
    url: "https://docs.tulupay.com",
    img: ogTulupaydocs,
    featured: true,
    status: "live",
  },
  {
    id: 9,
    title: "Dobbiz Signature",
    details:
      "Luxury beauty and makeup website for a Houston-based beauty brand specializing in bridal makeup, soft glam, and professional beauty services.",
    tools: "Next.js TypeScript Tailwind CSS Framer Motion Shadcn Embla Carousel",
    repo: null,
    url: "https://dobbizsignature.vercel.app/",
    img: ogDobbiz,
    featured: true,
    status: "live",
  },
  {
    id: 10,
    title: "Noor's Path",
    details:
      "Modern website for an educational and healthcare organization, with responsive layouts and an accessible user experience.",
    tools: "Next.js TypeScript Tailwind CSS Framer Motion Shadcn Embla Carousel",
    repo: null,
    url: "https://noorspath.vercel.app",
    img: ogNoorspath,
    featured: true,
    status: "live",
  },
  {
    id: 11,
    title: "Purse by Tulupay",
    details:
      "Admin dashboard for managing multi-currency fiat transactions, featuring data tables, transaction monitoring, analytics visualizations, and REST API integration.",
    tools: "Next.js Chart.js Ant Design JavaScript Tailwind CSS",
    repo: null,
    url: "https://purse.tulupay.com/",
    img: purse,
    featured: true,
    status: "live",
  },
  {
    id: 12,
    title: "React User Dashboard",
    details:
      "User management dashboard with CRUD operations, sorting, searching, pagination, state management, and API integration.",
    tools: "React.js Styled Components Axios Zustand",
    repo: null,
    url: "https://mini-dashboard-gray.vercel.app",
    img: ogDashboard,
    featured: false,
    status: "live",
  },
];

Projects.push({ id: 13, title: "The Good Find - Curated Product Discovery", details: "A curated discovery storefront for useful, giftable and better-made products, organised into collections such as The Edit, Gifting, Home and Desk, with category browsing, curated picks and outbound product links.", tools: "Responsive Web Design Product Discovery E-commerce UX", repo: null, url: "https://discovergoodfinds.pages.dev/", img: "https://discovergoodfinds.pages.dev/assets/og-image-v3.jpg", featured: true, status: "live" }); export default Projects;



Projects.push({id:14,title:"Réwà Scents - Premium Fragrance E-Commerce",details:"A premium fragrance e-commerce experience with editorial storytelling, curated collections, scent discovery, basket and WhatsApp ordering, plus an owner admin area for managing the store.",tools:"React E-Commerce WhatsApp Ordering Admin Dashboard",repo:null,url:"https://rewa-scents.vercel.app",img:"https://rewa-scents.vercel.app/assets/og-preview-v2.jpg",featured:true,status:"live"});

Projects.push({
    id: 15,
    title: "Qynvar - Personal Agent",
    details:
      "Free Nigeria-first personal agent: streaming chat, tasks, reminders and calendar, command palette with global search, plans with approval cards, document generation, voice replies, and an Academic Studio for AI and similarity checks, citation checking, humanizing and full research project generation. Installable PWA with admin and role-based access, built entirely on free tiers.",
    tools: "TypeScript Node.js Neon Postgres Groq Gemini Tavily PWA",
    repo: null,
    url: "https://qynvar.vercel.app/",
    img: ogQynvar,
    featured: true,
    status: "live",
  });
