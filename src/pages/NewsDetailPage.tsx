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
    canonical: `https://wiselohas.com${article.path}`,
  };

  return (
    <>
      <PageHead
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
      />

      <article className="bg-[#FFF9ED] py-12 sm:py-16 font-noto min-h-[70vh]">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#F5DFC6] p-6 sm:p-10 md:p-12 shadow-[0_8px_28px_-12px_rgba(38,63,64,0.1)]">
            <div
              aria-hidden="true"
              className={`absolute top-0 inset-x-0 h-2 ${article.accentBar}`}
            />

            {/* 1. Article Title */}
            <header className="pt-2 pb-6 sm:pb-8 border-b border-[#CFE4E4]/70 text-left">
              <h1 className="text-2xl sm:text-3xl md:text-[34px] font-black text-[#4F9D9D] leading-[1.45] tracking-tight">
                {article.title}
              </h1>
            </header>

            {/* 2. Centered Original Article Image (natural ratio, zero distortion) */}
            <div className="py-7 sm:py-8 flex justify-center">
              <div className="w-full max-w-md rounded-2xl bg-[#FFF9ED] border border-[#F5DFC6]/80 overflow-hidden shadow-xs">
                <img
                  src={article.image}
                  alt={article.title}
                  className="block w-full h-auto mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* 3. Verbatim Article Body Paragraphs */}
            <div className="space-y-5 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.9]">
              {article.paragraphs.map((paragraph, idx) => (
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

            {/* 4. Back to Home Button */}
            <div className="mt-10 pt-8 border-t border-[#CFE4E4]/70 flex justify-start">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#4F9D9D] hover:bg-[#286B6B] text-white px-6 py-3.5 text-base sm:text-lg font-bold shadow-xs transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                <span>返回首頁</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
