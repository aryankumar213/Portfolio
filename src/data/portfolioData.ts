export interface Project {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'Full Stack' | 'Real-Time' | 'Frontend' | 'All';
  description: string;
  techStack: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  metrics?: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: 'Advanced' | 'Proficient' | 'Familiar'; icon?: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
  grade: string;
  location: string;
  details?: string[];
}

export const portfolioData = {
  personal: {
    name: "Aryan Kumar",
    title: "Software Engineer & Full-Stack Developer",
    location: "Noida, India",
    phone: "+91-8791968859",
    email: "aryan2134561@gmail.com",
    githubUsername: "aryankumar213",
    githubUrl: "https://github.com/aryankumar213",
    linkedinUrl: "https://www.linkedin.com/in/aryan-kumar--",
    summary:
      "Computer Science and Engineering graduate with a strong foundation in full-stack web development. Proficient in Java, JavaScript, React.js, Next.js, Node.js, Express.js, and SQL/MongoDB, with hands-on experience building scalable web applications. Passionate about writing clean, efficient code, solving complex problems, and continuously learning modern technologies. Seeking an entry-level Software Engineer or Full Stack Developer role to contribute to impactful products and grow as a developer.",
    availableForHire: true,
  },
  education: [
    {
      institution: "Uttaranchal University",
      degree: "B.Tech in Computer Science and Engineering",
      field: "Computer Science",
      period: "2022 – 2026",
      grade: "CGPA: 7.5 / 10",
      location: "Dehradun / Noida, India",
      details: [
        "Core coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering.",
        "Focus on modern scalable web architecture and software engineering practices."
      ]
    }
  ] as Education[],
  projects: [
    {
      id: "kinetic-09",
      title: "KINETIC // 09",
      subtitle: "Limited-Edition Streetwear & Sneaker Drop Platform",
      period: "2026",
      category: "Full Stack",
      featured: true,
      description:
        "A modern full-stack e-commerce platform engineered for high-concurrency sneaker & technical streetwear drops with atomic stock reservations, real-time SSE inventory telemetry, and multi-gateway payments.",
      techStack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Framer Motion",
        "PostgreSQL",
        "Drizzle ORM",
        "Stripe & Razorpay"
      ],
      highlights: [
        "Engineered 10-minute atomic checkout stock reservations in PostgreSQL to prevent overselling during limited drops.",
        "Built real-time inventory telemetry via Server-Sent Events (SSE) pushing live variant availability across open sessions.",
        "Integrated multi-gateway payments (Razorpay + Google Pay UPI & Stripe Checkout) with HMAC-SHA256 / idempotent webhook verification.",
        "Implemented an order state machine (pending -> paid -> packed -> shipped -> delivered) with print-optimized tax invoices.",
        "Built a role-based Admin Console for KPI metrics, live per-size inventory adjustments, and 1-click Demo Buyer/Admin sign-in."
      ],
      metrics: [
        "Atomic Stock Reservations",
        "SSE Live Inventory",
        "Stripe & Razorpay UPI"
      ],
      liveUrl: "https://kinetic-09.vercel.app",
      githubUrl: "https://github.com/aryankumar213/kinetic-09"
    },
    {
      id: "relay-ai",
      title: "Relay AI",
      subtitle: "Real-Time Team Chat & Built-in Engineering Copilot",
      period: "2026",
      category: "Real-Time",
      featured: true,
      description:
        "An AI-native, full-stack real-time team workspace with live channel messaging, threaded replies, typing indicators, and an @RelayAI streaming copilot.",
      techStack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "PostgreSQL",
        "Drizzle ORM",
        "Server-Sent Events",
        "Gemini / OpenAI"
      ],
      highlights: [
        "Built real-time multi-user sync via SSE for live channel messages, nested thread replies, emoji reactions, typing indicators, and online presence.",
        "Integrated @RelayAI streaming copilot supporting Google Gemini and OpenAI with a context-aware built-in streaming fallback.",
        "Added 1-click channel summarization and action-item extraction into a persistent PostgreSQL task checklist.",
        "Implemented smart reply chips, fenced code blocks with 1-click copy, pinned messages, and Cmd+K / Ctrl+K command palette search.",
        "Secured authentication with JWT HTTP-only cookies (jose), bcryptjs, Zod validation, and 1-click demo teammate switching."
      ],
      metrics: [
        "SSE Real-Time Sync",
        "Streaming AI Copilot",
        "PostgreSQL + Drizzle"
      ],
      liveUrl: "https://realtime-chat-app-opal-one.vercel.app",
      githubUrl: "https://github.com/aryankumar213/realtime-chat-app"
    },
    {
      id: "weather-app",
      title: "Weather Application",
      subtitle: "Dynamic Weather Forecasting Dashboard",
      period: "Jan 2025 – Feb 2025",
      category: "Frontend",
      featured: false,
      description:
        "Responsive weather forecasting dashboard fetching live meteorological data with adaptive UI rendering and graceful error fallback states.",
      techStack: [
        "React",
        "OpenWeatherMap API",
        "JavaScript (ES6+)",
        "CSS3",
        "Tailwind CSS"
      ],
      highlights: [
        "Built a weather app using React's component-based structure and custom hooks.",
        "Fetched real-time weather data from APIs and displayed location-specific info.",
        "Designed responsive UI with conditional rendering for various weather conditions and daylight cycles.",
        "Implemented robust error handling for invalid user inputs and network failures."
      ],
      metrics: [
        "Live Weather API",
        "Custom React Hooks",
        "Adaptive UI"
      ],
      githubUrl: "https://github.com/aryankumar213/weather-app"
    }
  ] as Project[],
  skills: [
    {
      category: "Languages",
      skills: [
        { name: "Java", level: "Proficient" },
        { name: "JavaScript (ES6+)", level: "Advanced" },
        { name: "Python", level: "Proficient" },
        { name: "C++", level: "Proficient" }
      ]
    },
    {
      category: "Frontend Development",
      skills: [
        { name: "React.js", level: "Advanced" },
        { name: "Next.js", level: "Proficient" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "HTML5 & CSS3", level: "Advanced" },
        { name: "Bootstrap", level: "Proficient" }
      ]
    },
    {
      category: "Backend & APIs",
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express.js", level: "Advanced" },
        { name: "RESTful APIs", level: "Advanced" },
        { name: "Socket.IO", level: "Proficient" }
      ]
    },
    {
      category: "Databases",
      skills: [
        { name: "MongoDB", level: "Advanced" },
        { name: "PostgreSQL", level: "Proficient" },
        { name: "MySQL", level: "Proficient" },
        { name: "Redis", level: "Proficient" }
      ]
    },
    {
      category: "Developer Tools & Cloud",
      skills: [
        { name: "Git", level: "Advanced" },
        { name: "GitHub", level: "Advanced" },
        { name: "Postman", level: "Advanced" },
        { name: "Vercel", level: "Proficient" },
        { name: "Render", level: "Proficient" },
        { name: "Cloudinary", level: "Proficient" }
      ]
    },
    {
      category: "Libraries & Frameworks",
      skills: [
        { name: "Prisma", level: "Proficient" },
        { name: "Clerk", level: "Proficient" },
        { name: "Zustand", level: "Proficient" },
        { name: "JWT", level: "Advanced" }
      ]
    }
  ] as SkillCategory[],
  certifications: [
    {
      title: "Web Development",
      issuer: "Internshala",
      url: "https://internshala.com"
    },
    {
      title: "Database Design",
      issuer: "Skillsoft",
      url: "https://skillsoft.com"
    },
    {
      title: "Database Fundamentals: Database Concepts",
      issuer: "Skillsoft",
      url: "https://skillsoft.com"
    }
  ] as Certification[]
};
