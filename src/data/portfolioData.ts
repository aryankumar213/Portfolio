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
      id: "shopsphere",
      title: "ShopSphere",
      subtitle: "Scalable Full-Stack E-Commerce Platform",
      period: "Apr 2025 – Jun 2025",
      category: "Full Stack",
      featured: true,
      description:
        "A full-featured, scalable e-commerce application equipped with end-to-end shopping flows, administrative control panels, and high-performance caching.",
      techStack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Redis",
        "Cloudinary",
        "JWT",
        "Tailwind CSS"
      ],
      highlights: [
        "Built a scalable e-commerce platform supporting authentication, product catalog, shopping cart, and secure checkout.",
        "Implemented role-based dashboards for customers and administrators with protected REST APIs.",
        "Developed advanced product filtering, search, sorting, pagination, and category management.",
        "Integrated Cloudinary for optimized image uploads and media storage.",
        "Designed order management, inventory tracking, coupon system, and wishlist functionality.",
        "Improved performance using caching strategies, lazy loading, and optimized MongoDB queries.",
        "Deployed production-ready frontend and backend with secure authentication and responsive UI."
      ],
      metrics: [
        "Role-Based Access Control",
        "Redis Cache Integration",
        "Cloudinary Media CDN"
      ],
      githubUrl: "https://github.com/aryankumar213/shopsphere"
    },
    {
      id: "realtime-chat",
      title: "Real-Time Chat Application",
      subtitle: "Instant Messaging Platform with Presence Tracking",
      period: "Mar 2025 – May 2025",
      category: "Real-Time",
      featured: true,
      description:
        "Modern real-time communication platform powered by WebSockets, featuring live online presence, secure cookie authentication, and persistent media sharing.",
      techStack: [
        "Socket.IO",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Zustand",
        "JWT",
        "Cloudinary"
      ],
      highlights: [
        "Developed a real-time chat application using Socket.IO enabling instant communication.",
        "Implemented JWT authentication with secure HTTP-only cookies and protected RESTful APIs.",
        "Built real-time online/offline presence tracking with synchronized UI updates.",
        "Integrated Cloudinary for secure media uploads and image sharing.",
        "Managed authentication and messaging state using Zustand for optimal client performance.",
        "Added profile management and responsive UI workflows.",
      ],
      metrics: [
        "Sub-100ms WebSocket Delivery",
        "HTTP-only Cookie Auth",
        "Zustand Reactive State"
      ],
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
