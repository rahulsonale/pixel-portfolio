import { useRef, useState } from "react";
import { motion } from "motion/react";

import DesktopWindow from "../components/DesktopWindow.jsx";
import PixelCharacter from "../components/PixelCharacter.jsx";
import Taskbar from "../components/Taskbar.jsx";
import BootScreen from "../components/BootScreen.jsx";

import {
  playOpenSound,
  playCloseSound,
  playDropSound,
  playBootSound,
} from "../utils/sound.js";

import {
  Globe,
  Zap,
  Terminal,
  Code2,
  BriefcaseBusiness,
  FileText,
  Mail,
  Volume2,
  VolumeX,
} from "lucide-react";

// Desktop shortcuts
const shortcuts = [
  { name: "Projects", icon: Globe, color: "#ff8fb3" },
  { name: "Skills", icon: Zap, color: "#ffd34d" },
  { name: "About Rahul", icon: Terminal, color: "#b89aff" },
  { name: "Experience", icon: BriefcaseBusiness, color: "#87cefa" },
  { name: "Resume", icon: FileText, color: "#ffb86b" },
  { name: "Contact", icon: Mail, color: "#f9a8d4" },
  { name: "GitHub", icon: Code2, color: "#a8f52b" },
];

// Desktop Shortcut Component
function DesktopShortcut({ name, Icon, color, onOpen, onDrop }) {
  const wasDragged = useRef(false);

  return (
    <motion.button
      type="button"
      drag
      dragMomentum={false}
      dragElastic={0}
      whileDrag={{
        scale: 1.08,
        zIndex: 50,
        cursor: "grabbing",
      }}
      whileHover={{ scale: 1.05 }}
      onPointerDown={() => {
        // Reset drag detection for every new interaction
        wasDragged.current = false;
      }}
      onDragStart={() => {
        wasDragged.current = false;
      }}
      onDragEnd={(event, info) => {
        const hasMoved =
          Math.abs(info.offset.x) > 5 || Math.abs(info.offset.y) > 5;

        if (hasMoved) {
          wasDragged.current = true;
          onDrop();
        }
      }}
      onClick={() => {
        if (wasDragged.current) {
          wasDragged.current = false;
          return;
        }

        onOpen(name);
      }}
      className="desktop-icon group relative flex w-24 touch-none cursor-grab flex-col items-start gap-2 text-left active:cursor-grabbing"
      aria-label={`Open ${name}`}
    >
      <span
        className="flex h-14 w-14 items-center justify-center border-2 border-black text-black shadow-[5px_5px_0_#111]"
        style={{ backgroundColor: color }}
      >
        <Icon size={26} strokeWidth={2.5} />
      </span>

      <span className="font-mono text-[10px] font-bold text-white group-hover:text-lime-300">
        {name}
      </span>
    </motion.button>
  );
}

