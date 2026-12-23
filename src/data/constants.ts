export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  HTMLCSS = "htmlcss",
  NODEJS = "nodejs",
  EXPRESS = "express",
  MONGODB = "mongodb",
  FIREBASE = "firebase",
  MYSQL = "mysql",
  SOCKETIO = "socketio",
  CAPACITOR = "capacitor",
  ANDROID = "android",
  GIT = "git",
  GITHUB = "github",
  DOCKER = "docker",
  POSTMAN = "postman",
  PYTHON = "python",
  CPP = "cpp",
  REST_API = "restapi",
  RAZORPAY = "razorpay",
  GHACTIONS = "ghactions",
  VERCEL = "vercel",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "Modern ES6+, async loops & DOM manipulation 🚀💯",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Type safety, robust interfaces and strict contracts 🔒✨",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.REACT]: {
    id: 3,
    name: "react",
    label: "React.js",
    shortDescription: "Reusable component trees, hooks, custom state & slick UIs ⚛️🔥",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NEXTJS]: {
    id: 4,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "App Router, SSR, dynamic routes and production performance ⚡👑",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.TAILWIND]: {
    id: 5,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Responsive utility-first styling, glassmorphism & dark modes 🌪️💅",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.HTMLCSS]: {
    id: 6,
    name: "htmlcss",
    label: "HTML5 & CSS3",
    shortDescription: "Semantic structuring, responsive layouts & CSS animations 🎨📱",
    color: "#e34f26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardIcon: "/assets/keyboard/logos/htmlcss.svg",
    keyboardColor: "#e44d26",
  },
  [SkillNames.NODEJS]: {
    id: 7,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Non-blocking event loop, microservices & async backend architecture 🟢⚙️",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.EXPRESS]: {
    id: 8,
    name: "express",
    label: "Express.js",
    shortDescription: "REST routing, middleware pipelines & token authentication 🚂🛡️",
    color: "#ffffff",
    icon: "https://cdn.simpleicons.org/express/9CA3AF",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#343638",
  },
  [SkillNames.MONGODB]: {
    id: 9,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Document stores, aggregation pipelines & Mongoose modeling 🍃📦",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    keyboardIcon: "/assets/keyboard/logos/mongodb.svg",
    keyboardColor: "#00c51b",
  },
  [SkillNames.FIREBASE]: {
    id: 10,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Firestore, real-time sync, auth & Cloud Messaging (FCM) 🔥📱",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    keyboardIcon: "/assets/keyboard/logos/firebase.svg",
    keyboardColor: "#ffa000",
  },
  [SkillNames.MYSQL]: {
    id: 11,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Relational modeling, indexing, joins and ACID transactions 🐬🗄️",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/mysql.svg",
    keyboardColor: "#00758f",
  },
  [SkillNames.SOCKETIO]: {
    id: 12,
    name: "socketio",
    label: "Socket.io",
    shortDescription: "Real-time bidirectional WebSocket events & room broadcasts ⚡💬",
    color: "#010101",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
    keyboardIcon: "/assets/keyboard/logos/socketio.svg",
    keyboardColor: "#25c2a0",
  },
  [SkillNames.CAPACITOR]: {
    id: 13,
    name: "capacitor",
    label: "Capacitor",
    shortDescription: "Bridging modern web apps into native Android & iOS bundles 📱🌉",
    color: "#119eff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/capacitor/capacitor-original.svg",
    keyboardIcon: "/assets/keyboard/logos/capacitor.svg",
    keyboardColor: "#119eff",
  },
  [SkillNames.ANDROID]: {
    id: 14,
    name: "android",
    label: "Android APK",
    shortDescription: "Native APK packaging, Gradle builds & Google Play publishing 🤖📲",
    color: "#3ddc84",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    keyboardIcon: "/assets/keyboard/logos/android.svg",
    keyboardColor: "#3ddc84",
  },
  [SkillNames.GIT]: {
    id: 15,
    name: "git",
    label: "Git",
    shortDescription: "Branching strategies, history safety, merge conflict resolution 🌿🔒",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 16,
    name: "github",
    label: "GitHub",
    shortDescription: "Code collaboration, PR reviews, release tags & project boards 🐙🚀",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#24292e",
  },
  [SkillNames.DOCKER]: {
    id: 17,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerized environments, Dockerfiles & predictable deploys 🐳📦",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.POSTMAN]: {
    id: 18,
    name: "postman",
    label: "Postman",
    shortDescription: "API testing, automated endpoint assertions & documentation 📬🧪",
    color: "#ff6c37",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postman.svg",
    keyboardColor: "#ff6c37",
  },
  [SkillNames.PYTHON]: {
    id: 19,
    name: "python",
    label: "Python",
    shortDescription: "Data analytics, machine learning scripts, NumPy & Pandas 🐍📊",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#3776ab",
  },
  [SkillNames.CPP]: {
    id: 20,
    name: "cpp",
    label: "C++",
    shortDescription: "Object-oriented programming, memory management & DSA problem solving ⚡💻",
    color: "#00599c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    keyboardIcon: "/assets/keyboard/logos/cpp.svg",
    keyboardColor: "#00599c",
  },
  [SkillNames.REST_API]: {
    id: 21,
    name: "restapi",
    label: "REST APIs",
    shortDescription: "Clean HTTP semantics, pagination, rate limiting & error handling 🌐🔌",
    color: "#4ade80",
    icon: "https://cdn.simpleicons.org/fastapi/4ADE80",
    keyboardIcon: "/assets/keyboard/logos/restapi.svg",
    keyboardColor: "#16a34a",
  },
  [SkillNames.RAZORPAY]: {
    id: 22,
    name: "razorpay",
    label: "Razorpay",
    shortDescription: "Live checkout integration, webhooks, signature verification & payouts 💳💰",
    color: "#0c2340",
    icon: "https://cdn.simpleicons.org/razorpay/0C2340",
    keyboardIcon: "/assets/keyboard/logos/razorpay.svg",
    keyboardColor: "#072654",
  },
  [SkillNames.GHACTIONS]: {
    id: 23,
    name: "ghactions",
    label: "GitHub Actions",
    shortDescription: "Automated CI/CD pipelines, test runners & APK compilation workflows ⚙️🔄",
    color: "#2088ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ghactions.svg",
    keyboardColor: "#2088ff",
  },
  [SkillNames.VERCEL]: {
    id: 24,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Zero-config edge deployments, preview URLs & production hosting ▲☁️",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vercel.svg",
    keyboardColor: "#171717",
  },
};

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  logo?: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [
      { start: "Aug 2026", end: "Present" },
      { start: "Jun 2026", end: "Aug 2026" },
    ],
    title: "Full Stack Developer (Promoted from Intern)",
    company: "CommonNext LLP · Remote",
    logo: "/assets/company_logo/commonnext_logo.svg",
    description: [
      "Developed and shipped 247Shop and Asili247, hyperlocal production marketplaces connecting neighborhood shops with nearby buyers.",
      "Built production REST APIs for auth, order processing, and seller dashboards with Firebase Cloud Messaging (FCM).",
      "Integrated Razorpay payment gateway into marketplace checkout, migrating test keys to production live keys.",
      "Converted mobile web app into Android app using Capacitor, automated APK builds with GitHub Actions CI/CD, and published on Google Play Store.",
      "Handled technical SEO (Google Search Console, GA4, sitemaps, meta tags) and live product catalog sync with Google Shopping.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.FIREBASE,
      SkillNames.RAZORPAY,
      SkillNames.CAPACITOR,
      SkillNames.ANDROID,
      SkillNames.GHACTIONS,
    ],
  },
  {
    id: 2,
    periods: [{ start: "Jul 2024", end: "Aug 2024" }],
    title: "Software Intern, Web Development",
    company: "CodSoft · Remote",
    logo: "/assets/company_logo/codsoft_logo.svg",
    description: [
      "Successfully completed a 4-week internship in Web Development building responsive UI components.",
      "Contributed to frontend and backend application tasks with clean, responsive design practices.",
      "Implemented responsive web features using HTML5, CSS3, JavaScript, React, and REST APIs.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.JS,
      SkillNames.NODEJS,
      SkillNames.MONGODB,
      SkillNames.HTMLCSS,
      SkillNames.REST_API,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Jul 2025", end: "Aug 2025" }],
    title: "AI and Machine Learning Intern",
    company: "SkillifyMe · Remote",
    logo: "/assets/company_logo/skillifyme_logo.svg",
    description: [
      "Completed hands-on applied projects in Python and Machine Learning fundamentals.",
      "Gained practical experience in data analysis and model building with Scikit-learn, NumPy, and Pandas.",
      "Analyzed real-world datasets and implemented predictive machine learning algorithms.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.CPP,
    ],
  },
];

