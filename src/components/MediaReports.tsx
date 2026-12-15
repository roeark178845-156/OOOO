import { ExternalLink, Newspaper } from "lucide-react";

interface NewsItem {
  id: string;
  mediaName: string;
  title: string;
  url: string;
  accentBar: string;
  borderClass: string;
  badgeClass: string;
  linkColorClass: string;
}

const FEATURED_NEWS: NewsItem[] = [
  {
    id: "udn",
    mediaName: "經濟日報",
    title: "玩美人生團隊走進養老院 陳柏霖用陪伴實踐公益溫度",
    url: "https://money.udn.com/money/story/5635/9730477?from=ednappsharing",
    accentBar: "bg-[#4F9D9D]",
    borderClass: "border-[#4F9D9D]/40 hover:border-[#286B6B]",
    badgeClass: "bg-[#4F9D9D] text-white",
    linkColorClass: "text-[#286B6B] group-hover:text-[#F47721]",
  },
  {
    id: "yahoo",
    mediaName: "Yahoo 新聞",
    title:
      "愛傳千里！陳柏霖創辦「玩美人生團隊」，鼎旺投資和 AI 數據科技結合公益，打造溫暖家園與樂齡照護基金會",
    url: "https://tw.news.yahoo.com/愛傳千里-陳柏霖創辦-玩美人生團隊-鼎旺投資和-ai-050134521.html",
    accentBar: "bg-[#F47721]",
    borderClass: "border-[#F47721]/45 hover:border-[#F47721]",
    badgeClass: "bg-[#F47721] text-white",
    linkColorClass: "text-[#D45F10] group-hover:text-[#286B6B]",
  },
];

const OTHER_NEWS: NewsItem[] = [
  {
    id: "pingtung",
    mediaName: "屏東時報",
    title: "陳柏霖創辦玩美人生團隊　從個人成長走向社會公益",
    url: "https://pingtungtimes.com.tw/?p=495444",
    accentBar: "bg-[#70B642]",
    borderClass: "border-[#70B642]/35 hover:border-[#4E8A28]",
    badgeClass: "bg-[#70B642]/15 text-[#4E8A28] border border-[#70B642]/40",
    linkColorClass: "text-[#286B6B] group-hover:text-[#4E8A28]",
  },
  {
    id: "mknews",
    mediaName: "MK NEWS",
    title: "陳柏霖創辦玩美人生團隊　從個人成長走向社會公益",
    url: "https://mknews.com.tw/2026/12/1029657/",
    accentBar: "bg-[#4F9D9D]",
    borderClass: "border-[#4F9D9D]/35 hover:border-[#286B6B]",
    badgeClass: "bg-[#4F9D9D]/15 text-[#286B6B] border border-[#4F9D9D]/40",
    linkColorClass: "text-[#286B6B] group-hover:text-[#F47721]",
  },
  {
    id: "twline365",
    mediaName: "TWLINE365",
    title: "TWLINE365",
    url: "https://twline365.com/2026/12/1295912/",
    accentBar: "bg-[#F5C400]",
    borderClass: "border-[#F5C400]/70 hover:border-[#F47721]",
    badgeClass: "bg-[#F5C400]/30 text-[#263F40] border border-[#F5C400]",
    linkColorClass: "text-[#286B6B] group-hover:text-[#D45F10]",
  },
  {
    id: "pchome",
    mediaName: "PChome 新聞",
    title: "陳柏霖創辦玩美人生團隊　從個人成長走向社會公益",
    url: "https://news.pchome.com.tw/public/morenews/20261207/index-79661878716392350016.html",
    accentBar: "bg-[#E65B50]",
    borderClass: "border-[#E65B50]/35 hover:border-[#C94137]",
    badgeClass: "bg-[#E65B50]/12 text-[#C94137] border border-[#E65B50]/40",
    linkColorClass: "text-[#286B6B] group-hover:text-[#C94137]",
  },
  {
    id: "morenews",
    mediaName: "MORE NEWS",
    title: "陳柏霖創辦玩美人生團隊　從個人成長走向社會公益",
    url: "https://more-news.tw/786920/",
    accentBar: "bg-[#F47721]",
    borderClass: "border-[#F47721]/35 hover:border-[#F47721]",
    badgeClass: "bg-[#F47721]/12 text-[#D45F10] border border-[#F47721]/40",
    linkColorClass: "text-[#286B6B] group-hover:text-[#F47721]",
  },
];

