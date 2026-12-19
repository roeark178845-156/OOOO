import { useState, useEffect, useRef, useCallback, TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import WaveDivider from "./WaveDivider";

export interface HeroSlideItem {
  id: string;
  src: string | null;
  alt: string;
  placeholderLabel?: string;
}

/**
 * 保留專案中所有 22 筆輪播資料（原有 20 張 CC.01.JPG ~ CC.20.JPG + 2 個預留素材欄位）：
 * - 未經確認前不刪除、不覆蓋任何原始素材檔案。
 */
export const HERO_SLIDES: HeroSlideItem[] = [
  { id: "hero-01", src: "/images/CC.01.JPG", alt: "玩美人生 樂齡活動精彩寫真 1" },
  { id: "hero-02", src: "/images/CC.02.JPG", alt: "玩美人生 樂齡活動精彩寫真 2" },
  { id: "hero-03", src: "/images/CC.03.JPG", alt: "玩美人生 樂齡活動精彩寫真 3" },
  { id: "hero-04", src: "/images/CC.04.JPG", alt: "玩美人生 樂齡活動精彩寫真 4" },
  { id: "hero-05", src: "/images/CC.05.JPG", alt: "玩美人生 樂齡活動精彩寫真 5" },
  { id: "hero-06", src: "/images/CC.06.JPG", alt: "玩美人生 樂齡活動精彩寫真 6" },
  { id: "hero-07", src: "/images/CC.07.JPG", alt: "玩美人生 樂齡活動精彩寫真 7" },
  { id: "hero-08", src: "/images/CC.08.JPG", alt: "玩美人生 樂齡活動精彩寫真 8" },
  { id: "hero-09", src: "/images/CC.09.JPG", alt: "玩美人生 樂齡活動精彩寫真 9" },
  { id: "hero-10", src: "/images/CC.10.JPG", alt: "玩美人生 樂齡活動精彩寫真 10" },
  { id: "hero-11", src: "/images/CC.11.JPG", alt: "玩美人生 樂齡活動精彩寫真 11" },
  { id: "hero-12", src: "/images/CC.12.JPG", alt: "玩美人生 樂齡活動精彩寫真 12" },
  { id: "hero-13", src: "/images/CC.13.JPG", alt: "玩美人生 樂齡活動精彩寫真 13" },
  { id: "hero-14", src: "/images/CC.14.JPG", alt: "玩美人生 樂齡活動精彩寫真 14" },
  { id: "hero-15", src: "/images/CC.15.JPG", alt: "玩美人生 樂齡活動精彩寫真 15" },
  { id: "hero-16", src: "/images/CC.16.JPG", alt: "玩美人生 樂齡活動精彩寫真 16" },
  { id: "hero-17", src: "/images/CC.17.JPG", alt: "玩美人生 樂齡活動精彩寫真 17" },
  { id: "hero-18", src: "/images/CC.18.JPG", alt: "玩美人生 樂齡活動精彩寫真 18" },
  { id: "hero-19", src: "/images/CC.19.JPG", alt: "玩美人生 樂齡活動精彩寫真 19" },
  { id: "hero-20", src: "/images/CC.20.JPG", alt: "玩美人生 樂齡活動精彩寫真 20" },
  {
    id: "hero-21",
    src: null,
    alt: "玩美人生 首頁輪播圖片預留欄位 21",
    placeholderLabel: "第 21 張首頁輪播圖預留位置（待替換新圖片素材）",
  },
  {
    id: "hero-22",
    src: null,
    alt: "玩美人生 首頁輪播圖片預留欄位 22",
    placeholderLabel: "第 22 張首頁輪播圖預留位置（待替換新圖片素材）",
  },
];

/**
 * 首頁輪播目前僅顯示兩張指定圖片（AA-2223 與 AA-2233）：
 * 1. /images/AA-2223.png
 * 2. /images/AA-2233.png
 * 原有 HERO_SLIDES 的 22 筆素材仍完整保留於專案中，未刪除或覆蓋。
 */
export const ACTIVE_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "home-aa-2223",
    src: "/images/AA-2223.png",
    alt: "玩美人生團隊 樂齡課程熱烈招生中",
  },
  {
    id: "home-aa-2233",
    src: "/images/AA-2233.png",
    alt: "玩美人生團隊 讓愛發生，讓美好延伸 公益關懷與物資捐贈",
  },
];

