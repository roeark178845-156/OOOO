import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";
import { SENIOR_KNOWLEDGE_ARTICLES } from "../seniorKnowledgeData";

interface SeniorKnowledgeArticlePageProps {
  slug: string;
}

export default function SeniorKnowledgeArticlePage({
  slug,
}: SeniorKnowledgeArticlePageProps) {
  const article =
    SENIOR_KNOWLEDGE_ARTICLES.find((item) => item.slug === slug) ||
    SENIOR_KNOWLEDGE_ARTICLES[0];

  const seo = PAGE_SEO[article.path] || {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: `${article.buttonLabel}, 樂齡新知站, 玩美人生`,
    canonical: `https://wiselohas.com${article.path}`,
    breadcrumbs: [
      { name: "首頁", item: "https://wiselohas.com/" },
      { name: "樂齡新知站", item: "https://wiselohas.com/senior-knowledge" },
      { name: article.title, item: `https://wiselohas.com${article.path}` },
    ],
  };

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

            {/* Article Title Header */}
            <header className="pt-2 pb-6 sm:pb-8 border-b border-[#CFE4E4]/70 text-left space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-[34px] font-black text-[#4F9D9D] leading-[1.45] tracking-tight">
                {article.title}
              </h1>
            </header>

            {/* Verbatim Article Body */}
            <div className="pt-7 sm:pt-8 space-y-5 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.9]">
              {article.blocks.map((block, index) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className={
                        block.emphasize
                          ? "font-bold text-[#286B6B]"
                          : "text-[#263F40]"
                      }
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "subheading") {
                  return (
                    <h2
                      key={index}
                      className="pt-3 text-xl sm:text-2xl font-bold text-[#4F9D9D] leading-snug"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "leadItem") {
                  return (
                    <p key={index} className="text-[#263F40]">
                      <strong className="font-bold text-[#286B6B]">
                        {block.lead}
                      </strong>{" "}
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "bulletList") {
                  return (
                    <ul
                      key={index}
                      className="list-disc pl-6 space-y-2.5 text-[#263F40]"
                    >
                      {block.items.map((item, i) => (
                        <li key={i} className="leading-[1.85]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "orderedList") {
                  return (
                    <ol
                      key={index}
                      className="list-decimal pl-6 space-y-2.5 text-[#263F40]"
                    >
                      {block.items.map((item, i) => (
                        <li key={i} className="leading-[1.85]">
                          {item}
                        </li>
                      ))}
                    </ol>
                  );
                }

                if (block.type === "plainList") {
                  return (
                    <ul
                      key={index}
                      className="pl-4 border-l-4 border-[#4F9D9D]/40 space-y-2 text-[#263F40]"
                    >
                      {block.items.map((item, i) => (
                        <li key={i} className="leading-[1.85]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "reminder") {
                  return (
                    <div
                      key={index}
                      className="my-2 rounded-2xl bg-[#FFF9ED] border border-[#F5C400]/80 px-5 py-4 text-[#263F40]"
                    >
                      <p className="leading-[1.85]">
                        <strong className="font-bold text-[#D45F10]">
                          {block.lead}
                        </strong>
                        {block.text}
                      </p>
                    </div>
                  );
                }

                if (block.type === "callout") {
                  return (
                    <div
                      key={index}
                      className="my-3 rounded-2xl bg-[#FFF9ED] border border-[#F5C400]/80 px-5 py-5 sm:px-6 sm:py-5 text-[#263F40] space-y-3"
                    >
                      <h2 className="text-xl sm:text-[22px] font-bold text-[#D45F10] leading-snug">
                        {block.title}
                      </h2>
                      {block.paragraphs.map((p, i) => (
                        <p key={i} className="leading-[1.85] text-[#263F40]">
                          {p}
                        </p>
                      ))}
                    </div>
                  );
                }

                if (block.type === "reference") {
                  return (
                    <p
                      key={index}
                      className="pt-2 text-base sm:text-[17px] text-[#3D5859] leading-[1.8]"
                    >
                      {block.text}
                    </p>
                  );
                }

                return null;
              })}
            </div>

            {/* Bottom Back Button */}
            <div className="mt-10 pt-8 border-t border-[#CFE4E4]/70 flex justify-start">
              <Link
                to="/senior-knowledge"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#4F9D9D] hover:bg-[#286B6B] text-white px-6 py-3.5 text-base sm:text-lg font-bold shadow-xs transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#286B6B] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                <span>返回樂齡新知站</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
