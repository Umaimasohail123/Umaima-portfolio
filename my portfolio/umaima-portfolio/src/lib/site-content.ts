// All text shown on the portfolio lives here. Edit this file to update the site.

export const profile = {
  name: "Umaima Sohail",
  initials: "US",
  program: "BS Cyber Security",
  status: "First Semester",
  university: "Air University",
  year: "2026",
  intro:
    "I am Umaima Sohail, a first-semester BS Cyber Security student at Air University, beginning my degree in 2026. My student projects explore threat detection, digital asset protection, and network log analysis as I build my cybersecurity foundation.",
  bio: [
    "I began my BS Cyber Security degree at Air University in 2026 and am currently in my first semester. This portfolio brings together my academic background and student projects.",
    "My projects cover password and phishing analysis, role-based document access, and network security monitoring. They provide a practical focus for my developing cybersecurity knowledge.",
  ],
  interests: ["Phishing Detection", "Network Security", "Digital Forensics"],
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export const education = [
  {
    title: "BS Cyber Security",
    place: "Air University",
    detail: "First Semester",
    year: "2026",
  },
  {
    title: "HSSC",
    place: "FBISE",
    detail: "1026 out of 1100 marks",
    year: "2026",
  },
  {
    title: "Matric",
    place: "FBISE",
    detail: "1013 out of 1100 marks",
    year: "2024",
  },
];

// Learning goals, not mastered skills.
export const learning = [
  {
    group: "Foundations",
    items: ["Networking fundamentals", "Linux command line", "Operating system basics"],
  },
  {
    group: "Security topics",
    items: ["Cryptography basics"],
  },
  {
    group: "Languages",
    items: ["C++", "HTML and CSS", "JavaScript"],
  },
  {
    group: "Tools",
    items: ["Wireshark", "Nmap", "Git and GitHub"],
  },
];

type PortfolioProject = {
  title: string;
  description: string;
  tools: string[];
  link: string | null;
  features?: string[];
  tags?: string[];
};

export const projects: PortfolioProject[] = [
  {
    title: "TriCheck – Cybersecurity Threat Detection Platform",
    description:
      "An all-in-one platform that evaluates passwords, emails, URLs, and SMS messages to flag weaknesses, phishing indicators, and potential scams.",
    features: [
      "Password strength analysis, improvement suggestions, and strong password generation",
      "Pasted email and .eml analysis with header, SPF, DKIM, and DMARC checks",
      "URL, domain, subdomain, and suspicious redirect analysis",
      "SMS scam detection, phone reputation checks where data is available, and suspicious link identification",
    ],
    tags: ["Threat Detection", "Phishing Analysis", "Password Security", "SMS Fraud"],
    tools: ["HTML", "JavaScript", "CSS"],
    link: null,
  },
  {
    title: "Vaultify – Digital Asset Protection System",
    description:
      "A digital wallet that protects organizational assets and confidential documents through role-based access control, document management, and access monitoring.",
    features: [
      "Admin, Employee, and Normal User roles with assigned document access",
      "Administrator controls for users and permissions",
      "Document management and access monitoring to guard against unauthorized access",
    ],
    tags: ["RBAC", "Digital Asset Protection", "Document Security", "Access Monitoring"],
    tools: ["C++", "GUI based"],
    link: null,
  },
  {
    title: "Shadow Trace – Network Log Analysis & Threat Detection",
    description:
      "A network monitoring platform that analyzes uploaded logs for unusual activity and potential threats, producing security reports with risk assessments and detected events.",
    features: [
      "Detection of repeated failed logins, suspicious IPs, unusual connections, and potentially unauthorized access",
      "Detailed security reports with risk assessments and detected events",
      "Admin, Normal User, and Analyzer accounts; Analyzers upload logs and investigate, while Admins manage operations",
    ],
    tags: ["Network Security", "Log Analysis", "Threat Detection", "Risk Assessment"],
    tools: ["Python", "HTML", "JavaScript", "CSS"],
    link: null,
  },
];

export const sampleLabel = "Sample / Not an official certificate";

export const certifications = [
  { title: "Graphic Designing", description: "Sample card for a graphic designing course." },
  { title: "Content Writing", description: "Sample card for a content writing course." },
  { title: "Robotics", description: "Sample card for a robotics activity." },
];

// Only approved public contact links belong here. Do not add private contact details.
export const contact = {
  linkedin: {
    label: "linkedin.com/in/umaima-sohail-3a956a446",
    url: "https://www.linkedin.com/in/umaima-sohail-3a956a446",
  },
  github: { label: "GitHub link to be provided", url: null },
};

// Front-page drop-down: the intro changes with who is visiting.
export const audiences = [
  {
    value: "student",
    label: "A fellow student",
    message: "Welcome, fellow student. Explore my student projects and academic background.",
  },
  {
    value: "teacher",
    label: "A teacher",
    message:
      "Welcome. Here you can review my education and student projects. Learning goals will be added once confirmed.",
  },
  {
    value: "reviewer",
    label: "An internship reviewer",
    message:
      "Thank you for visiting. I am in the first semester of my degree. Explore my education and student projects below.",
  },
];

export const siteText = {
  skip: "Skip to main content",
  visiting: "I am visiting as",
  viewProjects: "View projects",
  contactMe: "Contact me",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  backToTop: "Back to top",
  program: "Program",
  university: "University",
  status: "Status",
  about: {
    eyebrow: "About me",
    title: "A student of",
    accent: "cybersecurity.",
    interests: "Cybersecurity interests",
  },
  education: { eyebrow: "Education", title: "My academic", accent: "background." },
  skills: {
    eyebrow: "Learning goals",
    title: "Building my",
    accent: "foundation.",
    description:
      "My current learning goals span computing foundations, cybersecurity topics, programming languages, and tools. These are areas I am developing, not mastered skills.",
  },
  projects: {
    eyebrow: "Student projects",
    title: "Exploring through",
    accent: "projects.",
    tools: "Tools used",
    features: "Feature highlights",
    tags: "Security focus",
    pending: "Project link to be provided",
    discuss: "Discuss this project",
    view: "View project",
  },
  certifications: {
    eyebrow: "Certifications and achievements",
    title: "Sample certificate",
    accent: "cards.",
    description: "These are sample cards only, not earned qualifications or official credentials.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's",
    accent: "connect.",
    profile: "Profile",
    name: "Name",
    interests: "Interests",
    learning: "Learning goals",
    learningPending: "Learning goals to be provided",
    links: "Public links",
    linkedin: "Connect on LinkedIn",
    privacy: "Private contact details are not displayed.",
  },
  footer: "Student portfolio.",
};
