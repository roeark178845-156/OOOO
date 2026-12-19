import PageHead from "../components/PageHead";
import CharityPhotoAlbum from "../components/CharityPhotoAlbum";
import { PAGE_SEO } from "../seoConfig";
import { EventItem } from "../types";

interface CharityPageProps {
  onRegisterEvent?: (event: EventItem) => void;
  registeredEventIds?: string[];
}

const PREFACE_PARAGRAPHS = [
  "人生走到不同階段，我們會慢慢明白，真正的富足，不只是自己擁有多少，而是在有能力的時候，願意為別人多付出一點。",
  "我們始終相信，公益不只是一場活動、一次捐贈，或是一份物資的傳遞。真正的公益，是願意看見別人的需要，理解他人的不容易，並用自己的時間、能力與關懷，為需要幫助的人帶來一點希望。",
  "有時候，一份物資能減輕生活的負擔；一次探訪，能讓孤單的長者感受到陪伴；一句溫暖的問候，也可能成為一個人繼續向前的力量。這些看似平凡的小事，卻是愛最真實的模樣。",
  "我們相信，善良是一種選擇，公益是一種行動，而大愛，是願意讓這份善意不斷延續。",
  "玩美人生希望將公益融入生活，透過長者關懷、弱勢家庭扶助、偏鄉孩童陪伴、愛心物資募集及社區服務等實際行動，讓更多需要幫助的人感受到社會的溫暖。",
  "我們也希望讓更多人有機會參與公益，不論年齡、不論能力，每個人都能用自己的方式付出。有人提供資源，有人投入時間，有人用專業服務，也有人從身邊的小事開始。只要願意伸出手，每一份心意都值得珍惜。",
  "我們更相信，公益不是單方面的給予，而是彼此成就。今天我們有能力幫助別人，明天也可能在需要時得到他人的支持。當善意在人與人之間流動，愛就不會只停留在一次活動，而能持續傳遞到更多家庭、更多角落。",
  "玩美人生所追求的，不只是讓自己活得精彩，更希望在豐富人生的同時，也有能力為社會帶來一些美好。",
  "不求每一次付出都被看見，只希望每一份善意都能真正抵達；不求自己能改變整個世界，只希望因為我們的努力，能讓身邊的人多一點溫暖、少一點孤單。",
  "希望我們都能成為愛的傳遞者，讓公益成為生活的一部分，讓善良成為持續實踐的信念。",
  "因為一個人的力量或許有限，但一群人的大愛，足以讓世界變得更好。",
];

const CLOSING_BODY_PARAGRAPHS = [
  "我們期待有一天，善意不再只是少數人的堅持，而是每個人都願意參與的生活態度。讓曾經被幫助的人，也有機會成為幫助別人的人，讓愛從一個人延伸到更多家庭與社會角落。",
  "未來，玩美人生會繼續帶著這份信念前行，用行動實踐初心，用陪伴傳遞溫暖。",
  "因為我們相信，真正的大愛，是讓這份善良一直有人接力下去。",
];

export default function CharityPage(_props: CharityPageProps) {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/charity"].title}
        description={PAGE_SEO["/charity"].description}
        keywords={PAGE_SEO["/charity"].keywords}
        canonical={PAGE_SEO["/charity"].canonical}
        breadcrumbs={PAGE_SEO["/charity"].breadcrumbs}
      />

      {/* Section 1: Preface Block (#FFFFFF Pure White Background) */}
      <section className="bg-[#FFFFFF] py-14 sm:py-18 font-noto">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="space-y-6 text-left">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
              <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[#4F9D9D] leading-[1.45] tracking-tight">
              玩美人生，與你一起讓愛發生，讓美好延伸。
            </h1>

            <div className="pt-2 space-y-6 text-[18px] sm:text-[19px] text-[#263F40] leading-[1.95]">
              {PREFACE_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <p className="font-bold text-[#263F40] text-[19px] sm:text-[20px]">
                讓愛發生，讓美好延伸💖
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Charity Material Donation Photo Album (G-1 to G-12) */}
      <CharityPhotoAlbum />

      {/* Section 3: Closing Block (#FFF9ED Warm Light Cream Background) */}
      <section className="bg-[#FFF9ED] border-t border-[#F5DFC6]/80 py-14 sm:py-18 font-noto">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="space-y-6 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.95]">
            <p className="text-xl sm:text-[22px] font-bold text-[#263F40] leading-relaxed">
              公益的路沒有終點，愛的傳遞也不該有界限。
            </p>

            {CLOSING_BODY_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <p className="pt-2 text-xl sm:text-[22px] font-bold text-[#4F9D9D] leading-relaxed">
              因為有你，愛才能走得更遠；因為有我們，善意才能持續延伸💖
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
