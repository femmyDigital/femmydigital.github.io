import { PortfolioProject } from "./types";

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "1",
    slug: "saas-analytics",
    title: "Analytics Dashboard SaaS",
    description: "Real-time analytics platform for data visualization",
    link: "/",
    shortDescription:
      "A comprehensive analytics platform that processes and visualizes data in real-time, helping businesses make data-driven decisions.",
    category: "SaaS",
    image: "/portfolio/dashboard.png",
    images: ["/portfolio/dashboard.png", "/portfolio/dashboard2.png"],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Recharts",
      "Tailwind CSS",
    ],
    problem:
      "Our client needed to consolidate data from multiple sources and provide executives with meaningful insights in real-time.",
    solution:
      "We built a scalable SaaS platform with multi-tenant architecture, real-time data ingestion, and interactive dashboards using Recharts for visualization.",
    results:
      "The platform now serves 150+ companies, processing over 10M data points daily with 99.9% uptime.",
    caseStudy: true,
  },
  {
    id: "2",
    slug: "kaizermed",
    title: "KaizerMed – Medical Ecommerce Platform",
    description:
      "Healthcare ecommerce platform for medical equipment and hospital supplies",
    link: "https://kaizermed.com/",
    shortDescription:
      "A modern healthcare ecommerce platform that enables hospitals, healthcare professionals, and medical suppliers to discover, purchase, and manage medical equipment and hospital supplies through a streamlined online shopping experience.",
    category: "Ecommerce",
    image: "/portfolio/Kaiz1.png",
    images: [
      "/portfolio/Kaiz1.png",
      "/portfolio/Kaiz2.png",
      "/portfolio/Kaiz3.png",
      "/portfolio/Kaiz4.png",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Shadcn UI",
      "Cloudinary",
    ],
    problem:
      "Healthcare providers needed a convenient and accessible way to source medical equipment, hospital supplies, and healthcare products without relying entirely on traditional offline procurement processes.",
    solution:
      "We developed a healthcare ecommerce platform featuring product discovery, category-based navigation, shopping cart management, streamlined checkout, and an administrative dashboard for managing products, categories, customers, and orders. The platform was designed to simplify medical supply purchasing and provide a scalable foundation for future inventory and supplier management capabilities.",
    results:
      "Delivered a centralized online shopping experience for medical supplies, simplifying product discovery and order management while establishing a scalable foundation for a complete healthcare commerce ecosystem.",
    caseStudy: true,
  },

  {
    id: "3",
    slug: "theoncoscope",
    title: "TheOncoScope – Medical Research & Community Platform",
    description:
      "Medical knowledge-sharing and research platform connecting healthcare professionals, researchers, and patients",
    link: "https://theoncoscope.com/",
    shortDescription:
      "A healthcare focused digital platform combining medical publications, research resources, and an interactive professional community where users can ask questions, exchange knowledge, and receive insights from verified medical experts.",
    category: "Healthcare / SaaS",
    image: "/portfolio/the1.png",
    images: [
      "/portfolio/the1.png",
      "/portfolio/the2.png",
      "/portfolio/the3.png",
      "/portfolio/the4.png",
      "/portfolio/the5.png",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Query",
      "Tailwind CSS",
      "Cloudinary",
    ],
    problem:
      "Accessing reliable medical information, connecting with qualified healthcare professionals, and staying updated on oncology research can be challenging. Existing information sources often lack an integrated space for expert-led discussions, medical publications, and collaborative knowledge sharing.",
    solution:
      "We developed a medical knowledge and community platform featuring healthcare articles, oncology news, clinical trial resources, and an interactive Q&A forum. Users can ask questions, comment, reply, and vote on discussions, while verified medical experts contribute professional insights. A role-based ranking system helps prioritize contributions from verified experts and healthcare professionals, creating a structured environment for medical knowledge exchange.",
    results:
      "Established a centralized digital environment for medical education, research discovery, and expert-led discussions, making it easier for users to access healthcare resources, engage with professionals, and participate in collaborative medical knowledge sharing.",
    caseStudy: true,
  },

  {
    id: "4",
    slug: "kaizermed-admin",
    title: "KaizerMed Admin Dashboard",
    description: "Healthcare ecommerce management and administration dashboard",
    link: "https://kaizermed.com/",
    shortDescription:
      "A centralized admin dashboard that allows administrators to manage medical products, categories, customer orders, and key ecommerce operations.",
    category: "Admin Dashboard",
    image: "/portfolio/Kadm1.png",
    images: [
      "/portfolio/Kadm1.png",
      "/portfolio/Kadm2.png",
      "/portfolio/Kadm3.png",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TanStack Query",
      "Tailwind CSS",
      "Shadcn UI",
      "Chart.js",
    ],
    problem:
      "Managing a healthcare ecommerce store manually can become difficult as product listings, customer orders, categories, and business operations grow. Administrators need a centralized platform to manage these activities efficiently.",
    solution:
      "Developed an administrative dashboard with tools for managing medical products, product categories, customer information, and orders. The dashboard also provides business overview statistics and data visualizations to help administrators monitor store activity and manage daily operations.",
    results:
      "Created a centralized management system that simplifies ecommerce administration, improves visibility into store operations, and provides a foundation for expanding into inventory and other advanced business management features.",
    caseStudy: true,
  },
  {
    id: "5",
    slug: "gym-website",
    title: "Fitness Gym Website",
    description:
      "Full featured gym website with membership, community and payment integration",
    link: "/",
    shortDescription:
      "A modern fitness gym platform with services display, community management, inventory tracking, and seamless checkout experience.",
    category: "Web Development",
    image: "/portfolio/work222.png",
    images: [
      "/portfolio/work222.png",
      "/portfolio/work22.png",
      "/portfolio/work2.png",
    ],
    technologies: [
      "React.js",
      "Stripe",
      "PostgreSQL",
      "Prisma",
      "Node.js",
      "Vercel",
    ],
    problem:
      "The client's needed an online space where they could showcase there thrilling gym services and facilities, ranging from fitness solution, cardio, wellness. The problem also include a way of managing membership.",
    solution:
      "We built a modern, personalized Gym Community from scratch with optimized performance, modern UX, interactive layout and advanced features like AI-powered recommendations.",
    results:
      "Conversion rate increased by 45%, returning rate skyrocketed, and monthly recurring revenue was 10% away from double.",
    caseStudy: true,
  },
  {
    id: "6",
    slug: "theonscope-admin",
    title: "TheOncoScope Admin Dashboard",
    description:
      "Medical research and healthcare community management dashboard",
    link: "https://theoncoscope.com/",
    shortDescription:
      "An administrative platform for managing medical articles, community questions, expert verification, clinical trial resources, and other healthcare content.",
    category: "Admin Dashboard",
    image: "/portfolio/Tadm1.png",
    images: [
      "/portfolio/Tadm1.png",
      "/portfolio/Tadm2.png",
      "/portfolio/Tadm3.png",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TanStack Query",
      "Tailwind CSS",
      "Cloudinary",
      "Lucide React",
    ],
    problem:
      "A medical knowledge-sharing platform requires proper content moderation, user management, and expert verification to maintain the quality and credibility of its community. Managing these activities without a dedicated administrative system can become challenging.",
    solution:
      "Built an admin dashboard with tools for managing users, reviewing expert verification requests, publishing and managing medical articles, overseeing community questions, and organizing healthcare resources such as oncology news and clinical trials. Included content visibility controls and administrative management tools to support platform moderation.",
    results:
      "Provided administrators with a centralized workspace to manage platform content, oversee community activities, verify healthcare professionals, and maintain an organized medical knowledge-sharing environment.",
    caseStudy: true,
  },

  {
    id: "7",
    slug: "mobile-app",
    title: "React Native Mobile App",
    description: "Cross-platform mobile application",
    link: "/",
    shortDescription:
      "A feature-rich mobile application for iOS and Android with offline support and real-time synchronization.",
    category: "Frontend Engineering",
    image: "/portfolio/app.jpg",
    images: [
      "/portfolio/app.jpg",
      "/portfolio/app22.jpg",
      "/portfolio/app222.png",
      "/portfolio/app2222.jpg",
    ],

    technologies: ["React Native", "Expo", "Firebase", "Redux", "TypeScript"],
    problem:
      "Our client needed a mobile app for both iOS and Android but wanted to minimize development time and costs.",
    solution:
      "We developed a cross-platform React Native application with a shared codebase, reducing development time by 40% compared to native development.",
    results:
      "The app was downloaded 50K+ times in the first month with a 4.8-star rating on both app stores.",
  },
  {
    id: "8",
    slug: "ai-content-gen",
    title: "AI Content Generation Tool",
    description: "Intelligent content creation platform",
    shortDescription:
      "An AI-powered platform that generates high-quality content automatically, saving creators hours of work.",
    category: "SaaS",
    image: "/portfolio/ai.png",
    images: ["/portfolio/ai.png", "/portfolio/ai2.png"],

    technologies: [
      "Next.js",
      "OpenAI API",
      "Vercel AI SDK",
      "PostgreSQL",
      "Tailwind CSS",
      "Stripe",
    ],
    problem:
      "Content creators struggled with writer's block and time constraints. They needed an intelligent assistant to help generate quality content.",
    solution:
      "We built an AI-powered SaaS tool using the OpenAI API and Vercel AI SDK that generates blog posts, social media content, and product descriptions.",
    results:
      "Users report saving an average of 10 hours per week, with 5000+ users currently on the platform.",
  },
  {
    id: "9",
    slug: "api-marketplace",
    title: "API Marketplace",
    description: "Platform for discovering and managing APIs",
    shortDescription:
      "A marketplace where developers can discover, test, and integrate APIs from various providers.",
    category: "Backend Development",
    image: "/portfolio/api22.png",
    images: [
      "/portfolio/api.png",
      "/portfolio/api2.png",
      "/portfolio/api22.png",
    ],

    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "GraphQL",
      "Docker",
      "Kubernetes",
    ],
    problem:
      "Developers struggled to find and integrate the right APIs for their projects. There was no centralized marketplace with good documentation.",
    solution:
      "We built a comprehensive API marketplace with searchable catalog, interactive documentation, testing tools, and integration guides.",
    results:
      "The marketplace now lists 500+ APIs with 20K+ monthly active developers using the platform.",
  },
  {
    id: "10",
    slug: "healthcare-web",
    title: "Healthcare Management Portal",
    description: "HIPAA-compliant patient management system",
    shortDescription:
      "A secure web application for managing patient records, appointments, and telemedicine consultations.",
    category: "Web Development",
    image: "/portfolio/health.png",
    images: ["/portfolio/health.png", "/portfolio/health2.png"],

    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "Encryption",
      "Auth0",
    ],
    problem:
      "Healthcare providers needed a modern system to manage patient data securely while complying with HIPAA regulations.",
    solution:
      "We built a HIPAA-compliant portal with encrypted data storage, audit logging, role-based access control, and telemedicine capabilities.",
    results:
      "Successfully migrated 50,000+ patient records with zero data loss, reducing administrative overhead by 35%.",
  },
  {
    id: "11",
    slug: "token-mining-website",
    title: "Token Mining Website",
    description:
      "A blockchain-based token mining platform with user dashboard, referrals, and withdrawal system",
    shortDescription:
      "A crypto mining platform where users can purchase mining power, earn tokens, refer others, and withdraw earnings seamlessly.",
    category: "Web Development",
    image: "/portfolio/token1.png",
    images: [
      "/portfolio/token1.png",
      "/portfolio/token2.png",
      "/portfolio/token3.png",
      "/portfolio/token4.png",
      "/portfolio/token5.png",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Web3.js",
      "Paystack",
    ],
    problem:
      "The client needed a secure and scalable platform where users could easily participate in token mining without technical blockchain knowledge. The challenge included managing user balances, mining logic, referral rewards, and secure withdrawals.",
    solution:
      "We built a robust token mining platform with an intuitive dashboard, automated mining logic, referral system, and secure wallet integration. The system ensures transparency, real-time earnings tracking, and smooth payment processing.",
    results:
      "The platform achieved high user adoption, increased engagement through referrals, and provided a reliable revenue stream. User retention improved significantly due to the seamless experience and transparent reward system.",
    caseStudy: true,
  },
];
