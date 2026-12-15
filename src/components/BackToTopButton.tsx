import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const SCROLL_SHOW_THRESHOLD = 300;
const BASE_BOTTOM_MOBILE = 20;
const BASE_BOTTOM_DESKTOP = 24;

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(BASE_BOTTOM_DESKTOP);

  useEffect(() => {
    const updatePositionAndVisibility = () => {
      const scrolled = window.scrollY > SCROLL_SHOW_THRESHOLD;
      setIsVisible(scrolled);

      const isDesktop = window.innerWidth >= 640;
      const baseBottom = isDesktop ? BASE_BOTTOM_DESKTOP : BASE_BOTTOM_MOBILE;

      if (!scrolled) {
        setBottomOffset(baseBottom);
        return;
      }

      // Lift slightly above footer right-aligned legal links if they enter the bottom-right corner
      const legalNav = document.querySelector(
        'footer nav[aria-label="網站法律資訊"]'
      );
      if (legalNav) {
        const rect = legalNav.getBoundingClientRect();
        const buttonReserveRight = window.innerWidth - 88;
        const horizontallyNearButton = rect.right > buttonReserveRight;
        const verticallyInViewport = rect.top < window.innerHeight && rect.bottom > 0;

        if (horizontallyNearButton && verticallyInViewport) {
          const safeOffset = Math.ceil(window.innerHeight - rect.top + 12);
          setBottomOffset(Math.max(baseBottom, safeOffset));
          return;
        }
      }

      setBottomOffset(baseBottom);
    };

    updatePositionAndVisibility();
    window.addEventListener("scroll", updatePositionAndVisibility, { passive: true });
    window.addEventListener("resize", updatePositionAndVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updatePositionAndVisibility);
      window.removeEventListener("resize", updatePositionAndVisibility);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="回到頂部"
      title="回到頂部"
      style={{ bottom: `${bottomOffset}px` }}
      className="fixed right-4 sm:right-6 z-30 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#4F9D9D] hover:bg-[#286B6B] text-white shadow-[0_4px_14px_rgba(38,63,64,0.22)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] focus-visible:ring-offset-2"
    >
      <ArrowUp className="h-5 w-5 text-white" aria-hidden="true" />
    </button>
  );
}
