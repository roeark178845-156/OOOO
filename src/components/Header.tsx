import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  BookOpen,
  Compass,
  Users,
  Heart,
  ShieldCheck,
  Lightbulb,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "首頁", icon: Home, end: true },
  { path: "/courses", label: "玩美課程", icon: BookOpen, end: false },
  { path: "/travel", label: "國內外旅遊", icon: Compass, end: false },
  { path: "/about", label: "關於我們", icon: Users, end: false },
  { path: "/charity", label: "玩美公益", icon: Heart, end: false },
  { path: "/anti-fraud", label: "防詐宣導", icon: ShieldCheck, end: false },
  { path: "/senior-knowledge", label: "樂齡新知站", icon: Lightbulb, end: false },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#4F9D9D] text-white">
      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl h-[64px] lg:h-[76px] items-center justify-between gap-2 xl:gap-5 px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Zone 1: Existing Brand Logo & Title (clicks return to home) */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center space-x-2.5 select-none group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl"
        >
          <div className="flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-2xl bg-[#286B6B] border-2 border-[#F5C400]/80 text-white shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0">
            <span className="text-lg lg:text-xl font-bold font-wenkai">玩</span>
          </div>
          <span className="text-[18px] sm:text-[21px] xl:text-[22px] font-black text-white tracking-tight font-wenkai whitespace-nowrap">
            玩美人生團隊
          </span>
        </Link>

        {/* Zone 2: Desktop Horizontal Navigation (6 untouched categories & order) */}
        <nav aria-label="主導覽選單" className="hidden lg:flex items-center gap-1 xl:gap-1.5 min-w-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center space-x-1.5 rounded-xl px-2 xl:px-3 py-2 text-[13.5px] xl:text-[15px] font-noto whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? "bg-[#FFFFFF] text-[#286B6B] font-bold shadow-xs border-b-2 border-[#F47721]"
                      : "text-white font-semibold hover:bg-[#F47721] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-[#F47721]" : "text-white"
                      }`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Mobile Hamburger Control */}
        <div className="flex items-center lg:hidden shrink-0">
          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-white bg-[#286B6B] hover:bg-[#F47721] border border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors cursor-pointer"
            aria-label={isOpen ? "關閉導覽選單" : "開啟導覽選單"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav
          aria-label="手機版導覽選單"
          className="lg:hidden relative z-30 border-t border-white/25 bg-[#FFF9ED] px-4 pt-3 pb-5 shadow-md"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-7xl mx-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 rounded-xl p-3 min-h-[44px] text-sm font-semibold font-noto transition-colors ${
                      isActive
                        ? "bg-[#286B6B] text-white border-b-2 border-[#F47721] shadow-xs"
                        : "bg-white border border-[#CFE4E4] text-[#263F40] hover:bg-[#F47721]/10 hover:border-[#F47721]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-[#F5C400]" : "text-[#4F9D9D]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}

      {/* Organic Gentle Wavy Bottom Edge flowing seamlessly over Hero / Page Top (non-blocking) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 right-0 top-full w-full overflow-hidden leading-none z-10"
      >
        <svg
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          className="block w-full h-4 sm:h-5 lg:h-[22px]"
        >
          <path
            d="M0,0 L1440,0 L1440,10 C1220,26 1020,4 760,15 C500,26 240,6 0,16 Z"
            fill={isOpen ? "#FFF9ED" : "#4F9D9D"}
          />
        </svg>
      </div>
    </header>
  );
}
