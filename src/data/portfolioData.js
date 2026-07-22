// ============================================================
// portfolioData.js — Centralized configuration for the portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Kodudhula Hari Tejaswini",
  firstName: "Haritejaswini",
  brandName: "Haritejaswini",
  title: "Learning.Building.Solving",
  location: "India",
  phone: "+91 9347618048",
  emails: {
    primary: "haritejaswini88@gmail.com",
    secondary: "htejaswini32@gmail.com",
  },
  summary:
  " AI & ML student passionate about building innovative solutions and learning emerging technologies.",
  resumeUrl: "https://drive.google.com/file/d/19IV9twhMvyJdNZzJKNZinyMJcbgIgXQd/view?usp=drivesdk",
};

export const socialLinks = {
  github: "https://github.com/haritejaswini88-dev/",
  linkedin: "https://www.linkedin.com/in/kodudhula-hari-tejaswini-reddy-641108382",
  instagram: "https://www.instagram.com/haritejaswini_reddy9490/",
};

export const heroContent = {
  greeting: "Hi, I'm Haritejaswini",
  titleHighlight: "Turning Ideas into Intelligent Solutions",
  subtitle:
    "Curious learner, AI enthusiast, and aspiring software engineer dedicated to building technology that solves real-world challenges.",
  ctaPrimary: { text: "View My Work", href: "#skills" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:haritejaswini88@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Haritejaswini,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "https://drive.google.com/file/d/19IV9twhMvyJdNZzJKNZinyMJcbgIgXQd/view?usp=drivesdk" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase"> Kodudhula Haritejaswini Haritejaswini</span>,  AI & ML student passionate about building innovative solutions and learning emerging technologies.`,
  techStack: ["React", "HTML", "CSS", "JavaScript", "Python"],
};

export const skillsContent = {
  badge: "My Journey",
  heading: "Here's how I'm building my career in Artificial Intelligence",
  description:
    "I continuously learn, practice, and apply AI, Machine Learning, and software development concepts to build impactful solutions.",
  cards: [
    {
      number: "01",
      title: "Learn",
      text: "I build a strong foundation by learning Python, Data Structures, AI, Machine Learning, and Generative AI through courses and certifications.",
    },
    {
      number: "02",
      title: "Practice",
      text: "I improve my coding and analytical skills by solving problems.",
    },
    {
      number: "03",
      title: "Build",
      text: "I apply my knowledge by developing AI, Machine Learning, and web-based applications while continuously improving my technical skills.",
    },
    {
      number: "04",
      title: "Grow",
      text: "I actively pursue certifications, collaborate with technical communities, and stay updated with emerging technologies to become a skilled AI engineer",
    },
  ],
  endText: "Always Learning • Always Building 🚀",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 85 },
        { name: "C", level: 40},
        { name: "Java (Basics)", level: 50 },
      ],
    },

    {
      title: "AI & Machine Learning",
      skills: [
        { name: "Machine Learning", level: 50 },
        { name: "Data Analysis", level: 78 },
        { name: "NumPy", level: 50 },
        { name: "Pandas", level: 50 },
        { name: "Generative AI", level: 82 },
      ],
    },

    {
      title: "Web Technologies",
      skills: [
        { name: "HTML", level: 40 },
        { name: "CSS", level: 40 },
        { name: "JavaScript (Basics)", level: 50},
      ],
    },

    {
      title: "Databases",
      skills: [
        { name: "SQL", level: 40 },
        { name: "MySQL", level: 40 },
      ],
    },

    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git", level: 50 },
        { name: "GitHub", level: 55 },
        { name: "VS Code", level: 70 },
        { name: "Gemini", level: 90 },
        { name: "Claude", level: 58 },
      ],
    },

    {
      title: "Core Concepts",
      skills: [
        { name: "Data Structures", level: 85 },
        { name: "Algorithms", level: 72 },
        { name: "Problem Solving", level: 82 },
        { name: "Object-Oriented Programming", level: 85 },
        { name: "Artificial Intelligence", level: 80 },
      ],
    },
  ],
};

