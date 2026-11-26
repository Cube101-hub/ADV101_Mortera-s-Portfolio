export const portfolioData = {
  profile: {
    name: "Jhames Lawrence V. Mortera",
    email: "jaaamesmortera@gmail.com",
    github: "https://github.com/Cube101-hub",
    website: "https://morteraportfolio.vercel.app",
    resumeUrl: "./assets/resume.pdf",
    location: "Davao City, Philippines",
    status: "Open to Internships & Collaborations",
    role: "BSIT 2nd Year · Holy Cross of Davao College",
    bio: "I build Android applications with Java and Firebase, alongside C++ and web projects. As HCDC Arnis Team president, I also lead student athletes and coordinate club initiatives.",
    currentFocus: "Android + Firebase · modular JavaScript · hardware/system diagnostics",
    personalBackground: "Collegiate Arnis · music",
    photo: "assets/profile.jpg",
  },
  projects: [
    {
      index: "01",
      title: "Android Cloud Auth & Realtime App",
      category: "Mobile",
      description: "An Android app connecting secure sign-in with live cloud data.",
      tags: ["Java", "Android Studio", "Firebase"],
      overview:
        "An Android application concept exploring authenticated access and responsive, real-time data flows.",
      problem:
        "Mobile experiences need a secure, dependable way to manage identity and keep information current.",
      solution:
        "Combines Firebase authentication with realtime data patterns in an Android-first workflow.",
      testingNotes:
        "Check Android builds on physical devices through USB debugging and investigate device or system behavior during testing.",
    },
    {
      index: "02",
      title: "HCDC Arnis Team Directory & Identity System",
      category: "Systems & Web",
      description: "A focused directory and visual identity for the HCDC Arnis Team.",
      tags: ["HTML", "CSS", "JavaScript"],
      overview:
        "A web directory concept that presents the organization and its members through a consistent visual identity.",
      problem:
        "Organization information and identity need a clear, welcoming home for students and the campus community.",
      solution:
        "Pairs a straightforward web directory with cohesive branding and a responsive, user-focused layout.",
    },
    {
      index: "03",
      title: "C++ Data Structures & Console System",
      category: "Systems & Web",
      description: "A console-based exploration of algorithms and structured data.",
      tags: ["C++", "Algorithms"],
      overview:
        "A coursework project placeholder for applying algorithmic thinking to a small console-based system.",
      problem:
        "Core data structures become easier to understand when their behavior is applied to practical problems.",
      solution:
        "Uses C++ console exercises to explore data organization, algorithms, and object-oriented design.",
    },
  ],
  engineeringNotes: {
    summary: "A lightweight portfolio built with browser-native tools.",
    points: [
      {
        label: "Modular ES6",
        detail: "Data, shared DOM utilities, and focused UI components live in separate modules.",
      },
      {
        label: "Dynamic DOM",
        detail: "JavaScript renders semantic interface elements from reusable component functions.",
      },
      {
        label: "No UI framework",
        detail: "The interface uses vanilla JavaScript and native browser APIs with zero external UI frameworks.",
      },
      {
        label: "Why this structure",
        detail: "Clear responsibilities make the portfolio easier to maintain and extend without extra framework overhead.",
      },
    ],
  },
  experience: [
    {
      dates: "2026 — Present",
      title: "Club President, HCDC Arnis Team",
      institution: "Holy Cross of Davao College",
      impact:
        "Coordinating athletes and officers, preparing official documentation for the Office of Student Affairs, and developing the club emblem and directory.",
    },
    {
      dates: "2025 — Present",
      title: "BS in Information Technology (2nd Year)",
      institution: "Holy Cross of Davao College",
      impact:
        "Focusing on object-oriented programming, mobile development, and web technologies.",
    },
  ],
  certifications: [
    {
      title: "C++ Programming 1 — Certificate of Completion",
      courseSection: "CC102-1D · Computer Programming 1",
      issuer: "CodeChum",
      dateIssued: "Dec. 15, 2025",
      score: "1223 / 1315",
      verifyUrl: "https://hcdc.codechum.com/certificates/20505",
      pdfUrl: "./assets/MorteraJhamesLawrence-19950.pdf",
    },
  ],
  skills: [
    {
      label: "Languages",
      values: ["Java", "C++", "JavaScript (ES6+)", "HTML5", "CSS3"],
    },
    {
      label: "Platforms",
      values: ["Android Studio", "Web Development", "Responsive UI"],
    },
    {
      label: "Tools & Backend",
      values: ["Firebase", "Git", "GitHub"],
    },
  ],
  contact: {
    location: "Davao City, Philippines",
  },
};
