/* Change this file to get your personal Portfolio */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "7hudz",
  title: "Hi, I'm Mohamed Mousa",
  subTitle: emoji(
    "A passionate Full Stack Laravel Developer 🚀 with 2+ years of experience building multi-tenant SaaS platforms, e-commerce systems, and AI-powered applications. I love clean architecture and turning complex problems into scalable solutions."
  ),
  resumeLink: "https://drive.google.com/file/d/15WZSFpfO5wFBwhq3RM8hJ66H1zTXvpyI/preview",
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/7hudz",
  linkedin: "https://www.linkedin.com/in/mohamed-a-mousa-2b587521b/",
  gmail: "mohamedmmousa22@gmail.com",
  stackoverflow: "https://leetcode.com/u/Mohamed-A-Mousa",
  display: true
};

// Skills Section
const skillsSection = {
  title: "What I do",
  subTitle: "FULL STACK LARAVEL DEVELOPER WHO LOVES BUILDING SAAS & AI-POWERED APPS",
  skills: [
    emoji("⚡ Build scalable multi-tenant SaaS platforms with Laravel & MySQL"),
    emoji("⚡ Design clean RESTful APIs using Service Layer & Repository Pattern"),
    emoji("⚡ Integrate AI & LLMs (Gemini API) with full RAG pipelines"),
    emoji("⚡ Deploy applications with Docker, GitHub Actions CI/CD on Linux VPS")
  ],
  softwareSkills: [
    { skillName: "PHP", fontAwesomeClassname: "fab fa-php" },
    { skillName: "Laravel", fontAwesomeClassname: "fab fa-laravel" },
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Vue.js", fontAwesomeClassname: "fab fa-vuejs" },
    { skillName: "MySQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "GitHub Actions", fontAwesomeClassname: "fab fa-github" },
    { skillName: "Linux", fontAwesomeClassname: "fab fa-linux" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "Postman", fontAwesomeClassname: "fas fa-paper-plane" }
  ],
  display: true
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "ElShorouk Academy",
      logo: require("./assets/images/elshoroukLogo.png"),
      subHeader: "B.Sc. in Computer Science",
      duration: "September 2017 - July 2021",
      desc: "Graduated with Excellent grade in Graduation Project.",
      descBullets: [
        "Major: Computer Science (CS)",
        "Graduation Project Grade: Excellent"
      ]
    }
  ]
};

// Tech Stack
const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Backend (Laravel / PHP)",
      progressPercentage: "90%"
    },
    {
      Stack: "Frontend (Vue.js / Inertia.js)",
      progressPercentage: "75%"
    },
    {
      Stack: "DevOps (Docker / CI/CD)",
      progressPercentage: "65%"
    }
  ],
  displayCodersrank: false
};

// Work Experience
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Laravel Backend Developer",
      company: "AS Studio LTD",
      companylogo: require("./assets/images/asStudioLogo.png"),
      date: "December 2024 – Present",
      desc: "Building and maintaining SaaS platforms for 5+ business clients across Bahrain and the UK.",
      descBullets: [
        "Designed RESTful APIs using Service Layer & Repository Pattern",
        "Reduced query execution time by ~40% through indexing and eager loading",
        "Containerized apps with Docker and automated CI/CD via GitHub Actions",
        "Integrated payment gateways and WhatsApp Business API"
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "PureSoft Software Industry",
      companylogo: require("./assets/images/puresoftLogo.png"),
      date: "October 2023 – December 2023",
      desc: "Full Stack Developer using PHP, Laravel, and Vue.js with focus on backend development.",
      descBullets: [
        "Implemented backend logic, database schemas, and API endpoints",
        "Built internal applications using MVC architecture"
      ]
    }
  ]
};

// Open Source
const openSource = {
  showGithubProfile: "true",
  display: true
};

// Big Projects
const bigProjects = {
  title: "Projects",
  subtitle: "SAAS PLATFORMS AND AI APPLICATIONS I HAVE BUILT",
  projects: [
    {
      image: require("./assets/images/aiSupportLogo.png"),
      projectName: "AI Support Agent",
      projectDesc:
        "AI-powered customer support SaaS with a full RAG pipeline. Users upload business data (PDF/CSV/Excel), and the AI responds to support tickets using semantic search over Gemini embeddings.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/7hudz/ai-support-agent"
        }
      ]
    },
    {
      image: require("./assets/images/dineoutLogo.png"),
      projectName: "DineOut – Multi-Tenant SaaS",
      projectDesc:
        "Scalable multi-tenant SaaS platform enabling multiple businesses to manage their own services with tenant isolation and role-based access control.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://stage2025.dineoutbahrain.com/"
        }
      ]
    },
    {
      image: require("./assets/images/alamodeLogo.png"),
      projectName: "Multi-Vendor E-Commerce Platform",
      projectDesc:
        "Enhanced multi-vendor e-commerce platform with 15+ RESTful API endpoints, custom PayGCC payment gateway integration, and dynamic pricing.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.alamode.me/"
        }
      ]
    },
    {
      image: require("./assets/images/adBuilderLogo.png"),
      projectName: "Ad Builder SaaS Platform",
      projectDesc:
        "Multi-tenant SaaS for digital ad creation with dashboard analytics and HTML export functionality, serving 3+ tenants.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://qrmenu2025.aaloa.com/"
        }
      ]
    }
  ],
  display: true
};

// Achievements
const achievementSection = {
  title: emoji("Achievements And Certifications 🏆"),
  subtitle: "Certifications and training programs I have completed",
  achievementsCards: [
    {
      title: "Digital Egypt Pioneers Initiative (DEPI)",
      subtitle:
        "Completed intensive PHP Web Developer Track focused on modern PHP, Laravel, MVC architecture, REST APIs, and software development workflows.",
      image: require("./assets/images/depiLogo.png"),
      imageAlt: "DEPI Logo",
      footerLink: [
        { name: "Program Details", url: "https://depi.gov.eg/" }
      ]
    },
    {
      title: "ALX Software Engineering Scholarship",
      subtitle:
        "Completed intensive software engineering program at ALX Africa focused on C programming and collaborative development using Git and GitHub.",
      image: require("./assets/images/alxLogo.png"),
      imageAlt: "ALX Logo",
      footerLink: [
        { name: "View Certificate", url: "https://drive.google.com/file/d/1iAVPzj-CbUbYTLNGvimVocgq6ltq-j87/view" }
      ]
    }
  ],
  display: true
};

// Blogs
const blogSection = {
  title: "Blogs",
  subtitle: "Sharing what I learn about Laravel, AI integration, and SaaS development.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks
const talkSection = {
  title: "TALKS",
  subtitle: emoji("Coming soon 😅"),
  talks: [],
  display: false
};

// Podcast
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Coming soon",
  podcast: [],
  display: false
};

// Resume
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

// Contact
const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Want to discuss a project or just say hi? My inbox is open!",
  number: "+20 1552020140",
  email_address: "mohamedmmousa22@gmail.com"
};

// Twitter
const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};