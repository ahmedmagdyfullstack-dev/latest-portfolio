export const profile = {
  name: "Ahmed Magdy",
  title: "Senior Full-Stack Engineer",
  email: "ahmed.magdy.fullstack@gmail.com",
  phone: "+201555796442",
  location: "Cairo, Egypt",
  website: "https://ahmed-magdy-fullstack.vercel.app",
  linkedin: "https://linkedin.com/in/amwadoud",
  summary:
    "Senior Full-Stack Engineer with 7+ years building distributed systems across TypeScript, Node.js, React, AWS, and GCP. I focus on scalable APIs, real-time platforms, cloud infrastructure, observability, CI/CD, and event-driven products.",
};

export const impacts = [
  "4,200+ concurrent booking sessions at sub-300ms p95 latency.",
  "3.2M+ monthly financial records processed with 99.98% reliability.",
  "108,000+ daily background jobs processed at 99.97% completion.",
  "47,000+ daily active users supported in real-time therapy infrastructure.",
  "94 deployments with zero failed releases.",
  "Booking conflicts reduced from approximately 340 per week to zero.",
];

export const experience = [
  {
    company: "Globant",
    role: "Senior Backend Engineer",
    period: "Jan 2025 - May 2026",
    location: "Remote - LATAM, USA",
    summary:
      "Built a multi-tenant NestJS booking engine from zero to production, unified fragmented integrations through GraphQL/Apollo and Saga orchestration, resolved cart reservation race conditions with Redis SETNX and PostgreSQL row-level versioning, and established secure CI/CD and observability pipelines.",
  },
  {
    company: "PwC",
    role: "Senior Associate Full Stack Engineer",
    period: "Sep 2023 - Jan 2025",
    location: "Hybrid - Cairo, Egypt",
    summary:
      "Delivered an enterprise backend API layer for 2,200+ consultants, implemented Auth0/Okta IAM with SCIM and RBAC, optimized PostgreSQL search/query paths, built real-time Salesforce sync, and introduced Terraform/GitHub Actions infrastructure automation.",
  },
  {
    company: "CrossWorkers",
    role: "Senior Backend Engineer",
    period: "Oct 2022 - Sep 2023",
    location: "Hybrid - Cairo, Egypt",
    summary:
      "Reduced p95 latency, cleared a large bug backlog, built a real-time notification engine with GCP Pub/Sub, Cloud Functions, Firestore, FCM, Twilio, and SendGrid, and rebuilt a customer-facing portal with React, Tailwind, Redux, Next.js SSR, and code splitting.",
  },
  {
    company: "Wellnite",
    role: "Senior Full Stack Engineer",
    period: "Nov 2021 - Oct 2022",
    location: "Remote - USA",
    summary:
      "Developed real-time therapy session infrastructure with WebSocket/WebRTC, sticky session routing, heartbeat monitoring, state-recovery reconnection, SQS-buffered fan-out, BullMQ queues, external integration adapters, circuit breakers, MongoDB replica sets, and observability dashboards.",
  },
  {
    company: "Kuyua",
    role: "Senior Full Stack Engineer",
    period: "Dec 2020 - Nov 2021",
    location: "Remote - Hamburg, Germany",
    summary:
      "Migrated backend architecture from Django to NestJS using the Strangler Fig pattern, optimized PostgreSQL for ESG records, improved ingestion of third-party data, and built React/Tailwind ESG dashboards.",
  },
  {
    company: "Binary Limited",
    role: "Senior Full Stack Engineer",
    period: "Jan 2019 - Dec 2020",
    location: "Remote - Hong Kong",
    summary:
      "Designed and built a FinTech bookkeeping SaaS with double-entry accounting, DDD/CQRS, PostgreSQL/MySQL, RabbitMQ, Kafka, SQS, immutable audit trails, bank reconciliation, AWS infrastructure, blue/green deployments, and SLO alerting.",
  },
];

