import { useState, useEffect, useRef, useCallback, TouchEvent } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LATEST_NEWS_ARTICLES, NewsArticle } from "../newsData";

const AUTO_ADVANCE_MS = 4000;
const SLIDE_COUNT = LATEST_NEWS_ARTICLES.length; // 3

/**
 * Extended seamless circular track:
 * Index 0: clone of last [N-3]
 * Index 1..3: primary 3 items [N-1, N-2, N-3]
 * Index 4..6: clone set [N-1, N-2, N-3] so up to 3 visible cards slide left seamlessly
 */
const EXTENDED_SLIDES: NewsArticle[] = [
  LATEST_NEWS_ARTICLES[SLIDE_COUNT - 1],
  ...LATEST_NEWS_ARTICLES,
  ...LATEST_NEWS_ARTICLES,
];

function getVisibleCount(): number {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function LatestNewsCarousel() {
  const [visibleCount, setVisibleCount] = useState<number>(getVisibleCount);
  const [trackIndex, setTrackIndex] = useState<number>(1);
  const [transitionEnabled, setTransitionEnabled] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [interactionTick, setInteractionTick] = useState<number>(0);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Active logical index (0, 1, 2) for dots indicator
  const logicalIndex =
    (((trackIndex - 1) % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT;

  const advanceNext = useCallback((isUserAction = false) => {
    if (isUserAction) {
      setInteractionTick((t) => t + 1);
    }
    setTransitionEnabled(true);
    setTrackIndex((prev) => {
      // Guard against rapid clicks beyond the end of the clone window
      if (prev >= SLIDE_COUNT + 1) {
        return SLIDE_COUNT + 1;
      }
      return prev + 1;
    });
  }, []);

  const advancePrev = useCallback(() => {
    setInteractionTick((t) => t + 1);
    setTransitionEnabled(true);
    setTrackIndex((prev) => {
      if (prev <= 0) {
        return 0;
      }
      return prev - 1;
    });
  }, []);

  const goToLogicalSlide = useCallback((targetLogical: number) => {
    setInteractionTick((t) => t + 1);
    setTransitionEnabled(true);
    setTrackIndex(targetLogical + 1);
  }, []);

  // Seamless reset after reaching clone boundaries (index 0 or >= 4)
  useEffect(() => {
    if (trackIndex >= 1 && trackIndex <= SLIDE_COUNT) {
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    const snapTimer = window.setTimeout(() => {
      setTransitionEnabled(false);
      setTrackIndex((curr) => {
        const normalized =
          ((((curr - 1) % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT) + 1;
        return normalized;
      });
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }, 520);

    return () => {
      window.clearTimeout(snapTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [trackIndex]);

  // Continuous 4-second auto-rotation; pauses on hover/touch and resets countdown on manual interaction
  useEffect(() => {
    if (isHovered || isTouching) {
      return;
    }

    const timer = window.setInterval(() => {
      advanceNext(false);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, isTouching, interactionTick, advanceNext]);

  const handleTouchStart = (e: TouchEvent) => {
    setIsTouching(true);
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    setIsTouching(false);
    if (touchStartX.current === null || touchEndX.current === null) {
      touchStartX.current = null;
      touchEndX.current = null;
      return;
    }
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 40) {
      advanceNext(true);
    } else if (diff < -40) {
      advancePrev();
    } else {
      setInteractionTick((t) => t + 1);
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slotBasisPercent = 100 / visibleCount;
  const translatePercent = trackIndex * slotBasisPercent;

  return (
    <section
      id="latest-news"
      className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#F5DFC6]/70 font-noto"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-8 rounded-full bg-[#4F9D9D]" />
            <span className="h-1.5 w-4 rounded-full bg-[#F47721]" />
            <span className="h-1.5 w-4 rounded-full bg-[#F5C400]" />
            <span className="h-1.5 w-6 rounded-full bg-[#70B642]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#286B6B] font-wenkai">
            最新消息
          </h2>
        </div>

        {/* Carousel Stage with Left/Right Arrows & Hover/Touch Pause */}
        <div
          className="relative touch-pan-y"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={advancePrev}
            aria-label="上一則消息"
            className="absolute -left-2 sm:-left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 hover:bg-[#4F9D9D] text-[#286B6B] hover:text-white border border-[#CFE4E4] shadow-md transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => advanceNext(true)}
            aria-label="下一則消息"
            className="absolute -right-2 sm:-right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 hover:bg-[#4F9D9D] text-[#286B6B] hover:text-white border border-[#CFE4E4] shadow-md transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Sliding Viewport */}
          <div className="overflow-hidden py-2">
            <div
              className="flex"
              style={{
                transform: `translate3d(-${translatePercent}%, 0, 0)`,
                transition: transitionEnabled
                  ? "transform 500ms ease-in-out"
                  : "none",
              }}
            >
              {EXTENDED_SLIDES.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  style={{ flex: `0 0 ${slotBasisPercent}%` }}
                  className="px-2.5 sm:px-3 min-w-0"
                >
                  <Link
                    to={item.path}
                    className="group flex flex-col h-full rounded-2xl bg-[#FFFFFF] border border-[#CFE4E4] hover:border-[#4F9D9D] overflow-hidden shadow-[0_6px_20px_-8px_rgba(38,63,64,0.1)] hover:shadow-[0_12px_26px_-10px_rgba(38,63,64,0.16)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]"
                  >
                    <div
                      className={`h-1.5 w-full ${item.accentBar}`}
                      aria-hidden="true"
                    />
                    {/* Uniform Square Photo Frame preserving natural aspect ratio without cropping */}
                    <div className="aspect-square w-full bg-[#FFF9ED] flex items-center justify-center overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="block w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2.5 bg-[#FFFFFF] border-t border-[#F5DFC6]/60 text-left">
                      <div className="space-y-2">
                        {item.publishedDate && (
                          <p className="text-xs sm:text-sm font-bold text-[#F47721]">
                            {item.publishedDate}
                          </p>
                        )}
                        <h3 className="text-lg sm:text-[19px] font-bold text-[#263F40] group-hover:text-[#4F9D9D] leading-snug transition-colors break-words">
                          {item.title}
                        </h3>
                        {item.summary && (
                          <p className="text-sm sm:text-[15px] text-[#3D5859] leading-relaxed line-clamp-2">
                            {item.summary}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicator Dots */}
        <div
          className="mt-6 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="最新消息輪播指示點"
        >
          {LATEST_NEWS_ARTICLES.map((item, idx) => {
            const isActive = idx === logicalIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToLogicalSlide(idx)}
                aria-label={`切換至第 ${idx + 1} 則消息`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D] ${
                  isActive
                    ? "w-8 bg-[#4F9D9D]"
                    : "w-2.5 bg-[#CFE4E4] hover:bg-[#F47721]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