function HeroPhotoSlider() {
  const slides = ACTIVE_HERO_SLIDES;
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isHovered || slides.length <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide, slides.length]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextSlide();
    } else if (diff < -45) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full select-none overflow-hidden bg-[#4F9D9D]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-bleed responsive 3:2 banner stage: fills browser width edge-to-edge, seamlessly meets #4F9D9D wavy header with zero white gap */}
      <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#4F9D9D]">
        {slides.map((slide, i) => {
          const isActive = i === index;
          const visibilityClass = isActive
            ? "opacity-100 z-10"
            : "opacity-0 z-0 pointer-events-none";

          if (slide.src) {
            return (
              <img
                key={slide.id}
                src={slide.src}
                alt={slide.alt}
                aria-hidden={!isActive}
                className={`absolute inset-0 block w-full h-full object-contain border-0 rounded-none shadow-none m-0 p-0 transition-opacity duration-500 ease-in-out ${visibilityClass}`}
                referrerPolicy="no-referrer"
              />
            );
          }

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex flex-col items-center justify-center bg-[#FFF9ED] px-5 text-center space-y-3 transition-opacity duration-500 ease-in-out ${visibilityClass}`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#CFE4E4] text-[#4F9D9D]">
                <ImageIcon className="h-7 w-7" />
              </div>
              <p className="text-base font-bold text-[#263F40]">
                {slide.placeholderLabel}
              </p>
            </div>
          );
        })}

        {/* Left Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          aria-label="上一張"
          className="absolute left-2.5 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-full bg-white/95 hover:bg-[#F47721] text-[#263F40] hover:text-white border border-[#F5C400] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B]"
        >
          <ChevronLeft className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5 lg:h-6 lg:w-6" />
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          aria-label="下一張"
          className="absolute right-2.5 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-full bg-white/95 hover:bg-[#F47721] text-[#263F40] hover:text-white border border-[#F5C400] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B]"
        >
          <ChevronRight className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5 lg:h-6 lg:w-6" />
        </button>

        {/* Exactly Two Carousel Indicator Dots Positioned Above Bottom Wave */}
        <div className="absolute bottom-5 sm:bottom-8 md:bottom-11 inset-x-0 z-20 flex items-center justify-center gap-2.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`切換至第 ${i + 1} 格`}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] ${
                i === index
                  ? "w-8 bg-[#F47721] shadow-xs"
                  : "w-2.5 bg-white/95 border border-[#4F9D9D] hover:bg-[#F5C400]"
              }`}
            />
          ))}
        </div>

        {/* Bottom Warm-Cream Wave Transition Directly Connecting Hero Slider into Brand Intro */}
        <WaveDivider
          variant="gentle"
          fillColor="#FFF9ED"
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          svgClassName="h-4 sm:h-7 md:h-10"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative bg-[#FFF9ED] text-[#263F40]">
      {/* 1. Full-Bleed Teal-Tinted Hero Carousel Directly Connected Underneath Wavy Navbar */}
      <HeroPhotoSlider />

      {/* 2. Brand Intro Section (Warm Cream Background Directly Below Hero Wave) */}
      <div className="relative overflow-hidden bg-[#FFF9ED] pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[26px] sm:text-[34px] md:text-[38px] font-black text-[#286B6B] font-wenkai leading-[1.4] tracking-tight">
            讓生活有<span className="text-[#F47721]">更多色彩</span>，讓人生有更多可能。
          </h1>

          <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
            <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
            <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
            <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
          </div>

          <div className="mt-8 space-y-5 text-[17px] sm:text-[19px] text-[#263F40] font-noto leading-[1.9] max-w-3xl mx-auto break-words">
            <p>
              玩美人生是一個以樂齡生活、多元課程、休閒活動與公益關懷為核心的服務團隊。
            </p>
            <p>
              人生不會因為年齡而停止精彩，每個階段都有值得探索的新事物，也都有創造美好回憶的機會。
            </p>
            <p className="inline-block rounded-2xl bg-[#F5C400] border border-[#F47721] px-6 py-2.5 font-black text-[#263F40] shadow-xs">
              年齡只是數字，精彩沒有年齡限制。
            </p>
            <p>
              我們希望打破大眾對樂齡生活的刻板印象，讓樂齡不只是退休後的生活安排，更是一段能夠持續探索、學習、交流與享受人生的美好旅程。
            </p>
          </div>
        </div>
      </div>

      {/* 3. Full-Bleed Brand Visual Image (aa-3333): Zero Borders, Zero Padding, Natural Ratio */}
      <div className="w-full overflow-hidden m-0 p-0">
        <img
          src="/images/aa-3333.png"
          alt="玩美人生團隊 讓愛發生，讓美好延伸 樂齡陪伴與關懷視覺"
          className="block w-full h-auto"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
}
