import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaGithub, FaLinkedin, FaNpm, FaInstagram } from "react-icons/fa";
import {
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiPostman,
  SiVercel,
  SiRedux,
  SiHtml5,
  SiCss as SiCss3,
  SiReact as SiReactNative,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";

export const personalInfo = {
  name: "Tribhuwan Sori",
  titles: [
    "MERN Stack Developer",
    "Software Developer",
    "Full Stack Developer",
    "React Native Developer",
  ],
  shortIntro:
    "I build exceptional digital experiences with modern web technologies. Passionate about creating clean, efficient, and user-friendly applications.",
  about: {
    description:
      "I'm a passionate MERN Stack Developer and MCA graduate with a strong foundation in building full-stack web applications. My journey in software development started with a curiosity for how things work on the internet, which quickly evolved into a deep passion for creating impactful digital solutions.",
    highlights: [
      "MCA Graduate with strong academic foundation",
      "Experienced in full-stack web and mobile development",
      "Passionate about clean code and best practices",
      "Quick learner with strong problem-solving skills",
    ],
  },
  email: "tribhuwansori8@gmail.com",
  resumeLink: "https://drive.google.com/file/d/1pFwIyRvjwXy_9RSmuKXanZ6w8RX5Jvv5/view?usp=sharing",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Tribhuone",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/tribhuwan-sori-2a7b91262/",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/t_r_i_b_h_u___26?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    icon: FaInstagram,
  },
];

export const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "React.js", icon: FaReact, level: 85 },
      { name: "Next.js", icon: SiNextdotjs, level: 75 },
      { name: "React Native", icon: SiReactNative, level: 70 },
      { name: "JavaScript", icon: SiJavascript, level: 90 },
      { name: "TypeScript", icon: SiTypescript, level: 70 },
      { name: "HTML5", icon: SiHtml5, level: 95 },
      { name: "CSS3", icon: SiCss3, level: 90 },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 85 },
      { name: "Redux", icon: SiRedux, level: 75 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs, level: 80 },
      { name: "Express.js", icon: SiExpress, level: 80 },
    ],
  },
  {
    name: "Database",
    skills: [
      { name: "MongoDB", icon: SiMongodb, level: 80 },
      { name: "MySQL", icon: SiMysql, level: 70 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 85 },
      { name: "GitHub", icon: FaGithub, level: 85 },
      { name: "VS Code", icon: TbBrandVscode, level: 90 },
      { name: "Postman", icon: SiPostman, level: 80 },
      { name: "NPM", icon: FaNpm, level: 85 },
      { name: "Vercel", icon: SiVercel, level: 75 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Pixel-Trade",
    description:
      "PixelTrade is a modern digital marketplace designed for photographers, creators, and businesses to connect through high-quality visuals.",
    image: "/assets/pixeltrade.png",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    category: "Full Stack",
    github: "https://github.com/Tribhuone/PixelTrade",
    demo: "https://pixel-trade.vercel.app/",
  },
  {
    id: 2,
    title: "Lucy-AI Image Generator & Chatbot",
    description:
      "An all-in-one AI app that transforms your words into stunning images and smart answers.",
    image: "/assets/lucy-ai-img.png",
    techStack: ["React", "Redux", "Node.js", "Socket.io"],
    category: "Full Stack",
    github: "https://github.com/Tribhuone/Lucy-AI-Text-Image-Generator",
    demo: "https://lucy-ai-text-image-generator.vercel.app/",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A modern, animated portfolio website built with Next.js and Framer Motion. Features smooth scroll animations, dark/light mode, and responsive design across all devices.",
    image: "/assets/portfolio.png",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    category: "React",
    github: "https://github.com/tribhuwansori/portfolio",
    demo: "https://tribhuwansori.dev",
  },
  // {
  //   id: 4,
  //   title: "Social Media Dashboard",
  //   description:
  //     "A responsive social media analytics dashboard with data visualization, user engagement metrics, and automated reporting features using Chart.js.",
  //   image: "/projects/dashboard.jpg",
  //   techStack: ["React", "Chart.js", "Tailwind CSS", "REST API"],
  //   category: "React",
  //   github: "https://github.com/tribhuwansori/social-dashboard",
  //   demo: "https://social-dashboard-demo.vercel.app",
  // },
  // {
  //   id: 5,
  //   title: "Food Delivery App",
  //   description:
  //     "A cross-platform mobile food delivery application built with React Native. Features include restaurant browsing, order tracking, and secure payment processing.",
  //   image: "/projects/fooddelivery.jpg",
  //   techStack: ["React Native", "Node.js", "Express", "MongoDB"],
  //   category: "Full Stack",
  //   github: "https://github.com/tribhuwansori/food-delivery",
  //   demo: "#",
  // },
  // {
  //   id: 6,
  //   title: "Blog Platform",
  //   description:
  //     "A full-stack blogging platform with rich text editor, user authentication, comment system, and SEO optimization. Built with server-side rendering for better performance.",
  //   image: "/projects/blog.jpg",
  //   techStack: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
  //   category: "Full Stack",
  //   github: "https://github.com/tribhuwansori/blog-platform",
  //   demo: "https://blog-demo.vercel.app",
  // },
];

export const experience = [
  {
    id: 1,
    role: "MERN Stack Developer Intern",
    company: "Design of Time Company",
    duration: "December 2025 - March 2026",
    href: "https://www.linkedin.com/company/design-of-time-company",
    description:
      "Worked on building and maintaining full-stack web applications using the MERN stack. Contributed to both frontend and backend development with a focus on performance and user experience.",
    responsibilities: [
      "Developed responsive UI components using React.js and Tailwind CSS",
      "Implemented server-side rendering (SSR) with Next.js for improved SEO and performance",
      "Built and integrated RESTful APIs using Node.js and Express.js",
      "Implemented search functionality with MongoDB aggregation pipelines",
      "Contributed to mobile app development using React Native",
      "Collaborated with the team using Git for version control",
    ],
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
