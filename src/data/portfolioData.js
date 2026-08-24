import iscale from "../images/iscale.webp";
import bigulMf from "../images/bigulmf.webp";
import bonanzaMf from "../images/bonanza.webp";
import bigulStock from "../images/bigulStock.webp";
import fundooApp from "../images/fundoo.webp";
import indiaVegetable from "../images/india vegetable.webp";
import sbquizzes from "../images/sbQuizzes.webp";
import jyotideep from "../images/jyotideep.webp";
import rasoi from "../images/rasoi.webp";
import trendmicro from "../images/trendmicro.jpg";
import findmytutor from "../images/findmytutor.jpg";


export const personalInfo = {
  name: "Narendra Baviskar",
  role: "Flutter Developer",
  tagline: "Crafting seamless mobile experiences with Flutter & Dart",
  bio: "Flutter Developer with 5+ years of experience in mobile and front-end development specializing in Flutter, React Native, and React.js. Currently working at Bonanza Portfolio Ltd, developing scalable financial applications and enhancing user experiences. Passionate about building high-performance applications and continuously learning new technologies.",
  email: "narendrab22kar9@gmail.com",
  secondaryEmail: "narendrabaviskar9@gmail.com",
  github: "https://github.com/NaruB22skar/portfolio/blob/narendra/README.md",
  linkedin: "https://linkedin.com/in/narendra-baviskar-94114a117",
  youtubeLink:"https://www.youtube.com/@nbinvestmenthub",
  location: "India",
  available: true,
};

export const skills = [
  { name: "Flutter", level: 95, category: "Mobile" },
  { name: "Dart", level: 90, category: "Mobile" },
  { name: "Firebase", level: 85, category: "Backend" },
  { name: "REST API", level: 88, category: "Backend" },
  { name: "GetX", level: 90, category: "State Mgmt" },
  { name: "Provider", level: 85, category: "State Mgmt" },
  { name: "Bloc", level: 80, category: "State Mgmt" },
  { name: "Android", level: 78, category: "Mobile" },
  { name: "Java", level: 75, category: "Language" },
  { name: "Kotlin", level: 72, category: "Language" },
  { name: "React.js", level: 80, category: "Web" },
  { name: "JavaScript", level: 82, category: "Language" },
  { name: "TypeScript", level: 75, category: "Language" },
  { name: "Tailwind CSS", level: 85, category: "Web" },
  { name: "Git", level: 88, category: "Tools" },
  { name: "Figma", level: 78, category: "Tools" },
  { name: "Shorebird", level: 78, category: "Deployment" },
  { name: "Flavors", level: 78, category: "Configuration" },
  { name: "Clevertap", level: 78, category: "Analytics" },
];

export const experience = [
  {
    id: 1,
    role: "Senior Flutter Developer",
    company: "Bonanza portfolio pvt ltd",
    duration: "2024 – Present",
    location: "Indore, India",
    description: "Leading Flutter development for fintech mobile applications serving 100K+ users. Architected scalable app structure using Bloc pattern and Firebase backend.",
    achievements: [
      "Reduced app crash rate by 40% through robust error handling",
      "Implemented CI/CD pipeline cutting release time by 60%",
      "Mentored 3 junior developers on Flutter best practices",
    ],
  },
  {
    id: 2,
    role: "SoftWare Developer",
    company: "Devyani technologic pvt ltd",
    duration: "2022 – 2024",
    location: "Indore, India",
    description: "Developed 5+ cross-platform mobile apps for clients across e-commerce, healthcare, and food delivery domains.",
    achievements: [
      "Built food delivery app with real-time tracking (50K+ downloads)",
      "Integrated Razorpay & Stripe payment gateways",
      "Optimized app performance achieving 4.7★ Play Store rating",
    ],
  },
  {
    id: 3,
    role: "Android Developer Intern",
    company: "Infocentroid software solution pvt ltd",
    duration: "2021 – 2022",
    location: "Indore, India",
    description: "Started career building native Android applications using Java and Kotlin. Learned core mobile development principles and Agile methodology.",
    achievements: [
      "Developed expense tracker app as solo project",
      "Integrated Google Maps SDK for location-based features",
      "Contributed to 3 production Android apps",
    ],
  },
];

