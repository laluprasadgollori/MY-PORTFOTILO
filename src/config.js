// Keep portfolio content and asset references together for easy editing.
export const FORM_ENDPOINT = "";

export const CONFIG = {
  links: {
    github: "https://github.com/laluprasadgollori",
    githubRepo: "https://github.com/laluprasadgollori/MERN-ITDA",
    alluriRepo: "https://github.com/laluprasadgollori/ALLURI",
    movieWatchlistRepo: "https://github.com/laluprasadgollori/movie-watchlist",
    aarogyaDristiRepo: "https://github.com/laluprasadgollori/AAROGYA-DRISTI",
    linkedin: "https://www.linkedin.com/in/laluprasadgollori",
    linkedinPost: "https://lnkd.in/p/gjfzuCW5",
    careerezi: "https://www.careerezi.com/",
    email: "mailto:laluprasadgollori@gmail.com",
  },
  assets: {
    profile: "/assets/profile.jpg",
    signature: "/assets/signature.png",
    resume: "/assets/Gollori_Laluprasad_Resume.pdf",
  },
  certificates: [
    {
      title: "JavaScript",
      issuer: "Fynity Innovations",
      date: "Nov 2026",
      category: "Courses",
      verified: true,
      image: "/assets/certificates/javascript-fynity.jpg",
      pdf: "/assets/certificates/javascript-fynity.pdf",
      verificationUrl: "https://www.careerezi.com/",
    },
    {
      title: "Aarohan AI Fellowship Programme",
      date: "Sep 2026",
      category: "Other",
      image: "/assets/certificates/aarohan-ai-fellowship.jpg",
      pdf: "/assets/certificates/aarohan-ai-fellowship.pdf",
      verificationUrl: "/assets/certificates/aarohan-ai-fellowship.pdf",
    },
  ],
  skills: [
    {
      group: "Languages",
      items: [
        {
          name: "JavaScript",
          icon: "SiJavascript",
          verified: true,
          verificationTooltip: "Verified: 14 problems solved on CareerEzi",
        },
        { name: "HTML", icon: "SiHtml5", verified: true },
        { name: "CSS", icon: "SiCss", verified: true },
      ],
    },
    {
      group: "Frameworks & Libraries",
      items: [
        { name: "Node.js", icon: "SiNodedotjs", verified: true },
        { name: "React.js", icon: "SiReact", verified: true },
        { name: "Express.js", icon: "SiExpress", verified: true },
      ],
    },
    {
      group: "Database",
      items: [{ name: "MongoDB", icon: "SiMongodb", verified: true }],
    },
    {
      group: "Soft skills",
      items: [
        { name: "Communication", icon: "FiMessageCircle", verified: true },
      ],
    },
  ],
  projects: [
    {
      name: "MERN-ITDA",
      featured: true,
      meta: "Team of 5 · Full Stack Developer · 2026 – Present",
      description:
        "A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). It focuses on a responsive, user-friendly interface, backend integration, database management, and REST API development. Through it I gained hands-on experience with React components, API integration, CRUD operations, and MongoDB.",
      technologies: [
        "JavaScript",
        "HTML",
        "CSS",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      sourceLink: "githubRepo",
    },
    {
      name: "ALLURI",
      meta: "Personal project · Web application",
      description:
        "ALLURI is a personal software development project focused on building a user-friendly web application. It shows my interest in frontend development, web technologies and practical problem solving.",
      technologies: ["HTML", "CSS", "JavaScript"],
      sourceLink: "alluriRepo",
    },
    {
      name: "movie-watchlist",
      meta: "Personal project · Web application",
      description:
        "A movie watchlist web application where users can explore movies, add their favorite movies to a personal watchlist and manage the movies they want to watch. It has a simple, user-friendly interface for organizing a movie collection.",
      technologies: ["HTML", "CSS", "JavaScript"],
      sourceLink: "movieWatchlistRepo",
    },
    {
      name: "Aarogya Drishti",
      meta: "AAROHAN Inter-Centre Hackathon 2026 · ITDA Paderu",
      description:
        "An AI-assisted healthcare platform for oral health screening, made to improve access to healthcare in tribal and rural communities. I worked on frontend design and MERN stack integration, and explored AI-powered healthcare ideas with my team.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AI",
      ],
      sourceLink: "aarogyaDristiRepo",
      learnMoreLink: "linkedinPost",
    },
  ],
  experience: [
    {
      role: "Accountant",
      company: "Ravi Rays",
      employmentType: "Full-time",
      location: "Visakhapatnam, Andhra Pradesh",
      period: "2026 – Present",
    },
  ],
  education: [
    {
      degree: "B.Com (Computer Applications)",
      institution: "Govt Degree College Paderu (Andhra University)",
      period: "2021 – 2024",
      cgpa: "6.43",
    },
  ],
  achievements: [
    {
      title: "Aarohan Inter-Centre Hackathon 2026",
      organizer: "Organized by ITDA Paderu",
      description:
        "Worked on AAROGYA DRISHTI, an AI-assisted healthcare platform for oral health screening to improve healthcare access in tribal and rural communities. Contributed to project development, frontend design, MERN stack integration, and exploring AI-powered healthcare solutions, collaborating with the team.",
      link: "linkedinPost",
    },
  ],
  codingPractice: {
    problemsSolved: 17,
    javascriptProblemsSolved: 14,
  },
  profile: {
    name: "Gollori Laluprasad",
    handle: "@laluprasadgollori",
    headline:
      "Aspiring Full Stack Developer | MERN Stack | React.js | Node.js | AI & ML Enthusiast",
    location: "Visakhapatnam, Andhra Pradesh",
    languages: ["Telugu", "English", "Hindi"],
    program: "Aarohan AI Fellowship 2026 (Batch 2026)",
  },
};
