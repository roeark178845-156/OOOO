import { Link } from "react-router-dom";
import {
  BookOpen,
  Compass,
  Users,
  Heart,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Hero from "../components/Hero";
import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";

const PORTAL_CARDS = [
  {
    path: "/courses",
    title: "玩美課程",
    subtitle: "多元學習・收穫滿滿",
    description:
      "舞蹈、瑜珈、書法、插花、陶藝、鋼琴、游泳、茶道，讓每天都有新的收穫。",
    cta: "進入玩美課程",
    icon: BookOpen,
  },
  {
    path: "/travel",
    title: "國內外旅遊",
    subtitle: "走遍台灣・探索世界",
    description:
      "規劃國內旅遊與國外旅遊路線，搭配平緩步道與樂齡步調，留下最美好的回憶。",
    cta: "探索國內外旅遊",
    icon: Compass,
  },
  {
    path: "/about",
    title: "關於我們",
    subtitle: "樂活大家庭・一路溫馨相伴",
    description:
      "認識玩美人生團隊的理念、發展歷程與團隊成員，用陪伴讓生活更精彩。",
    cta: "認識玩美人生團隊",
    icon: Users,
  },
  {
    path: "/charity",
    title: "玩美公益",
    subtitle: "傳遞溫暖・關懷社會",
    description:
      "參與社區送餐、道路清潔與偏鄉物資送暖等實際行動，讓退休生活更具意義與價值。",
    cta: "查看玩美公益",
    icon: Heart,
  },
  {
    path: "/anti-fraud",
    title: "防詐宣導",
    subtitle: "全齡共好・財產防護專區",
    description:
      "認識常見詐騙手法、投資與網路詐騙防範、個資保護及政府 165 官方防詐資源。",
    cta: "閱讀防詐宣導",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const scrollToPortalHub = () => {
    const el = document.getElementById("portal-hub");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <PageHead
        title={PAGE_SEO["/"]?.title || "玩美人生團隊"}
        description={PAGE_SEO["/"]?.description || ""}
        canonical={PAGE_SEO["/"]?.canonical || "https://wiselohas.com/"}
      />

      {/* 1. Full-Bleed Brand Hero Carousel, Brand Intro & Welcome Section */}
      <Hero onScrollToSection={() => scrollToPortalHub()} />

      {/* 2. Five Dedicated Category Page Portals (White Background connecting seamlessly to Footer wave) */}
      <section id="portal-hub" className="py-14 md:py-20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <div className="flex items-center justify-center gap-1.5">
              <span className="h-1 w-8 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-3 rounded-full bg-[#EFA58B]" />
              <span className="h-1 w-8 rounded-full bg-[#F7D9BA]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#286B6B] font-wenkai">
              探索玩美人生五大主題專區
            </h2>
            <p className="text-base sm:text-lg text-[#3D5859] font-noto leading-relaxed">
              點選以下任一分類，即可前往專屬頁面瀏覽完整內容與服務資訊。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTAL_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isWarm = index % 2 === 0;
              return (
                <Link
                  key={card.path}
                  to={card.path}
                  className={`group flex flex-col justify-between rounded-3xl p-7 border shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] hover:bg-white hover:shadow-[0_12px_28px_-10px_rgba(38,63,64,0.14)] hover:-translate-y-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] ${
                    isWarm
                      ? "bg-[#FFFCF7] border-[#F7D9BA] hover:border-[#EFA58B]"
                      : "bg-[#EFF7F7]/75 border-[#CDE2E2] hover:border-[#4F9D9D]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white border ${
                          isWarm
                            ? "text-[#C25E41] border-[#F7D9BA]"
                            : "text-[#286B6B] border-[#CDE2E2]"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`text-xs font-bold font-noto ${
                          isWarm ? "text-[#C25E41]" : "text-[#286B6B]"
                        }`}
                      >
                        {card.subtitle}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#263F40] font-wenkai group-hover:text-[#286B6B] transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                      {card.description}
                    </p>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between text-base font-bold text-[#263F40] group-hover:text-[#286B6B] ${
                      isWarm ? "border-[#F7D9BA]" : "border-[#CDE2E2]"
                    }`}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
