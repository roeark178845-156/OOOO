import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";
import { LATEST_NEWS_ARTICLES } from "../newsData";

interface NewsDetailPageProps {
  slug: string;
}

export default function NewsDetailPage({ slug }: NewsDetailPageProps) {
  const article =
    LATEST_NEWS_ARTICLES.find((item) => item.slug === slug) ||
    LATEST_NEWS_ARTICLES[0];

  const seo = PAGE_SEO[article.path] || {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: "最新消息, 玩美人生, 玩美人生團隊",
    canonical: `https://wiselohas.com${article.path}`,
    breadcrumbs: [
      { name: "首頁", item: "https://wiselohas.com/" },
      { name: "最新消息", item: "https://wiselohas.com/#latest-news" },
      { name: article.title, item: `https://wiselohas.com${article.path}` },
    ],
  };

  const titleBlock = (
    <header className="pt-2 pb-6 sm:pb-8 border-b border-[#CFE4E4]/70 text-left space-y-3">
      {article.imageFirst && (
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-8 rounded-full bg-[#4F9D9D]" />
          <span className="h-1.5 w-4 rounded-full bg-[#F47721]" />
          <span className="h-1.5 w-4 rounded-full bg-[#70B642]" />
        </div>
      )}
      <h1 className="text-2xl sm:text-3xl md:text-[34px] font-black text-[#4F9D9D] leading-[1.45] tracking-tight">
        {article.title}
      </h1>
      {article.publishedDate && (
        <p className="text-sm sm:text-base font-bold text-[#F47721]">
          發布日期：{article.publishedDate}
        </p>
      )}
    </header>
  );

  const imageBlock = (
    <div
      className={
        article.imageFirst
          ? "pt-2 pb-7 sm:pb-8 flex justify-center"
          : "py-7 sm:py-8 flex justify-center"
      }
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FFF9ED] border border-[#F5DFC6]/80 overflow-hidden shadow-xs">
        <img
          src={article.image}
          alt={article.title}
          className="block w-full h-auto mx-auto"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );

  const backTarget = article.backLink?.to || "/";
  const backLabel = article.backLink?.label || "返回首頁";

  return (
    <>
      <PageHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical={seo.canonical}
        breadcrumbs={seo.breadcrumbs}
      />

      <article className="bg-[#FFF9ED] py-12 sm:py-16 font-noto min-h-[70vh]">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#F5DFC6] p-6 sm:p-10 md:p-12 shadow-[0_8px_28px_-12px_rgba(38,63,64,0.1)]">
            <div
              aria-hidden="true"
              className={`absolute top-0 inset-x-0 h-2 ${article.accentBar}`}
            />

            {article.imageFirst ? (
              <>
                {/* 1. Centered Hero Image above Title */}
                {imageBlock}
                {/* 2. Prominent Article Title */}
                {titleBlock}
              </>
            ) : (
              <>
                {/* 1. Article Title */}
                {titleBlock}
                {/* 2. Centered Original Article Image */}
                {imageBlock}
              </>
            )}

            {/* 3. Verbatim Article Body Paragraphs */}
            <div
              className={`${
                article.imageFirst ? "pt-7 sm:pt-8" : ""
              } space-y-5 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.9]`}
            >
              {article.bodyBlocks
                ? article.bodyBlocks.map((block, idx) => {
                    if (block.type === "subheading") {
                      return (
                        <h2
                          key={idx}
                          className="pt-4 flex items-center gap-2.5 text-xl sm:text-2xl font-bold text-[#4F9D9D] leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-block h-6 w-1.5 rounded-full shrink-0 ${
                              idx % 2 === 0 ? "bg-[#F47721]" : "bg-[#70B642]"
                            }`}
                          />
                          <span>{block.text}</span>
                        </h2>
                      );
                    }
                    if (block.type === "reference") {
                      return (
                        <p
                          key={idx}
                          className="pt-3 border-t border-[#CFE4E4]/60 text-base sm:text-[17px] text-[#3D5859] leading-[1.8]"
                        >
                          {block.text}
                        </p>
                      );
                    }
                    return <p key={idx}>{block.text}</p>;
                  })
                : article.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}

              {article.externalLinkSection && (
                <div className="pt-2 space-y-2 rounded-2xl bg-[#FFF9ED] border border-[#F5C400]/70 px-5 py-4">
                  <p className="font-bold text-[#286B6B]">
                    {article.externalLinkSection.label}
                  </p>
                  <a
                    href={article.externalLinkSection.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-[#4F9D9D] hover:text-[#F47721] font-bold underline break-all transition-colors"
                  >
                    <span>{article.externalLinkSection.url}</span>
                    <ExternalLink className="h-4.5 w-4.5 shrink-0 mt-1" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* 4. Bottom Back Button */}
            <div className="mt-10 pt-8 border-t border-[#CFE4E4]/70 flex justify-start">
              <Link
                to={backTarget}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#4F9D9D] hover:bg-[#286B6B] text-white px-6 py-3.5 text-base sm:text-lg font-bold shadow-xs transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                <span>{backLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
