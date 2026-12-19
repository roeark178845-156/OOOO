import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";
import { EventItem } from "../types";

interface TravelPageProps {
  onRegisterEvent?: (event: EventItem) => void;
  registeredEventIds?: string[];
  onOpenJoinModal?: () => void;
}

interface TravelTripCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  paragraphs: string[];
  fee: string;
  accentBar: string;
}

const TRAVEL_TRIPS: TravelTripCard[] = [
  {
    id: "trip-t1",
    title: "北海岸山海小旅行",
    subtitle: "山海相伴，放慢腳步，享受療癒時光",
    image: "/images/T-1.jpg",
    paragraphs: [
      "遠離城市的喧囂，一起走進北海岸的山海風光！漫步獅頭山公園，欣賞遼闊海景，走訪中山溫泉公園，享受暖暖的足湯時光，再到金山老街品嚐在地特色美食。",
    ],
    fee: "旅遊費用：NT$4,399 起",
    accentBar: "bg-[#4F9D9D]",
  },
  {
    id: "trip-t2",
    title: "阿里山賞楓之旅",
    subtitle: "走進秋日山林，收藏季節限定的美好風景",
    image: "/images/T-2.jpg",
    paragraphs: [
      "跟著季節的腳步走進阿里山，欣賞層層山巒與繽紛楓紅，在森林間感受大自然的清新氣息。",
      "特別規劃一日遊及二日遊行程，無論是輕鬆走訪經典景點，還是搭乘森林小火車、欣賞祝山日出與雲海，都能依照自己的喜好選擇適合的旅遊方式。",
    ],
    fee: "旅遊費用：NT$3,999 起",
    accentBar: "bg-[#F47721]",
  },
  {
    id: "trip-t3",
    title: "台灣環島六日遊",
    subtitle: "一趟旅程，看見台灣不同角落的美好",
    image: "/images/T-3.jpg",
    paragraphs: [
      "台灣有許多值得細細品味的地方，從東部純淨的海岸線，到南部熱情的人文風情，再到中部充滿故事的特色街區，每一站都有不一樣的風景與感動。",
      "六天的環島旅程，帶領大家走訪台灣各地經典景點，欣賞山海美景、品嚐地方美食、探索在地文化，用悠閒的步調重新認識這片熟悉的土地。",
    ],
    fee: "旅遊費用：NT$5,999 起",
    accentBar: "bg-[#F5C400]",
  },
  {
    id: "trip-t4",
    title: "杉林溪森林療癒一日遊",
    subtitle: "給自己一天的時間，走進森林，讓身心充充電",
    image: "/images/T-4.jpg",
    paragraphs: [
      "暫時放下忙碌的日常，一起前往杉林溪森林遊樂區，在綠意盎然的山林間享受清新空氣，欣賞壯麗瀑布、季節花卉與幽靜的森林步道。",
      "行程以輕鬆、舒適為規劃重點，搭配遊園車接駁及適當的休息時間，不趕路、不匆忙，讓大家自在享受大自然帶來的放鬆與愉悅。",
    ],
    fee: "旅遊費用：NT$2,999 起",
    accentBar: "bg-[#70B642]",
  },
];

export default function TravelPage(_props: TravelPageProps) {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/travel"].title}
        description={PAGE_SEO["/travel"].description}
        keywords={PAGE_SEO["/travel"].keywords}
        canonical={PAGE_SEO["/travel"].canonical}
        breadcrumbs={PAGE_SEO["/travel"].breadcrumbs}
      />

      {/* Top Preface Block (4 Verbatim Paragraphs) */}
      <section className="bg-[#FFF9ED] pt-12 pb-12 sm:pt-16 sm:pb-14 font-noto border-b border-[#F5DFC6]/80">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#F5DFC6] p-6 sm:p-10 shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)]">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-[#4F9D9D]" aria-hidden="true" />
            <div aria-hidden="true" className="mb-5 flex items-center gap-1.5 pt-1">
              <span className="h-1.5 w-12 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
              <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
            </div>

            <div className="space-y-5 text-left">
              <h1 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#286B6B] leading-[1.5] tracking-tight">
                有人說：「人生最美的風景，不只是眼前的山海，而是一路同行的人。」
              </h1>

              <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
                退休不是停下腳步，而是開始享受人生、探索世界的美好時光。透過旅行開闊視野、豐富生活，也在彼此陪伴中認識新朋友，創造更多值得珍藏的回憶。
              </p>

              <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
                未來玩美人生將繼續陪伴大家走訪更多美麗風景，用旅行豐富人生，用笑容點亮每一天。
              </p>

              <p className="pt-1 text-lg sm:text-xl font-bold text-[#D45F10] leading-[1.8]">
                趁著還有時間，就一起出發，讓人生的每一段旅程都精彩！
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Travel Activities Grid (2 cols desktop / 1 col mobile) */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16 font-noto">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRAVEL_TRIPS.map((trip) => (
              <article
                key={trip.id}
                className="flex flex-col rounded-2xl bg-[#FFFFFF] border border-[#CFE4E4] overflow-hidden shadow-[0_6px_20px_-8px_rgba(38,63,64,0.1)]"
              >
                <div className={`h-1.5 w-full ${trip.accentBar}`} aria-hidden="true" />

                {/* Uniform Photo Box preserving natural proportions without cropping */}
                <div className="aspect-square w-full bg-[#FFF9ED] flex items-center justify-center overflow-hidden p-2 sm:p-3">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="block w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Card Copy & Fee */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 border-t border-[#F5DFC6]/60 bg-[#FFFFFF]">
                  <div className="space-y-2 text-left">
                    <h2 className="text-2xl sm:text-[26px] font-bold text-[#286B6B] leading-snug">
                      {trip.title}
                    </h2>
                    <p className="text-[17px] sm:text-lg font-bold text-[#D45F10] leading-relaxed">
                      {trip.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 text-left text-[17px] text-[#263F40] leading-[1.85] flex-1">
                    {trip.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5DFC6]/80">
                    <p className="inline-block rounded-xl bg-[#FFF9ED] border border-[#F5C400] px-4 py-2 text-lg font-bold text-[#286B6B]">
                      {trip.fee}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section Below Four Travel Activities */}
      <section className="bg-[#FFF9ED] py-12 sm:py-16 font-noto border-t border-[#F5DFC6]/80">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 text-left space-y-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
            <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#286B6B] leading-snug">
            有時候，生活就是需要一趟旅行！
          </h2>

          <p className="text-[17px] sm:text-[18.5px] text-[#263F40] leading-[1.9]">
            離開熟悉的環境，到不同的地方走走、看看，吃點好吃的，欣賞沿途的風景，和朋友聊聊天，光是這些小小的幸福，就足以讓心情變得很好。
          </p>

          <p className="text-[17px] sm:text-[18.5px] text-[#263F40] leading-[1.9]">
            不管是國內的小旅行，還是出國看看不一樣的世界，只要願意出發，每一天都能有新的體驗。
          </p>

          <p className="text-[17px] sm:text-[18.5px] text-[#263F40] leading-[1.9]">
            希望未來的日子裡，我們都能保有一顆愛玩的心，想去哪裡就一起去，想看什麼風景就一起出發！
          </p>

          <p className="pt-1 text-lg sm:text-xl font-bold text-[#4F9D9D] leading-relaxed">
            好風景不嫌晚，精彩的人生，隨時都能開始！
          </p>
        </div>
      </section>
    </>
  );
}
