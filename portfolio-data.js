/**
 * ============================================================================
 * PORTFOLIO & RESUME SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit the fields below to personalize your portfolio and matching printable
 * resume (resume.html). No build step required—save and refresh the browser.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "AC",
    firstName: "Alex",
    lastName: "Chen",
    fullName: "Alex Chen",
    role: "Senior Full-Stack & Product Engineer",
    tagline:
      "Engineering resilient web platforms, low-latency APIs, and intuitive product interfaces that drive measurable business growth.",
    location: "San Francisco, CA · Open to Remote / Hybrid",
    availability: "Open to Senior & Staff Roles · 2027",
    email: "alex.chen.dev@example.com",
    phone: "+1 (415) 555-0194",
    website: "alexchen.dev",
    workAuth: "Authorized to work without sponsorship",
    links: {
      github: "https://github.com/alexchen-dev",
      linkedin: "https://linkedin.com/in/alexchen-dev",
      x: "https://x.com/alexchendev",
      calendar: "#contact"
    },
    images: {
      hero: "images/hero-portrait.jpg",
      about: "images/workspace-studio.jpg",
      experience: "images/workspace-studio.jpg",
      education: "images/hero-portrait.jpg",
      quoteBg: "images/quote-banner.jpg",
      contact: "images/workspace-studio.jpg"
    }
  },

  heroStats: [
    { value: "5+ Yrs", label: "Production Engineering" },
    { value: "1.8M+", label: "End-Users Served" },
    { value: "42%", label: "Avg. Latency Reduction" },
    { value: "99.98%", label: "Service Uptime SLA" }
  ],

  about: {
    eyebrow: "Engineering Philosophy",
    title: "Shipping high-leverage systems with product clarity",
    subtitle: "Full-stack architecture meets craft-driven execution",
    paragraphs: [
      "I specialize in taking ambiguous product problems from initial system design to resilient, production-grade software. Over the past five years, I have architected customer-facing platforms, real-time analytics pipelines, and accessible design systems used by millions.",
      "Teams bring me in when speed, reliability, and UX polish all matter at once—bridging backend distributed systems with crisp frontend engineering so every millisecond and interaction counts."
    ],
    highlights: [
      "End-to-end ownership from RFC & schema design to telemetry",
      "Obsessed with Core Web Vitals, clean APIs, and zero-downtime CI/CD",
      "Proven mentor across 6–10 person cross-functional engineering squads"
    ]
  },

  skills: {
    title: "Core Stack",
    subtitle: "TypeScript · React · Go · PostgreSQL · AWS",
    bars: [
      { name: "Frontend & Design Systems", level: 95, detail: "React, Next.js, TypeScript, CSS Grid" },
      { name: "Backend & Distributed APIs", level: 90, detail: "Node.js, Go, GraphQL, PostgreSQL, Redis" },
      { name: "Cloud, Infra & Observability", level: 84, detail: "AWS, Docker, Terraform, GitHub Actions" },
      { name: "AI Workflows & Evaluation", level: 82, detail: "RAG Pipelines, Streaming UX, Evals" }
    ],
    tags: [
      "TypeScript",
      "React 19",
      "Next.js",
      "Go",
      "Python",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "OpenTelemetry",
      "Playwright"
    ]
  },

  capabilities: [
    {
      theme: "amber",
      icon: "layers",
      title: "Product Architecture",
      description:
        "Designing modular, fault-tolerant APIs and clean relational schemas built to handle 10x traffic spikes without rewrites."
    },
    {
      theme: "terracotta",
      icon: "zap",
      title: "Frontend Craft",
      description:
        "Building accessible, 60fps interfaces and multi-brand design systems scoring 98+ across Lighthouse Core Web Vitals."
    },
    {
      theme: "dark",
      icon: "shield",
      title: "Cloud & Reliability",
      description:
        "Automating zero-downtime deployments, distributed tracing, and SLO alerting so on-call stays calm and predictable."
    },
    {
      theme: "light",
      icon: "cpu",
      title: "AI & Automation",
      description:
        "Integrating deterministic LLM workflows, semantic search, and real-time streaming UX with automated eval suites."
    }
  ],

  projects: [
    {
      id: "pulse-telemetry",
      category: "Systems & Infra",
      year: "2026",
      featured: true,
      accent: "#E9724C",
      title: "PulseFlow — Real-Time Edge Telemetry Engine",
      summary:
        "High-throughput observability ingestion and live query dashboard processing 45k events/sec at sub-second p95 latency.",
      metrics: ["-64% p95 Query Latency", "45k Events/Sec", "$180K/yr Infra Saved"],
      stack: ["Go", "ClickHouse", "TypeScript", "React", "WebSockets", "Redis"],
      liveUrl: "https://example.com/pulseflow-demo",
      repoUrl: "https://github.com/alexchen-dev/pulseflow",
      caseStudy: {
        problem:
          "Existing monitoring dashboards lagged 15–30 seconds during traffic spikes and cost over $22k/month in third-party SaaS overages.",
        architecture:
          "Built a lock-free Go ingestion gateway batching compressed protobuf payloads into ClickHouse materialized views, paired with a virtualized WebSocket canvas UI.",
        impact: [
          "Cut p95 dashboard query latency from 2.4s to 860ms across 90-day retention windows.",
          "Eliminated $180K in annual observability vendor spend within 4 months of rollout.",
          "Adopted across 14 internal microservices with zero dropped spans during Black Friday load tests."
        ]
      }
    },
    {
      id: "lexicon-ai",
      category: "AI / ML",
      year: "2025",
      featured: true,
      accent: "#E3AE57",
      title: "Veritas — Grounded Enterprise Knowledge Copilot",
      summary:
        "Citation-verified RAG workspace with hybrid vector/BM25 retrieval, streaming citations, and automated hallucination guardrails.",
      metrics: ["94% Citation Precision", "3.1x Faster Onboarding", "12k+ Weekly Queries"],
      stack: ["Python", "Next.js", "PostgreSQL pgvector", "FastAPI", "OpenTelemetry"],
      liveUrl: "https://example.com/veritas-demo",
      repoUrl: "https://github.com/alexchen-dev/veritas-rag",
      caseStudy: {
        problem:
          "Support and engineering teams wasted 4+ hours weekly hunting across fragmented Notion, Jira, and GitHub docs with zero semantic search.",
        architecture:
          "Implemented incremental AST & markdown chunking into pgvector + reciprocal rank fusion, plus a real-time inline citation highlighter and offline golden-set eval harness.",
        impact: [
          "Achieved 94% answer groundedness on a 500-question benchmark verified by staff engineers.",
          "Reduced new-hire ramp-up search time by 68% across 180+ employees.",
          "Kept median time-to-first-token under 420ms via edge semantic caching."
        ]
      }
    },
    {
      id: "forma-ui",
      category: "Full-Stack",
      year: "2025",
      featured: false,
      accent: "#14171A",
      title: "FormaKit — Multi-Tenant Checkout & Design System",
      summary:
        "Accessible headless component library and edge-cached checkout orchestrator powering 1.2M+ monthly transactions.",
      metrics: ["+18% Conversion Lift", "99 Lighthouse Score", "40+ Reusable Primitives"],
      stack: ["TypeScript", "React", "Stripe API", "Node.js", "Playwright", "CSS Modules"],
      liveUrl: "https://example.com/formakit",
      repoUrl: "https://github.com/alexchen-dev/formakit",
      caseStudy: {
        problem:
          "Legacy checkout flows suffered from 4.2s load times, inconsistent accessibility, and duplicated validation logic across 6 product lines.",
        architecture:
          "Authored a zero-runtime-overhead token & primitive library with WCAG 2.2 AA keyboard navigation and idempotent payment webhook state machines.",
        impact: [
          "Increased mobile checkout completion rate by 18.4% in controlled A/B rollout.",
          "Reduced bundle footprint by 58% and eliminated duplicate UI regressions via visual diff CI.",
          "Reached 100% WCAG AA compliance verified via automated axe-core and screen-reader audits."
        ]
      }
    }
  ],

  experiences: [
    {
      role: "Senior Software Engineer",
      company: "Vanguard Cloud Systems",
      period: "2024 – Present",
      location: "San Francisco, CA",
      summary:
        "Tech lead for the Core Developer Platform & Observability UI squad (7 engineers).",
      bullets: [
        "Architected real-time query federation across Go & TypeScript services, cutting p95 API latency by 42% for 1.8M monthly users.",
        "Led migration to an automated design-token system and Playwright CI pipeline, reducing production UI defects by 61%.",
        "Mentored 4 mid-level engineers through promotion cycles and established organization-wide RFC review standards."
      ]
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Northstar Commerce",
      period: "2021 – 2024",
      location: "Seattle, WA",
      summary:
        "Owned merchant analytics, billing infrastructure, and high-traffic storefront tooling.",
      bullets: [
        "Rebuilt checkout and subscription billing engine in Node.js & PostgreSQL, unlocking $1.4M in net-new ARR.",
        "Optimized React bundle splitting and edge caching, improving Largest Contentful Paint from 3.8s to 1.1s.",
        "Designed idempotent webhook processors handling 99.98% uptime across peak holiday traffic."
      ]
    },
    {
      role: "Software Engineer",
      company: "Brightline Studio",
      period: "2020 – 2021",
      location: "Remote",
      summary:
        "Delivered full-stack client web applications, interactive data visualizations, and CMS APIs.",
      bullets: [
        "Shipped 8 production React & Python applications from zero to launch ahead of client milestones.",
        "Introduced automated E2E testing and structured accessibility audits across every client deliverable."
      ]
    }
  ],

  education: [
    {
      degree: "M.S. in Computer Science",
      institution: "University of Washington",
      period: "2018 – 2020",
      detail:
        "Focus in Distributed Systems & Human-Computer Interaction. Graduate Teaching Assistant for Systems Programming (CS 351)."
    },
    {
      degree: "B.S. in Software Engineering",
      institution: "University of California, San Diego",
      period: "2014 – 2018",
      detail:
        "Magna Cum Laude (GPA 3.86/4.0). Dean's List Honors; Capstone Winner for Real-Time Transit Telemetry Visualizer."
    }
  ],

  certifications: [
    "AWS Certified Solutions Architect – Associate",
    "Certified Kubernetes Application Developer (CKAD)",
    "Web Accessibility Specialist (IAAP WAS)"
  ],

  endorsement: {
    quote:
      "Alex combines rare architectural depth with relentless product intuition. He doesn't just close tickets—he spots systemic bottlenecks early, aligns stakeholders fast, and ships polished systems teams trust.",
    author: "Elena Rostova",
    title: "VP of Engineering, Vanguard Cloud Systems"
  }
};
