import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useDragControls } from "motion/react";
import {
  X,
  Minus,
  Maximize2,
  Minimize2,
  FolderOpen,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

// ==================== PROJECTS ====================

const projects = [
  {
    name: "Learning Management System",
    description:
      "A full-stack Learning Management System built with the MERN stack, designed to simplify online education for students and instructors. The platform enables instructors to create and manage courses, upload lectures, and monitor enrollments, while students can explore courses, enroll, and track their learning progress. Features include secure JWT authentication, role-based access control, AI-powered lecture summaries and learning assistance, and RESTful APIs. Built with React, Redux Toolkit, RTK Query, Node.js, Express.js, and MongoDB, and deployed using Netlify and Render.",
    stack: "React • Redux Toolkit • RTK Query • Node.js • MongoDB",
    github: "https://github.com/rahulsonale/Learning_Management_System",
    demo: "https://lms-frontend-ra.netlify.app/",
  },
  {
    name: "WanderTravel",
    description:
      "A full-stack travel listing platform that allows users to discover destinations, explore accommodations, and create and manage their own travel listings. Built using Node.js, Express.js, MongoDB, and EJS, the application supports complete CRUD operations, secure user authentication with Passport.js, and session-based authorization. Integrated Cloudinary for image uploads and storage, along with server-side validation and centralized error handling to improve reliability and user experience.",
    stack: "Node.js • Express • MongoDB • EJS • Cloudinary",
    github: "https://github.com/rahulsonale/WanderTravel",
    demo: "https://wandertravel.onrender.com/listings",
  },
];

// ==================== SKILLS ====================

const skills = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "Redux Toolkit",
    "RTK Query",
    "Tailwind CSS",
  ],
  Backend: ["Node.js", "Express.js", "REST APIs", "Passport.js"],
  Database: ["MongoDB", "Mongoose", "SQL"],
  Tools: ["Git", "GitHub", "Postman", "Playwright", "VS Code"],
};

// ==================== EXPERIENCE MISSIONS ====================

const experienceMissions = [
  {
    id: "01",
    title: "Archaeological-Sensitive-Area-Bot",
    category: "RESEARCH AUTOMATION",
    icon: "🏛️",
    color: "#b7ff36",
    description:
      "Worked on an automation task related to archaeological-sensitive areas.",
    technologies: [],
  },
  {
    id: "02",
    title: "Court_case_Search",
    category: "LEGAL AUTOMATION",
    icon: "⚖️",
    color: "#ffdc70",
    description: "Worked on a court case search automation task.",
    technologies: [],
  },
  {
    id: "03",
    title: "Document Extractor",
    category: "AI & DOCUMENT PROCESSING",
    icon: "📄",
    color: "#ff91b5",
    description:
      "Developed document extraction workflows for PDFs and images. Used AI-based extraction, OCR, and image preprocessing to retrieve structured information from different document formats.",
    technologies: ["Node.js", "Gemini", "Tesseract.js", "Sharp"],
  },
  {
    id: "04",
    title: "DRT BOT",
    category: "LEGAL WORKFLOW AUTOMATION",
    icon: "🏦",
    color: "#a5c9ff",
    description: "Worked on a DRT-related automation task.",
    technologies: [],
  },
  {
    id: "05",
    title: "Jantry Bot",
    category: "PROPERTY DATA AUTOMATION",
    icon: "🗺️",
    color: "#c4a1ff",
    description: "Worked on a Jantry-related automation task.",
    technologies: [],
  },
  {
    id: "06",
    title: "Maha RERA",
    category: "REAL ESTATE AUTOMATION",
    icon: "🏢",
    color: "#ffb86b",
    description:
      "Developed browser automation to navigate MahaRERA project records, access legal reports, capture screenshots, and extract structured information for Excel reporting.",
    technologies: ["Node.js", "Playwright", "Excel"],
  },
  {
    id: "07",
    title: "NCLT Bot",
    category: "CASE HISTORY AUTOMATION",
    icon: "⚖️",
    color: "#93e0d0",
    description:
      "Worked on a Playwright-based bot to search NCLT case histories, handle dynamic page interactions, and organize retrieved case information using MongoDB.",
    technologies: ["Playwright", "Node.js", "MongoDB"],
  },
  {
    id: "08",
    title: "Property Extention",
    category: "CHROME EXTENSION DEVELOPMENT",
    icon: "🧩",
    color: "#f9a8d4",
    description:
      "Developed a Chrome extension with an Angular side-panel interface for selecting property platforms and opening supported real estate websites in browser tabs.",
    technologies: ["JavaScript", "Angular", "Chrome Extension", "Manifest V3"],
  },
];