export default function Home() {
  const [activeWindow, setActiveWindow] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem("portfolio-sound") === "true";
  });

  const toggleSound = () => {
    const nextValue = !soundEnabled;

    setSoundEnabled(nextValue);

    localStorage.setItem("portfolio-sound", String(nextValue));

    if (nextValue) {
      playBootSound();
    }
  };

  // Handle Desktop Shortcut Click
  const handleShortcutClick = (name) => {
    if (soundEnabled) {
      playOpenSound();
    }

    // GitHub
    if (name === "GitHub") {
      window.open(
        "https://github.com/rahulsonale",
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    // Resume
    if (name === "Resume") {
      const resumeUrl = `${import.meta.env.BASE_URL}Rahul_Sonale_Resume.pdf`;

      window.open(resumeUrl, "_blank", "noopener,noreferrer");

      return;
    }

    // Open Desktop Window
    setActiveWindow(name);
    setIsMinimized(false);
  };

  // Close Active Window
  const handleCloseWindow = () => {
    if (soundEnabled) {
      playCloseSound();
    }

    setActiveWindow(null);
    setIsMinimized(false);
  };

  // Minimize / Restore Window
  const handleTaskbarClick = () => {
    if (!activeWindow) return;

    setIsMinimized((prev) => !prev);
  };

  // Handle Shortcut Drop
  const handleShortcutDrop = () => {
    if (soundEnabled) {
      playDropSound();
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#14251b] pb-14 text-white">
      {/* Boot Animation */}
      {isBooting && <BootScreen onComplete={() => setIsBooting(false)} />}

      {/* Navbar */}
      <header className="relative z-20 flex h-16 items-center justify-between border-b-4 border-black bg-[#17251d] px-6">
        <div className="flex items-center gap-5">
          <span className="border-2 border-black bg-lime-300 p-2 font-black text-black shadow-[4px_4px_0_#ff8fb3]">
            RS
          </span>

          <span className="pixel-font text-xs">RAHUL SONALE</span>
        </div>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          className={`flex items-center gap-2 border-2 border-black px-3 py-2 font-mono text-xs font-bold transition-colors ${
            soundEnabled
              ? "bg-[#b7ff36] text-black"
              : "bg-[#263b2d] text-gray-300 hover:bg-[#36503d]"
          }`}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}

          {soundEnabled ? "SOUND ON" : "SOUND OFF"}
        </button>
      </header>

      {/* Hero Section */}
      <section className="retro-screen pixel-grid relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_at_85%_45%,#91b77b_0%,#3d8c57_48%,#112b22_100%)] px-6 py-16 md:px-16">
        {/* Draggable Desktop Shortcuts */}
        <div className="absolute left-5 top-8 z-10 flex flex-col gap-6">
          {shortcuts.map(({ name, icon: Icon, color }) => (
            <DesktopShortcut
              key={name}
              name={name}
              Icon={Icon}
              color={color}
              onOpen={handleShortcutClick}
              onDrop={handleShortcutDrop}
            />
          ))}
        </div>

        {/* Main Headline */}
        <div className="relative z-[1] ml-16 mt-6 md:ml-24">
          <h1 className="pixel-font text-[clamp(1.5rem,5vw,5rem)] leading-[1.35] tracking-[-0.06em] text-[#f0f3e6] [text-shadow:6px_7px_0_#10251b]">
            I MAKE THE
            <br />
            WEB
            <br />
            <span className="text-[#b7ff36]">
              FEEL MORE
              <br />
              ALIVE.
            </span>
          </h1>

          {/* Developer Description */}
          <p className="mt-3 max-w-[480px] font-mono text-sm font-bold leading-7 text-[#d5e6ce]">
            Full Stack / MERN Developer building precise, robust APIs, and
            automations that quietly do the heavy lifting.
          </p>
        </div>

        {/* Yellow Sticky Note */}
        <div className="absolute right-12 top-1/2 z-20 hidden w-56 -translate-y-1/2 -rotate-6 border-2 border-black bg-[#ffdc70] p-5 text-black shadow-[8px_8px_0_#34483a] lg:block">
          <p className="mb-4 font-mono text-[9px]">PINNED / 001</p>

          <p className="font-mono text-sm font-black leading-6 text-black">
            "Make it useful. Make it yours."
          </p>

          <span className="absolute -right-4 -bottom-5 border-2 border-black bg-[#ff91b5] px-4 py-3 font-mono text-[10px] text-black shadow-[3px_3px_0_#111]">
            MERN → MAKER
          </span>
        </div>

        {/* Pixel Character */}
        <PixelCharacter />

        {/* Scrolling Technology Marquee */}
        <div className="absolute bottom-5 left-[-3%] w-[106%] rotate-[-2deg] overflow-hidden border-y-4 border-black bg-[#b7ff36] py-5 text-black">
          <div className="marquee whitespace-nowrap font-mono text-xl font-black">
            REACT · NODE.JS · MONGODB · TYPESCRIPT · PLAYWRIGHT · REACT ·
            NODE.JS · MONGODB · TYPESCRIPT · PLAYWRIGHT ·
          </div>
        </div>
      </section>

      {/* Interactive Desktop Window */}
      <DesktopWindow
        activeWindow={activeWindow}
        isMinimized={isMinimized}
        onClose={handleCloseWindow}
        onMinimize={() => setIsMinimized(true)}
      />

      {/* Bottom Taskbar */}
      <Taskbar activeWindow={activeWindow} onWindowClick={handleTaskbarClick} />
    </main>
  );
}