export const services = [
  {
    title: "BACKEND",
    label: "Distributed systems",
    description:
      "Production-grade APIs, booking engines, ledgers, queues, integrations, and high-throughput workers with strong reliability and observability.",
    skills: [
      "Node.js",
      "NestJS",
      "Express",
      "GraphQL",
      "Apollo",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Kafka",
      "BullMQ",
      "SQS",
      "Saga",
    ],
  },
  {
    title: "FULL STACK",
    label: "Product delivery",
    description:
      "End-to-end SaaS and portal development across React, Next.js, cloud infrastructure, authentication, CI/CD, and real-time user experiences.",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "WebSocket",
      "AWS",
      "GCP",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Okta",
      "Auth0",
      "OpenTelemetry",
    ],
  },
];

export const work = [
  {
    name: "Multi-Tenant Booking Engine",
    company: "Globant",
    role: "Senior Backend Engineer",
    period: "Jan 2025 - May 2026",
    category: "Travel / Reservations",
    tools:
      "NestJS, GraphQL, Apollo, Redis SETNX, PostgreSQL row-level versioning, Saga orchestration, CI/CD, observability",
    image: "/images/work-booking.svg",
    outcome:
      "Scaled to 4,200+ concurrent booking sessions at sub-300ms p95 latency and reduced booking conflicts from about 340 per week to zero.",
    experience:
      "Built a multi-tenant NestJS booking engine from zero to production, unified fragmented integrations through GraphQL/Apollo and Saga orchestration, resolved cart reservation race conditions with Redis SETNX and PostgreSQL row-level versioning, and established secure CI/CD and observability pipelines.",
    visuals: [
      "/work/globant/screen-01.png",
      "/work/globant/screen-02.png",
      "/work/globant/screen-03.png",
      "/work/globant/screen-04.png",
      "/work/globant/screen-05.png",
      "/work/globant/screen-06.png",
    ],
  },
  {
    name: "Enterprise Consultant Platform",
    company: "PwC",
    role: "Senior Associate Full Stack Engineer",
    period: "Sep 2023 - Jan 2025",
    category: "Enterprise SaaS",
    tools:
      "Node.js, PostgreSQL, Auth0, Okta, SCIM, RBAC, Salesforce sync, Terraform, GitHub Actions",
    image: "/images/work-enterprise.svg",
    outcome:
      "Delivered the backend API layer for 2,200+ consultants with optimized search/query paths and automated infrastructure workflows.",
    experience:
      "Delivered an enterprise backend API layer for 2,200+ consultants, implemented Auth0/Okta IAM with SCIM and RBAC, optimized PostgreSQL search/query paths, built real-time Salesforce sync, and introduced Terraform/GitHub Actions infrastructure automation.",
    visuals: [
      "/work/pwc/screen-01.png",
      "/work/pwc/screen-02.png",
      "/work/pwc/screen-03.png",
      "/work/pwc/screen-04.png",
      "/work/pwc/screen-05.png",
    ],
  },
  {
    name: "Real-Time Notification Engine",
    company: "CrossWorkers",
    role: "Senior Backend Engineer",
    period: "Oct 2022 - Sep 2023",
    category: "Cloud Messaging",
    tools:
      "GCP Pub/Sub, Cloud Functions, Firestore, FCM, Twilio, SendGrid, React, Tailwind, Redux, Next.js SSR",
    image: "/images/work-notifications.svg",
    outcome:
      "Reduced p95 latency, cleared a large bug backlog, and rebuilt a customer-facing portal with SSR and code splitting.",
    experience:
      "Reduced p95 latency, cleared a large bug backlog, built a real-time notification engine with GCP Pub/Sub, Cloud Functions, Firestore, FCM, Twilio, and SendGrid, and rebuilt a customer-facing portal with React, Tailwind, Redux, Next.js SSR, and code splitting.",
    visuals: [
      "/work/crossworkers/screen-01.png",
      "/work/crossworkers/screen-02.png",
      "/work/crossworkers/screen-03.png",
      "/work/crossworkers/screen-04.png",
      "/work/crossworkers/screen-05.png",
    ],
  },
  {
    name: "Therapy Session Infrastructure",
    company: "Wellnite",
    role: "Senior Full Stack Engineer",
    period: "Nov 2021 - Oct 2022",
    category: "Digital Health",
    tools:
      "WebSocket, WebRTC, sticky sessions, SQS, BullMQ, circuit breakers, MongoDB replica sets, dashboards",
    image: "/images/work-health.svg",
    outcome:
      "Supported 47,000+ daily active users with real-time sessions, heartbeat monitoring, and state-recovery reconnection.",
    experience:
      "Developed real-time therapy session infrastructure with WebSocket/WebRTC, sticky session routing, heartbeat monitoring, state-recovery reconnection, SQS-buffered fan-out, BullMQ queues, external integration adapters, circuit breakers, MongoDB replica sets, and observability dashboards.",
    visuals: [
      "/work/wellnite/screen-01.png",
      "/work/wellnite/screen-02.png",
      "/work/wellnite/screen-03.png",
      "/work/wellnite/screen-04.png",
    ],
  },
  {
    name: "ESG Data Platform",
    company: "Kuyua",
    role: "Senior Full Stack Engineer",
    period: "Dec 2020 - Nov 2021",
    category: "Sustainability SaaS",
    tools:
      "NestJS, Django migration, Strangler Fig, PostgreSQL, third-party ingestion, React, Tailwind",
    image: "/images/work-esg.svg",
    outcome:
      "Modernized backend architecture, improved ESG data ingestion, and shipped dashboards for operational visibility.",
    experience:
      "Migrated backend architecture from Django to NestJS using the Strangler Fig pattern, optimized PostgreSQL for ESG records, improved ingestion of third-party data, and built React/Tailwind ESG dashboards.",
    visuals: [
      "/work/kuyua/screen-01.png",
      "/work/kuyua/screen-02.png",
      "/work/kuyua/screen-03.png",
      "/work/kuyua/screen-04.png",
      "/work/kuyua/screen-05.png",
    ],
  },
  {
    name: "FinTech Bookkeeping SaaS",
    company: "Binary Limited",
    role: "Senior Full Stack Engineer",
    period: "Jan 2019 - Dec 2020",
    category: "Financial Systems",
    tools:
      "DDD, CQRS, PostgreSQL, MySQL, RabbitMQ, Kafka, SQS, AWS, blue/green deployments, SLO alerting",
    image: "/images/work-fintech.svg",
    outcome:
      "Processed 3.2M+ monthly financial records with 99.98% reliability through immutable audit trails and reconciliation flows.",
    experience:
      "Designed and built a FinTech bookkeeping SaaS with double-entry accounting, DDD/CQRS, PostgreSQL/MySQL, RabbitMQ, Kafka, SQS, immutable audit trails, bank reconciliation, AWS infrastructure, blue/green deployments, and SLO alerting.",
    visuals: [
      "/work/binary-limited/screen-01.png",
      "/work/binary-limited/screen-02.png",
      "/work/binary-limited/screen-03.png",
      "/work/binary-limited/screen-04.png",
    ],
  },
];

export const coreSkills = [
  "Node.js",
  "NestJS",
  "Express",
  "TypeScript",
  "React",
  "Next.js",
  "GraphQL",
  "Apollo",
  "WebSocket",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "MySQL",
  "DynamoDB",
  "Elasticsearch",
  "RabbitMQ",
  "Kafka",
  "BullMQ",
  "SQS",
  "GCP Pub/Sub",
  "AWS",
  "GCP",
  "Terraform",
  "Docker",
  "Kubernetes",
  "Helm",
  "GitOps",
  "OAuth2",
  "JWT",
  "Okta",
  "Auth0",
  "SCIM",
  "RBAC",
  "OpenTelemetry",
  "Prometheus",
  "Grafana",
  "Sentry",
  "PagerDuty",
  "DDD",
  "CQRS",
  "Saga",
  "Circuit Breakers",
  "DLQs",
  "Distributed Locking",
  "Claude Code",
  "Cursor",
  "GitHub Copilot",
  "RAG pipelines",
];
