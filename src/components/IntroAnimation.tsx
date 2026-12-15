import { useEffect, useState } from "react";

const INTRO_DURATION_MS = 3500;

let hasPlayedIntroInPageLoad = false;
let introStartedAtMs: number | null = null;

function shouldSkipIntro(): boolean {
  if (hasPlayedIntroInPageLoad) return true;
  if (typeof window === "undefined") return true;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasPlayedIntroInPageLoad = true;
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export default function IntroAnimation() {
  const [isVisible, setIsVisible] = useState<boolean>(() => !shouldSkipIntro());

  const finishIntro = () => {
    hasPlayedIntroInPageLoad = true;
    setIsVisible(false);
  };

  useEffect(() => {
    if (!isVisible) return;

    if (introStartedAtMs === null) {
      introStartedAtMs = Date.now();
    }

    const elapsed = Date.now() - introStartedAtMs;
    const remaining = Math.max(0, INTRO_DURATION_MS - elapsed);

    const timer = window.setTimeout(() => {
      finishIntro();
    }, remaining);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && e.animationName === "introOverlayFade") {
          finishIntro();
        }
      }}
      className="intro-overlay-anim pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#FFF9ED] px-5 overflow-hidden select-none font-noto"
    >
      {/* Subtle static sunlit corner glow accents (no clutter, no spin/flash) */}
      <div
        className="intro-decor-anim pointer-events-none absolute -top-20 -left-20 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#F5C400]/12"
      />
      <div
        className="intro-decor-anim pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-[#4F9D9D]/10"
      />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Soft Sunlit Arc & Natural Leaf/Dot Accent Above Title */}
        <svg
          viewBox="0 0 120 34"
          className="intro-decor-anim mb-3 sm:mb-4 w-24 sm:w-28 h-auto"
          fill="none"
        >
          {/* Warm sunlight arc */}
          <path
            d="M 24 26 Q 60 6 96 26"
            stroke="#F5C400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Small leaf accent */}
          <path
            d="M 96 16 C 102 10, 110 12, 108 19 C 103 22, 97 20, 96 16 Z"
            fill="#70B642"
          />
          {/* Tiny warm coral & sun dots */}
          <circle cx="20" cy="18" r="2.8" fill="#E65B50" />
          <circle cx="60" cy="8" r="2.6" fill="#F5C400" />
        </svg>

        {/* Main Title (0.0s - 0.5s upward rise & fade-in) */}
        <div className="intro-title-anim text-[42px] sm:text-[58px] md:text-[68px] font-black text-[#4F9D9D] tracking-[0.08em] leading-tight">
          玩美人生
        </div>

        {/* Hand-Drawn Heart Line (0.5s - 1.2s stroke draw) */}
        <div className="my-4 sm:my-5 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-xs">
          <span className="intro-decor-anim h-[1.5px] flex-1 rounded-full bg-[#4F9D9D]/30" />
          <svg
            viewBox="0 0 72 62"
            className="w-12 sm:w-14 h-auto shrink-0"
            fill="none"
          >
            <path
              d="M 36 53 C 36 53, 10 37, 10 20 C 10 11, 18 6, 26 8 C 31 9.5, 34 13.5, 36 18 C 38 13.5, 41 9.5, 46 8 C 54 6, 62 11, 62 20 C 62 37, 36 53, 36 53"
              stroke="#F47721"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              className="intro-heart-anim"
            />
          </svg>
          <span className="intro-decor-anim h-[1.5px] flex-1 rounded-full bg-[#4F9D9D]/30" />
        </div>

        {/* Subtitle (1.2s - 2.0s sequential fade-in) */}
        <p className="text-[20px] sm:text-[26px] md:text-[30px] font-bold tracking-[0.06em] leading-relaxed flex flex-wrap items-center justify-center">
          <span className="intro-sub-love-anim inline-block text-[#F47721]">
            讓愛發生
          </span>
          <span className="intro-sub-extend-anim inline-block text-[#4F9D9D]">
            ．讓美好延伸
          </span>
        </p>

        {/* Minimal Grounding Dots */}
        <div className="intro-decor-anim mt-5 sm:mt-6 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#4F9D9D]" />
          <span className="h-2 w-2 rounded-full bg-[#F47721]" />
          <span className="h-2 w-2 rounded-full bg-[#F5C400]" />
          <span className="h-2 w-2 rounded-full bg-[#70B642]" />
          <span className="h-2 w-2 rounded-full bg-[#E65B50]" />
        </div>
      </div>
    </div>
  );
}
