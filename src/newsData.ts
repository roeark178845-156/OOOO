export type NewsBodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "reference"; text: string };

export interface NewsArticle {
  id: string;
  slug: string;
  path: string;
  title: string;
  summary?: string;
  publishedDate?: string;
  image: string;
  accentBar: string;
  seoTitle: string;
  seoDescription: string;
  paragraphs: string[];
  bodyBlocks?: NewsBodyBlock[];
  imageFirst?: boolean;
  backLink?: {
    to: string;
    label: string;
  };
  externalLinkSection?: {
    label: string;
    url: string;
  };
}

export const LATEST_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-course-discount",
    slug: "course-discount",
    path: "/news/course-discount",
    title: "玩美課程限時優惠！指定課程半價開放報名中",
    image: "/images/N-1.jpg",
    accentBar: "bg-[#4F9D9D]",
    seoTitle: "玩美課程限時優惠！指定課程半價開放報名中｜玩美人生團隊",
    seoDescription:
      "玩美人生推出指定玩美課程半價優惠，涵蓋舞蹈、歌唱、手作創作與健康養生課程，陪伴長者在輕鬆愉快的氛圍中培養興趣、結識新朋友。",
    paragraphs: [
      "想讓退休生活多一點樂趣，現在就是最好的開始！",
      "玩美人生推出課程半價優惠，邀請喜歡學習、體驗新事物的朋友一起加入。不論是舞蹈、歌唱、手作創作，還是健康養生課程，都希望讓大家在輕鬆愉快的氛圍中培養興趣、認識新朋友，為生活增添更多精彩。",
      "現在參與指定玩美課程，即可享有半價優惠，讓學習不再有負擔，也讓每一天都充滿期待。",
      "歡迎把握優惠機會，一起玩出健康、學出自信，讓退休生活更加豐富！",
      "優惠課程及報名方式，請洽玩美人生官方聯絡管道。",
    ],
  },
  {
    id: "news-founder-visits",
    slug: "founder-visits",
    path: "/news/founder-visits",
    title: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者",
    image: "/images/N-2.jpg",
    accentBar: "bg-[#F47721]",
    seoTitle: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者｜玩美人生團隊",
    seoDescription:
      "玩美人生創辦人持續走訪不同地區親自探視長者，透過面對面交流與陪伴傾聽，把實際關懷與溫暖送到每個社區角落。",
    paragraphs: [
      "玩美人生創辦人持續走訪不同地區，親自探視長者，關心大家的生活近況與日常需求。透過實際走訪與面對面交流，希望讓每一位長者都能感受到有人關心。",
      "我們相信，公益不只是捐贈物資，更重要的是願意付出時間與行動。未來，玩美人生也將持續走進不同角落，把關懷送到需要的地方，讓愛與溫暖在每個社區持續延伸。",
    ],
  },
  {
    id: "news-charity-meals",
    slug: "2027-charity-new-year-meals",
    path: "/news/2027-charity-new-year-meals",
    title: "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌",
    image: "/images/N-3.jpg",
    accentBar: "bg-[#70B642]",
    seoTitle:
      "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌｜玩美人生團隊",
    seoDescription:
      "迎接 2027 年農曆新年，邀請大家支持喜憨兒基金會年節商品及公益年菜募集活動，以實際行動支持身心障礙朋友就業並溫暖弱勢家庭。",
    paragraphs: [
      "迎接2027年農曆新年，喜憨兒基金會推出年節商品及公益年菜募集活動，邀請大家用一份年節心意，支持身心障礙朋友的就業與生活。",
      "透過喜憨兒基金會的庇護職場，身心障礙朋友能參與食品製作、包裝等工作，在實際工作中累積經驗、培養能力，也逐步建立自信與自立的力量。",
      "今年不論是選購年節禮盒、準備團圓年菜，或是參與愛心年菜認購，都能讓過年的喜悅多一份公益意義。",
      "一份年菜，不只是餐桌上的美味，更是一份實際的支持；一次認購，也可能成為弱勢家庭與需要幫助的人迎接新年的溫暖力量。",
      "歡迎大家一起響應公益，用行動支持喜憨兒基金會，讓愛心不只停留在心裡，也能真正送到需要的人手中。",
    ],
    externalLinkSection: {
      label: "2027年菜及公益商品預購資訊：",
      url: "https://www.sefunnet.com/Goods/Index?Type=0&CategoryId=50f81677-4853-42db-973f-3725f9328f95",
    },
  },
  {
    id: "news-international-volunteer-year-2026",
    slug: "international-volunteer-year-2026",
    path: "/news/international-volunteer-year-2026",
    title: "2026 國際志工永續發展年｜讓每一份善意，成為改變世界的力量",
    summary:
      "響應聯合國「2026 國際志工永續發展年」，玩美人生持續推動長者關懷與社區公益，邀請不同世代以陪伴與行動傳遞溫暖。",
    publishedDate: "2026-12-16",
    image: "/images/a-9.png",
    accentBar: "bg-[#4F9D9D]",
    seoTitle: "2026國際志工永續發展年｜玩美人生公益行動",
    seoDescription:
      "響應2026國際志工永續發展年，玩美人生持續推動長者關懷、弱勢家庭陪伴及社區公益，讓每一份善意成為改變世界的力量。",
    imageFirst: true,
    paragraphs: [],
    bodyBlocks: [
      {
        type: "paragraph",
        text: "聯合國宣布將2026年訂為「國際志工永續發展年」，希望透過這項全球倡議，讓更多人看見志工服務的價值，鼓勵不同年齡、背景與領域的人們投入公益，一起為永續發展付出行動。",
      },
      {
        type: "paragraph",
        text: "志工服務不只是付出時間，更是用自己的能力與關懷，為他人帶來幫助。無論是陪伴長者、關懷弱勢家庭、協助偏鄉孩童，或是參與社區服務，每一份看似微小的善意，都可能成為別人生活中的溫暖力量。",
      },
      {
        type: "subheading",
        text: "讓公益成為生活的一部分",
      },
      {
        type: "paragraph",
        text: "玩美人生相信，公益不分年齡，也不需要等到有很多能力才能開始。一次探訪、一份物資、一段陪伴，都是值得珍惜的付出。",
      },
      {
        type: "paragraph",
        text: "我們也希望透過更多公益活動，邀請不同世代一起參與，讓長者不只是接受關懷，也能發揮自身經驗與力量，成為傳遞愛與溫暖的一份子。",
      },
      {
        type: "subheading",
        text: "玩美人生的公益初心",
      },
      {
        type: "paragraph",
        text: "讓愛發生，讓美好延伸。",
      },
      {
        type: "paragraph",
        text: "未來，我們將持續投入長者關懷、社區服務及各項公益行動，串聯更多願意付出的人，讓善意不只停留在口號，而是真正走進需要幫助的人身邊。",
      },
      {
        type: "paragraph",
        text: "因為我們相信，每一份付出都有價值，每一個人都能成為改變的一份力量。",
      },
      {
        type: "reference",
        text: "資料參考：聯合國「2026國際志工永續發展年」相關資料。",
      },
    ],
    backLink: {
      to: "/#latest-news",
      label: "返回最新消息",
    },
  },
];
