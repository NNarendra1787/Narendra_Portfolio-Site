"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

const metrics = [
  {
    // value: "93%",
    value: 93,
    suffix: "%",
    decimals: 0,
    label: "Face Recognition Accuracy",
    detail:
      "Biometric matching tuned for stable verification across real-world capture conditions.",
  },
  {
    // value: "98.9%",
    value: 98.9,
    suffix: "%",
    decimals: 1,
    label: "Docker Error Reduction",
    detail:
      "Container workflows refined to reduce deployment friction and operational surprises.",
  },
  {
    // value: "120ms",
    value: 120,
    suffix: "ms",
    decimals: 0,
    label: "Latency Optimization",
    detail:
      "Response paths tightened for faster inference, cleaner APIs, and smoother UX.",
  },
];

const stackGroups = [
  {
    title: "Frontend",
    description:
      "Responsive interfaces shaped for speed, polish, and production-grade usability.",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    description:
      "API layers designed for maintainability, observability, and high-throughput workloads.",
    skills: ["Node.js", "FastAPI", "Express", "MongoDB"],
  },
  {
    title: "AI / Vision",
    description:
      "Computer vision pipelines that connect inference quality with product reliability.",
    skills: ["MediaPipe", "ArcFace", "OpenCV", "Face Embeddings"],
  },
  {
    title: "DevOps",
    description:
      "Delivery systems built around reproducible environments and calm operations.",
    skills: ["Docker", "Linux", "AWS", "CI/CD Thinking"],
  },
];

/*
const projectHighlights = [
  "SaaS-oriented biometric identity flow with secure enrollment and recognition pipelines.",
  "Leveraged ONNX Runtime for optimized inference and MediaPipe for real-time liveness detection against photo/video-based attacks.",
  "Auth Gateway coordinates enrollment, verification, and Vector Store lookups for SaaS-style identity workflows.",
];

const bookstoreHighlights = [
  "Full-stack MERN workflow with scalable CRUD flows and role-aware user journeys.",
  "Redux-powered state handling for cart, filters, authentication, and async UI feedback.",
  "Clean product architecture that demonstrates API integration and reusable components.",
];
*/

/*
const projects = [
  {
    slug: "ai-face-authentication",
    eyebrow: "AI Face Authentication",
    title: "SaaS-based biometric identity system.",
    description:
      "A production-minded authentication platform centered on secure verification, fast inference, and reusable biometric infrastructure.",
    focus: "Secure AI biometrics",
    placeholder: "System Flow",
    tech: ["Next.js", "FastAPI", "MediaPipe", "ArcFace", "ONNX Runtime", "AWS"],
    highlights: [
      "SaaS-oriented biometric identity flow with secure enrollment and recognition pipelines.",
      "Leveraged ONNX Runtime for optimized inference and MediaPipe for real-time liveness detection against photo/video-based attacks.",
      "Auth Gateway coordinates enrollment, verification, and Vector Store lookups for SaaS-style identity workflows.",
    ],
    githubHref:
      "https://github.com/search?q=ai+face+authentication&type=repositories",
    demoHref: "https://example.com/?demo=ai-face-authentication",
    preview: "architecture",
    featured: true,
  },
];

const certifications = [
  {
    eyebrow: "NPTEL",
    title: "Java Programming",
    badge: "Silver Medal",
    detail:
      "Recognized for strong performance in structured Java coursework and disciplined problem solving.",
  },
];
*/

