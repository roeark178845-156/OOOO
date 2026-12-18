import { useState, useEffect, useRef, useCallback, TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

export interface CharityPhotoItem {
  id: string;
  src: string;
  alt: string;
  label: string;
}

export const CHARITY_ALBUM_PHOTOS: CharityPhotoItem[] = Array.from(
  { length: 12 },
  (_, idx) => {
    const num = idx + 1;
    return {
      id: `charity-g-${num}`,
      src: `/images/G-${num}.jpg`,
      alt: `玩美人生公益物資捐贈紀實照片 ${num}`,
      label: `G-${num}`,
    };
  }
);

const AUTO_ADVANCE_MS = 4000;
const PHOTO_COUNT = CHARITY_ALBUM_PHOTOS.length; // 12

/**
 * Circular extended track:
 * - Index 0: clone of G-12
 * - Index 1..12: G-1..G-12
 * - Index 13..15: clones of G-1..G-3 so 3-card desktop viewport slides seamlessly
 */
const EXTENDED_PHOTOS: CharityPhotoItem[] = [
  CHARITY_ALBUM_PHOTOS[PHOTO_COUNT - 1],
  ...CHARITY_ALBUM_PHOTOS,
  CHARITY_ALBUM_PHOTOS[0],
  CHARITY_ALBUM_PHOTOS[1],
  CHARITY_ALBUM_PHOTOS[2],
];

function getVisibleCount(): number {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function CharityPhotoAlbum() {
  const [visibleCount, setVisibleCount] = useState<number>(getVisibleCount);
  const [trackIndex, setTrackIndex] = useState<number>(1);
  const [transitionEnabled, setTransitionEnabled] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [interactionTick, setInteractionTick] = useState<number>(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Pause auto-rotation when section leaves viewport, resume when visible again
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const logicalIndex =
    (((trackIndex - 1) % PHOTO_COUNT) + PHOTO_COUNT) % PHOTO_COUNT;

  const advanceNext = useCallback((isUserAction = false) => {
    if (isUserAction) {
      setInteractionTick((t) => t + 1);
    }
    setTransitionEnabled(true);
    setTrackIndex((prev) => {
      if (prev >= PHOTO_COUNT + 1) {
        return PHOTO_COUNT + 1;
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

  const goToLogicalPhoto = useCallback((targetLogical: number) => {
    setInteractionTick((t) => t + 1);
    setTransitionEnabled(true);
    setTrackIndex(targetLogical + 1);
  }, []);

  // Seamless boundary snap after clone transition finishes
  useEffect(() => {
    if (trackIndex >= 1 && trackIndex <= PHOTO_COUNT) {
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    const snapTimer = window.setTimeout(() => {
      setTransitionEnabled(false);
      setTrackIndex((curr) => {
        const normalized =
          ((((curr - 1) % PHOTO_COUNT) + PHOTO_COUNT) % PHOTO_COUNT) + 1;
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

  // 4-second auto-advance; pauses on hover, touch, or out-of-viewport
  useEffect(() => {
    if (isHovered || isTouching || !isInView) {
      return;
    }

    const timer = window.setInterval(() => {
      advanceNext(false);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, isTouching, isInView, interactionTick, advanceNext]);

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
      ref={sectionRef}
      id="charity-photo-album"
      className="relative overflow-hidden bg-[#FFF9ED] border-t border-[#F5DFC6]/80 py-14 sm:py-18 font-noto"
    >
      {/* Subtle outer hand-drawn heart line accents on left/right margins (desktop only, zero photo overlap) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 220"
        fill="none"
        className="pointer-events-none hidden xl:block absolute left-4 top-1/2 -translate-y-1/2 w-20 h-44 opacity-65"
      >
        <path
          d="M20 24C52 54 14 98 48 134C70 156 32 184 54 204"
          stroke="#F6B8B8"
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          d="M36 42C36 37 42 35 45 39C48 35 54 37 54 42C54 48 45 54 45 54C45 54 36 48 36 42Z"
          stroke="#F47721"
          strokeWidth="1.8"
          fill="#FFF9ED"
        />
        <circle cx="24" cy="116" r="3" fill="#4F9D9D" />
        <path
          d="M52 162C52 158.5 56.5 157 59 160C61.5 157 66 158.5 66 162C66 166.5 59 171 59 171C59 171 52 166.5 52 162Z"
          stroke="#4F9D9D"
          strokeWidth="1.7"
          fill="#F6B8B8"
          fillOpacity="0.45"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 220"
        fill="none"
        className="pointer-events-none hidden xl:block absolute right-4 top-1/2 -translate-y-1/2 w-20 h-44 opacity-65"
      >
        <path
          d="M98 24C64 56 102 102 68 136C48 156 84 186 64 204"
          stroke="#F6B8B8"
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          d="M66 56C66 52 71 50 74 53.5C77 50 82 52 82 56C82 61 74 66.5 74 66.5C74 66.5 66 61 66 56Z"
          stroke="#4F9D9D"
          strokeWidth="1.8"
          fill="#FFF9ED"
        />
        <circle cx="90" cy="114" r="3" fill="#F47721" />
        <path
          d="M58 164C58 160.5 62.5 159 65 162C67.5 159 72 160.5 72 164C72 168.5 65 173 65 173C65 173 58 168.5 58 164Z"
          stroke="#F47721"
          strokeWidth="1.7"
          fill="#F6B8B8"
          fillOpacity="0.55"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Heading Block (Verbatim) */}
        <div className="mx-auto max-w-2xl text-center space-y-3.5 mb-10 sm:mb-12">
          {/* Small Heart Ornament & Brand Color Dots */}
          <div
            className="flex items-center justify-center gap-2.5"
            aria-hidden="true"
          >
            <span className="h-1.5 w-6 rounded-full bg-[#F6B8B8]" />
            <Heart className="h-5 w-5 text-[#F47721] fill-[#F6B8B8]" />
            <span className="h-1.5 w-6 rounded-full bg-[#4F9D9D]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#4F9D9D] tracking-tight leading-snug">
            把愛送到需要的地方
          </h2>

          <p className="text-lg sm:text-xl font-bold text-[#F47721] leading-relaxed">
            用行動傳遞關懷，讓溫暖不只停留在心裡
          </p>

          <p className="text-[17px] sm:text-[18px] text-[#3D5859] leading-[1.85]">
            每一次物資募集，每一次親自送達，都是玩美人生實踐公益初心的過程。
          </p>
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
            aria-label="上一張公益照片"
            className="absolute -left-2 sm:-left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 hover:bg-[#4F9D9D] text-[#286B6B] hover:text-white border border-[#CFE4E4] shadow-md transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => advanceNext(true)}
            aria-label="下一張公益照片"
            className="absolute -right-2 sm:-right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 hover:bg-[#4F9D9D] text-[#286B6B] hover:text-white border border-[#CFE4E4] shadow-md transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Sliding Viewport with Fixed Stable Height */}
          <div className="overflow-hidden py-4 px-1">
            <div
              className="flex items-center"
              style={{
                transform: `translate3d(-${translatePercent}%, 0, 0)`,
                transition: transitionEnabled
                  ? "transform 500ms ease-in-out"
                  : "none",
              }}
            >
              {EXTENDED_PHOTOS.map((photo, idx) => {
                const isCenterFocus =
                  visibleCount === 3 && idx === trackIndex + 1;
                const isNearInitialWindow = idx <= 4;

                return (
                  <div
                    key={`${photo.id}-${idx}`}
                    style={{ flex: `0 0 ${slotBasisPercent}%` }}
                    className="px-2.5 sm:px-3.5 min-w-0"
                  >
                    <div
                      className={`relative rounded-2xl bg-[#FFFFFF] p-2.5 sm:p-3 border transition-all duration-500 ${
                        isCenterFocus
                          ? "border-[#F6B8B8] shadow-[0_14px_30px_-10px_rgba(79,157,157,0.24)] scale-[1.03] z-10"
                          : "border-[#F5DFC6]/90 shadow-[0_6px_18px_-8px_rgba(38,63,64,0.12)] lg:scale-[0.97]"
                      }`}
                    >
                      {/* Delicate corner heart stitch accent on outer white border only */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2 right-4 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF9ED] border border-[#F6B8B8]/80 shadow-2xs"
                      >
                        <Heart
                          className={`h-2.5 w-2.5 ${
                            idx % 3 === 0
                              ? "text-[#F47721] fill-[#F47721]"
                              : idx % 3 === 1
                              ? "text-[#4F9D9D] fill-[#4F9D9D]"
                              : "text-[#E65B50] fill-[#F6B8B8]"
                          }`}
                        />
                      </span>

                      {/* Uniform square photo matte preserving natural ratio without cropping or distortion */}
                      <div className="aspect-square w-full rounded-xl bg-[#FFF9ED]/55 flex items-center justify-center overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading={isNearInitialWindow ? "eager" : "lazy"}
                          decoding="async"
                          className="block w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Indicator Dots */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="公益照片輪播進度圓點"
        >
          {CHARITY_ALBUM_PHOTOS.map((photo, idx) => {
            const isActive = idx === logicalIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToLogicalPhoto(idx)}
                aria-label={`切換至第 ${idx + 1} 張公益照片`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D] ${
                  isActive
                    ? "w-7 bg-[#4F9D9D]"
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
