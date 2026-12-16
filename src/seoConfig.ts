export interface PageSEOConfig {
  path: string;
  title: string;
  description: string;
  canonical: string;
}

export const SITE_BRAND_NAME = "玩美人生團隊";
export const SITE_BASE_URL = "https://wiselohas.com";

export const HOME_DESCRIPTION =
  "玩美人生團隊是專為退休族與樂齡族打造的幸福陪伴社群，提供慢活旅遊、學習課程、溫馨公益服務與樂齡聯誼聚會。結合 AI 智慧退休規劃師，協助長者規劃充實、健康、快樂的退休生活，開啟人生的美好新起點！";

export const PAGE_SEO: Record<string, PageSEOConfig> = {
  "/": {
    path: "/",
    title: "玩美人生團隊",
    description: HOME_DESCRIPTION,
    canonical: `${SITE_BASE_URL}/`,
  },
  "/courses": {
    path: "/courses",
    title: "玩美課程｜玩美人生團隊",
    description:
      "玩美人生團隊樂齡學習課程介紹，包含古典舞蹈基礎課程、書法、瑜珈、花藝等多元學習活動資訊，陪伴長輩快樂學習、拓展生活視野。",
    canonical: `${SITE_BASE_URL}/courses`,
  },
  "/travel": {
    path: "/travel",
    title: "國內外旅遊｜玩美人生團隊",
    description:
      "玩美人生團隊提供適合樂齡族群的國內旅遊與國外旅遊規劃，以平緩無障礙步道與慢活步調設計旅程，讓長輩安心出遊、留下美好回憶。",
    canonical: `${SITE_BASE_URL}/travel`,
  },
  "/about": {
    path: "/about",
    title: "關於我們｜玩美人生團隊",
    description:
      "認識玩美人生團隊與核心理念，了解團隊成員、發展歷程與聯絡資訊。我們用陪伴與專業，讓每一段樂齡生活更加精彩。",
    canonical: `${SITE_BASE_URL}/about`,
  },
  "/charity": {
    path: "/charity",
    title: "玩美公益｜玩美人生團隊",
    description:
      "玩美人生團隊公益關懷紀錄與服務行動，包含社區清潔、偏鄉物資送暖、災害關懷與獨居長輩愛心送餐，邀請夥伴一同傳遞社會溫暖。",
    canonical: `${SITE_BASE_URL}/charity`,
  },
  "/anti-fraud": {
    path: "/anti-fraud",
    title: "防詐宣導｜玩美人生團隊",
    description:
      "玩美人生團隊防詐宣導專區，整理常見詐騙手法、投資與網路詐騙防範、個人資料安全提醒與政府官方 165 反詐騙資源連結。",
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
    title: "樂齡新知站｜玩美人生團隊",
    description:
      "玩美人生團隊樂齡新知站，精選早晨起床健康指南、樂齡營養早餐、清淡美味飲食、免費健康檢查、敬老卡申請與長者交通優惠實用資訊，陪伴長輩健康樂活每一天。",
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
};
