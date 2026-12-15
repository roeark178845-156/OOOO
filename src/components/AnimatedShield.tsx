export default function AnimatedShield() {
  return (
    <div className="relative flex items-center justify-center w-28 h-28 md:w-32 md:h-32 shrink-0 select-none">
      {/* Soft teal backdrop circle */}
      <div className="absolute inset-1 rounded-full bg-[#EFF7F7] border border-[#CDE2E2]" />

      {/* Main Shield Container */}
      <div className="relative z-10 w-20 h-24 md:w-24 md:h-28 flex items-center justify-center">
        <svg viewBox="0 0 100 120" className="w-full h-full">
          {/* Outer Shield Rim */}
          <path
            d="M50 5 C75 5, 90 20, 90 55 C90 85, 70 105, 50 115 C30 105, 10 85, 10 55 C10 20, 25 5, 50 5 Z"
            fill="#285F5F"
          />

          {/* Left side of shield */}
          <path
            d="M50 12 C70 12, 82 24, 82 55 C82 80, 66 98, 50 106 Z"
            fill="#347878"
          />
          {/* Right side of shield */}
          <path
            d="M50 12 C30 12, 18 24, 18 55 C18 80, 34 98, 50 106 Z"
            fill="#4F9D9D"
          />

          {/* Center Division Line */}
          <line
            x1="50"
            y1="12"
            x2="50"
            y2="106"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />

          {/* Security Checkmark in the center */}
          <g transform="translate(32, 40)">
            <circle cx="18" cy="18" r="14" fill="#FFFFFF" />
            <path
              d="M10 18 L15 23 L26 12"
              fill="none"
              stroke="#263F40"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* Small padlock badge on bottom right */}
        <div className="absolute -bottom-1 -right-1 bg-[#263F40] border-2 border-white text-white rounded-full p-1.5 shadow-xs flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-white"
          >
            <path
              fillRule="evenodd"
              d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
