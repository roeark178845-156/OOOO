export default function GlowingHeart() {
  return (
    <div className="relative inline-flex items-center justify-center w-18 h-18 shrink-0 select-none">
      {/* Calm soft-teal outer halo */}
      <div className="absolute inset-0 rounded-full bg-[#EFF7F7] border border-[#CDE2E2]" />

      {/* Deep Teal Heart Emblem */}
      <div className="relative z-10 w-13 h-13 bg-[#347878] rounded-full flex items-center justify-center shadow-xs">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6.5 h-6.5 text-white"
        >
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
      </div>
    </div>
  );
}