// ==================== ABOUT RAHUL ====================

function AboutContent() {
  const stats = [
    { label: "MAIN STACK", value: "MERN", color: "#b7ff36" },
    { label: "BUILD MODE", value: "ACTIVE", color: "#ffdc70" },
    { label: "PROJECTS", value: "02+", color: "#ff91b5" },
    { label: "SPECIAL SKILL", value: "AUTOMATION", color: "#a5c9ff" },
  ];

  const abilities = [
    { name: "Frontend Development", width: "90%" },
    { name: "Backend Development", width: "85%" },
    { name: "Problem Solving", width: "80%" },
    { name: "Automation", width: "85%" },
  ];

  const achievements = [
    {
      icon: "🚀",
      title: "FULL STACK BUILDER",
      description: "Built and deployed MERN applications.",
    },
    {
      icon: "🤖",
      title: "AUTOMATION WIZARD",
      description: "Created browser bots and extraction tools.",
    },
    {
      icon: "🎓",
      title: "ENGINEER UNLOCKED",
      description: "Graduated with a B.E. in 2025.",
    },
    {
      icon: "🧩",
      title: "PROBLEM SOLVER",
      description: "Practicing DSA and JavaScript challenges.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Player Profile Header */}
      <div className="border-4 border-black bg-[#17251d] p-5 text-white shadow-[5px_5px_0_#111]">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-bold text-[#b7ff36]">
            PLAYER_PROFILE.EXE
          </span>

          <span className="flex items-center gap-2 font-mono text-[10px] text-lime-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
            ONLINE
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center border-4 border-black bg-[#b7ff36] text-5xl shadow-[4px_4px_0_#ff91b5]">
            👨‍💻
          </div>

          <div>
            <p className="mb-2 text-[10px] text-lime-300">
              PLAYER 001 / DEVELOPER MODE
            </p>

            <h3 className="text-2xl font-black tracking-tight">RAHUL SONALE</h3>

            <p className="mt-2 text-xs font-bold text-[#b7ff36]">
              FULL STACK / MERN DEVELOPER
            </p>

            <span>📍 Pune, India</span>

            <span>🎓 B.E</span>

            <a
              href="mailto:rahulsonale002@gmail.com"
              className="transition-colors hover:text-[#b7ff36]"
            >
              ✉️ rahulsonale002@gmail.com
            </a>

            <a
              href="tel:+919370367790"
              className="transition-colors hover:text-[#b7ff36]"
            >
              📞 +91 9370367790
            </a>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="border-2 border-black bg-[#ffdc70] p-5 shadow-[4px_4px_0_#111]">
        <p className="mb-3 text-xs font-black">&gt; WHO IS THIS GUY?</p>

        <p className="text-sm font-bold leading-7">
          Hey there! 👋 I'm Rahul — a developer who loves turning ideas into
          interactive experiences and solving real-world problems with code.
        </p>

        <p className="mt-3 text-sm leading-7">
          I build full-stack applications with the MERN stack, experiment with
          automation, and enjoy figuring out how things work behind the scenes.
          From React interfaces to backend APIs, I like building things that are
          both useful and fun.
        </p>
      </div>

      {/* Developer Stats */}
      <div>
        <h3 className="mb-3 text-sm font-black">⚡ DEVELOPER STATS</h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-2 border-black p-3 text-center shadow-[3px_3px_0_#111]"
              style={{ backgroundColor: stat.color }}
            >
              <p className="break-words text-xs font-black">{stat.value}</p>

              <p className="mt-2 text-[9px] font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Bars */}
      <div className="border-2 border-black bg-white p-5 shadow-[4px_4px_0_#111]">
        <h3 className="mb-5 text-sm font-black">🎮 CHARACTER ABILITIES</h3>

        {abilities.map((skill) => (
          <div key={skill.name} className="mb-4 last:mb-0">
            <div className="mb-2 text-xs font-bold">{skill.name}</div>

            <div className="h-4 overflow-hidden border-2 border-black bg-gray-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: skill.width }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="h-full bg-[#b7ff36]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div>
        <h3 className="mb-3 text-sm font-black">🏆 ACHIEVEMENTS UNLOCKED</h3>

        <div className="grid gap-3 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="flex gap-3 border-2 border-black bg-[#e6f3d5] p-3 shadow-[3px_3px_0_#111]"
            >
              <span className="text-2xl">{achievement.icon}</span>

              <div>
                <p className="text-xs font-black">{achievement.title}</p>

                <p className="mt-1 text-[11px] leading-5">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Mission */}
      <div className="border-4 border-black bg-[#17251d] p-5 text-white shadow-[5px_5px_0_#111]">
        <p className="mb-3 text-xs font-bold text-[#b7ff36]">
          🎯 CURRENT MISSION
        </p>

        <h3 className="text-lg font-black">BUILD. LEARN. LEVEL UP.</h3>

        <p className="mt-3 text-sm leading-6 text-gray-200">
          Currently exploring opportunities as a Full Stack, MERN Stack, or
          React Developer, while continuing to improve my development and
          problem-solving skills.
        </p>

        <p className="mt-4 text-xs font-bold text-lime-300">
          STATUS: READY FOR THE NEXT CHALLENGE_
          <span className="ml-1 animate-pulse">▌</span>
        </p>
      </div>
    </div>
  );
}

// ==================== EXPERIENCE CONTENT ====================

function ExperienceContent() {
  const [activeMission, setActiveMission] = useState(0);

  const [filter, setFilter] = useState("ALL");

  const filters = ["ALL", "LEGAL", "PROPERTY", "DOCUMENT", "RESEARCH"];

  const filteredMissions = experienceMissions.filter((mission) => {
    if (filter === "ALL") return true;

    const searchableText = `${mission.title} ${mission.category}`.toUpperCase();

    if (filter === "PROPERTY") {
      return (
        searchableText.includes("PROPERTY") ||
        searchableText.includes("REAL ESTATE")
      );
    }

    return searchableText.includes(filter);
  });

  return (
    <div className="space-y-6">
      {/* Career Header */}
      <div className="border-4 border-black bg-[#17251d] p-5 text-white shadow-[5px_5px_0_#111]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-bold text-[#b7ff36]">
            CAREER_LOG.EXE / ENTRY_001
          </span>

          <span className="flex items-center gap-1 border border-[#b7ff36] bg-[#294332] px-2 py-1 text-[10px] font-bold text-[#b7ff36]">
            <CheckCircle2 size={12} />
            INTERNSHIP COMPLETED
          </span>
        </div>

        <h3 className="text-xl font-black sm:text-2xl">
          SOFTWARE ENGINEER INTERN
        </h3>

        <p className="mt-3 text-sm font-bold text-[#b7ff36]">
          YPP MyKiranaHub Pvt. Ltd.
        </p>

        <p className="mt-2 text-xs text-gray-300">
          📍 Pune, India · Sep 28 – Oct 30, 2026
        </p>

        <p className="mt-4 text-sm leading-6 text-gray-200">
          Worked on automation bots, browser extensions, legal and real-estate
          data workflows, and intelligent document processing tools.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            value: "08",
            label: "TASKS",
            color: "#b7ff36",
          },
          {
            value: "01",
            label: "INTERNSHIP",
            color: "#ffdc70",
          },
          {
            value: "2026",
            label: "YEAR",
            color: "#ff91b5",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border-2 border-black p-3 text-center shadow-[3px_3px_0_#111]"
            style={{ backgroundColor: stat.color }}
          >
            <p className="text-lg font-black">{stat.value}</p>

            <p className="mt-1 text-[9px] font-bold">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Mission Selection */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-black">🎮 SELECT A MISSION</h3>

          <span className="text-[10px] font-bold text-green-800">
            {String(filteredMissions.length).padStart(2, "0")} VISIBLE
          </span>
        </div>

        {/* Filter Buttons */}
        <div className="mb-5 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilter(item);
                setActiveMission(null);
              }}
              aria-pressed={filter === item}
              className={`border-2 border-black px-3 py-2 text-[10px] font-black transition-colors ${
                filter === item
                  ? "bg-[#b7ff36] shadow-[3px_3px_0_#111]"
                  : "bg-white hover:bg-[#e6f3d5]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mission Cards */}
        <div className="space-y-3">
          {filteredMissions.map((mission) => {
            const missionIndex = experienceMissions.findIndex(
              (item) => item.id === mission.id,
            );

            const isActive = activeMission === missionIndex;

            return (
              <div
                key={mission.id}
                className="overflow-hidden border-2 border-black bg-white shadow-[4px_4px_0_#111]"
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => {
                    setActiveMission(isActive ? null : missionIndex);
                  }}
                  className={`flex w-full items-center gap-3 p-4 text-left transition-colors ${
                    isActive ? "bg-[#e6f3d5]" : "bg-white hover:bg-[#f3f7e9]"
                  }`}
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black text-xl"
                    style={{ backgroundColor: mission.color }}
                  >
                    {mission.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold text-green-800">
                      MISSION {mission.id}
                    </p>

                    <h4 className="mt-1 break-words text-xs font-black sm:text-sm">
                      {mission.title}
                    </h4>

                    <p className="mt-1 text-[9px] text-gray-600">
                      {mission.category}
                    </p>
                  </div>

                  <motion.span
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>

                {/* Expandable Details */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="mission-details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t-2 border-black p-4">
                        <div>
                          <p className="mb-2 text-[10px] font-black text-green-800">
                            ⚡ MISSION DETAILS
                          </p>

                          <p className="text-xs leading-6">
                            {mission.description}
                          </p>
                        </div>

                        {mission.technologies.length > 0 && (
                          <div>
                            <p className="mb-3 text-[10px] font-black text-green-800">
                              🛠 TECH STACK
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {mission.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="border-2 border-black bg-[#b7ff36] px-2 py-1 text-[10px] font-bold"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="border-l-4 border-green-700 bg-[#f3f7e9] p-3">
                          <p className="text-[10px] font-bold text-green-900">
                            &gt; TASK LOG AVAILABLE
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Career Timeline */}
      <div className="border-2 border-black bg-[#ffdc70] p-5 shadow-[4px_4px_0_#111]">
        <h3 className="mb-5 text-sm font-black">🗺 CAREER TIMELINE</h3>

        <div className="space-y-5 border-l-4 border-black pl-5">
          {[
            {
              year: "2025",
              title: "ENGINEERING GRADUATION",
              description: "Completed B.E. Electrical Engineering.",
              color: "#ff91b5",
            },
            {
              year: "2026",
              title: "SOFTWARE DEVELOPMENT TRAINING",
              description:
                "Developed MERN stack skills and built full-stack applications.",
              color: "#b7ff36",
            },
            {
              year: "SEP – OCT 2026",
              title: "SOFTWARE ENGINEER INTERNSHIP",
              description:
                "Worked across eight automation and development tasks.",
              color: "#a5c9ff",
            },
          ].map((event) => (
            <div key={event.title} className="relative">
              <span
                className="absolute -left-[29px] top-1 h-3 w-3 border-2 border-black"
                style={{ backgroundColor: event.color }}
              />

              <p className="text-[10px] font-bold">{event.year}</p>

              <p className="mt-1 text-xs font-black">{event.title}</p>

              <p className="mt-1 text-xs leading-5">{event.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Mission */}
      <div className="border-4 border-black bg-[#17251d] p-5 text-white shadow-[5px_5px_0_#111]">
        <p className="text-xs font-bold text-[#b7ff36]">
          🚀 NEXT LEVEL UNLOCKING...
        </p>

        <h3 className="mt-3 text-lg font-black">
          READY FOR THE NEXT CHALLENGE
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-200">
          Looking for opportunities to contribute to meaningful products, grow
          as a developer, and solve interesting engineering problems.
        </p>

        <p className="mt-4 animate-pulse text-[10px] font-bold text-[#b7ff36]">
          &gt; SEARCHING FOR NEXT MISSION_
        </p>
      </div>
    </div>
  );
}

// ==================== MAIN DESKTOP WINDOW ====================

export default function DesktopWindow({
  activeWindow,
  onClose,
  onMinimize,
  isMinimized = false,
}) {
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();

  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (!activeWindow || isMinimized) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeWindow, isMinimized, onClose]);

  useEffect(() => {
    setIsMaximized(false);
  }, [activeWindow]);

  function renderContent() {
    switch (activeWindow) {
      case "Projects":
        return (
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className="border-2 border-black bg-white p-4 shadow-[4px_4px_0_#111]"
              >
                <h3 className="font-bold">
                  {String(index + 1).padStart(2, "0")}. {project.name}
                </h3>

                <p className="mt-2 text-sm leading-6">{project.description}</p>

                <p className="mt-3 text-xs font-bold text-green-800">
                  {project.stack}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-black px-3 py-2 text-xs text-white"
                    >
                      GitHub <ExternalLink size={12} />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-lime-300 px-3 py-2 text-xs text-black"
                    >
                      Live Demo <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      case "Skills":
        return (
          <div className="space-y-5">
            {Object.entries(skills).map(([category, items]) => (
              <section key={category}>
                <h3 className="mb-2 font-bold uppercase">{category}</h3>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="border-2 border-black bg-lime-200 px-3 py-2 text-xs font-bold shadow-[2px_2px_0_#111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        );

      case "About Rahul":
        return <AboutContent />;

      case "Experience":
        return <ExperienceContent />;

      case "Contact":
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-black">LET'S BUILD SOMETHING!</h3>

              <p className="mt-3 text-sm leading-6">
                I'm open to Full Stack, MERN Stack, and React Developer
                opportunities. Have a project, opportunity, or collaboration in
                mind? Let's connect!
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:rahulsonale002@gmail.com"
                className="flex items-center justify-between border-2 border-black bg-white p-4 font-bold hover:bg-lime-200"
              >
                <span className="break-all text-xs sm:text-sm">
                  rahulsonale002@gmail.com
                </span>

                <ExternalLink size={16} className="shrink-0" />
              </a>

              <a
                href="https://github.com/rahulsonale"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-2 border-black bg-white p-4 font-bold hover:bg-lime-200"
              >
                <span>GitHub Profile</span>
                <ExternalLink size={16} />
              </a>

              <a
                href={`${import.meta.env.BASE_URL}Rahul_Sonale_Resume.pdf`}
                download="Rahul_Sonale_Resume.pdf"
                className="flex items-center justify-between border-2 border-black bg-[#b7ff36] p-4 font-bold hover:bg-lime-300"
              >
                <span>Download Resume</span>
                <ExternalLink size={16} />
              </a>
            </div>

            <p className="border-l-4 border-green-700 pl-3 text-xs">
              STATUS: OPEN TO OPPORTUNITIES
            </p>
          </div>
        );

      default:
        return <p>File not found.</p>;
    }
  }

  return (
    <AnimatePresence>
      {activeWindow && !isMinimized && (
        <motion.div
          key="desktop-overlay"
          ref={constraintsRef}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            key={activeWindow}
            drag={!isMaximized}
            dragListener={false}
            dragControls={dragControls}
            dragMomentum={false}
            dragConstraints={constraintsRef}
            initial={{
              opacity: 0,
              scale: 0.85,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.85,
              y: 20,
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWindow} window`}
            className={`flex min-h-0 flex-col border-4 border-black bg-[#f4efd9] text-black shadow-[10px_10px_0_#111] ${
              isMaximized
                ? "h-full w-full max-w-none"
                : "max-h-[85vh] w-full max-w-2xl"
            }`}
          >
            {/* Window Title Bar */}
            <div
              onPointerDown={(event) => {
                if (!isMaximized) {
                  dragControls.start(event);
                }
              }}
              className="flex touch-none cursor-move items-center justify-between gap-3 border-b-4 border-black bg-[#b7ff36] p-4"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FolderOpen size={20} className="shrink-0" />

                <span className="truncate font-mono text-xs font-black sm:text-sm">
                  {activeWindow.toUpperCase().replaceAll(" ", "_")}
                  .EXE
                </span>
              </div>

              {/* Window Controls */}
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={onMinimize}
                  aria-label="Minimize window"
                  className="border-2 border-black bg-yellow-300 p-1 hover:bg-yellow-400"
                >
                  <Minus size={16} />
                </button>

                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => {
                    setIsMaximized((prev) => !prev);
                  }}
                  aria-label={
                    isMaximized ? "Restore window" : "Maximize window"
                  }
                  className="border-2 border-black bg-blue-300 p-1 hover:bg-blue-400"
                >
                  {isMaximized ? (
                    <Minimize2 size={16} />
                  ) : (
                    <Maximize2 size={16} />
                  )}
                </button>

                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={onClose}
                  aria-label="Close window"
                  className="border-2 border-black bg-[#ff91b5] p-1 hover:bg-red-400"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Window Content */}
            <div className="min-h-0 flex-1 overflow-y-auto p-5 font-mono sm:p-8">
              {renderContent()}
            </div>

            {/* Window Footer */}
            <div className="border-t-2 border-black bg-[#e1dfc9] px-4 py-2 font-mono text-[10px]">
              RAHUL_OS v1.0 — DRAG WINDOW TO MOVE
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
