// Mock data for Aman Singh's Portfolio

import { FaJava, FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaDocker, FaGitAlt, FaAws } from "react-icons/fa";
import { SiCplusplus, SiExpress, SiDjango, SiFastapi, SiMongodb, SiMysql, SiRedis, SiKubernetes, SiApachekafka, SiTailwindcss } from "react-icons/si";

export const portfolioData = {
  personal: {
    name: "Aman Singh",
    title: "Software Development Engineer",
    location: "Mumbai, MH",
    email: "amansingh0550@gmail.com",
    phone: "+91-7039774564",
    linkedin: "linkedin.com/in/amansingh", // Placeholder
    github: "github.com/amansingh", // Placeholder
    leetcode: "leetcode.com/amansingh", // Placeholder
    bio: "Passionate Software Engineer with expertise in Full Stack Development, Machine Learning, and AI solutions. Experienced in building scalable web applications and innovative detection systems."
  },
  
  experience: [
    {
      id: 1,
      title: "Research Intern",
      company: "Indian Institute of Science Education and Research",
      location: "Mohali, Punjab",
      duration: "July 2023 - Present",
      description: [
        "Developed Hand Sign Recognition system to communicate with hearing-impaired people effectively.",
        "Co-developed a Car Accident Detection system with a team, achieving real-time detection with 95% accuracy."
      ]
    },
    {
      id: 2,
      title: "Full Stack Developer Intern",
      company: "Pirates Alert",
      location: "Vashi, Maharashtra",
      duration: "Nov 2023 - Feb 2024",
      description: [
        "Engineered automated web solutions that scraped data from 7+ e-commerce sites, successfully identifying and reporting over 1,000 instances of piracy, which resulted in enhanced brand protection.",
        "Developed a scalable web scraping solution, automating data extraction with LLM from 10+ e-commerce sites, reducing manual setup time by 80%.",
        "Developed a Genuine-Website Tracker to monitor fake websites for specific vendors and GST-Checker to validate GST numbers and authorized products."
      ]
    }
  ],

  techStack: [
  { name: "Java", icon: FaJava, category: "Languages" },
  { name: "Python", icon: FaPython, category: "Languages" },
  { name: "JavaScript", icon: FaJs, category: "Languages" },
  { name: "C/C++", icon: SiCplusplus, category: "Languages" },
  { name: "React.js", icon: FaReact, category: "Frontend" },
  { name: "HTML", icon: FaHtml5, category: "Frontend" },
  { name: "CSS", icon: FaCss3Alt, category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend" },
  { name: "Node.js", icon: FaNodeJs, category: "Backend" },
  { name: "Express.js", icon: SiExpress, category: "Backend" },
  { name: "Django", icon: SiDjango, category: "Backend" },
  { name: "FastAPI", icon: SiFastapi, category: "Backend" },
  { name: "MongoDB", icon: SiMongodb, category: "Database" },
  { name: "MySQL", icon: SiMysql, category: "Database" },
  { name: "Redis", icon: SiRedis, category: "Database" },
  { name: "Docker", icon: FaDocker, category: "Tools" },
  { name: "Kubernetes", icon: SiKubernetes, category: "Tools" },
  { name: "Kafka", icon: SiApachekafka, category: "Tools" },
  { name: "Git", icon: FaGitAlt, category: "Tools" },
  { name: "AWS", icon: FaAws, category: "Tools" },
  ],

  education: {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Fr.C Rodrigues Institute of Technology",
    location: "Navi Mumbai, Maharashtra",
    duration: "Nov 2021 – May 2025",
    gpa: "9.64/10.0",
    coursework: ["Machine Learning", "Data Structure and Algorithm", "Operating System", "Networking"]
  },

  achievements: [
    "Selected among the top 150 teams from ZS Campus Beat Tech Challenge 2024",
    "Second rank in Hacksparrow Hackathon organized by Terna College Nerul 2024",
    "Rank 2854 in TCS CodeVita XI 2023",
    "Runner-Up TechNight Hackathon organized by CSI-FCRIT 2023"
  ],

  projects: [
    {
      id: 1,
      title: "Road Damage Detection",
      description: "Built an AI-based road damage detection system using YOLOv8 to identify different types of road damages from images. Developed a mobile app for users to report damages, view them on a map, and check damage types.",
      techStack: ["Python", "YOLOv8", "FastAPI", "React Native"],
      features: [
        "AI-powered damage detection with YOLOv8",
        "Mobile app for damage reporting",
        "Interactive map visualization",
        "Admin panel for verification"
      ],
      github: "#", // Placeholder
      demo: "#" // Placeholder
    },
    {
      id: 2,
      title: "URL Shortener & File Sharing",
      description: "Developed a comprehensive URL shortener with 4-character links and encryption for enhanced security. Implemented file-sharing feature with lossless compression and anonymous chat rooms.",
      techStack: ["Node.js", "React.js", "MongoDB", "Express.js", "Socket.io"],
      features: [
        "4-character URL shortening with encryption",
        "Lossless file compression and sharing",
        "Real-time anonymous chat rooms",
        "Intuitive user interface"
      ],
      github: "#", // Placeholder
      demo: "#" // Placeholder
    }
  ],

  blogs: [
    {
      id: 1,
      title: "The Imperfect Guide to Routine Detox",
      excerpt: "Not another productivity hack—just a real look at building better habits...",
      readTime: "4 min read",
      tags: ["Routine", "Dopamine", "Productivity"],
      url:"https://rewire.hashnode.dev/the-imperfect-guide"
    },
 
  ]
};