// Replace these repository, live-demo, and profile URLs with your real project links before publishing.
const projects = [
  {
    slug: "ai-face-authentication",
    eyebrow: "Project 1",
    title: "AI Face Authentication",
    description:
      "The lead system in the showroom: biometric verification designed with production-minded inference, deployable services, and a recruiter-friendly demo narrative.",
    focus: "FastAPI, ArcFace, MediaPipe, Docker",
    impact: "93% Accurate",
    metricLine: "93% Accuracy | 120ms Latency Reduction",
    placeholder: "Background Video Placeholder",
    tech: ["FastAPI", "ArcFace", "MediaPipe", "Docker"],
    highlights: [
      "Built for secure face-based verification with liveness checks and vector matching.",
      "FastAPI service boundaries and Docker packaging make the stack portable and demo-ready.",
      "Reserved media slot for a 10-second biometric scan clip that ends in a confident 'Verified' state.",
    ],
    githubHref:
      "https://github.com/NNarendra1787/Face-Reorganization-System.git",
    demoHref: "https://example.com/?project=ai-face-authentication",
    preview: "biometric-video",
    featured: true,
    metricTiles: [
      {
        value: 93,
        suffix: "%",
        decimals: 0,
        label: "Accuracy",
      },
      {
        value: 120,
        suffix: "ms",
        decimals: 0,
        label: "Latency Reduction",
      },
    ],
  },
  {
    slug: "faceattendance-system",
    eyebrow: "Project 2",
    title: "FaceAttendance System",
    description:
      "A real-time attendance product for organizations, focused on automated logging, operator visibility, and fast identity event capture.",
    focus: "Real-time automated logging",
    impact: "Real-time",
    metricLine: "Automated Presence Logging",
    placeholder: "Interactive Dashboard Screenshot",
    tech: ["Laravel", "Computer Vision", "Flask"],
    highlights: [
      "Automates timestamped attendance capture with a live operational dashboard.",
      "Designed for schools and organizations that need immediate status visibility and clean daily logs.",
    ],
    githubHref:
      "https://github.com/search?q=faceattendance+system&type=repositories",
    demoHref: "https://example.com/?project=faceattendance-system",
    preview: "attendance-dashboard",
  },
  {
    slug: "saas-biometric-widget",
    eyebrow: "Project 3",
    title: "SaaS Biometric Widget",
    description:
      "A plug-and-play authentication surface that can be embedded into third-party products through lightweight API integration.",
    focus: "Plug-and-play third-party authentication",
    impact: "Plug-and-play",
    metricLine: "Third-party Integration Ready",
    placeholder: "GIF Placeholder",
    // tech: ["Next.js", "API Integration"],
    tech: [
      "Laravel Framework",
      "JavaScript Widget Runtime",
      "REST API Integration",
      "MySQL Database",
      "Docker",
      "Docker Compose",
      "NGINX Reverse Proxy",
      "AWS EC2 Infrastructure",
      "Multi-Tenant SaaS Architecture",
      "Face Authentication API Integration",
    ],
    highlights: [
      "Built to drop into client products without forcing a full redesign of the host application.",
      "Centers on clean success-state UX, event callbacks, and external system compatibility.",
    ],
    githubHref:
      "https://github.com/search?q=saas+biometric+widget&type=repositories",
    demoHref: "https://example.com/?project=saas-biometric-widget",
    preview: "success-gif",
  },
  {
    slug: "mern-book-store",
    eyebrow: "Project 4",
    title: "MERN Book Store",
    description:
      "A full CRUD commerce-style application that demonstrates complex client state management without sacrificing clarity or speed.",
    focus: "Complex state orchestration and full CRUD logic",
    impact: "Full CRUD",
    metricLine: "Redux State Orchestration",
    placeholder: "Scrolling Web UI Video",
    tech: ["MongoDB", "Express", "React", "Redux"],
    highlights: [
      "Combines product browsing, authentication, cart workflows, and state-heavy interactions.",
      "Highlights predictable Redux orchestration across a complete full-stack storefront flow.",
    ],
    githubHref: "https://github.com/NNarendra1787/BookStoreClient.git",
    demoHref: "https://book-store-client-ten.vercel.app/",
    preview: "scrolling-ui",
  },
  {
    slug: "prepbytes-learning-clone",
    eyebrow: "Project 5",
    title: "PrepBytes Learning Clone",
    description:
      "A high-performance learning interface built to show reusable component architecture and clean frontend organization.",
    focus: "Reusable component architecture and high-performance UI",
    impact: "Reusable UI",
    metricLine: "Component-driven Interface",
    placeholder: "Clean UI Mockup",
    tech: ["React", "Node.js", "CSS3"],
    highlights: [
      "Emphasizes scalable UI composition and reusable learning-page building blocks.",
      "Balances responsiveness, clean content hierarchy, and a smooth visual rhythm.",
    ],
    githubHref:
      "https://github.com/NNarendra1787/Prepbytes-Demo.git",
    demoHref: "https://prepbytes-demo.vercel.app/",
    preview: "clean-mockup",
  },
  {
    slug: "hubspot-enterprise-integration",
    eyebrow: "Project 6",
    title: "HubSpot Enterprise Integration",
    description:
      "An automation-focused integration project engineered to streamline lead generation, CRM flow movement, and operational follow-up.",
    focus: "Engineering automated lead-gen pipelines",
    impact: "Automated",
    metricLine: "CRM Workflow Automation",
    placeholder: "Data Flow Diagram",
    tech: ["HubSpot API", "CRM Workflows", "Automation"],
    highlights: [
      "Transforms lead intake into structured CRM movement with less manual intervention.",
      "Positions workflow automation as an engineering problem, not just an admin task.",
    ],
    githubHref:
      "https://github.com/NNarendra1787/Hub-Spot-F.git",
    demoHref: "https://hub-spot-f.vercel.app/",
    preview: "data-flow",
  },
  {
    slug: "siren-interactive-platform",
    eyebrow: "Project 7",
    title: "Siren Interactive Platform",
    description:
      "A responsive experience layer built around real-time event handling, UI speed, and interface clarity under interaction-heavy conditions.",
    focus: "Real-time event handling and high responsiveness",
    impact: "High Responsiveness",
    metricLine: "Event-driven Frontend",
    placeholder: "Modern Web Layout",
    tech: ["Event-driven Frontend", "Optimized UI"],
    highlights: [
      "Prioritizes instantaneous interaction feedback and resilient UI event handling.",
      "Framed to feel like a product system, not a flat portfolio mockup.",
    ],
    githubHref:
      "https://github.com/NNarendra1787/React-Project",
    demoHref: "https://neon-stardust-e7315d.netlify.app/",
    preview: "modern-layout",
  },
];

