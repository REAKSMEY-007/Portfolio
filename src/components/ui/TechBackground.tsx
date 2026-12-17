export default function TechBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-70 dark:opacity-40" />
      <div className="absolute -left-24 top-[8%] h-80 w-80 rounded-full bg-[#ff5c35]/20 blur-[110px]" />
      <div className="absolute right-[6%] top-[18%] h-72 w-72 rounded-full bg-[#2457ff]/15 blur-[120px]" />
      <div className="absolute bottom-[6%] left-[22%] h-64 w-64 rounded-full bg-[#d8ff5c]/25 blur-[120px]" />
      <div className="absolute right-[10%] top-[12%] h-36 w-36 rotate-12 rounded-[2rem] border-[10px] border-[#ff5c35]/25" />
      <div className="absolute bottom-[18%] left-[8%] h-24 w-24 -rotate-12 border-4 border-[#2457ff]/25" />
      <div className="absolute bottom-[8%] right-[22%] h-16 w-16 rounded-full bg-[#d8ff5c]/40" />
    </div>
  );
}
