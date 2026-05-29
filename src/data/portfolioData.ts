/**
 * Dhiraj Kumar Yadav - Portfolio Data
 * Single source of truth. All components import from here.
 */

export interface PersonalInfo {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  github: string;
  linkedin: string;
  twitter: string;
  availableFor: string;
  resumeLink: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100 indicating proficiency
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  featured: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  year: string;
  grade?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export const personalInfo: PersonalInfo = {
  name: "Dhiraj Kumar Yadav",
  role: "Computer Science Student & Software Developer",
  email: "dhirajyadavt0555@gmail.com",
  phone: "+91 9653020147",
  location: "Greater Noida, India",
  summary: "I am a dedicated Computer Science student with a robust passion for Artificial Intelligence, Machine Learning, and Big Data. Backed by practical hands-on experience through software development and virtual internships, my technical proficiency spans Python, Java, SQL, and modern web development architectures, notably HTML, CSS, and the Django framework. Highly skilled in collaborative environments and driven to deliver innovative, production-ready software solutions with strong communication and teamwork abilities.",
  github: "https://github.com", // Placeholder to be customized by user
  linkedin: "https://www.linkedin.com/in/dhiraj-yadav-a35282330",
  twitter: "https://twitter.com", // Placeholder to be customized by user
  availableFor: "Full-time Opportunities / Software Engineer Internships",
  resumeLink: "#" // Path or placeholder for resume download
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 }
    ]
  },
  {
    category: "Web & Frameworks",
    items: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "Django", level: 85 }
    ]
  },
  {
    category: "Concepts & Tools",
    items: [
      { name: "Big Data", level: 75 },
      { name: "Git & Version Control", level: 85 },
      { name: "Software Development Lifecycle", level: 80 }
    ]
  },
  {
    category: "Professional Skills",
    items: [
      { name: "Communication", level: 95 },
      { name: "Teamwork", level: 95 },
      { name: "Analytical Thinking", level: 90 }
    ]
  }
];

export const experience: ExperienceItem[] = [
  {
    company: "Vault of Codes",
    role: "Software Developer Intern",
    duration: "09/2025 - 10/2025",
    location: "Virtual / Online",
    responsibilities: [
      "Enhanced programming knowledge and hands-on coding experience through a structured virtual internship alignment.",
      "Engaged in competitive coding education, platform-driven algorithms research, and real-time coding challenges."
    ]
  },
  {
    company: "Google for Developers – Eduskills",
    role: "Software Developer Intern",
    duration: "07/2025 - 08/2025",
    location: "Virtual / Online",
    responsibilities: [
      "Participated in an intensive, program-backed developer training schema powered by Google for Developers.",
      "Learned modern development toolsets, industry practices, versioning protocols, and practical application environments."
    ]
  },
  {
    company: "Techpile Technology",
    role: "Software Engineering Intern",
    duration: "07/2024 - 09/2024",
    location: "Lucknow, India (In-Person)",
    responsibilities: [
      "Gained key practical experience in full-cycle software development and core engineering methodologies within a 2-month professional sprint.",
      "Acquired and applied advanced technical stack optimizations under senior technical instruction."
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    id: "01",
    title: "News Channel Web Application",
    description: "A complete multi-user dynamic news broadcasting platform that aggregates, formats, and publishes media articles dynamically. Features full-scale database handling, user roles, real-time article category filtering, and administrative controls.",
    tech: ["Python", "Django", "SQL", "HTML", "CSS"],
    github: "https://github.com", // Placeholder
    live: "https://ais-dev-3ietvqvfhybup4tjgzhpru-315652945846.asia-east1.run.app", // Dev site URL
    featured: true
  }
];

export const education: EducationItem[] = [
  {
    institution: "Galgotias University",
    degree: "B.Tech",
    field: "Computer Science",
    year: "2023 - 2027",
    grade: "Expected Graduation: 2027"
  },
  {
    institution: "Government Polytechnic Aurai",
    degree: "Diploma",
    field: "Computer Engineering / Technology",
    year: "2021 - 2024",
    grade: "Completed"
  },
  {
    institution: "Gyan Kunj Academy",
    degree: "Class 10",
    field: "CBSE Syllabus",
    year: "2019 - 2021",
    grade: "Completed"
  }
];

export const certifications: CertificationItem[] = [
  {
    name: "News Channel Application Development Certificate",
    issuer: "Techpile Technology",
    year: "2024"
  }
];

export const stats = {
  yearsExperience: "2+", // Combined practical and academic hands-on timelines
  projectCount: projects.length,
  techCount: 11 // Count of unique combined technical concepts and toolsets
};
