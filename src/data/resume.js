export const resumeData = {
  name: "MOHD ANAS SHAIKH",
  firstName: "ANAS",
  role: "Software Engineer",
  location: "Mumbai, India",
  email: "mdanassk707@gmail.com",
  linkedin: "linkedin.com/in/mohd-anas-shaikh",
  github: "github.com/anasshaikh786",
  summary:
    "Software Engineer with 3 years at Accenture, promoted from Associate Software Engineer to Data Eng, Management & Governance Analyst. I build production-grade enterprise applications using React.js, Node.js, and Python, with strong expertise in Big Data integration (Cloudera Hive, HDFS, WebHDFS) — including systems built for the banking sector. I own the full stack, from security compliance (LDAP, JWT, RBAC, VAPT) to CI/CD automation, and I enjoy turning messy manual processes into reliable systems that save teams real time.",
  tags: ["Mumbai, India", "3 years experience", "Enterprise Applications", "Full Stack Developer"],
  
skills: {
  Languages: ["Java", "Python", "JavaScript (ES6+)", "SQL", "HTML5/CSS3"],
  "Frameworks & Libraries": ["React.js", "Node.js", "Express.js", "Flask", "Mongoose", "Tailwind CSS"],
  "AI / LLM": ["Anthropic Claude API", "RAG", "Prompt Engineering", "LLM Streaming (SSE)"],
  Databases: ["MongoDB", "PostgreSQL", "Oracle"],
  "Big Data": ["Hadoop", "Cloudera", "Hive", "HDFS", "WebHDFS", "Parquet"],
  "Cloud & DevOps": ["Linux", "CI/CD", "GitHub Actions", "Apache HTTP Server"],
  "Architecture & Security": ["REST APIs", "JWT", "LDAP", "RBAC", "VAPT"],
  "Developer Tools": ["Git", "Postman", "Vercel", "Render"],
},

  experience: [
    {
      company: "Accenture",
      location: "Mumbai, India",
      roles: [
        {
          role: "Data Eng Mgmt and Governance Analyst",
          duration: "Sep 2026 - Present",
          current: true,
          highlights: [
            "Drive technical ownership of enterprise full-stack applications, contributing to architecture, secure development, production deployments, and cross-team delivery.",
            "Lead development of enterprise application workflows, focusing on scalability, security, automation, and maintainable full-stack solutions.",
          ],
        },
        {
          role: "Associate Software Engineer",
          duration: "Sep 2023 - Aug 2026",
          current: false,
          highlights: [
            "Replaced a manual Excel extract-edit-overwrite process with a form-based workflow pre-filled from Cloudera Hive, cutting the data update cycle from 1-2 days to a few hours (60-70% faster).",
            "Built a full audit trail via maker-checker dual control, ensuring every data change is tied to a recorded requester and approver.",
            "Implemented save-as-draft functionality, reducing duplicate submissions by an estimated 30-40%.",
            "Designed a full-stack enterprise web app (React.js, Node.js, Python) for direct form submission and file uploads to Cloudera Hive via WebHDFS.",
            "Developed RBAC, schema, reporting, and user management modules for secure, audit-compliant multi-team workflows.",
            "Resolved all VAPT findings for full security sign-off and implemented CI/CD with GitHub Actions for production deployments.",
          ],
        },
      ],
    },
  ],

projects: [
  {
    name: "SkillBridge - Knowledge Hub",
    stack: "MERN (React, Node, Express, MongoDB)",
    link: "github.com/anasshaikh786/skillbridge-e-learning-platform",
    preview: "https://skillbridge-e-learning-platform-8wj.vercel.app/",
    points: [
      "Developed a MERN e-learning platform with JWT authentication, role-based access control, hashed and rate-limited email OTP verification, Razorpay payments with server-side signature verification, and Cloudinary media uploads.",
      "Built an AI tutor using RAG to retrieve relevant lectures and stream cited answers in real time via Server-Sent Events (SSE), along with AI-generated quizzes and a course recommendation chatbot using the Claude API."
    ],
  },
],

  education: [
    {
      degree: "B.Tech. (IT)",
      institution: "Thakur College of Engineering & Technology",
      year: "2019-2023",
      cgpa: "9.47/10",
    },
    {
      degree: "Higher Secondary",
      institution: "Wilson College",
      year: "2016-2018",
    },
  ],
  achievements: [
    "Participated in JP Morgan's Code for Good Hackathon and built a tech solution for a social-impact challenge.",
    "Served as Student Placement Coordinator, liaising between recruiters and students.",
    "Volunteered in Extension Work Team, teaching underprivileged students online.",
  ],
};

export const levels = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];