export type EducationItem = {
  id: number;
  school: string;
  degree: string;
  period: string;
  grade: string;
  logo: string;
  description: string;
};

export const EDUCATION: EducationItem[] = [
  {
    id: 1,
    school: "Panipat Institute of Engineering and Technology (PIET), Haryana",
    degree: "B.Tech in Computer Science and Engineering (CSE)",
    period: "2022 - 2026",
    grade: "7.5 CGPA",
    logo: "/assets/education_logo/pietLogo.png",
    description:
      "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Computer Networks, and Full Stack Web & Mobile Development.",
  },
  {
    id: 2,
    school: "Govt. Sr. Sec. School, Panipat",
    degree: "Senior Secondary (12th), Non-Medical | HBSE Board",
    period: "2019 - 2021",
    grade: "91.8%",
    logo: "/assets/education_logo/vpsLogo.png",
    description:
      "Completed Senior Secondary education with distinction in Physics, Chemistry, and Mathematics (Non-Medical).",
  },
  {
    id: 3,
    school: "Giandeep Public Sr. Sec. School, Panipat",
    degree: "Secondary School (10th) | HBSE Board",
    period: "2017 - 2019",
    grade: "76.5%",
    logo: "/assets/education_logo/vpsLogo.png",
    description:
      "Completed foundational Secondary School education with focus on Science, Mathematics, and Computer Applications.",
  },
];

export type AchievementItem = {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  desc: string;
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 1,
    title: "Team Leader — Smart India Hackathon (SIH 2024)",
    subtitle: "Ministry of Education & AICTE",
    badge: "National Hackathon",
    desc: "Led a multidisciplinary engineering team in designing and building a medicine monitoring web application addressing timely pharmaceutical tracking across India.",
  },
  {
    id: 2,
    title: "Finalist — Code Crafter Competition",
    subtitle: "Presented 'Nyay Room' Legal-Aid Project",
    badge: "Competition Finalist",
    desc: "Built and presented an innovative legal dispute management platform with interactive citizen dispute resolution workflows and digital case tracking.",
  },
  {
    id: 3,
    title: "100+ Solved Algorithmic Challenges",
    subtitle: "LeetCode & GeeksforGeeks",
    badge: "DSA & Problem Solving",
    desc: "Consistently solved problems covering Arrays, Dynamic Programming, Trees, Binary Search, and Graphs to strengthen foundational software engineering depth.",
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
