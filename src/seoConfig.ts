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
};
