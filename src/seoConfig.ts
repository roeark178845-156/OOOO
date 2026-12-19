export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const SITE_BRAND_NAME = "玩美人生團隊";
export const SITE_SHORT_NAME = "玩美人生";
export const SITE_BASE_URL = "https://wiselohas.com";

export const HOME_DESCRIPTION =
  "玩美人生團隊致力於推廣樂齡生活、多元課程、國內外旅遊及公益關懷，陪伴熟齡朋友享受精彩人生，讓愛發生，讓美好延伸。";

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export const ABOUT_PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_BASE_URL}/#founder-chen-bolin`,
  name: "陳柏霖",
  jobTitle: "創辦人",
  description:
    "玩美人生團隊創辦人，自 2024 年投入樂齡課程與旅遊活動推廣，秉持讓愛發生，讓美好延伸的理念，結合多元樂齡學習、休閒旅遊與公益關懷，陪伴長者享受充實精彩的樂齡人生。",
  image: `${SITE_BASE_URL}/images/chen-01.jpg`,
  url: `${SITE_BASE_URL}/about`,
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_BASE_URL}/#organization`,
    name: SITE_BRAND_NAME,
    url: `${SITE_BASE_URL}/`,
  },
};

export const PAGE_SEO: Record<string, PageSEOConfig> = {
  "/": {
    path: "/",
    title: "玩美人生｜玩美人生團隊｜讓愛發生，讓美好延伸",
    description: HOME_DESCRIPTION,
    keywords:
      "玩美人生, 玩美人生團隊, 陳柏霖, 讓愛發生，讓美好延伸, 玩美公益, 樂齡課程, 國內外旅遊, 樂齡新知站",
    canonical: `${SITE_BASE_URL}/`,
  },
  "/courses": {
    path: "/courses",
    title: "玩美課程｜玩美人生樂齡學習與多元興趣課程",
    description:
      "玩美人生團隊提供多元樂齡學習與興趣課程，包含樂齡桌上園藝、身心平衡、金嗓歌唱、日語學習、陶藝、插花、飄扇舞蹈及八段錦養生功法，陪伴大家快樂學習與成長。",
    keywords:
      "玩美課程, 玩美人生, 玩美人生團隊, 樂齡課程, 樂齡學習, 多元興趣課程",
    canonical: `${SITE_BASE_URL}/courses`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "玩美課程", item: `${SITE_BASE_URL}/courses` },
    ],
  },
  "/travel": {
    path: "/travel",
    title: "國內外旅遊｜玩美人生樂齡休閒與旅遊活動",
    description:
      "玩美人生團隊規劃適合樂齡族群的國內外旅遊與休閒活動，包含北海岸山海小旅行、阿里山賞楓之旅、台灣環島六日遊與杉林溪森林療癒，在陪伴中探索世界美好風景。",
    keywords:
      "國內外旅遊, 玩美人生, 玩美人生團隊, 樂齡旅遊, 樂齡休閒, 旅遊活動",
    canonical: `${SITE_BASE_URL}/travel`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "國內外旅遊", item: `${SITE_BASE_URL}/travel` },
    ],
  },
  "/about": {
    path: "/about",
    title: "玩美人生團隊介紹｜創辦人陳柏霖｜團隊理念",
    description:
      "認識玩美人生團隊及創辦人陳柏霖，了解團隊成立理念、樂齡服務、公益初心與未來發展方向。",
    keywords:
      "玩美人生團隊, 陳柏霖, 創辦人陳柏霖, 玩美人生, 讓愛發生，讓美好延伸, 團隊理念",
    canonical: `${SITE_BASE_URL}/about`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "關於我們", item: `${SITE_BASE_URL}/about` },
    ],
  },
  "/charity": {
    path: "/charity",
    title: "玩美公益｜讓愛發生，讓美好延伸",
    description:
      "玩美人生公益專區，分享長者關懷、弱勢家庭扶助、偏鄉物資募集及社區公益行動，讓愛發生，讓美好延伸。",
    keywords:
      "玩美公益, 讓愛發生，讓美好延伸, 玩美人生, 玩美人生團隊, 長者關懷, 弱勢家庭扶助, 偏鄉物資募集, 社區公益",
    canonical: `${SITE_BASE_URL}/charity`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "玩美公益", item: `${SITE_BASE_URL}/charity` },
    ],
  },
  "/anti-fraud": {
    path: "/anti-fraud",
    title: "防詐騙宣導｜玩美人生長者防詐安全資訊",
    description:
      "玩美人生防詐騙宣導專區，提供長者防詐安全資訊，提醒認明官方聯絡方式、小心冒用團隊名義，保護個人及金融資料安全，安心參與活動。",
    keywords:
      "防詐騙宣導, 玩美人生, 玩美人生團隊, 長者防詐, 安全資訊, 165反詐騙",
    canonical: `${SITE_BASE_URL}/anti-fraud`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "防詐宣導", item: `${SITE_BASE_URL}/anti-fraud` },
    ],
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "玩美人生｜隱私權政策",
    description:
      "玩美人生官方網站隱私權政策，說明個人資料蒐集方式、蒐集目的、使用與保存期間、安全保護措施、Cookie 使用及當事人權利。",
    keywords: "玩美人生, 玩美人生團隊, 隱私權政策, 個人資料保護",
    canonical: `${SITE_BASE_URL}/privacy-policy`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "隱私權政策", item: `${SITE_BASE_URL}/privacy-policy` },
    ],
  },
  "/terms-of-service": {
    path: "/terms-of-service",
    title: "玩美人生｜服務條款",
    description:
      "玩美人生官方網站服務條款，說明網站服務內容、使用規範、課程及活動報名、費用付款、取消退費、活動安全注意事項及智慧財產權等相關規範。",
    keywords: "玩美人生, 玩美人生團隊, 服務條款, 活動報名規範",
    canonical: `${SITE_BASE_URL}/terms-of-service`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "服務條款", item: `${SITE_BASE_URL}/terms-of-service` },
    ],
  },
  "/senior-knowledge": {
    path: "/senior-knowledge",
    title: "樂齡新知站｜玩美人生健康、生活與樂齡知識",
    description:
      "玩美人生樂齡新知站整理健康生活、飲食營養、免費健康檢查、敬老卡申請、交通優惠與日常防護知識，陪伴熟齡朋友持續學習與成長。",
    keywords:
      "樂齡新知站, 玩美人生, 玩美人生團隊, 樂齡健康, 樂齡生活, 樂齡知識",
    canonical: `${SITE_BASE_URL}/senior-knowledge`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
    ],
  },
  "/senior-knowledge/morning-routine": {
    path: "/senior-knowledge/morning-routine",
    title: "早晨起床健康指南｜樂齡新知站｜玩美人生團隊",
    description:
      "早上醒來先別急著下床！認識睡醒伸展、側身慢慢坐起、補充水分與早晨安全活動的樂齡健康指南，幫助長輩安心開啟每一天。",
    keywords: "早晨起床健康指南, 樂齡新知站, 玩美人生, 樂齡健康",
    canonical: `${SITE_BASE_URL}/senior-knowledge/morning-routine`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "早晨起床健康指南",
        item: `${SITE_BASE_URL}/senior-knowledge/morning-routine`,
      },
    ],
  },
  "/senior-knowledge/healthy-breakfast": {
    path: "/senior-knowledge/healthy-breakfast",
    title: "樂齡營養早餐｜樂齡新知站｜玩美人生團隊",
    description:
      "年紀大了早餐怎麼吃更健康？整理蛋白質、主食、蔬果與水分的樂齡早餐搭配原則及簡單早餐推薦，讓長輩天天吃出營養與活力。",
    keywords: "樂齡營養早餐, 樂齡新知站, 玩美人生, 樂齡飲食",
    canonical: `${SITE_BASE_URL}/senior-knowledge/healthy-breakfast`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "樂齡營養早餐",
        item: `${SITE_BASE_URL}/senior-knowledge/healthy-breakfast`,
      },
    ],
  },
  "/senior-knowledge/healthy-cooking": {
    path: "/senior-knowledge/healthy-cooking",
    title: "清淡飲食也能美味｜樂齡新知站｜玩美人生團隊",
    description:
      "清淡飲食不必只能吃水煮菜！善用天然辛香料、蒸煮料理與食材天然甜味，搭配簡單家常菜推薦，讓樂齡飲食少鹽又美味。",
    keywords: "清淡飲食, 樂齡新知站, 玩美人生, 樂齡料理",
    canonical: `${SITE_BASE_URL}/senior-knowledge/healthy-cooking`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "清淡飲食也能美味",
        item: `${SITE_BASE_URL}/senior-knowledge/healthy-cooking`,
      },
    ],
  },
  "/senior-knowledge/health-checkup": {
    path: "/senior-knowledge/health-checkup",
    title: "免費健康檢查｜樂齡新知站｜玩美人生團隊",
    description:
      "認識國民健康署成人預防保健服務與 65 歲以上長者免費健康檢查項目，包括基本身體、血液、尿液檢查與癌症篩檢查詢提醒。",
    keywords: "免費健康檢查, 成人預防保健, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/health-checkup`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "免費健康檢查",
        item: `${SITE_BASE_URL}/senior-knowledge/health-checkup`,
      },
    ],
  },
  "/senior-knowledge/senior-card": {
    path: "/senior-knowledge/senior-card",
    title: "敬老卡申請與使用｜樂齡新知站｜玩美人生團隊",
    description:
      "年滿 65 歲敬老卡申請資格、應備資料、申請地點及常見大眾運輸與運動藝文場所補助用途說明，幫助長者善用政府福利。",
    keywords: "敬老卡申請, 敬老卡使用, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/senior-card`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "敬老卡申請與使用",
        item: `${SITE_BASE_URL}/senior-knowledge/senior-card`,
      },
    ],
  },
  "/senior-knowledge/transport-discounts": {
    path: "/senior-knowledge/transport-discounts",
    title: "長者交通優惠｜樂齡新知站｜玩美人生團隊",
    description:
      "整理臺灣高鐵、臺鐵敬老半價票、國內航空與各縣市公車捷運敬老優惠及出門前注意事項，讓年滿 65 歲長者輕鬆安心出遊。",
    keywords: "長者交通優惠, 敬老票, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/transport-discounts`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "長者交通優惠",
        item: `${SITE_BASE_URL}/senior-knowledge/transport-discounts`,
      },
    ],
  },
  "/senior-knowledge/respiratory-health": {
    path: "/senior-knowledge/respiratory-health",
    title: "秋冬呼吸道健康防護｜樂齡新知站｜玩美人生團隊",
    description:
      "每到秋冬季節氣溫變化大，認識長者呼吸道感染常見症狀與日常做好六件事的健康防護重點，守護長輩安心過冬。",
    keywords: "秋冬呼吸道健康防護, 長者健康, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/respiratory-health`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "秋冬呼吸道健康防護",
        item: `${SITE_BASE_URL}/senior-knowledge/respiratory-health`,
      },
    ],
  },
  "/senior-knowledge/six-capacities": {
    path: "/senior-knowledge/six-capacities",
    title: "長者量六力健康評估｜樂齡新知站｜玩美人生團隊",
    description:
      "認識國民健康署推廣的「長者量六力」評估，從認知力、行動力、營養力、視力、聽力到情緒力，及早掌握長輩身體健康變化。",
    keywords: "長者量六力, 健康評估, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/six-capacities`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "長者量六力健康評估",
        item: `${SITE_BASE_URL}/senior-knowledge/six-capacities`,
      },
    ],
  },
  "/senior-knowledge/bone-health": {
    path: "/senior-knowledge/bone-health",
    title: "骨質疏鬆與骨密度檢查｜樂齡新知站｜玩美人生團隊",
    description:
      "了解哪些人需要特別注意骨質疏鬆、認識 DXA 骨密度檢查方式與日常鈣質、維生素 D 及運動保養骨骼重點，守護長者行動力。",
    keywords: "骨質疏鬆, 骨密度檢查, DXA, 樂齡新知站, 玩美人生",
    canonical: `${SITE_BASE_URL}/senior-knowledge/bone-health`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "樂齡新知站", item: `${SITE_BASE_URL}/senior-knowledge` },
      {
        name: "骨質疏鬆與骨密度檢查",
        item: `${SITE_BASE_URL}/senior-knowledge/bone-health`,
      },
    ],
  },
  "/news/course-discount": {
    path: "/news/course-discount",
    title: "玩美課程限時優惠！指定課程半價開放報名中｜玩美人生團隊",
    description:
      "玩美人生推出指定玩美課程半價優惠，涵蓋舞蹈、歌唱、手作創作與健康養生課程，陪伴長者在輕鬆愉快的氛圍中培養興趣、結識新朋友。",
    keywords: "玩美課程優惠, 玩美人生, 玩美人生團隊, 樂齡課程",
    canonical: `${SITE_BASE_URL}/news/course-discount`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "最新消息", item: `${SITE_BASE_URL}/#latest-news` },
      {
        name: "玩美課程限時優惠！指定課程半價開放報名中",
        item: `${SITE_BASE_URL}/news/course-discount`,
      },
    ],
  },
  "/news/founder-visits": {
    path: "/news/founder-visits",
    title: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者｜玩美人生團隊",
    description:
      "玩美人生創辦人持續走訪不同地區親自探視長者，透過面對面交流與陪伴傾聽，把實際關懷與溫暖送到每個社區角落。",
    keywords: "陳柏霖, 玩美人生團隊, 玩美公益, 長者關懷",
    canonical: `${SITE_BASE_URL}/news/founder-visits`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "最新消息", item: `${SITE_BASE_URL}/#latest-news` },
      {
        name: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者",
        item: `${SITE_BASE_URL}/news/founder-visits`,
      },
    ],
  },
  "/news/2027-charity-new-year-meals": {
    path: "/news/2027-charity-new-year-meals",
    title:
      "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌｜玩美人生團隊",
    description:
      "迎接 2027 年農曆新年，邀請大家支持喜憨兒基金會年節商品及公益年菜募集活動，以實際行動支持身心障礙朋友就業並溫暖弱勢家庭。",
    keywords: "喜憨兒基金會2027年菜, 玩美公益, 玩美人生團隊, 讓愛發生，讓美好延伸",
    canonical: `${SITE_BASE_URL}/news/2027-charity-new-year-meals`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "最新消息", item: `${SITE_BASE_URL}/#latest-news` },
      {
        name: "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌",
        item: `${SITE_BASE_URL}/news/2027-charity-new-year-meals`,
      },
    ],
  },
  "/news/international-volunteer-year-2026": {
    path: "/news/international-volunteer-year-2026",
    title: "2026國際志工永續發展年｜玩美人生公益行動",
    description:
      "響應2026國際志工永續發展年，玩美人生持續推動長者關懷、弱勢家庭陪伴及社區公益，讓每一份善意成為改變世界的力量。",
    keywords:
      "2026國際志工永續發展年, 玩美公益, 玩美人生, 玩美人生團隊, 讓愛發生，讓美好延伸",
    canonical: `${SITE_BASE_URL}/news/international-volunteer-year-2026`,
    breadcrumbs: [
      { name: "首頁", item: `${SITE_BASE_URL}/` },
      { name: "最新消息", item: `${SITE_BASE_URL}/#latest-news` },
      {
        name: "2026 國際志工永續發展年｜讓每一份善意，成為改變世界的力量",
        item: `${SITE_BASE_URL}/news/international-volunteer-year-2026`,
      },
    ],
  },
};
