import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import AboutUs from "../components/AboutUs";
import Timeline from "../components/Timeline";
import WhyChooseUs from "../components/WhyChooseUs";
import MediaReports from "../components/MediaReports";
import { ABOUT_PERSON_SCHEMA, PAGE_SEO } from "../seoConfig";

export default function AboutPage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/about"].title}
        description={PAGE_SEO["/about"].description}
        keywords={PAGE_SEO["/about"].keywords}
        canonical={PAGE_SEO["/about"].canonical}
        breadcrumbs={PAGE_SEO["/about"].breadcrumbs}
        jsonLd={ABOUT_PERSON_SCHEMA}
      />

      {/* Page Title Hero */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#FFF9ED]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2">
              <span className="h-1.5 w-6 rounded-full bg-[#F47721]" />
              <p className="text-sm font-bold text-[#D45F10] font-noto tracking-wider">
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

      <WaveDivider variant="gentle" fillColor="#FFF9ED" className="bg-[#FFFFFF]" />

      {/* 1. Team Intro & Team Members (陳柏霖、孫潔馨) */}
      <AboutUs />

      {/* 2. Media Reports directly beneath Team Members */}
      <MediaReports />

      {/* 3. Development Journey Timeline (2024 - 2026) */}
      <Timeline />

      {/* 4. Team Promises */}
      <WhyChooseUs />
    </>
  );
}
