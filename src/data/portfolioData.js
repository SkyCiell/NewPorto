export const personalInfo = {
  name: "Rapi",
  role: "Frontend Developer",
  tagline: "Focused on frontend development, building responsive web applications, clean UI implementations, and interactive user experiences.",
  bio: "I am a frontend developer focused on building responsive web applications and interactive user interfaces. My work centers on modular React architecture, thoughtful typography, and accessible browser interactions.",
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
  summary: "I am a frontend developer focused on the web. I turn designs into responsive, performant interfaces that are clear to navigate and faithful to visual intent.",
  focusAreas: [
    {
      title: "Frontend Development",
      description: "Building responsive web applications and component systems with React, JavaScript, TypeScript, and Tailwind CSS."
    },
    {
      title: "Interactive Interfaces",
      description: "Crafting purposeful UI transitions, micro-interactions, and responsive browser experiences focused on clarity and feel."
    },
    {
      title: "UI/UX & Prototyping",
      description: "Translating wireframes and Figma designs into accessible, interactive web components with consistent typography and spacing."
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
    description: "Continued learning through school projects and personal projects, narrowing my focus to frontend development, React, and UI implementation."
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
    id: "ace",
    title: "ACE",
    tagline: "Interactive 3D Playing Card Universe",
    description: "A gothic 3D web experience built with React Three Fiber and GSAP across four playing card realms, pairing scroll-driven camera transitions with interactive puzzles, relics, and a 3D card inspector.",
    image: "/assets/ace-preview.png",
    technologies: ["React", "TypeScript", "Three.js", "React Three Fiber", "GSAP", "Lenis"],
    features: [
      "Five continuous 3D scenes spanning the opening ACE portal and four suit realms: Hearts, Spades, Diamonds, and Clubs",
      "Synchronized Lenis smooth scroll and GSAP ScrollTrigger driving camera travel, fog, and lighting palettes across realms",
      "Interactive card deck modal, 3D card inspector, hidden relics, and realm-specific puzzles leading to a final hand",
      "Responsive viewport profile handling, ambient audio toggle, reduced-motion support, and WebGL fallback guard"
    ],
    liveUrl: "https://ace-alpha-seven.vercel.app/",
    githubUrl: "https://github.com/SkyCiell/Ace"
  },
  {
    id: "astra",
    title: "ASTRA",
    tagline: "3D Digital Astronomical Observatory",
    description: "An interactive 3D astronomical observatory built with React Three Fiber and Three.js for exploring the solar system, real space missions, and NASA open datasets in the browser.",
    image: "/assets/astra-preview.png",
    technologies: ["React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS", "Zustand"],
    features: [
      "Real-time 3D solar system scene with camera choreography, asteroid belt, starfield, and celestial body controls",
      "Dedicated views for space missions, astronomical discoveries, and live observatory feeds",
      "NASA open API integration with local response caching and interactive planet selector rail",
      "Animated intro sequence and assistant drawer built for dark-space readability"
    ],
    liveUrl: "https://astra-vert-gamma.vercel.app/",
    githubUrl: "https://github.com/SkyCiell/Astra"
  },
  {
    id: "atlas-zero",
    title: "ATLAS ZERO",
    tagline: "3D Neural Knowledge Universe & 2D Connectome",
    description: "An interactive knowledge explorer structured like a human brain across seven disciplines, pairing a procedural 3D neural scene with a synchronized 2D D3 connectome, learning paths, and grounded AI study tools.",
    image: "/assets/atlas-zero-preview.png",
    technologies: ["React", "TypeScript", "Three.js", "D3.js", "Tailwind CSS", "Zustand"],
    features: [
      "Procedural 3D brain scene built with Three.js, React Three Fiber, and Drei with orbit presets and WebGL fallback",
      "Synchronized 2D D3 force-directed connectome that shares selected topic and region filters with the 3D view",
      "Seven subject regions covering 20 curated topics and 6 guided learning paths with local study collections",
      "Express backend routing grounded Atlas AI queries with catalog lookup fallback, speech input, and narration"
    ],
    liveUrl: "https://atlas-zero-ten.vercel.app/",
    githubUrl: "https://github.com/SkyCiell/Atlas-Zero"
  },
  {
    id: "noctra",
    title: "Noctra",
    tagline: "Real-Time Digital Atmosphere & Audio Player",
    description: "A real-time atmospheric dashboard built with Next.js combining live weather data, solar and lunar cycles, animated canvas visuals, synchronized lyrics, and ambient audio channels.",
    image: "/assets/noctra-preview.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Canvas API", "Web Audio API"],
    features: [
      "Live weather metrics, hourly forecast, and Open-Meteo integration paired with astronomical calculations",
      "Atmosphere timeline, layered video backgrounds, and procedural canvas effects reacting to time and weather",
      "Integrated music player dock with LRC synchronized lyrics, audio visualizer, and ambient soundboard",
      "World clock modal, saved cities, keyboard shortcuts, and persisted user preferences"
    ],
    liveUrl: "https://noctra-red.vercel.app/",
    githubUrl: "https://github.com/SkyCiell/Noctra"
  }
];
