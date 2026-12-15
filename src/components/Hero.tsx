import { useState, useEffect, useRef, useCallback, TouchEvent } from "react";
import { Compass, Sparkles, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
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
 * - 首頁實際呈現只取下方 FEATURED_HERO_SLIDE_IDS 指定的 2 張圖片（2:3 直式比例完整顯示）。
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
 * 首頁輪播目前僅顯示本次上傳的兩張滿版橫幅（AA-1 → AA-2 循環切換）：
 * 1. /images/AA-11.jpg（玩美人生 樂齡課程熱烈招生中）
 * 2. /images/AA-22.jpg（玩美人生 讓愛發生，讓美好延伸）
 * 原有 HERO_SLIDES 的 22 筆素材仍完整保留於專案中，未刪除或覆蓋。
 */
export const ACTIVE_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "home-aa-1",
    src: "/images/AA-11.jpg",
    alt: "玩美人生 樂齡課程熱烈招生中",
  },
  {
    id: "home-aa-2",
    src: "/images/AA-22.jpg",
    alt: "玩美人生 讓愛發生，讓美好延伸",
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

  const currentSlide = slides[index] || slides[0];

  return (
    <div
      className="relative w-full select-none overflow-hidden bg-[#FFFFFF]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-bleed responsive 3:2 banner stage: fills browser width edge-to-edge, auto-scales height to match AA-11 / AA-22 proportions with zero cropping */}
      <div className="relative w-full aspect-[3/2] overflow-hidden">
        <AnimatePresence mode="sync">
          {currentSlide?.src ? (
            <motion.img
              key={currentSlide.id}
              src={currentSlide.src}
              alt={currentSlide.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="absolute inset-0 block w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EFF7F7] px-5 text-center space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#CDE2E2] text-[#4F9D9D]">
                <ImageIcon className="h-7 w-7" />
              </div>
              <p className="text-base font-bold text-[#263F40]">
                {currentSlide?.placeholderLabel}
              </p>
            </div>
          )}
        </AnimatePresence>

        {/* Left Arrow */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          aria-label="上一張照片"
          className="absolute left-2.5 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-full bg-white/90 hover:bg-[#347878] text-[#263F40] hover:text-white border border-[#CDE2E2] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#347878]"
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
          aria-label="下一張照片"
          className="absolute right-2.5 sm:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 rounded-full bg-white/90 hover:bg-[#347878] text-[#263F40] hover:text-white border border-[#CDE2E2] shadow-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#347878]"
        >
          <ChevronRight className="h-4.5 w-4.5 sm:h-5.5 sm:w-5.5 lg:h-6 lg:w-6" />
        </button>

        {/* Exactly Two Carousel Indicator Dots Positioned Above Bottom White Wave */}
        <div className="absolute bottom-5 sm:bottom-8 md:bottom-11 inset-x-0 z-20 flex items-center justify-center gap-2.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`切換至第 ${i + 1} 張照片`}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#347878] ${
                i === index
                  ? "w-8 bg-[#347878]"
                  : "w-2.5 bg-white/95 border border-[#4F9D9D] hover:bg-[#4F9D9D]/40"
              }`}
            />
          ))}
        </div>

        {/* Bottom White Wave Transition Directly Connecting Hero Slider into Brand Intro */}
        <WaveDivider
          variant="gentle"
          fillColor="#FFFFFF"
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          svgClassName="h-4 sm:h-7 md:h-10"
        />
      </div>
    </div>
  );
}

interface HeroProps {
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section id="hero" className="relative bg-[#FFFFFF] text-[#263F40]">
      {/* 1. Full-Bleed Teal-Tinted Hero Carousel Directly Connected Underneath Wavy Navbar */}
      <HeroPhotoSlider />

      {/* 2. Brand Intro Section (White Background Directly Below Hero White Wave) */}
      <div className="bg-[#FFFFFF] pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[26px] sm:text-[34px] md:text-[38px] font-bold text-[#263F40] font-wenkai leading-[1.4] tracking-tight">
            讓生活有更多色彩，讓人生有更多可能。
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#4F9D9D]" />

          <div className="mt-8 space-y-5 text-[17px] sm:text-[19px] text-[#263F40] font-noto leading-[1.9] max-w-3xl mx-auto break-words">
            <p>
              玩美人生是一個以樂齡生活、多元課程、休閒活動與公益關懷為核心的服務團隊。
            </p>
            <p>
              人生不會因為年齡而停止精彩，每個階段都有值得探索的新事物，也都有創造美好回憶的機會。
            </p>
            <p className="font-bold text-[#347878]">
              年齡只是數字，精彩沒有年齡限制。
            </p>
            <p>
              我們希望打破大眾對樂齡生活的刻板印象，讓樂齡不只是退休後的生活安排，更是一段能夠持續探索、學習、交流與享受人生的美好旅程。
            </p>
          </div>
        </div>
      </div>

      {/* Gentle Wave Transition into Original Hero Welcome & Feature Cards Section (#EFF7F7) */}
      <WaveDivider variant="arc" fillColor="#EFF7F7" className="bg-[#FFFFFF]" />

      {/* 3. Original Brand Welcome, Core Values & CTA Buttons (All Original Copy Preserved) */}
      <div className="bg-[#EFF7F7] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 text-center space-y-7">
          <div className="inline-flex items-center space-x-2 rounded-full bg-white px-4 py-1.5 shadow-xs border border-[#CDE2E2]">
            <Sparkles className="h-4 w-4 text-[#4F9D9D]" />
            <span className="text-sm font-bold text-[#263F40] font-noto tracking-wide">
              台灣最溫馨的樂齡生活社群
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[44px] md:text-[50px] font-bold text-[#263F40] font-wenkai leading-[1.3] tracking-tight">
            <span className="block">退休，不是人生的終點</span>
            <span className="block mt-1">
              而是 <span className="text-[#347878]">慢活人生</span> 的{" "}
              <span className="text-[#347878]">新起點</span>。
            </span>
          </h1>

          <p className="text-[17px] sm:text-[20px] font-medium text-[#466162] leading-relaxed font-noto max-w-2xl mx-auto">
            一起旅行 ． 一起學習 ． 一起做公益 ． 一起創造幸福回憶
          </p>

          {/* Three Feature Cards (Original Content, Crisp White Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-2 text-left sm:text-center">
            <div className="flex sm:flex-col items-center space-x-3.5 sm:space-x-0 p-5 bg-white rounded-3xl border border-[#CDE2E2] shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] transition-transform duration-200 hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF7F7] text-2xl shrink-0 sm:mb-3 border border-[#CDE2E2]">
                <span>😊</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-base sm:text-lg font-bold text-[#263F40] font-noto">
                  貼心無障礙
                </span>
                <span className="text-sm text-[#466162] font-noto mt-0.5">
                  平緩路線 安心陪伴
                </span>
              </div>
            </div>

            <div className="flex sm:flex-col items-center space-x-3.5 sm:space-x-0 p-5 bg-white rounded-3xl border border-[#CDE2E2] shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] transition-transform duration-200 hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF7F7] text-2xl shrink-0 sm:mb-3 border border-[#CDE2E2]">
                <span>🛡️</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-base sm:text-lg font-bold text-[#263F40] font-noto">
                  安心安全隨行
                </span>
                <span className="text-sm text-[#466162] font-noto mt-0.5">
                  醫療照護 專業守護
                </span>
              </div>
            </div>

            <div className="flex sm:flex-col items-center space-x-3.5 sm:space-x-0 p-5 bg-white rounded-3xl border border-[#CDE2E2] shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] transition-transform duration-200 hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF7F7] text-2xl shrink-0 sm:mb-3 border border-[#CDE2E2]">
                <span>❤️</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-base sm:text-lg font-bold text-[#263F40] font-noto">
                  有溫度的陪伴
                </span>
                <span className="text-sm text-[#466162] font-noto mt-0.5">
                  志工同行 暖心真誠
                </span>
              </div>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="flex items-center justify-center pt-3">
            <button
              type="button"
              onClick={() => onScrollToSection("portal-hub")}
              className="flex w-full sm:w-auto min-h-[54px] items-center justify-center space-x-2.5 rounded-2xl bg-[#347878] hover:bg-[#285F5F] text-white px-8 text-[18px] font-bold font-noto shadow-xs transition-colors duration-200 cursor-pointer"
            >
              <Compass className="h-5 w-5" />
              <span>查看最新活動</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gentle Arc Transition from #EFF7F7 into #FFFFFF Team Brief */}
      <WaveDivider variant="arc" fillColor="#FFFFFF" className="bg-[#EFF7F7]" />
    </section>
  );
}
