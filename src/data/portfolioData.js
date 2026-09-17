export const personalInfo = {
  name: "Rapi",
  role: "Frontend Developer",
  tagline: "Developing responsive websites, mobile interfaces with React Native, and interactive digital experiences.",
  bio: "I am a frontend developer focused on building clean, responsive web applications and mobile interfaces. My work centers on modular component architectures, thoughtful typography, and accessible user interactions.",
  location: "Indonesia",
  email: "raffi.barzally@gmail.com",
  github: "https://github.com/SkyCiell",
  linkedin: "https://linkedin.com/in/rapi-dev",
  socials: [
    { name: "GitHub", url: "https://github.com/SkyCiell", label: "github.com/SkyCiell" },
    { name: "LinkedIn", url: "https://linkedin.com/in/rapi-dev", label: "linkedin.com/in/rapi-dev" },
    { name: "Email", url: "mailto:raffi.barzally@gmail.com", label: "raffi.barzally@gmail.com" },
  ]
};

export const aboutData = {
  summary: "I am a frontend developer who works across web and mobile platforms. I focus on creating interfaces that are straightforward to use, performant, and faithful to design intentions.",
  focusAreas: [
    {
      title: "Frontend Development",
      description: "Building responsive, modern web applications with React, TypeScript, and Tailwind CSS."
    },
    {
      title: "Mobile Development",
      description: "Developing cross-platform mobile interfaces for iOS and Android using React Native and Expo."
    },
    {
      title: "UI/UX & Prototyping",
      description: "Translating wireframes and Figma designs into accessible, interactive components with consistent typography and spacing."
    }
  ],
  approach: [
    {
      heading: "Component Architecture",
      description: "Structuring modular, reusable React components with clean props and predictable state flow."
    },
    {
      heading: "Responsive Design",
      description: "Ensuring interfaces render cleanly and function reliably across mobile, tablet, and desktop screens."
    },
    {
      heading: "Subtle Interaction",
      description: "Applying restrained motion and feedback to clarify state changes rather than distract from content."
    }
  ]
};

export const journeyMilestones = [
  {
    id: "2024-started-coding",
    year: "2024",
    title: "Started Learning to Code",
    description: "Started learning programming and software development during school. This became the beginning of Rapi's interest in coding and building things with technology."
  },
  {
    id: "2025-building-exploring",
    year: "2025",
    title: "Building & Exploring",
    description: "Continued learning through school projects and personal projects. Started focusing more on frontend development, React, UI/UX, and mobile development."
  },
  {
    id: "2026-growing-developer",
    year: "2026",
    title: "Growing as a Developer",
    description: "Currently in Grade 12 at SMK Taruna Bhakti, Software Engineering (RPL). Continuing to develop frontend skills, build projects, and gain practical experience through school and internship work."
  },
  {
    id: "present-still-coding",
    year: "Present",
    title: "Still Coding",
    description: "Still actively learning and building. Coding has become something Rapi genuinely enjoys and wants to keep pursuing beyond school."
  }
];

export const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "CSS3"]
  },
  {
    category: "Mobile",
    skills: ["React Native", "Expo", "Mobile Navigation", "Touch Interactions"]
  },
  {
    category: "UI/UX",
    skills: ["UI Design", "Responsive Layouts", "Prototyping", "Figma", "Design Systems"]
  },
  {
    category: "Tools",
    skills: ["Vite", "Git & GitHub", "REST APIs", "Browser DevTools"]
  }
];

export const projectsData = [
  {
    id: "buildforge",
    title: "BuildForge",
    tagline: "Interactive PC Configuration Engine",
    description: "A modern, interactive PC configuration engine designed for hardware builders and enthusiasts. Features real-time component compatibility cross-referencing, automated TDP wattage calculation, dynamic cost estimation, and visual Chart.js price and weight distribution.",
    image: "/assets/BuildForge-removebg-preview.png",
    technologies: ["React 19", "Tailwind CSS", "Zustand", "Framer Motion", "Chart.js", "Vite"],
    features: [
      "Interactive PC part picker with real-time socket (AM4, LGA1700), RAM, and form-factor compatibility cross-referencing",
      "Combined TDP calculator and PSU wattage recommender for active hardware selections",
      "Dynamic cost estimation with Chart.js visual price and component distribution charts",
      "Comprehensive component catalog with fast brand filtering, socket specifications, and stock status",
      "Personalized builder dashboard powered by Zustand state management and smooth Framer Motion interactions"
    ],
    githubUrl: "https://github.com/SkyCiell/BuildForge"
  },
  {
    id: "musicplayer",
    title: "Music Player",
    tagline: "Web Music Streaming Application",
    description: "A modern web music streaming player crafted with a minimalist, responsive interface centered on fluid user experience. Allows users to search tracks, stream audio seamlessly, manage favorites lists, and enjoy clean, intuitive playback navigation.",
    image: "/assets/MusicPlayer-removebg-preview.png",
    technologies: ["JavaScript", "Tailwind CSS", "Audio API", "Vite"],
    features: [
      "Smooth web audio streaming with real-time playback controls and track timeline scrubber",
      "Instant track search and dynamic library filtering",
      "Personalized favorites playlist management with local persistence",
      "Minimalist, touch-friendly responsive interface tailored for desktop and mobile listening"
    ],
    githubUrl: "https://github.com/SkyCiell/MusicPlayer"
  },
  {
    id: "stagecase",
    title: "StageCase",
    tagline: "Online Event & Ticket Booking Platform",
    description: "An online ticket booking web application crafted for live events, stage performances, and concerts. Provides an intuitive user journey for exploring upcoming shows, selecting ticket tiers, choosing seating categories, and completing seamless reservation flows.",
    image: "/assets/StageCase-removebg-preview.png",
    technologies: ["JavaScript", "Tailwind CSS", "Responsive UI", "REST API"],
    features: [
      "Interactive event catalog with date filtering, venue details, and stage schedules",
      "Tiered ticket category selection with dynamic subtotal calculations (Floor, Balcony, VIP)",
      "Seat layout selector and interactive reservation summary flow",
      "Mobile-friendly checkout experience with instant booking confirmation views"
    ],
    githubUrl: "https://github.com/SkyCiell/StageCase"
  }
];
