import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import WaveDivider from "./WaveDivider";

const FOOTER_NAV_LINKS = [
  { label: "關於我們", to: "/about" },
  { label: "樂齡課程", to: "/courses" },
  { label: "旅遊活動", to: "/travel" },
  { label: "公益關懷", to: "/charity" },
];

export default function Footer() {
  const { pathname } = useLocation();

  const handleLinkClick = (to: string) => {
    if (pathname === to) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="text-[#263F40] relative font-noto">
      {/* Soft curve transition into Footer */}
      <WaveDivider variant="arc" fillColor="#EDF4F4" />

      <div className="bg-[#EDF4F4] pt-10 pb-12 sm:pt-12 sm:pb-14 border-t-4 border-[#4F9D9D]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Upper Left-Aligned Brand Intro */}
          <div className="max-w-3xl space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <span className="h-6 w-1.5 rounded-full bg-[#F47721]" />
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#286B6B] tracking-tight">
                玩美人生團隊
              </h2>
            </div>

            <p className="text-base sm:text-[17px] text-[#3D5859] leading-[1.85] font-normal">
              玩美人生致力於推廣多元樂齡生活、豐富課程活動與公益關懷，透過學習、交流與實際行動，讓每個人都能活出精彩，也讓愛與善意延伸到社會每個角落。
            </p>
          </div>

          {/* Horizontal Divider */}
          <hr className="my-8 border-t border-[#4F9D9D]/35" />

          {/* Lower Four Navigation Links & Copyright */}
          <div className="space-y-4 text-left">
            <nav
              aria-label="頁尾導覽"
              className="flex flex-wrap items-center gap-y-2 text-[15px] sm:text-base font-semibold text-[#263F40]"
            >
              {FOOTER_NAV_LINKS.map((item, idx) => (
                <Fragment key={item.to}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2.5 sm:mx-3 inline-block h-3.5 w-px bg-[#4F9D9D] align-middle select-none"
                    />
                  )}
                  <Link
                    to={item.to}
                    onClick={() => handleLinkClick(item.to)}
                    className="text-[#263F40] hover:text-[#F47721] transition-colors duration-200 focus:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </Fragment>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#3D5859] font-medium">
                © 2026 玩美人生 All Rights Reserved.
              </p>

              <nav
                aria-label="網站法律資訊"
                className="flex items-center text-sm font-semibold"
              >
                <Link
                  to="/privacy-policy"
                  onClick={() => handleLinkClick("/privacy-policy")}
                  className="text-[#286B6B] hover:text-[#4F9D9D] transition-colors duration-200 focus:outline-none focus-visible:underline"
                >
                  隱私權政策
                </Link>
                <span
                  aria-hidden="true"
                  className="mx-2.5 inline-block h-3.5 w-px bg-[#4F9D9D]/70 align-middle select-none"
                />
                <Link
                  to="/terms-of-service"
                  onClick={() => handleLinkClick("/terms-of-service")}
                  className="text-[#286B6B] hover:text-[#4F9D9D] transition-colors duration-200 focus:outline-none focus-visible:underline"
                >
                  服務條款
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