const projectMedia = {
  "ai-face-authentication": {
    video: "/ProjectIMG/Faceapi/Faceapi.mp4",
  },
  "faceattendance-system": {
    images: [
      "/ProjectIMG/Attendance/att1.png",
      "/ProjectIMG/Attendance/att2.png",
      "/ProjectIMG/Attendance/att3.png",
    ],
  },
  "saas-biometric-widget": {
    video: "/ProjectIMG/Widget/FaceWidget.mp4",
  },
  "mern-book-store": {
    images: [
      "/ProjectIMG/Bookstore/book1.png",
      "/ProjectIMG/Bookstore/book2.png",
      "/ProjectIMG/Bookstore/book3.png",
      "/ProjectIMG/Bookstore/book4.png",
    ],
  },
  "prepbytes-learning-clone": {
    images: [
      "/ProjectIMG/Prepbytes/prep1.png",
      "/ProjectIMG/Prepbytes/prep2.png",
      "/ProjectIMG/Prepbytes/prep3.png",
      "/ProjectIMG/Prepbytes/prep4.png",
    ],
  },
  "hubspot-enterprise-integration": {
    images: ["/ProjectIMG/Hubspot/hub1.png"],
  },
  "siren-interactive-platform": {
    images: [
      "/ProjectIMG/Siren/siren1.png",
      "/ProjectIMG/Siren/siren2.png",
      "/ProjectIMG/Siren/siren3.png",
      "/ProjectIMG/Siren/siren4.png",
      "/ProjectIMG/Siren/siren5.png",
    ],
  },
};

const recognitions = [
  {
    eyebrow: "BCA",
    title: "College Topper",
    badge: "1st Rank",
    detail:
      "Graduated with first-rank standing, reinforcing consistent execution and academic discipline.",
  },
  {
    eyebrow: "MCA",
    title: "8.59 CGPA",
    badge: "Postgraduate",
    detail:
      "Current postgraduate performance that strengthens the technical story with measured academic rigor.",
  },
  {
    eyebrow: "NPTEL",
    title: "Java Silver Medal",
    badge: "Award",
    detail:
      "Recognized for strong Java performance, supporting the broader systems-and-engineering narrative.",
  },
];

const capabilityTracks = [
  {
    title: "AI Vision Systems",
    detail:
      "Biometric pipelines, face embeddings, and low-latency recognition flows.",
  },
  {
    title: "Full-Stack Delivery",
    detail:
      "MERN and Next.js applications with responsive UX and reliable service layers.",
  },
  {
    title: "Platform Mindset",
    detail:
      "Dockerized environments, Linux-first tooling, and measured performance tuning.",
  },
];

/*
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/yourusername",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yourusername/",
    icon: LinkedInIcon,
  },
];
*/

// Replace these functional placeholders with your actual GitHub and LinkedIn profile URLs.
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: LinkedInIcon,
  },
];

