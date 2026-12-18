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

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60 dark:opacity-80"
        fill="none"
      >
        <g
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#ff5c35]/20 dark:text-[#ff5c35]/25"
        >
          <path d="M90 215C205 95 380 105 463 215c92 122 15 267-124 250-97-12-126-117-45-158 74-38 164 8 145 78" strokeWidth="3" strokeDasharray="12 16" />
          <path d="M118 238c104-98 245-89 317 3" strokeWidth="1.5" />
          <g transform="translate(88 132) rotate(-24) scale(3.2)">
            <path d="m12 19 7-7 3 3-7 7-3-3Z" strokeWidth="1.4" />
            <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" strokeWidth="1.4" />
            <path d="m2 2 7.6 7.6" strokeWidth="1.4" />
            <circle cx="11" cy="11" r="2" strokeWidth="1.4" />
          </g>
        </g>

        <g
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#2457ff]/20 dark:text-[#7ea1ff]/25"
        >
          <path d="M1020 90c-144 55-236 190-181 310 44 96 177 94 250 25 74-70 26-183-68-166-67 12-92 92-39 126 43 28 105-9 92-57" strokeWidth="3" strokeDasharray="10 14" />
          <path d="M1050 118c-104 52-178 156-144 252" strokeWidth="1.5" />
          <path d="m1212 444 30-30 16 16-30 30-16-16Z" strokeWidth="2" />
        </g>

        <g
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#9b7a2f]/15 dark:text-[#d8ff5c]/20"
        >
          <path d="M276 770c150-84 296-71 413-8 104 56 221 46 300-43" strokeWidth="3" strokeDasharray="8 14" />
          <path d="M745 700c54-58 132-77 204-50" strokeWidth="1.5" />
          <path d="m861 650 24 24-24 24-24-24 24-24Z" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
