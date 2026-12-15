import { Newspaper } from "lucide-react";
import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import AboutUs from "../components/AboutUs";
import Timeline from "../components/Timeline";
import WhyChooseUs from "../components/WhyChooseUs";
import OurServices from "../components/OurServices";
import GallerySmiles from "../components/GallerySmiles";
import { PAGE_SEO } from "../seoConfig";

export default function AboutPage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/about"].title}
        description={PAGE_SEO["/about"].description}
        canonical={PAGE_SEO["/about"].canonical}
      />

      {/* Page Title Hero */}
      <section className="relative overflow-hidden bg-[#FFFCF7] pt-14 pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#FFF1D9]/70"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2">
              <span className="h-1.5 w-6 rounded-full bg-[#EFA58B]" />
              <p className="text-sm font-bold text-[#C25E41] font-noto tracking-wider">
                玩美人生團隊・樂活大家庭
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-[#286B6B] font-wenkai">
              關於我們
            </h1>
            <p className="text-lg sm:text-xl text-[#3D5859] leading-relaxed font-noto">
              了解玩美人生團隊的創立初衷、團隊理念、成員介紹與發展足跡。
            </p>
          </div>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#FFF8EC" className="bg-[#FFFCF7]" />

      {/* 1. Team Intro, Core Values, and Team Members (陳柏霖、孫潔馨) */}
      <AboutUs />

      {/* 2. Development Journey Timeline (2024 - 2026) */}
      <Timeline />

      {/* 3. Team Promises & Core Services */}
      <WhyChooseUs />
      <OurServices />

      {/* 4. Smile Memories Wall */}
      <GallerySmiles />

      {/* 5. Media Reports (Expandable Placeholder Layout) */}
      <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#F7D9BA]">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center space-x-2.5 text-[#286B6B]">
            <Newspaper className="h-6 w-6 text-[#EFA58B]" />
            <h2 className="text-2xl sm:text-3xl font-black font-wenkai">
              媒體報導
            </h2>
          </div>

          <div className="rounded-3xl bg-[#FFFCF7] border border-dashed border-[#EFA58B] p-6 sm:p-8 space-y-3">
            <p className="text-lg font-bold text-[#286B6B]">
              媒體報導與公開專訪資料整理收錄中
            </p>
            <p className="text-base text-[#3D5859] leading-relaxed font-noto">
              此區塊預留用於後續收錄玩美人生團隊之真實媒體報導、採訪影音與公開文章連結。若尚未公開完整報導資料，本頁不會自行撰寫或刊登未經確認之新聞內容。
            </p>
          </div>
        </div>
      </section>

    </>
  );
}