function getRevealProps(delay, shouldReduceMotion) {
  if (shouldReduceMotion) {
    return {
      initial: false,
      whileInView: { opacity: 1, y: 0 },
      transition: { duration: 0 },
      viewport: { once: true, amount: 0.2 },
    };
  }

  return {
    initial: false,
    whileInView: { opacity: 1, y: 0 },
    transition: {
      duration: 0.65,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
    viewport: { once: true, amount: 0.2 },
  };
}

function SectionIntro({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="section-eyebrow">{eyebrow}</p>
      <div className="space-y-3">
        <h2
          className="font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}

function formatMetricValue(value, decimals) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function MetricCounter({ value, suffix, decimals }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const [displayValue, setDisplayValue] = useState(() =>
    formatMetricValue(value, decimals),
  );

  useEffect(() => {
    if (!isInView) {
      return undefined;
    }

    if (shouldReduceMotion) {
      return undefined;
    }

    const controls = animate(0, value, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplayValue(formatMetricValue(latest, decimals));
      },
    });

    return () => controls.stop();
  }, [decimals, isInView, shouldReduceMotion, value]);

  const resolvedValue =
    shouldReduceMotion && isInView
      ? formatMetricValue(value, decimals)
      : displayValue;

  return (
    <span ref={ref}>
      {resolvedValue}
      {suffix}
    </span>
  );
}

function RealProjectImage({ src, alt, className = "" }) {
  return (
    // Plain img keeps these screenshots inside the existing animated mockup layout.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-contain ${className}`}
    />
  );
}

// OLD Code:
// function RealProjectVideo({ src, label, className = "" }) {
//   return (
//     <video
//       // className={`h-full w-full object-fill ${className}`}
//       className={`h-full w-full object-contain ${className}`}
//       autoPlay
//       loop
//       muted
//       playsInline
//       preload="metadata"
//       aria-label={label}
//     >
//       <source src={src} type="video/mp4" />
//       Your browser does not support the video tag.
//     </video>
//   );
// }
function RealProjectVideo({ src, label, className = "" }) {
  return (
    <div className="relative flex items-center justify-center w-full h-full  overflow-hidden rounded-[1.2rem] bg-black/40">
      <video
        // className={`h-full w-full object-fill ${className}`}
        className={`h-full w-full object-contain ${className}`}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="architecture-shell">
      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.26em] text-slate-400">
        <span>System Architecture</span>
        <span>SVG Flow</span>
      </div>

      {/*
      Previous div-based placeholder flow retained for reference before replacing it with the SVG diagram.
      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <DiagramNode>Client App</DiagramNode>
          <DiagramNode>Admin Console</DiagramNode>
        </div>
      </div>
      */}

      <div className="surface-grid mt-6 overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-3 sm:p-4">
        <svg
          viewBox="0 0 900 300"
          className="h-auto w-full"
          role="img"
          aria-labelledby="architecture-title architecture-description"
        >
          <title id="architecture-title">
            AI face authentication system flow
          </title>
          <desc id="architecture-description">
            Client App flows into Auth Gateway, then into MediaPipe and ArcFace
            inference, and finally into the Vector Store.
          </desc>

          <defs>
            <linearGradient id="flow-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="flow-node" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d1627" />
              <stop offset="100%" stopColor="#09101d" />
            </linearGradient>
            <pattern
              id="flow-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            </pattern>
            <marker
              id="flow-arrow"
              markerWidth="14"
              markerHeight="14"
              refX="10"
              refY="7"
              orient="auto"
            >
              <path d="M 0 0 L 12 7 L 0 14 z" fill="#7dd3fc" />
            </marker>
          </defs>

          <rect
            x="0"
            y="0"
            width="900"
            height="300"
            fill="url(#flow-grid)"
            opacity="0.4"
          />

          <line
            x1="200"
            y1="140"
            x2="240"
            y2="140"
            stroke="url(#flow-line)"
            strokeWidth="6"
            strokeLinecap="round"
            markerEnd="url(#flow-arrow)"
          />
          <line
            x1="410"
            y1="140"
            x2="450"
            y2="140"
            stroke="url(#flow-line)"
            strokeWidth="6"
            strokeLinecap="round"
            markerEnd="url(#flow-arrow)"
          />
          <line
            x1="670"
            y1="140"
            x2="710"
            y2="140"
            stroke="url(#flow-line)"
            strokeWidth="6"
            strokeLinecap="round"
            markerEnd="url(#flow-arrow)"
          />

          <g>
            <rect
              x="30"
              y="90"
              width="170"
              height="100"
              rx="28"
              fill="url(#flow-node)"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="115"
              y="130"
              fill="#f8fafc"
              textAnchor="middle"
              fontSize="22"
              fontWeight="600"
              fontFamily="Montserrat, Inter, Arial, sans-serif"
            >
              Client App
            </text>
            <text
              x="115"
              y="160"
              fill="#94a3b8"
              textAnchor="middle"
              fontSize="14"
              fontFamily="Inter, Arial, sans-serif"
            >
              Web and mobile entry point
            </text>
          </g>

          <g>
            <rect
              x="240"
              y="90"
              width="170"
              height="100"
              rx="28"
              fill="url(#flow-node)"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="325"
              y="130"
              fill="#f8fafc"
              textAnchor="middle"
              fontSize="22"
              fontWeight="600"
              fontFamily="Montserrat, Inter, Arial, sans-serif"
            >
              Auth Gateway
            </text>
            <text
              x="325"
              y="160"
              fill="#94a3b8"
              textAnchor="middle"
              fontSize="14"
              fontFamily="Inter, Arial, sans-serif"
            >
              Secure API orchestration
            </text>
          </g>

          <g>
            <rect
              x="450"
              y="78"
              width="220"
              height="124"
              rx="32"
              fill="url(#flow-node)"
              stroke="rgba(103,232,249,0.22)"
            />
            <text
              x="560"
              y="120"
              fill="#f8fafc"
              textAnchor="middle"
              fontSize="22"
              fontWeight="600"
              fontFamily="Montserrat, Inter, Arial, sans-serif"
            >
              MediaPipe + ArcFace
            </text>
            <text
              x="560"
              y="150"
              fill="#94a3b8"
              textAnchor="middle"
              fontSize="14"
              fontFamily="Inter, Arial, sans-serif"
            >
              Liveness detection and embeddings
            </text>
            <rect
              x="498"
              y="165"
              width="124"
              height="26"
              rx="13"
              fill="rgba(103,232,249,0.1)"
              stroke="rgba(103,232,249,0.24)"
            />
            <text
              x="560"
              y="182"
              fill="#dbeafe"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fontFamily="Inter, Arial, sans-serif"
            >
              ONNX Runtime
            </text>
          </g>

          <g>
            <rect
              x="710"
              y="90"
              width="160"
              height="100"
              rx="28"
              fill="url(#flow-node)"
              stroke="rgba(255,255,255,0.12)"
            />
            <text
              x="790"
              y="130"
              fill="#f8fafc"
              textAnchor="middle"
              fontSize="22"
              fontWeight="600"
              fontFamily="Montserrat, Inter, Arial, sans-serif"
            >
              Vector Store
            </text>
            <text
              x="790"
              y="160"
              fill="#94a3b8"
              textAnchor="middle"
              fontSize="14"
              fontFamily="Inter, Arial, sans-serif"
            >
              Face signature retrieval
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/*
function PlaceholderPreview({ placeholder, preview }) {
  Previous project placeholders handled simpler api, dashboard, ui, and storefront variants.
}

function ProjectPreview({ project }) {
  if (project.preview === "architecture") {
    return <ArchitectureDiagram />;
  }
}
*/

function LeadBiometricPreview({ project }) {
  const media = projectMedia[project.slug];

  return (
    <div className="space-y-4">
      <div className="relative overflow-visible rounded-[1.65rem] border border-cyan-400/[0.15] bg-[radial-gradient(circle_at_center,rgba(76,215,255,0.16),rgba(3,8,17,0.88)_52%)] p-4 sm:p-5">
        {!media?.video && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,transparent,rgba(7,10,18,0.18),transparent)] biometric-scan-line" />
        )}
        {/* <div className="pointer-events-none absolute -left-8 top-8 h-32 w-32 rounded-full bg-cyan-400/12 blur-3xl" /> */}
        <div className="pointer-events-none absolute -left-8 top-8 h-28 sm:h-32 w-32 rounded-full bg-cyan-400/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.24em] text-slate-400">
            <span>{project.placeholder}</span>
            <span>Looping Demo Slot</span>
          </div>

          <div className="mt-5 rounded-[1.4rem] border border-white/[0.08] bg-black/30 p-4 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-100">
                Biometric Scan
              </span>
              <span className="rounded-full border border-emerald-300/[0.18] bg-emerald-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-emerald-100">
                Verified
              </span>
            </div>

            {/* <div className="relative mt-6 flex min-h-[16rem] items-center justify-center overflow-hidden rounded-[1.3rem] border border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(95,227,255,0.18),rgba(10,14,23,0.96)_54%)]"> */}
            {/* <div className="relative mt-6 flex h-[27rem] items-center justify-center overflow-hidden rounded-[1.3rem] border border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(95,227,255,0.18),rgba(10,14,23,0.96)_54%)]"> */}
            <div className="relative mt-6 flex h-[19rem]
            sm:h-[22rem] lg:h-[27rem] items-center justify-center overflow-hidden rounded-[1.3rem] border border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(95,227,255,0.18),rgba(10,14,23,0.96)_54%)]">
              {media?.video ? (
                <RealProjectVideo
                  src={media.video}
                  label={`${project.title} demo video`}
                  // className="absolute inset-0 bg-black"
                  className="rounded-[1rem]"
                />
              ) : (
                <>
                  <div className="absolute inset-0 biometric-grid opacity-45" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(3,8,17,0.62)_76%)]" />
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-cyan-300/35 bg-cyan-300/6">
                    <div className="absolute inset-3 rounded-full border border-cyan-300/[0.25]" />
                    <div className="absolute inset-7 rounded-full border border-cyan-300/[0.18]" />
                    <div className="absolute inset-0 biometric-ring-pulse rounded-full border border-cyan-300/28" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-200/45 bg-cyan-300/12">
                      <div className="h-8 w-8 rounded-full bg-cyan-200 shadow-[0_0_32px_rgba(103,232,249,0.9)]" />
                    </div>
                  </div>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              Real demo media is shown directly so verification details stay
              readable.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {project.metricTiles?.map((item) => (
          <div
            key={item.label}
            className="project-metric-shell rounded-[1.35rem] border border-cyan-400/[0.15] bg-cyan-400/[0.06] p-4"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-100/[0.80]">
              {item.label}
            </p>
            <p className="mt-3 font-display text-4xl font-semibold tracking-[-0.05em] text-white metric-value-glow">
              <MetricCounter
                value={item.value}
                suffix={item.suffix}
                decimals={item.decimals}
              />
            </p>
          </div>
        ))}
      </div>

      <ArchitectureDiagram />
    </div>
  );
}

