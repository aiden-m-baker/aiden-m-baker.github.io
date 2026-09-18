// Portfolio Configuration - Edit this file to customize your website content

export const siteConfig = {
  // Site-wide settings
  siteName: "Lorem ipsum dolor sit amet",
  domain: "aiden-m-baker.github.io",
  
  // Social Links
  social: {
    github: "https://github.com/aiden-m-baker",
    linkedin: "#",
    twitter: "#",
    email: "mailto:your.email@example.com",
  },

  // Theme Settings
  theme: {
    primaryColor: "#0d6efd",        // Bootstrap primary - change for your brand color
    secondaryColor: "#6c757d",      // Bootstrap secondary
    textColorLight: "#212529",
    textColorDark: "#f8f9fa",
    bgColorLight: "#ffffff",
    bgColorDark: "#1a1d20",
  },

  // Smooth scroll duration (ms)
  smoothScrollDuration: 600,
};

// Navigation Links
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

// Hero Section Content
export const heroContent = {
  tagline: "Software Engineer",
  description: `Lorem ipsum dolor sit amet.`,
};

// About Section Content
export const aboutContent = {
  shortBio: `Lorem ipsum dolor sit amet.`,
};

// Projects Data - Edit this array to add/remove projects
export const projects = [
  {
    id: "project-1",
    title: "Project",
    description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
    technologies: ["React", "TypeScript", "Node.js"],
    demoLink: "#",
    repoLink: "#",
    category: "work",
  },
  {
    id: "project-2",
    title: "Another Project",
    description: `Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
    technologies: ["Vue", "Firebase", "CSS Modules"],
    demoLink: "#",
    repoLink: "#",
    category: "work",
  },
  {
    id: "project-3",
    title: "Third Project",
    description: `Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere.
      Omnis voluptas ut molestiae consequatur aut velit et magnam accusantium.`,
    technologies: ["Next.js", "Tailwind", "Prisma"],
    demoLink: "#",
    repoLink: "#",
    category: "work",
  },
];

// Experience Data - Edit this array to add/remove experience entries
export const experience = [
  {
    id: "exp-1",
    role: "Software Engineer",
    company: "Company Name",
    startDate: "Jan 2024",
    endDate: "Present",
    description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
      dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`,
    achievements: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
      "Duis aute irure dolor in reprehenderit.",
    ],
  },
  {
    id: "exp-2",
    role: "Frontend Developer",
    company: "Previous Company",
    startDate: "Mar 2022",
    endDate: "Dec 2023",
    description: `Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.`,
    achievements: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    ],
  },
  {
    id: "exp-3",
    role: "Junior Web Developer",
    company: "Startup Inc",
    startDate: "Jun 2020",
    endDate: "Feb 2022",
    description: `Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere.
      Omnis voluptas ut molestiae consequatur aut velit et magnam accusantium.`,
    achievements: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Duis aute irure dolor in reprehenderit.",
    ],
  },
];

// Contact Section Content
export const contactContent = {
  email: "your.email@example.com", // Replace with your actual email
  phone: "(555) 123-4567",        // Replace with your phone or remove
  location: "San Francisco, CA",  // Replace with your location or remove
};