export default function MediaReports() {
  return (
    <section
      id="media-reports"
      className="py-16 md:py-22 bg-[#FFF9ED] border-t border-[#F5DFC6] font-noto"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-12">
        {/* Heading & Intro */}
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-2.5 text-[#286B6B]">
              <Newspaper className="h-7 w-7 text-[#F47721] shrink-0" />
              <h2 className="text-3xl sm:text-4xl font-black font-wenkai tracking-tight">
                媒體報導｜讓更多人看見愛的力量
              </h2>
            </div>

            <div
              className="mx-auto pt-1 flex items-center justify-center gap-1.5"
              aria-hidden="true"
            >
              <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
              <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
            </div>
          </div>

          <div className="space-y-4 text-left text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
            <p>
              玩美人生秉持樂齡關懷與公益服務的初心，持續投入長者陪伴、弱勢關懷及社會公益，希望透過實際行動，讓更多人看見退休生活的美好，以及公益所帶來的正向力量。
            </p>
            <p>
              感謝《經濟日報》及《 Yahoo 新聞》還有其它媒體平台，讓更多人認識玩美人生的理念與公益行動，也讓這份愛心與關懷持續傳遞到社會各個角落。
            </p>
            <p>
              未來我們也將帶著這份初心繼續前行，讓更多善意被看見，讓更多需要幫助的人獲得溫暖。
            </p>
          </div>
        </div>

        {/* Featured 2 Large News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {FEATURED_NEWS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-3xl bg-[#FFFFFF] border-2 ${item.borderClass} shadow-[0_10px_30px_-14px_rgba(38,63,64,0.12)] hover:shadow-[0_18px_38px_-14px_rgba(38,63,64,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between p-7 sm:p-9 h-full`}
            >
              <div className={`absolute top-0 inset-x-0 h-2 ${item.accentBar}`} />

              <div className="space-y-5 pt-2">
                <div>
                  <span
                    className={`inline-block rounded-xl px-4 py-1.5 text-base sm:text-lg font-black tracking-wide shadow-xs ${item.badgeClass}`}
                  >
                    {item.mediaName}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[#263F40] leading-[1.55] group-hover:text-[#286B6B] transition-colors font-wenkai">
                  {item.title}
                </h3>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F7F8F5] flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-2 text-base font-bold transition-colors ${item.linkColorClass}`}
                >
                  <span>閱讀完整報導</span>
                  <ExternalLink className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Other 5 Media Reports (Smaller Horizontal Cards) */}
        <div className="space-y-5 pt-2">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1.5 rounded-full bg-[#4F9D9D]" aria-hidden="true" />
            <h3 className="text-xl sm:text-2xl font-bold text-[#286B6B] font-wenkai">
              其他媒體報導
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {OTHER_NEWS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-[#FFFFFF] border ${item.borderClass} shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 px-5 py-4 sm:px-6 sm:py-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.accentBar}`}
                />

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4 pl-2 min-w-0">
                  <span
                    className={`inline-flex w-fit shrink-0 items-center rounded-lg px-3 py-1 text-sm font-bold ${item.badgeClass}`}
                  >
                    {item.mediaName}
                  </span>

                  <p className="text-base sm:text-[17px] font-bold text-[#263F40] group-hover:text-[#286B6B] transition-colors leading-snug">
                    {item.title}
                  </p>
                </div>

                <span
                  className={`pl-2 sm:pl-0 inline-flex shrink-0 items-center gap-1.5 text-sm sm:text-base font-bold transition-colors ${item.linkColorClass}`}
                >
                  <span>閱讀完整報導</span>
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
