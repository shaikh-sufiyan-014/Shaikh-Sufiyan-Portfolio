import profilePhotoAsset from './assets/profile img.jpg';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📝 PORTFOLIO CONFIGURATION
// Edit this file to update your portfolio content.
// No need to touch any component files!
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Personal Info ───────────────────
export const personalInfo = {
  name: "Sufiyan Shaikh",
  firstName: "Sufiyan",
  lastName: "Shaikh",
  initials: "SS",
  title: "AI & Data Science Student · Web Developer · Lifelong Learner",
  tagline: "Not just learning the future. I'm out here building it.",
  location: "Mumbai, Maharashtra, India",
  phone: "+91 8591013022",
  email: "er.shaikhsufiyan014@gmail.com",
  profilePhoto: profilePhotoAsset,
  resumeLink: "https://drive.google.com/file/d/1FdZyPFKIa5AdUNf_IxJmZwV1o1ohfP8A/view?usp=drive_link", // Replace with actual resume link
};

// ─── Social Links ────────────────────
export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/sufiyan-shaikh-0014s",
  github: "https://github.com/shaikh-sufiyan-014",
  instagram: "https://www.instagram.com/sufiyan_shaikh_014_/",
  email: "mailto:er.shaikhsufiyan014@gmail.com",
};

// ─── Navigation ──────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// ─── About Section ───────────────────
export const aboutData = {
  stats: [
    { emoji: "🎓", text: "2nd Year B.E. Student" },
    { emoji: "💼", text: "Internship Experience" },
    { emoji: "📍", text: "Mumbai, India" },
    { emoji: "🚀", text: "Currently Leveling Up in AI & The Future" },
  ],
  bio: `I'm an AI & Data Science undergrad at Rizvi College of Engineering, Mumbai 
— and honestly, I can't stop following what's happening in AI. It's the 
one space that keeps me curious every single day.

Started with a diploma in AI & ML, got real client 
work at Hertzsoft, and now I'm deep into prompt engineering, Claude AI, 
and building things that actually solve problems — not just look good on a resume.

Outside the screen? I'm either hitting the gym, doing laps in the pool, 
or chasing a football. Discipline off the field = discipline in the code.`,
  hobbies: [
    { emoji: "🏋️", label: "Gym" },
    { emoji: "🏊", label: "Swimming" },
    { emoji: "⚽", label: "Football" },
  ],
};

// ─── Skills Section ──────────────────
export const skillsData = [
  {
    category: "Languages & Web",
    emoji: "💻",
    skills: ["Python", "Java", "HTML",
      "CSS", "JavaScript", "React", "Node.js", "AI & Robotics"],
  },
  {
    category: "AI & Data",
    emoji: "🤖",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Prompt Engineering",
      "Claude AI",
      "Gen AI Tools",
      "LLM's",
      "AI Agents"
    ],
  },
  {
    category: "Design & Marketing",
    emoji: "🎨",
    skills: [
      "Graphic Design",
      "Social Media Management",
      "Facebook Ads",
      "Content Creation",
      "Canva",
    ],
  },
  {
    category: "Tools & Platforms",
    emoji: "🛠️",
    skills: ["GitHub", "VS Code", "Chatbot Development", "Web Development", "Claude Code", "Antigravity"],
  },
];

// ─── Experience Section ──────────────
export const experienceData = [
  {
    company: "Hertzsoft Technologies Pvt. Ltd.",
    role: "Website Developer Intern",
    duration: "Chapter 1 of Many",
    location: "Mumbai, Maharashtra, India",
    points: [
      "Built and deployed landing pages for real clients",
      "Worked on graphic design and post creation for Paarvedan Foundation (paarvedanfoundation.org)",
      "Developed chatbot integrations",
      "Applied Python, Java, HTML, CSS, JS in real projects",
      "Gained insight into professional dev workflows",
    ],
  },
];

// ─── Projects Section ────────────────
export const projectsData = [
  {
    title: "E-Commerce Website",
    description:
      "Built a full e-commerce site from scratch product listings, cart logic, 24/7 AI chatbot for customer support, and a clean UI with zero frameworks. Pure HTML, CSS, JS. The kind of project that teaches you more than any course ever could.",

    tags: ["HTML", "CSS", "JavaScript", "GitHub"],
    links: [
      {
        label: "GitHub ↗",
        url: "https://github.com/shaikh-sufiyan-014",
      },
    ],
    comingSoon: false,
  },
  {
    title: "Paarvedan Foundation — Social Media Design",
    description:
      "Got to design carousel posts for Paarvedan Foundation during my internship — an NGO doing meaningful work. It taught me a lot about designing for a real client: sticking to their brand, working around feedback, and making sure the content actually lands with people.",

    tags: ["Canva", "Graphic Design", "Internship"],
    links: [
      {
        label: "Work SS ↗",
        url: "https://drive.google.com/file/d/1AOPs4O1Q0tGXKnExr83TCvvawREUcPxC/view?usp=drive_link",
      },
    ],
    comingSoon: false,
  },
  {
    title: "Smart Farm Management (Coming Soon)",
    description:
      "A full-stack livestock management platform built to digitize goat tracking, medicine inventory, health records, and customer-facing farm operations. For IRA GOAT FARM",
    tags: ["Antigravity", "Node.js", "MongoDB", "Full Stack"],
    links: [
      {
        label: "In Progress...",
        url: "#",
      },
    ],
    comingSoon: true,
  },
];

// ─── Education Section ───────────────
export const educationData = [
  {
    institution: "Rizvi College of Engineering",
    degree: "B.E. in Artificial Intelligence & Data Science",
    duration: "August 2025 – June 2029",
    emoji: "🎓",
    current: true,
  },
  {
    institution: "M.H. Saboo Siddik College of Engineering",
    degree: "Diploma in AI & Machine Learning",
    duration: "August 2022 – April 2025",
    emoji: "🎓",
    current: false,
  },
  {
    institution: "Shree Siddhivinayak English High School",
    degree: "SSC (10th Grade)",
    duration: "March 2022",
    emoji: "🏫",
    current: false,
  },
];

// ─── Contact Section ─────────────────
export const contactData = {
  heading: "Let's Connect",
  subtext:
    "Whether it's a project, an opportunity, or just a vibe — I'm always down to chat.",
  formAction: `mailto:er.shaikhsufiyan014@gmail.com`,
};

// ─── Footer ──────────────────────────
export const footerData = {
  credit: "Designed & Built by Sufiyan Shaikh ⚡",
  copyright: "© 2026 · Mumbai, India",
};
