export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  isFullPage?: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  metaDescription: string;
  overview: string;
  problem: string;
  solution: string;
  role: string;
  keyFeatures: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
  githubUrl?: string;
  storePassword?: string;
  password?: string;
  isPasswordProtected?: boolean;
  featured: boolean;
}

export const projectsData: Project[] = [
  {
    id: "unisync-campus-room-booking",
    slug: "unisync-campus-room-booking",
    title: "UniSync : Campus Room Booking Platform",
    category: "Full Stack",
    description:
      "A full-stack campus room booking and scheduling platform designed for university students, faculty, and administrators. It provides real-time room availability, reservation management, booking history, administrator support, and an integrated AI assistant.",
    longDescription:
      "UniSync is a modern university campus room booking and management platform built to simplify classroom, seminar room, and lab reservations. Users can check live room availability, select booking dates, submit reservation requests, track approved or pending bookings, contact administrators, and use the integrated AI chatbot for room and schedule-related assistance. The platform also includes a dedicated admin portal for managing rooms, users, reservations, pending requests, and overall booking activity through a centralized dashboard.",
    metaDescription:
      "Case study of UniSync, a full-stack Next.js campus room booking and scheduling platform with real-time availability, admin dashboard, and AI assistant.",
    overview:
      "UniSync is a full-stack web application built with Next.js, React, REST APIs, and SQL to streamline classroom, seminar room, and lab scheduling across a university campus. It brings students, faculty, and administrators onto a single platform with live availability checks, reservation workflows, and an AI scheduling assistant.",
    // TODO: Saiful – personalize the problem statement with specific campus pain points or metrics if available
    problem:
      "Manual room booking processes using spreadsheets, emails, or paper forms frequently lead to double bookings, slow approval turnaround times, and poor visibility into which classrooms, seminar halls, or labs are actually available at any given hour.",
    // TODO: Saiful – personalize the solution & outcomes with concrete results or technical highlights
    solution:
      "I engineered a centralized full-stack booking platform featuring real-time room availability filtering, role-based access for students, faculty, and administrators, automated reservation status tracking, and an integrated AI assistant that answers scheduling queries instantly. Administrators manage rooms, users, and pending requests from one unified dashboard.",
    // TODO: Saiful – personalize your exact role and team context (solo project vs. team)
    role: "Full Stack Developer — UI/UX Architecture, Frontend (Next.js & Tailwind CSS), REST API & SQL Database Design, Deployment on Vercel",
    keyFeatures: [
      "Real-time classroom, seminar room, and lab availability checking",
      "Self-service reservation request workflow with pending/approved status tracking",
      "Centralized admin portal for managing rooms, users, and booking approvals",
      "Integrated AI assistant for quick room and schedule-related guidance",
      "Complete booking history and direct administrator support messaging",
      "Responsive dark-themed dashboard optimized for desktop and mobile devices",
    ],
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "SQL",
      "Vercel",
    ],
    image: "/images/UniSync Neon Campus Booking Platform.png",
    imageAlt:
      "UniSync full-stack Next.js campus room booking platform dashboard interface",
    screenshots: [
      {
        src: "/images/UniSync Fullpage.png",
        alt: "UniSync campus room booking platform full-page website screenshot",
        caption: "UniSync full-page showcase — hover to scroll from top to bottom",
        width: 1920,
        height: 2320,
        isFullPage: true,
      },
    ],
    liveUrl: "https://uni-sync-client-seven.vercel.app/",
    githubUrl: "https://github.com/Saiful002/UniSync",
    featured: true,
  },
  {
    id: "dsa-visualizer",
    slug: "dsa-visualizer",
    title: "DSA Visualizer : Interactive Data Structures & Algorithms Learning Platform",
    category: "Full Stack",
    description:
      "An interactive Data Structures and Algorithms visualization platform designed to help users learn complex DSA concepts through animated visual representations, step-by-step execution, and practical code examples.",
    longDescription:
      "DSA Visualizer is an interactive learning platform built to make Data Structures and Algorithms easier to understand through visual demonstrations. Users can explore and visualize core concepts such as sorting algorithms, searching algorithms, data structures, graph algorithms, pathfinding, recursion, dynamic programming, and algorithm complexity. The platform focuses heavily on interactive animations so users can observe how each algorithm works step by step instead of relying only on theoretical explanations. It also includes supporting theory, pseudocode, complexity analysis, and implementation examples to help users strengthen their problem-solving and algorithmic thinking skills.",
    metaDescription:
      "Case study of DSA Visualizer, an interactive Next.js and React learning platform with step-by-step algorithm animations, pseudocode, and complexity analysis.",
    overview:
      "DSA Visualizer is an educational web application crafted with Next.js, React, and Tailwind CSS that transforms abstract Data Structures and Algorithms into intuitive, step-by-step interactive animations paired with pseudocode and time/space complexity breakdowns.",
    // TODO: Saiful – personalize the problem statement with your motivation for building DSA Visualizer
    problem:
      "Computer science learners and interview candidates often struggle to build intuition for sorting, graph traversal, pathfinding, recursion, and dynamic programming when studying only static textbook diagrams or raw code.",
    // TODO: Saiful – personalize the solution with specific algorithms or animation techniques you built
    solution:
      "I designed and built a modular visualization engine in React and Next.js that animates algorithm execution step by step. Learners can inspect state transitions in real time alongside structured theory, pseudocode, Big-O complexity analysis, and practical code implementations.",
    // TODO: Saiful – personalize your exact role if needed
    role: "Frontend & Full Stack Developer — Interactive Visualization Architecture, Algorithm Engine, Responsive UI Design, Vercel Deployment",
    keyFeatures: [
      "Step-by-step animated visualizations for sorting and searching algorithms",
      "Interactive graph traversal, pathfinding, recursion, and dynamic programming demos",
      "Visual exploration of core data structures and pointer/node operations",
      "Side-by-side theory explanations, pseudocode, and implementation examples",
      "Time and space complexity analysis for every covered algorithm",
      "Fast, responsive Next.js interface deployed on Vercel",
    ],
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Data Structures",
      "Algorithms",
      "Algorithm Visualization",
      "Vercel",
    ],
    image: "/images/Neon DSA Visualizer Dashboard.jpg",
    imageAlt:
      "DSA Visualizer interactive Next.js data structures and algorithms learning platform",
    screenshots: [
      {
        src: "/images/DSA Fullpage.png",
        alt: "DSA Visualizer interactive learning platform full-page website screenshot",
        caption: "DSA Visualizer full-page showcase — hover to scroll from top to bottom",
        width: 1920,
        height: 1962,
        isFullPage: true,
      },
    ],
    liveUrl: "https://dsa-visualizer-002.vercel.app/",
    githubUrl:
      "https://github.com/Saiful002/Dsa-Visualizer/tree/main/dsa_visualizer",
    featured: true,
  },
  {
    id: "sybratic-wellness-shopify",
    slug: "sybratic-wellness-shopify",
    title: "Sybratic Wellness - Shopify Store",
    category: "Shopify",
    description:
      "Custom Shopify wellness and supplement store featuring a product recommendation quiz, detailed product pages, responsive layouts, and a clean healthcare-focused shopping experience.",
    longDescription:
      "A custom Shopify e-commerce store developed for Sybratic Wellness with a professional health and supplement-focused design. The store includes an interactive product quiz system, custom product layouts, wellness benefit sections, testimonials, FAQs, product recommendations, responsive mobile optimization, and conversion-focused shopping functionality.",
    metaDescription:
      "Case study of Sybratic Wellness, a custom Shopify supplement store featuring an interactive product recommendation quiz, Liquid sections, and conversion-focused UX.",
    overview:
      "Sybratic Wellness is a bespoke Shopify storefront built for a modern health and supplement brand. Developed with custom Shopify Liquid templates, JavaScript, and responsive CSS, it guides shoppers to the right wellness products through an interactive quiz and science-backed product pages.",
    // TODO: Saiful – personalize the client challenge or conversion goal for Sybratic Wellness
    problem:
      "Health and supplement shoppers often feel overwhelmed choosing the right formulation from a large catalog, which leads to decision fatigue and lower add-to-cart conversion rates on standard off-the-shelf Shopify themes.",
    // TODO: Saiful – personalize the custom Liquid sections or performance/conversion wins achieved
    solution:
      "I built a tailored Shopify storefront with an interactive product recommendation quiz, structured benefit and ingredient sections, social proof testimonials, expandable FAQs, and mobile-first product detail layouts engineered to build trust and streamline checkout.",
    // TODO: Saiful – personalize your exact role and client collaboration details
    role: "Shopify Developer & Liquid Specialist — Custom Theme Sections, Interactive Quiz Logic, Responsive Styling, Conversion Optimization",
    keyFeatures: [
      "Interactive product recommendation quiz to match shoppers with ideal supplements",
      "Custom Shopify Liquid product page layouts highlighting wellness benefits",
      "Customer testimonials, trust badges, and expandable FAQ accordions",
      "Dynamic product recommendations and cross-sell sections",
      "Clean, clinical healthcare-inspired aesthetic with fast load times",
      "Fully responsive mobile-first shopping and checkout flow",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS"],
    image: "/images/Sybratic Wellness Lab Showcase.png",
    imageAlt:
      "Sybratic Wellness custom Shopify supplement storefront design showcase",
    screenshots: [
      {
        src: "/images/Sybratic Wellness Lab Showcase.png",
        alt: "Sybratic Wellness custom Shopify store homepage and product layout showcase",
        caption: "Sybratic Wellness storefront homepage and product showcase",
      },
    ],
    liveUrl: "https://sybratic-swz6zhx4.myshopify.com/",
    storePassword: "1",
    password: "1",
    isPasswordProtected: true,
    featured: true,
  },
  {
    id: "arvex-streetwear-shopify",
    slug: "arvex-streetwear-shopify",
    title: "ARVEX - Streetwear & Footwear Shopify Store",
    category: "Shopify",
    description:
      "Custom Shopify streetwear and athletic footwear storefront featuring a bold editorial homepage, interactive Shop the Look section, multi-angle product gallery, size & color selectors, and customer review breakdowns.",
    longDescription:
      "A bespoke Shopify e-commerce storefront built for ARVEX, a modern streetwear and performance footwear brand. The store includes a high-contrast editorial hero section, Men's and Women's collection showcases, an announcement bar ticker, an interactive lookbook, and conversion-focused product detail pages with multi-angle galleries, interactive size guides, variant swatches, tabbed product specifications, verified customer reviews, and dynamic 'You May Also Like' product recommendations.",
    metaDescription:
      "Case study of ARVEX, a custom Shopify streetwear and footwear store with an interactive Shop the Look lookbook, multi-angle galleries, and conversion-focused PDPs.",
    overview:
      "ARVEX is a custom-built Shopify storefront crafted for an urban streetwear and athletic footwear brand. Combining bold editorial visual storytelling with high-converting product detail pages, the store delivers a premium flagship retail experience across desktop and mobile.",
    // TODO: Saiful – personalize the client brief or brand goals for ARVEX
    problem:
      "Streetwear and sneaker brands need strong editorial identity alongside frictionless sizing, variant selection, and outfit discovery—capabilities that generic templates struggle to balance without sacrificing storefront speed.",
    // TODO: Saiful – personalize the custom Liquid/JS features or performance results for ARVEX
    solution:
      "I developed a custom Shopify theme featuring a high-contrast editorial hero, Men's and Women's collection blocks, an announcement bar ticker, an interactive 'Shop the Look' lookbook, and rich product pages with multi-angle image galleries, size guides, color swatches, tabbed specifications, review breakdowns, and related product recommendations.",
    // TODO: Saiful – personalize your exact role and deliverables for ARVEX
    role: "Shopify Store Developer — Custom Theme Development, Liquid Architecture, Interactive Variant & Lookbook UI, Performance Optimization",
    keyFeatures: [
      "High-contrast editorial homepage with Men's and Women's collection showcases",
      "Dynamic announcement bar ticker for drops, shipping offers, and promotions",
      "Interactive 'Shop the Look' outfit lookbook for higher average order value",
      "Multi-angle footwear image gallery with interactive size grid and size guide",
      "Color variant swatches, tabbed product specifications, and verified review breakdowns",
      "Dynamic 'You May Also Like' product recommendations carousel",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS", "Custom Theme"],
    image: "/images/ARVEX.png",
    imageAlt:
      "ARVEX custom Shopify streetwear and athletic footwear storefront mockup",
    screenshots: [
      {
        src: "/images/Arvex Fullpage.png",
        alt: "ARVEX Shopify streetwear and footwear store full-page website screenshot",
        caption: "ARVEX full-page storefront showcase — hover to scroll from top to bottom",
        width: 1920,
        height: 8458,
        isFullPage: true,
      },
    ],
    liveUrl: "https://arvex-jzrc4uwt.myshopify.com/",
    storePassword: "1",
    password: "1",
    isPasswordProtected: true,
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}
