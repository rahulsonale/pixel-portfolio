import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 2, 100));
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const timeout = setTimeout(() => {
      setFinished(true);
    }, 250);

    return () => clearTimeout(timeout);
  }, [progress]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!finished && (
        <motion.div
          key="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101c15] p-6 text-[#b7ff36]"
        >
          <div className="w-full max-w-lg font-mono">
            <div className="mb-8 text-center">
              <h1 className="pixel-font text-xl leading-relaxed sm:text-3xl">
                RAHUL_OS
              </h1>
              <p className="mt-4 text-xs tracking-[0.3em]">VERSION 1.0</p>
            </div>

            <div className="space-y-3 text-xs">
              <p>&gt; INITIALIZING PORTFOLIO...</p>
              <p>&gt; LOADING PROJECTS...</p>
              <p>&gt; CONNECTING DEVELOPER PROFILE...</p>
              <p>&gt; SYSTEM READY.</p>
            </div>

            <div className="mt-8 border-2 border-[#b7ff36] p-1">
              <div
                className="h-4 bg-[#b7ff36] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-right text-xs">{progress}% COMPLETE</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
