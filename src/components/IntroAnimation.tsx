import { Component, ErrorInfo, ReactNode, useEffect, useRef } from "react";
import { motion } from "motion/react";

export const INTRO_DURATION_MS = 3500;

export function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
}

interface IntroErrorBoundaryProps {
  onErrorFallback: () => void;
  children: ReactNode;
}

interface IntroErrorBoundaryState {
  hasError: boolean;
}

export class IntroErrorBoundary extends Component<
  IntroErrorBoundaryProps,
  IntroErrorBoundaryState
> {
  declare readonly props: Readonly<IntroErrorBoundaryProps>;
  state: IntroErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): IntroErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onErrorFallback();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const startedAtRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (startedAtRef.current === null) {
      startedAtRef.current = performance.now();
    }

    const elapsed = performance.now() - startedAtRef.current;
    const remaining = Math.max(0, INTRO_DURATION_MS - elapsed);

    const timer = window.setTimeout(() => {
      onCompleteRef.current();
    }, remaining);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      role="presentation"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.8, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className="pointer-events-none fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#FFF9ED] px-5 select-none font-noto"
    >
      {/* Subtle static sunlit corner glow accents (no clutter, no spin/flash) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#F5C400]/12"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-[#4F9D9D]/10"
      />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Soft Sunlit Arc & Natural Leaf/Dot Accent Above Title (0.55s - 1.1s) */}
        <motion.svg
          viewBox="0 0 120 34"
          className="mb-3 sm:mb-4 w-24 sm:w-28 h-auto"
          fill="none"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M 24 26 Q 60 6 96 26"
            stroke="#F5C400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 96 16 C 102 10, 110 12, 108 19 C 103 22, 97 20, 96 16 Z"
            fill="#70B642"
          />
          <circle cx="20" cy="18" r="2.8" fill="#E65B50" />
          <circle cx="60" cy="8" r="2.6" fill="#F5C400" />
        </motion.svg>

        {/* Main Title (0.0s - 0.5s upward rise & fade-in) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[42px] sm:text-[58px] md:text-[68px] font-black text-[#4F9D9D] tracking-[0.08em] leading-tight"
        >
          玩美人生
        </motion.div>

        {/* Hand-Drawn Heart Line (0.5s - 1.2s stroke draw) */}
        <div className="my-4 sm:my-5 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-xs">
          <motion.span
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1.5px] flex-1 rounded-full bg-[#4F9D9D]/30"
          />
          <svg
            viewBox="0 0 72 62"
            className="w-12 sm:w-14 h-auto shrink-0"
            fill="none"
          >
            <motion.path
              d="M 36 53 C 36 53, 10 37, 10 20 C 10 11, 18 6, 26 8 C 31 9.5, 34 13.5, 36 18 C 38 13.5, 41 9.5, 46 8 C 54 6, 62 11, 62 20 C 62 37, 36 53, 36 53"
              stroke="#F47721"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
            />
          </svg>
          <motion.span
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.55, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1.5px] flex-1 rounded-full bg-[#4F9D9D]/30"
          />
        </div>

        {/* Subtitle (1.2s - 2.0s sequential fade-in) */}
        <p className="text-[20px] sm:text-[26px] md:text-[30px] font-bold tracking-[0.06em] leading-relaxed flex flex-wrap items-center justify-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block text-[#F47721]"
          >
            讓愛發生
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block text-[#4F9D9D]"
          >
            ．讓美好延伸
          </motion.span>
        </p>

        {/* Minimal Grounding Dots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-6 flex items-center justify-center gap-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#4F9D9D]" />
          <span className="h-2 w-2 rounded-full bg-[#F47721]" />
          <span className="h-2 w-2 rounded-full bg-[#F5C400]" />
          <span className="h-2 w-2 rounded-full bg-[#70B642]" />
          <span className="h-2 w-2 rounded-full bg-[#E65B50]" />
        </motion.div>
      </div>
    </motion.div>
  );
}
