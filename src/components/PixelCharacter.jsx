export default function PixelCharacter() {
  const pixels = [
    "....BBBB....",
    "...BBBBBB...",
    "..BHHHHHHB..",
    "..HSSSSSSH..",
    "..SWS SWS...",
    "..SSSSSSSS..",
    "...SSMMSS...",
    "....SSSS....",
    "...GGGGGG...",
    "..GGGGGGGG..",
    "..G.GGGG.G..",
    "..G.GGGG.G..",
    "....PPPP....",
    "....P..P....",
    "...PP..PP...",
  ];

  const colors = {
    B: "#1b1b1b",
    H: "#563b28",
    S: "#f1b989",
    W: "#ffffff",
    M: "#a74c4c",
    G: "#b7ff36",
    P: "#252525",
  };

  return (
    <div className="pointer-events-none absolute bottom-28 left-[62%] z-10 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
      <div className="pixel-float border-2 border-black bg-[#f4efd9] px-4 py-3 font-mono text-[10px] font-bold text-black shadow-[4px_4px_0_#111]">
        OPEN AN ICON!
      </div>

      <div
        className="pixel-float grid"
        style={{
          gridTemplateColumns: "repeat(12, 6px)",
          gridAutoRows: "6px",
          imageRendering: "pixelated",
        }}
      >
        {pixels.flatMap((row, rowIndex) =>
          [...row].map((pixel, columnIndex) => (
            <span
              key={`${rowIndex}-${columnIndex}`}
              style={{
                backgroundColor: colors[pixel] || "transparent",
              }}
            />
          )),
        )}
      </div>
    </div>
  );
}
