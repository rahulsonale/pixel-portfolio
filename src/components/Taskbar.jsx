import { useEffect, useState } from "react";
import { Monitor, Clock3 } from "lucide-react";

export default function Taskbar({ activeWindow, onWindowClick }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const formattedDate = time.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="fixed bottom-0 left-0 z-40 flex h-14 w-full items-center justify-between border-t-4 border-black bg-[#17251d] px-4 text-white shadow-[0_-4px_0_#b7ff36]">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <div className="flex h-9 w-9 items-center justify-center border-2 border-black bg-[#b7ff36] font-black text-black shadow-[3px_3px_0_#ff91b5]">
          RS
        </div>

        <span className="hidden font-mono text-xs font-bold text-lime-300 sm:block">
          RAHUL_OS
        </span>

        {activeWindow && (
          <button
            onClick={onWindowClick}
            className="flex items-center gap-2 border-2 border-lime-300 bg-[#294332] px-3 py-2 font-mono text-xs hover:bg-[#365a43]"
          >
            <Monitor size={14} />
            <span>{activeWindow}</span>
          </button>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 font-mono text-[10px]">
        <Clock3 size={15} className="text-lime-300" />

        <div className="text-right">
          <p>{formattedTime}</p>
          <p className="text-gray-400">{formattedDate}</p>
        </div>
      </div>
    </div>
  );
}