function PlaceholderPreview({ placeholder, preview, project }) {
  const media = projectMedia[project.slug] || {};

  return (
    <div className="surface-grid overflow-visible rounded-[1.5rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-4">
      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.24em] text-slate-400">
        <span>{placeholder}</span>
        <span>Premium Mock</span>
      </div>

      {preview === "attendance-dashboard" && (
        <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(4,8,14,0.62))] p-4">
          <div className="grid gap-3">
            <div className="media-hover-card overflow-hidden rounded-2xl border border-white/[0.08] bg-black/30 p-2">
              {/* <div className="h-32 overflow-hidden rounded-xl sm:h-36">
                <RealProjectImage
                  src={media.images?.[0]}
                  alt={`${project.title} main dashboard screenshot`}
                />
              </div> */}
              <div className="h-28 overflow-hidden rounded-xl sm:h-32">
                <RealProjectImage
                  src={media.images?.[0]}
                  alt={`${project.title} main dashboard screenshot`}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {media.images?.slice(1, 3).map((src, index) => (
                <div
                  key={src}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3"
                >
                  <div className="media-hover-card h-20 overflow-hidden rounded-xl bg-black/30 sm:h-24">
                    <RealProjectImage
                      src={src}
                      alt={`${project.title} screenshot ${index + 2}`}
                    />
                  </div>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    {index === 0 ? "Ops" : "Logs"}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-white/[0.08] bg-black/[0.25] p-4">
            <div className="space-y-3">
              {[
                "08:42 AM  Entry verified",
                "09:10 AM  Attendance logged",
                "09:18 AM  Alert synced",
              ].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
                >
                  <span>{row}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(134,239,172,0.8)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {preview === "success-gif" && (
        <div className="relative mt-5 flex min-h-[17rem] flex-col items-center justify-center overflow-hidden rounded-[1.35rem] border border-emerald-300/[0.16] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),rgba(8,12,20,0.94)_55%)] p-5 text-center">
          {media.video ? (
            <RealProjectVideo
              src={media.video}
              label={`${project.title} demo video`}
              // className="absolute inset-0 bg-black"
              className="rounded-[1rem]"
            />
          ) : (
            <>
              <div className="success-ring relative flex h-28 w-28 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-300/8">
                <div className="absolute inset-0 rounded-full border border-emerald-300/[0.25] success-ring-pulse" />
                <svg
                  viewBox="0 0 24 24"
                  className="h-12 w-12 text-emerald-200"
                  fill="none"
                >
                  <path
                    d="M5 12.5l4.2 4.2L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="mt-5 text-sm uppercase tracking-[0.22em] text-emerald-100/[0.80]">
                Authentication Successful
              </p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
                Real widget media sits behind the original success-state
                animation.
              </p>
            </>
          )}
        </div>
      )}

      {preview === "scrolling-ui" && (
        <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(5,8,14,0.88))] p-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </div>
          <div className="scroll-showcase mt-4 grid gap-3">
            {(media.images || []).map((src, index) => (
              <div
                key={src}
                className="media-hover-card rounded-2xl border border-white/[0.08] bg-white/[0.04] p-2"
              >
                <div className="h-24 overflow-hidden rounded-xl bg-gradient-to-r from-amber-200/30 via-orange-300/[0.14] to-transparent">
                  <RealProjectImage
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {preview === "clean-mockup" && (
        <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(5,8,14,0.86))] p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {(media.images || []).map((src, index) => (
              <div
                key={src}
                className="media-hover-card rounded-2xl border border-white/[0.08] bg-white/[0.04] p-2"
              >
                <div className="h-28 overflow-hidden rounded-xl bg-gradient-to-br from-cyan-200/[0.18] to-transparent">
                  <RealProjectImage
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                  />
                </div>
                <p className="mt-3 px-1 text-sm font-medium text-white">
                  {["Hero", "Course Card", "Progress", "Content"][index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {preview === "data-flow" && (
        <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(3,8,16,0.9))] p-4">
          <div className="media-hover-card rounded-2xl border border-white/[0.08] bg-white/[0.04] p-2">
            {/* <div className="h-52 overflow-hidden rounded-xl bg-black/20"> */}
            <div className="h-40 sm:h-52 overflow-hidden rounded-xl bg-black/20">
              <RealProjectImage
                src={media.images?.[0]}
                alt={`${project.title} workflow screenshot`}
              />
            </div>
          </div>
        </div>
      )}

      {preview === "modern-layout" && (
        <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(5,8,14,0.9))] p-4">
          <div className="grid gap-3">
            <div className="media-hover-card rounded-2xl border border-cyan-300/[0.14] bg-cyan-300/[0.06] p-2">
              <div className="h-28 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400/[0.18] via-blue-400/[0.14] to-transparent">
                <RealProjectImage
                  src={media.images?.[0]}
                  alt={`${project.title} featured screenshot`}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(media.images || []).slice(1, 5).map((src, index) => (
                <div
                  key={src}
                  className="media-hover-card rounded-2xl border border-white/[0.08] bg-white/[0.04] p-2"
                >
                  <div className="h-20 overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.08] to-transparent">
                    <RealProjectImage
                      src={src}
                      alt={`${project.title} screenshot ${index + 2}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectPreview({ project }) {
  if (project.preview === "biometric-video") {
    return <LeadBiometricPreview project={project} />;
  }

  return (
    <PlaceholderPreview
      placeholder={project.placeholder}
      preview={project.preview}
      project={project}
    />
  );
}

function ProjectActions({ githubHref, demoHref }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={githubHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/20 hover:bg-white/[0.08]"
      >
        GitHub
      </a>
      <a
        href={demoHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-400/[0.25] bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-400/[0.16]"
      >
        Live Demo
      </a>
    </div>
  );
}

function ProjectCard({ project, index, shouldReduceMotion }) {
  if (project.featured) {
    return (
      <motion.article
        className="glass-panel showroom-card rounded-[2rem] p-6 lg:col-span-2 sm:p-8"
        {...getRevealProps(index * 0.06 + 0.12, shouldReduceMotion)}
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      >
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="section-eyebrow">{project.eyebrow}</p>
              <span className="impact-badge">{project.impact}</span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-100">
                Lead Project
              </span>
              <span className="text-sm text-slate-400">{project.focus}</span>
            </div>

            {/*
            <div className="flex flex-wrap items-center gap-3">
              <p className="section-eyebrow">{project.eyebrow}</p>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-100">
                {project.focus}
              </span>
            </div>
            */}

            <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {project.description}
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.22em] text-cyan-100/[0.80]">
              {project.metricLine}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.tech.map((tech) => (
                <span key={tech} className="hero-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/[0.08] bg-black/20 px-4 py-4 text-sm leading-7 text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ProjectActions
                githubHref={project.githubHref}
                demoHref={project.demoHref}
              />
            </div>
          </div>

          <ProjectPreview project={project} />
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className="glass-panel showroom-card rounded-[2rem] p-6 sm:p-8"
      {...getRevealProps(index * 0.06 + 0.12, shouldReduceMotion)}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <ProjectPreview project={project} />

      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="section-eyebrow">{project.eyebrow}</p>
          <span className="impact-badge">{project.impact}</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            {project.focus}
          </span>
        </div>

        {/*
        <div className="flex flex-wrap items-center gap-3">
          <p className="section-eyebrow">{project.eyebrow}</p>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            {project.focus}
          </span>
        </div>
        */}

        <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-7 text-slate-300">
          {project.description}
        </p>
        <p className="mt-4 text-sm uppercase tracking-[0.22em] text-cyan-100/[0.80]">
          {project.metricLine}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.tech.map((tech) => (
            <span key={tech} className="hero-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {project.highlights.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/[0.08] bg-black/20 px-4 py-3 text-sm leading-7 text-slate-300"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-7">
          <ProjectActions
            githubHref={project.githubHref}
            demoHref={project.demoHref}
          />
        </div>
      </div>
    </motion.article>
  );
}

function GitHubIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.52v-1.82c-2.94.64-3.56-1.24-3.56-1.24-.48-1.2-1.16-1.52-1.16-1.52-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.07.87.1-.67.37-1.14.67-1.4-2.35-.27-4.82-1.17-4.82-5.23 0-1.16.41-2.1 1.08-2.84-.1-.27-.47-1.36.11-2.84 0 0 .88-.28 2.9 1.08a10.1 10.1 0 0 1 5.28 0c2.01-1.36 2.89-1.08 2.89-1.08.58 1.48.22 2.57.11 2.84.67.74 1.08 1.68 1.08 2.84 0 4.07-2.48 4.95-4.84 5.21.38.33.72.96.72 1.94v2.88c0 .29.19.62.73.52A10.5 10.5 0 0 0 12 1.5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 8.5H2.26V21h3.24V8.5Zm.21-3.86c0-1.03-.78-1.86-1.83-1.86S2.05 3.6 2.05 4.64c0 1.03.78 1.86 1.83 1.86S5.71 5.67 5.71 4.64ZM21.95 21h-3.23v-6.08c0-1.45-.03-3.32-2.02-3.32-2.03 0-2.34 1.58-2.34 3.21V21H11.1V8.5h3.1v1.71h.04c.43-.82 1.49-1.68 3.07-1.68 3.29 0 3.89 2.16 3.89 4.97V21Z" />
    </svg>
  );
}

function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasChoice = document.cookie
      .split("; ")
      .some((cookie) => cookie.startsWith("portfolio_cookie_consent="));

    const timer = window.setTimeout(() => {
      setIsVisible(!hasChoice);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function saveCookieChoice(choice) {
    const oneYear = 60 * 60 * 24 * 365;

    document.cookie = `portfolio_cookie_consent=${choice}; path=/; max-age=${oneYear}; SameSite=Lax`;
    setIsVisible(false);
  }

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      className="cookie-consent"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      role="dialog"
      aria-label="Cookie consent"
    >
      <div>
        <p className="text-sm font-semibold text-white">Cookie preferences</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">
          This portfolio uses a small cookie to remember your preference and
          keep the browsing experience smooth.
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          className="cookie-button cookie-button-secondary"
          onClick={() => saveCookieChoice("declined")}
        >
          Decline
        </button>
        <button
          type="button"
          className="cookie-button cookie-button-primary"
          onClick={() => saveCookieChoice("accepted")}
        >
          Allow Cookies
        </button>
      </div>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top,rgba(92,179,255,0.22),transparent_58%)]" />
      <div className="pointer-events-none absolute right-[-8rem] top-48 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-[-10rem] top-[34rem] h-72 w-72 rounded-full bg-blue-500/10 blur-[140px]" />

      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[rgba(4,7,13,0.72)] backdrop-blur-xl">
        {/* <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"> */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          {/* <a href="#home" className="flex items-center gap-3"> */}
          <a href="#home" className=" hidden sm:flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] font-display text-sm font-semibold tracking-[0.22em] text-white">
              NK
            </span>
            <div>
              <p className="text-sm font-medium text-slate-100">
                Full Stack Developer
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                AI Specialist
              </p>
            </div>
          </a>

          {/*
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#metrics">
              Metrics
            </a>
            <a className="transition hover:text-white" href="#stack">
              Stack
            </a>
            <a className="transition hover:text-white" href="#projects">
              Projects
            </a>
            <a className="transition hover:text-white" href="#education">
              Education
            </a>
          </nav>
          */}

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#metrics">
              Metrics
            </a>
            <a className="transition hover:text-white" href="#stack">
              Stack
            </a>
            <a className="transition hover:text-white" href="#projects">
              Showroom
            </a>
            <a className="transition hover:text-white" href="#awards">
              Awards
            </a>
          </nav>

          {/*
          <a
            href="/resume-placeholder.txt"
            download="resume-placeholder.txt"
            className="button-secondary px-4 py-2 text-sm"
          >
            Download Resume
          </a>
          */}

          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}

            <a
              // href="/resume-placeholder.txt"
              // download="resume-placeholder.txt"
              href="/Narendra_Full-stack-Dev.pdf"
              download="/Narendra_Full-stack-Dev.pdf"
              className="button-secondary px-4 py-2 text-sm"
            >
              Download Resume
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-20 pt-8 lg:px-8">
        <section
          id="home"
          // className="grid min-h-[calc(100svh-7rem)] gap-10 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14"
          className="grid gap-10 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14"
        >
          <motion.div
            className="space-y-8"
            initial={false}
            animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-badge">
              Specialized engineer for performant product systems, AI vision,
              and secure flows
            </div>

            <div className="space-y-6">
              <p className="section-eyebrow">Developer Portfolio</p>
              {/* <h1
                className="font-display text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl"
                style={{ textWrap: "balance" }}
              > */}
              <h1
                className="font-display text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-7xl"
                style={{ textWrap: "balance" }}
              >
                Full Stack Developer{" "}
                <span className="bg-gradient-to-r from-white via-slate-200 to-cyan-300 bg-clip-text text-transparent">
                  & AI Specialist.
                </span>
              </h1>
              <p
                className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
                style={{ textWrap: "balance" }}
              >
                Building high-performance systems from MERN Stack to AI-driven
                Biometrics.
              </p>
              <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                I design full-stack products with a systems mindset: clean
                interfaces, measurable performance, secure backend workflows,
                and production-ready AI vision pipelines.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="#projects"
                className="button-primary"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              >
                View Projects
              </motion.a>
              <motion.a
                // href="/resume-placeholder.txt"
                // download="resume-placeholder.txt"
                href="/Narendra_Full-stack-Dev.pdf"
                download="/Narendra_Full-stack-Dev.pdf"
                className="button-secondary"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              >
                Download Resume
              </motion.a>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                "Secure biometrics",
                "Low-latency APIs",
                "Container-native delivery",
              ].map((item) => (
                <span key={item} className="hero-chip">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.aside
            className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
            {...getRevealProps(0.12, shouldReduceMotion)}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cyan-300/10 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="section-eyebrow">Engineering Snapshot</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                    High-trust execution across product and platform.
                  </h2>
                </div>
                <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-200">
                  Precision
                </span>
              </div>

              <div className="mt-8 space-y-4">
                {capabilityTracks.map((track, index) => (
                  <motion.div
                    key={track.title}
                    className="rounded-2xl border border-white/[0.08] bg-black/20 p-4"
                    {...getRevealProps(index * 0.08 + 0.18, shouldReduceMotion)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">
                          {track.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {track.detail}
                        </p>
                      </div>
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/*
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.08] bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Current Study
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">MCA</p>
                  <p className="mt-1 text-sm text-slate-400">8.59 CGPA</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Academic Honor
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    BCA College Topper
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Recognized for consistent high performance.
                  </p>
                </div>
              </div>
              */}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/[0.18] bg-cyan-400/[0.08] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-100/[0.80]">
                    Current Study
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold text-white">
                    8.59 CGPA
                  </p>
                  <p className="mt-1 text-sm text-slate-300">MCA</p>
                </div>
                <div className="rounded-2xl border border-amber-300/[0.18] bg-amber-300/[0.08] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-amber-100/[0.80]">
                    Academic Honor
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    College Topper (First Rank)
                  </p>
                  <p className="mt-1 text-sm text-slate-300">BCA</p>
                </div>
              </div>
            </div>
          </motion.aside>
        </section>

        <motion.section
          id="metrics"
          className="space-y-8"
          {...getRevealProps(0, shouldReduceMotion)}
        >
          <SectionIntro
            eyebrow="Metrics Dashboard"
            title="Numbers that support an engineering-first narrative."
            description="A focused snapshot of the performance outcomes and system-level impact behind the portfolio."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {metrics.map((metric, index) => (
              <motion.article
                key={metric.label}
                className="metric-card glass-panel rounded-[1.75rem] p-6"
                {...getRevealProps(index * 0.08, shouldReduceMotion)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              >
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500">
                  {metric.label}
                </p>
                {/*
                <p className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-white">
                  {metric.value}
                </p>
                */}
                {/*
                <p className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-white">
                  <MetricCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </p>
                */}
                <p className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-white metric-value-glow">
                  <MetricCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                  {metric.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="stack"
          className="space-y-8"
          {...getRevealProps(0.05, shouldReduceMotion)}
        >
          <SectionIntro
            eyebrow="Technical Stack"
            title="Built across interfaces, services, AI vision, and delivery systems."
            description="Grouped by execution domain to show breadth without losing clarity."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {stackGroups.map((group, index) => (
              <motion.article
                key={group.title}
                className="glass-panel rounded-[1.75rem] p-6"
                {...getRevealProps(index * 0.08, shouldReduceMotion)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {group.title}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Domain
                  </span>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                  {group.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          className="space-y-8"
          {...getRevealProps(0.08, shouldReduceMotion)}
        >
          <SectionIntro
            eyebrow="Project Showroom"
            title="A premium project grid built to read like a product systems dashboard."
            description="Seven projects balance AI specialization, full-stack depth, automation thinking, and interaction performance so the portfolio feels closer to a senior architect showroom than a student gallery."
          />

          {/*
          <div className="grid gap-6 lg:grid-cols-3">
            <motion.article className="glass-panel rounded-[2rem] p-6 lg:col-span-2 sm:p-8">
              Previous featured AI Face Authentication card
            </motion.article>

            <motion.article className="glass-panel rounded-[2rem] p-6 sm:p-8">
              Previous MERN Book Store card
            </motion.article>
          </div>
          */}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </motion.section>

        {/*
        <motion.section id="certifications" className="space-y-8">
          Previous certifications section
        </motion.section>

        <motion.section id="education" className="space-y-8">
          Previous education section
        </motion.section>
        */}

        <motion.section
          id="awards"
          className="space-y-8"
          {...getRevealProps(0.1, shouldReduceMotion)}
        >
          <SectionIntro
            eyebrow="Education & Awards"
            title="The final section keeps the academic story clean, credible, and high-signal."
            description="Placed at the bottom so the portfolio leads with shipped systems first, then closes with the recognitions that reinforce discipline and consistency."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {recognitions.map((item, index) => (
              <motion.article
                key={item.title}
                className="glass-panel showroom-card rounded-[1.75rem] p-6"
                {...getRevealProps(index * 0.08 + 0.12, shouldReduceMotion)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="section-eyebrow">{item.eyebrow}</p>
                  <span className="impact-badge">{item.badge}</span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.04em] text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </main>

      {/* <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            Built with Next.js, Tailwind CSS, Framer Motion, and a systems-first
            design language.
          </p>
          <p>Optimized for desktop and mobile presentation.</p>
        </div>
      </footer> */}

      <footer className="border-t border-white/[0.06] py-8">
        {/* <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-sm text-slate-500 lg:px-8"> */}
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-center text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between px-6 lg:px-8">
          <p>© 2026 Narendra J. Narwade.</p>

          <p>Full Stack Developer • AI Specialist</p>

          <p>Built for high-performance systems.</p>
        </div>
      </footer>

      <CookieConsent />
    </div>
  );
}
