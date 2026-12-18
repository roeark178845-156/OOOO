export interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  canonical: string;
}

export const SITE_BRAND_NAME = "玩美人生團隊";
export const SITE_BASE_URL = "https://wiselohas.com";

export const HOME_DESCRIPTION =
  "玩美人生團隊由創辦人陳柏霖推動，秉持讓愛發生，讓美好延伸的理念，提供樂齡課程、國內外旅遊、玩美公益及樂齡生活新知，陪伴大家學習成長、享受精彩人生。";

export const PAGE_SEO: Record<string, PageSEOConfig> = {
  "/": {
    path: "/",
    title: "玩美人生團隊｜創辦人陳柏霖・樂齡課程・公益活動・國內外旅遊",
    description: HOME_DESCRIPTION,
    canonical: `${SITE_BASE_URL}/`,
  },
  "/courses": {
    path: "/courses",
    title: "玩美課程｜玩美人生團隊・樂齡學習與興趣課程",
    description:
      "玩美人生團隊提供多元樂齡課程與學習活動，包含樂齡桌上園藝、身心平衡、金嗓歌唱、日語學習、陶藝、插花、飄扇舞蹈及八段錦養生功法，陪伴大家快樂學習與成長。",
    canonical: `${SITE_BASE_URL}/courses`,
  },
  "/travel": {
    path: "/travel",
    title: "國內外旅遊｜玩美人生團隊・樂齡旅遊活動",
    description:
      "玩美人生團隊規劃適合樂齡族群的國內外旅遊活動，包含北海岸山海小旅行、阿里山賞楓之旅、台灣環島六日遊與杉林溪森林療癒，在陪伴中探索世界美好風景。",
    canonical: `${SITE_BASE_URL}/travel`,
  },
  "/about": {
    path: "/about",
    title: "創辦人陳柏霖｜玩美人生團隊・讓愛發生，讓美好延伸",
    description:
      "認識玩美人生團隊創辦人陳柏霖，了解團隊推動樂齡學習、長者關懷、公益活動與生活體驗的理念，讓愛發生，讓美好延伸，陪伴更多人活出精彩人生。",
    canonical: `${SITE_BASE_URL}/about`,
  },
  "/charity": {
    path: "/charity",
    title: "玩美公益｜玩美人生團隊・讓愛發生，讓美好延伸",
    description:
      "玩美公益由玩美人生團隊推動，秉持讓愛發生，讓美好延伸的理念，關注長者陪伴、弱勢家庭扶助、偏鄉孩童關懷、愛心物資募集與社區公益，讓善意持續傳遞。",
    canonical: `${SITE_BASE_URL}/charity`,
  },
  "/anti-fraud": {
    path: "/anti-fraud",
    title: "防詐宣導｜玩美人生團隊・安心參與活動",
    description:
      "玩美人生防詐宣導專區，提醒參與課程與活動的朋友認明官方聯絡方式、防範冒用團隊名義，保護個人及金融資料安全，安心參與每一項活動。",
    canonical: `${SITE_BASE_URL}/anti-fraud`,
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "玩美人生｜隱私權政策",
    description:
      "玩美人生官方網站隱私權政策，說明個人資料蒐集方式、蒐集目的、使用與保存期間、安全保護措施、Cookie 使用及當事人權利。",
    canonical: `${SITE_BASE_URL}/privacy-policy`,
  },
  "/terms-of-service": {
    path: "/terms-of-service",
    title: "玩美人生｜服務條款",
    description:
      "玩美人生官方網站服務條款，說明網站服務內容、使用規範、課程及活動報名、費用付款、取消退費、活動安全注意事項及智慧財產權等相關規範。",
    canonical: `${SITE_BASE_URL}/terms-of-service`,
  },
  "/senior-knowledge": {
    path: "/senior-knowledge",
    title: "樂齡新知站｜玩美人生健康生活與樂齡知識",
    description:
      "玩美人生樂齡新知站整理樂齡健康生活、飲食營養、免費健康檢查、敬老卡申請、交通優惠與日常防護知識，陪伴大家一起學習與成長。",
    canonical: `${SITE_BASE_URL}/senior-knowledge`,
  },
  "/senior-knowledge/morning-routine": {
    path: "/senior-knowledge/morning-routine",
    title: "早晨起床健康指南｜樂齡新知站｜玩美人生團隊",
    description:
      "早上醒來先別急著下床！認識睡醒伸展、側身慢慢坐起、補充水分與早晨安全活動的樂齡健康指南，幫助長輩安心開啟每一天。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/morning-routine`,
  },
  "/senior-knowledge/healthy-breakfast": {
    path: "/senior-knowledge/healthy-breakfast",
    title: "樂齡營養早餐｜樂齡新知站｜玩美人生團隊",
    description:
      "年紀大了早餐怎麼吃更健康？整理蛋白質、主食、蔬果與水分的樂齡早餐搭配原則及簡單早餐推薦，讓長輩天天吃出營養與活力。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/healthy-breakfast`,
  },
  "/senior-knowledge/healthy-cooking": {
    path: "/senior-knowledge/healthy-cooking",
    title: "清淡飲食也能美味｜樂齡新知站｜玩美人生團隊",
    description:
      "清淡飲食不必只能吃水煮菜！善用天然辛香料、蒸煮料理與食材天然甜味，搭配簡單家常菜推薦，讓樂齡飲食少鹽又美味。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/healthy-cooking`,
  },
  "/senior-knowledge/health-checkup": {
    path: "/senior-knowledge/health-checkup",
    title: "免費健康檢查｜樂齡新知站｜玩美人生團隊",
    description:
      "認識國民健康署成人預防保健服務與 65 歲以上長者免費健康檢查項目，包括基本身體、血液、尿液檢查與癌症篩檢查詢提醒。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/health-checkup`,
  },
  "/senior-knowledge/senior-card": {
    path: "/senior-knowledge/senior-card",
    title: "敬老卡申請與使用｜樂齡新知站｜玩美人生團隊",
    description:
      "年滿 65 歲敬老卡申請資格、應備資料、申請地點及常見大眾運輸與運動藝文場所補助用途說明，幫助長者善用政府福利。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/senior-card`,
  },
  "/senior-knowledge/transport-discounts": {
    path: "/senior-knowledge/transport-discounts",
    title: "長者交通優惠｜樂齡新知站｜玩美人生團隊",
    description:
      "整理臺灣高鐵、臺鐵敬老半價票、國內航空與各縣市公車捷運敬老優惠及出門前注意事項，讓年滿 65 歲長者輕鬆安心出遊。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/transport-discounts`,
  },
  "/senior-knowledge/respiratory-health": {
    path: "/senior-knowledge/respiratory-health",
    title: "秋冬呼吸道健康防護｜樂齡新知站｜玩美人生團隊",
    description:
      "每到秋冬季節氣溫變化大，認識長者呼吸道感染常見症狀與日常做好六件事的健康防護重點，守護長輩安心過冬。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/respiratory-health`,
  },
  "/senior-knowledge/six-capacities": {
    path: "/senior-knowledge/six-capacities",
    title: "長者量六力健康評估｜樂齡新知站｜玩美人生團隊",
    description:
      "認識國民健康署推廣的「長者量六力」評估，從認知力、行動力、營養力、視力、聽力到情緒力，及早掌握長輩身體健康變化。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/six-capacities`,
  },
  "/senior-knowledge/bone-health": {
    path: "/senior-knowledge/bone-health",
    title: "骨質疏鬆與骨密度檢查｜樂齡新知站｜玩美人生團隊",
    description:
      "了解哪些人需要特別注意骨質疏鬆、認識 DXA 骨密度檢查方式與日常鈣質、維生素 D 及運動保養骨骼重點，守護長者行動力。",
    canonical: `${SITE_BASE_URL}/senior-knowledge/bone-health`,
  },
  "/news/course-discount": {
    path: "/news/course-discount",
    title: "玩美課程限時優惠！指定課程半價開放報名中｜玩美人生團隊",
    description:
      "玩美人生推出指定玩美課程半價優惠，涵蓋舞蹈、歌唱、手作創作與健康養生課程，陪伴長者在輕鬆愉快的氛圍中培養興趣、結識新朋友。",
    canonical: `${SITE_BASE_URL}/news/course-discount`,
  },
  "/news/founder-visits": {
    path: "/news/founder-visits",
    title: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者｜玩美人生團隊",
    description:
      "玩美人生創辦人持續走訪不同地區親自探視長者，透過面對面交流與陪伴傾聽，把實際關懷與溫暖送到每個社區角落。",
    canonical: `${SITE_BASE_URL}/news/founder-visits`,
  },
  "/news/2027-charity-new-year-meals": {
    path: "/news/2027-charity-new-year-meals",
    title:
      "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌｜玩美人生團隊",
    description:
      "迎接 2027 年農曆新年，邀請大家支持喜憨兒基金會年節商品及公益年菜募集活動，以實際行動支持身心障礙朋友就業並溫暖弱勢家庭。",
    canonical: `${SITE_BASE_URL}/news/2027-charity-new-year-meals`,
  },
  "/news/international-volunteer-year-2026": {
    path: "/news/international-volunteer-year-2026",
    title: "2026國際志工永續發展年｜玩美人生公益行動",
    description:
      "響應2026國際志工永續發展年，玩美人生持續推動長者關懷、弱勢家庭陪伴及社區公益，讓每一份善意成為改變世界的力量。",
    canonical: `${SITE_BASE_URL}/news/international-volunteer-year-2026`,
  },
};
