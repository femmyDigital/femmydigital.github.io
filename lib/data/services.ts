import { Service } from "./types";

export const services: Service[] = [
  {
    id: "websites",
    title: "Business Websites & E-commerce",
    description:
      "Professional websites and online stores designed to turn visitors into customers.",
    longDescription:
      "We design and build responsive business websites, e-commerce stores, and content-driven platforms that help businesses establish their online presence and grow. Whether you need a custom website or a flexible CMS solution, we help you launch with confidence.",
    icon: "💻",
    features: [
      "Business and landing page websites",
      "WordPress & Elementor",
      "Shopify store development",
      "Product catalogs & marketplaces",
      "Payment gateway integration",
      "SEO-friendly structure",
    ],
  },
  {
    id: "web-dev",
    title: "Custom Web Applications",
    description:
      "Purpose-built web applications that solve real business problems.",
    longDescription:
      "We build custom web applications tailored to your workflows, users, and business goals. From customer portals and booking platforms to internal business tools, we turn complex requirements into reliable, easy-to-use digital products using modern web technologies.",
    icon: "🌐",
    features: [
      "React & Next.js applications",
      "Custom business platforms",
      "Responsive user experiences",
      "Dashboard & portal development",
      "Performance optimization",
      "Testing & deployment",
    ],
  },
  {
    id: "saas",
    title: "SaaS MVP Development",
    description:
      "Build, validate, and launch your software product with a focused MVP.",
    longDescription:
      "We work with founders to turn product ideas into functional SaaS MVPs. From planning core features to building authentication, dashboards, and subscription flows, we help you launch a practical first version that can evolve with your users and business.",
    icon: "📊",
    features: [
      "MVP planning & feature scoping",
      "User authentication & roles",
      "SaaS dashboards",
      "Subscription & payment integration",
      "Database and API development",
      "Launch-ready deployment",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Modern, responsive interfaces built for usability and performance.",
    longDescription:
      "We develop polished frontend experiences that make digital products easy to use. Using React, Next.js, TypeScript, and modern styling tools, we translate designs and product requirements into accessible, maintainable interfaces.",
    icon: "✨",
    features: [
      "React & Next.js development",
      "TypeScript implementation",
      "Responsive, mobile-first interfaces",
      "Figma designs to code",
      "Reusable component systems",
      "Accessibility & performance improvements",
    ],
  },
  {
    id: "backend",
    title: "Backend & API Development",
    description: "Reliable server-side systems that power your applications.",
    longDescription:
      "We build the backend systems behind your digital products, including APIs, data models, authentication, and business logic. Our focus is on creating secure, maintainable foundations that support your product's needs as it grows.",
    icon: "⚙️",
    features: [
      "Node.js backend development",
      "REST API development",
      "Database design & integration",
      "Authentication & authorization",
      "Business logic implementation",
      "Security & performance practices",
    ],
  },
  {
    id: "integrations",
    title: "Payments & Third-party Integrations",
    description:
      "Connect your product to the tools and services your business relies on.",
    longDescription:
      "We integrate payment providers and external services into your web applications to create connected, efficient user experiences. From payment flows and webhooks to data synchronization, we help your systems work together.",
    icon: "🔌",
    features: [
      "Payment gateway integration",
      "Third-party API integration",
      "Webhooks & event handling",
      "Email and notification services",
      "Data synchronization",
      "Integration testing & error handling",
    ],
  },
  {
    id: "deployment",
    title: "Deployment & Product Support",
    description: "Get your application live and keep it reliable after launch.",
    longDescription:
      "We help prepare and deploy your application to production, configure the necessary environment, and support improvements after launch. Our goal is to make the transition from development to a live product smooth and maintainable.",
    icon: "🚀",
    features: [
      "Vercel & cloud deployment",
      "Environment configuration",
      "Domain & hosting setup",
      "CI/CD setup where appropriate",
      "Production troubleshooting",
      "Ongoing updates & improvements",
    ],
  },
];