export const contentCreation = {
  badge: "AI & Technology",

  heading: "Building intelligent solutions through continuous learning",

  description:
    "I enjoy applying Artificial Intelligence, Machine Learning, and modern software development skills to solve real-world problems while constantly exploring emerging technologies.",

  categories: [
    {
      title: "Artificial Intelligence",
      description:
        "Learning and applying AI concepts to develop intelligent and data-driven solutions.",
      stats: "AI & ML",
      icon: "🤖",
    },

    {
      title: "Machine Learning",
      description:
        "Working with data preprocessing, model building, and evaluation using Python libraries.",
      stats: "Python • NumPy • Pandas",
      icon: "📊",
    },

    {
      title: "Web Development",
      description:
        "Developing responsive web interfaces using HTML, CSS, and JavaScript while learning modern web technologies.",
      stats: "HTML • CSS • JavaScript",
      icon: "💻",
    },

    {
      title: "Continuous Learning",
      description:
        "Actively earning certifications, participating in workshops, webinars, coding platforms, and technical communities.",
      stats: "Certifications & Coding",
      icon: "🚀",
    },
  ],
};
export const leadershipList = [
  {
    title: "Microsoft Learn Student Program",
    description:
      "Earned Microsoft Learn Student Badges by completing cloud, AI, and developer learning paths.",
    role: "Student Learner",
    badge: "Microsoft",
  },

  {
    title: "My Bharat Volunteer",
    description:
      "Actively participated in community initiatives, awareness programs, and youth engagement activities.",
    role: "Volunteer",
    badge: "Community",
  },

  {
    title: "Content Writer & Poet",
    description:
      "Published creative works and developed strong communication skills through content writing and poetry.",
    role: "Creative Writer",
    badge: "Creativity",
  },
];
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding team efforts and coordinating work with clarity and responsibility." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident communication and presentation skills developed through collaborative and event-based experiences." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively with peers and building shared momentum across projects." },
  { name: "Communication", icon: "💬", desc: "Clear technical and professional communication with a strong sense of detail." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down technical challenges into practical, efficient solutions." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to learn new tools, frameworks, and development workflows." },
  { name: "Creativity", icon: "🎨", desc: "Balancing user experience, design, and engineering with thoughtful execution." },
  { name: "Time Management", icon: "⏰", desc: "Managing learning, projects, and responsibilities with consistency and focus." },
];

export const projects = [
  {
    id: "smart-farming",
    number: "01",
    badge: "🚧 In Progress",
    title: "AI-Powered Smart Farming Assistant",
    description:
      "Developing an AI-powered mobile application to help farmers make informed decisions through crop recommendations, weather updates, disease detection, fertilizer suggestions, and market price insights. The goal is to improve productivity and support sustainable agriculture using Artificial Intelligence and Machine Learning.",
    techTags: [
      "Python",
      "Machine Learning",
      "Generative AI",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL"
    ],
    links: {
      github: "https://github.com/haritejaswini88-dev",
      demo: null,
    },
    isFlagship: true,
  },
];

export const certificates = {
  featured: [
    {
      name: "Microsoft Learn Student Badges",
      issuer: "Microsoft Learn",
      icon: "🏅",
    },
    {
      name: "Generative AI Certificate",
      issuer: "SkillUp",
      icon: "🤖",
    },
    {
      name: "Python for Beginners",
      issuer: "Great Learning",
      icon: "🐍",
    },
    {
      name: "Coursera Project Certificate",
      issuer: "Coursera",
      icon: "📜",
    },
    {
      name: "Google Certificate of Participation",
      issuer: "Google",
      icon: "🌐",
    },
    {
      name: "ELTAI Webinar Certificate",
      issuer: "ELTAI",
      icon: "🎓",
    },
    {
      name: "International Conference Certificate",
      issuer: "Conference Organizer",
      icon: "🏆",
    },
    {
      name: "Outskill Certificate",
      issuer: "Outskill",
      icon: "⭐",
    },
    {
      name: "ISO Certified Certificate for Publishing a Poem",
      issuer: "ISO Certified Organization",
      icon: "✍️",
    },
  ],
};

export const education = {
  degree: "B.Tech in Artificial Intelligence and Machine Learning",
  institution: "Godaveri Global University, Rajahmundry",
  cgpa: "9.59",
  graduation: "2029",
  twelfth: "Intermediate (MPC) – 91.4%",
  tenth: "Senior Secondary – 94.17",
};

export const footerContent = {
  taglines: [
    "Artificial Intelligence & Machine Learning",
    "Python • Machine Learning • Data Analysis",
    "Building AI Solutions for Smart Agriculture",
  ],
  credential: "B.Tech in AI & ML ",
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