export const projects = {

  flutter: [
    {
      id: 1,
      title: "MF Mobile App",
      description: "Mutual fund investment platform with SIP/Lumpsum, fund comparison, portfolio analyzer, and smart sync for 4000+ funds.",
      tags: ["Flutter", "Dart", "Firebase", "REST API", "GetX", "Shorebird", "Flavor","clevertap"],
      highlights: ["1K+ Downloads", "4.3★ Rating", "Real-time Data"],
      color: "from-purple-600 to-blue-600",
      icon: bigulMf,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.bigulmf&hl=en_IN",
    },
     {
      id: 2,
      title: "Bonanza MF",
      description: "Same platform, different brand. Multi-flavor single codebase serving Bonanza clients.",
      tags: ["Flutter", "Dart", "Firebase", "REST API", "GetX", "Shorebird", "Flavor","clevertap"],
      highlights: ["200+ Downloads", "4.3★ Rating", "Real-time Data"],
      color: "from-purple-600 to-blue-600",
      icon: bonanzaMf,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.bonanza_mf&hl=en_IN",
    },
    {
      id: 3,
      title: "Bigul: Stocks, Algos, Options",
      description: "Primary trading app powered by Bonanza Group. My SDKs (Payment Gateway, KYC Modification, KYC Onboarding) are integrated here.",
      tags: ["Flutter", "Bloc", "Firebase", "Biometric", "Encryption"],
      highlights: ["Bank-grade Security", "Biometric Auth", "1.21K+ Users"],
      color: "from-green-600 to-teal-600",
      icon: bigulStock,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.bigul.invest",
    },
    {
      id: 4,
      title: "Bigul Global Investments",
      description: "US market investing app. My SDKs (Payment Gateway, KYC Modification, KYC Onboarding) are integrated here.",
      tags: ["Flutter", "Bloc", "Firebase", "Biometric", "Encryption"],
      highlights: ["Bank-grade Security", "Biometric Auth", "1K+ Users"],
      color: "from-green-600 to-teal-600",
      icon: bigulStock,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.bigul.viewtrade&pcampaignid=web_share",
    },
    {
      id: 5,
      title: "Fundoo",
      description: "Fundoo helps users discover nearby events, dining, entertainment, and family activities. Save favorites, invite friends, and book events with ease through the app.",
      tags: ["Flutter", "GetX", "Google Maps", "Razorpay", "Firebase"],
      highlights: ["Location-based Discovery", "Event Booking", "3.6★ Rating"],
      color: "from-orange-500 to-red-500",
      icon: fundooApp,
      github: "#",
      live: "#",
    },
    {
      id: 6,
      title: "India Vegetable",
      description: "India Vegetable is a trusted online app for buying fresh Fruits, vegetables, non-veg and dairy items instantly. Currently in partnership with trusted hypermarkets more. Get fresh fruits, vegetables, non-veg and dairy items easy.",
      tags: ["Flutter", "GetX", "Google Maps", "Razorpay", "Firebase"],
      highlights: ["10K+ Users","Location-based Discovery", "Event Booking", "4.4★ Rating"],
      color: "from-orange-500 to-red-500",
      icon: indiaVegetable,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.logixhunt.indiaVegetable&pcampaignid=web_share",
    },
    {
      id: 7,
      title: "The iScale",
      description: "The iScale is an upskilling platform that empowers students, freshers, and professionals with affordable, industry-focused learning programs to bridge skill gaps and accelerate career growth.",
      tags: ["Flutter", "GetX", "Firebase", "REST API", "Razorpay"],
      highlights: ["50K+ Users", "3.6★ Rating", "Online Learning"],
      color: "from-orange-500 to-red-500",
      icon: iscale,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.logixhunt.ihhpet&pcampaignid=web_share",
    },
    {
      id: 8,
      title: "SB Quizzes",
      description: "Interactive quiz platform on current affairs and academics.",
      tags: ["Flutter", "Provider", "Razorpay", "Firebase"],
      highlights: ["50K+ Users", "3.7★ Rating"],
      color: "from-orange-500 to-red-500",
      icon: sbquizzes,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.logixhunt.sbquizzes&pcampaignid=web_share",
    },
    {
      id: 9,
      title: "Jyoti Deep",
      description: "Home appliances e-commerce platform.",
      tags: ["Flutter", "Dart", "GetX", "Razorpay"],
      highlights: ["100+ Downloads", "3.0★ Rating", "E-Commerce"],
      color: "from-blue-600 to-cyan-600",
      icon: jyotideep,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.logixhunt.jyotideep",
    },
    {
      id: 10,
      title: "Online Rasoi",
      description: "Restaurant management system with POS, billing, and order management.",
      tags: ["Flutter", "Dart", "GetX", "Razorpay"],
      highlights: ["100+ Downloads", "5.0★ Rating", "POS & Billing"],
      color: "from-amber-500 to-orange-500",
      icon: rasoi,
      github: "#",
      live: "https://play.google.com/store/apps/details?id=com.logixhunt.onlineRasoi",
    },
  ],
react: [
  {
    id: 1,
    title: "Partner Console",
    description:
      "A comprehensive partner management platform built for financial advisors and distributors. Developed multiple modules including client onboarding, marketing content management, reports, authentication, dashboard analytics, and API integrations with responsive UI.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "REST API"],
    highlights: [
      "Partner Management",
      "Marketing Content",
      "Responsive Dashboard"
    ],
    color: "from-violet-600 to-purple-600",
    icon: "💼",
    github: "https://github.com/yourusername/partner-console",
    live: "https://ba.bigul.co",
  },

  {
    id: 2,
    title: "Bigul Dashboard",
    description:
      "A financial dashboard for managing client investments, reports, portfolio insights, transactions, and analytics. Integrated multiple REST APIs, implemented secure authentication, dynamic tables, charts, and responsive layouts for a seamless user experience.",
    tags: ["React.js", "TypeScript", "Tailwind CSS", "REST API"],
    highlights: [
      "Portfolio Analytics",
      "Client Management",
      "Interactive Reports"
    ],
    color: "from-cyan-500 to-blue-500",
    icon: "📊",
    github: "https://github.com/yourusername/bigul-dashboard",
    live: "https://dashboard.bigul.co",
  },

  {
    id: 3,
    title: "Bigul Mutual Fund",
    description:
      "A production-grade fintech mobile application for mutual fund investments. Worked on SIP, STP, SWP, Switch, Portfolio, Reports, Cashfree payment integration, OTP authentication, and performance optimization while collaborating with cross-functional teams.",
    tags: ["Flutter", "Dart", "REST API", "Firebase"],
    highlights: [
      "Mutual Fund Investment",
      "Cashfree Integration",
      "Production App"
    ],
    color: "from-emerald-500 to-green-500",
    icon: "📱",
    github: "https://github.com/yourusername/bigul-mutual-fund",
    live: "https://bigul.co/mutual-funds",
  },

  {
    id: 4,
    title: "Trend Micro",
    description:
      "A global enterprise cybersecurity platform delivering AI-powered threat detection, cloud security, risk exposure management, and unified XDR solutions to safeguard hybrid enterprises worldwide.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "REST API", "Cybersecurity"],
    highlights: [
      "AI Threat Detection",
      "Cloud & Enterprise Security",
      "Unified XDR Platform"
    ],
    color: "from-red-600 to-rose-600",
    icon: trendmicro,
    github: "#",
    live: "https://www.trendmicro.com/",
  },

  {
    id: 5,
    title: "Find My Tutor UAE",
    description:
      "A leading EdTech tutor-matching web application connecting students and parents in Dubai and across the UAE with verified expert tutors across all academic subjects and grade levels.",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "REST API", "EdTech"],
    highlights: [
      "Tutor & Student Matching",
      "Dubai & UAE Coverage",
      "Interactive Subject Finder"
    ],
    color: "from-amber-500 to-orange-600",
    icon: findmytutor,
    github: "#",
    live: "https://findmytutoruae.com/",
  },
]
};

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: " Electronics and Communications Engineering",
    institution: "Thakur shiv kumar singh memorial engineering college",
    duration: "2012 – 2016",
    grade: "6.5 CGPA",
  },
  {
    degree: "Higher Secondary Certificate",
    field: "Science (PCM)",
    institution: "MP Borad",
    duration: "2011 – 2012",
    grade: "61%",
  },
  {
    degree: "Higher Secondary Certificate",
    field: "10th",
    institution: "MP Board",
    duration: "20069 – 2010",
    grade: "78%",
  },
];

export const certifications = [
  {
    name: "Seed Certified Technology Specialist Next Generation Software testing",
    issuer: "SEED Infotech Ltd",
    year: "2018",
    icon: "🏆",
  },
  {
    name: "Automation Specialist Level 1",
    issuer: "Tricentis",
    year: "2018",
    icon: "🔥",
  },
  {
    name: "Japanese-Language Proficiency Test",
    issuer: "Yen Academy - Study Abroad in Japan, Jobs in Japan, Training and Recruiting Indore",
    year: "2019",
    icon: "⛩️",
  },
];
