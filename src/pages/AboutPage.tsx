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
      <section className="bg-[#FFFFFF] pt-14 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-bold text-[#347878] font-noto tracking-wider">
              玩美人生團隊・樂活大家庭
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#263F40] font-wenkai">
              關於我們
            </h1>
            <p className="text-lg sm:text-xl text-[#466162] leading-relaxed font-noto">
              了解玩美人生團隊的創立初衷、團隊理念、成員介紹與發展足跡。
            </p>
          </div>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#EFF7F7" className="bg-[#FFFFFF]" />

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
      <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#CDE2E2]">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center space-x-2.5 text-[#263F40]">
            <Newspaper className="h-6 w-6 text-[#347878]" />
            <h2 className="text-2xl sm:text-3xl font-bold font-wenkai">
              媒體報導
            </h2>
          </div>

          <div className="rounded-3xl bg-[#EFF7F7] border border-dashed border-[#4F9D9D] p-6 sm:p-8 space-y-3">
            <p className="text-lg font-bold text-[#263F40]">
              媒體報導與公開專訪資料整理收錄中
            </p>
            <p className="text-base text-[#466162] leading-relaxed font-noto">
              此區塊預留用於後續收錄玩美人生團隊之真實媒體報導、採訪影音與公開文章連結。若尚未公開完整報導資料，本頁不會自行撰寫或刊登未經確認之新聞內容。
            </p>
          </div>
        </div>
      </section>

    </>
  );
}
