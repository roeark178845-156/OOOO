import { Link } from "react-router-dom";
import {
  Sun,
  Coffee,
  Utensils,
  HeartPulse,
  CreditCard,
  TrainFront,
  ShieldPlus,
  Activity,
  Bone,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";
import { SENIOR_KNOWLEDGE_ARTICLES } from "../seniorKnowledgeData";

const ARTICLE_ICONS: Record<string, { icon: LucideIcon; iconBg: string; iconColor: string; hoverBorder: string }> = {
  "morning-routine": {
    icon: Sun,
    iconBg: "bg-[#FFF9ED] border-[#F5C400]",
    iconColor: "text-[#D45F10]",
    hoverBorder: "hover:border-[#4F9D9D]",
  },
  "healthy-breakfast": {
    icon: Coffee,
    iconBg: "bg-[#FFF9ED] border-[#F47721]/50",
    iconColor: "text-[#F47721]",
    hoverBorder: "hover:border-[#F47721]",
  },
  "healthy-cooking": {
    icon: Utensils,
    iconBg: "bg-[#F7F8F5] border-[#70B642]/50",
    iconColor: "text-[#4E8A28]",
    hoverBorder: "hover:border-[#70B642]",
  },
  "health-checkup": {
    icon: HeartPulse,
    iconBg: "bg-[#FFF9ED] border-[#E65B50]/45",
    iconColor: "text-[#E65B50]",
    hoverBorder: "hover:border-[#E65B50]",
  },
  "senior-card": {
    icon: CreditCard,
    iconBg: "bg-[#FFF9ED] border-[#F5C400]",
    iconColor: "text-[#D45F10]",
    hoverBorder: "hover:border-[#F5C400]",
  },
  "transport-discounts": {
    icon: TrainFront,
    iconBg: "bg-[#F7F8F5] border-[#4F9D9D]/50",
    iconColor: "text-[#4F9D9D]",
    hoverBorder: "hover:border-[#4F9D9D]",
  },
  "respiratory-health": {
    icon: ShieldPlus,
    iconBg: "bg-[#F7F8F5] border-[#4F9D9D]/50",
    iconColor: "text-[#4F9D9D]",
    hoverBorder: "hover:border-[#4F9D9D]",
  },
  "six-capacities": {
    icon: Activity,
    iconBg: "bg-[#FFF9ED] border-[#F47721]/50",
    iconColor: "text-[#F47721]",
    hoverBorder: "hover:border-[#F47721]",
  },
  "bone-health": {
    icon: Bone,
    iconBg: "bg-[#F7F8F5] border-[#70B642]/50",
    iconColor: "text-[#4E8A28]",
    hoverBorder: "hover:border-[#70B642]",
  },
};

export default function SeniorKnowledgePage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/senior-knowledge"].title}
        description={PAGE_SEO["/senior-knowledge"].description}
        keywords={PAGE_SEO["/senior-knowledge"].keywords}
        canonical={PAGE_SEO["/senior-knowledge"].canonical}
        breadcrumbs={PAGE_SEO["/senior-knowledge"].breadcrumbs}
      />

      {/* Page Title & Verbatim Preface */}
      <section className="bg-[#FFF9ED] pt-14 pb-12 sm:pt-16 sm:pb-14 font-noto border-b border-[#F5DFC6]/80">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-black text-[#4F9D9D] tracking-tight font-noto">
            樂齡新知站
          </h1>

          <div
            className="mx-auto flex items-center justify-center gap-1.5"
            aria-hidden="true"
          >
            <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
            <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
            <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
            <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
          </div>

          <div className="rounded-3xl bg-[#FFFFFF] border border-[#F5DFC6] p-6 sm:p-9 shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] space-y-5 text-left sm:text-center">
            <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
              人生每個階段，都有值得學習的新事物。退休後更是如此，除了享受生活，也別忘了持續充實自己、認識新知。
            </p>
            <p className="text-xl sm:text-2xl font-bold text-[#286B6B] leading-snug">
              懂得更多，生活更好。
            </p>
            <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
              健康、生活、安全、知識，陪你一起學習，一起成長。
            </p>
          </div>
        </div>
      </section>

      {/* Six Article Entry Cards Grid (3 cols desktop / 2 cols tablet / 1 col mobile) */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16 font-noto">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SENIOR_KNOWLEDGE_ARTICLES.map((article) => {
              const style = ARTICLE_ICONS[article.slug] || ARTICLE_ICONS["morning-routine"];
              const Icon = style.icon;

              return (
                <Link
                  key={article.id}
                  to={article.path}
                  className={`group relative flex flex-col justify-between rounded-2xl bg-[#FFFFFF] border-2 border-[#CFE4E4] ${style.hoverBorder} p-6 sm:p-7 shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] hover:shadow-[0_12px_28px_-10px_rgba(38,63,64,0.16)] hover:bg-[#FFF9ED]/50 transition-all duration-200 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F9D9D]`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-1.5 ${article.accentBar}`}
                  />

                  <div className="pt-2 space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${style.iconBg}`}
                      >
                        <Icon className={`h-6 w-6 ${style.iconColor}`} aria-hidden="true" />
                      </span>
                      <span
                        className={`inline-flex items-center rounded-lg px-3 py-1 text-sm font-bold text-white ${article.badgeBg}`}
                      >
                        {article.number}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-[22px] font-bold text-[#263F40] group-hover:text-[#286B6B] leading-snug transition-colors">
                      {article.buttonLabel}
                    </h2>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5DFC6]/70 flex items-center justify-between text-base font-bold text-[#4F9D9D] group-hover:text-[#F47721] transition-colors">
                    <span>閱讀文章</span>
                    <ChevronRight
                      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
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
