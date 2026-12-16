import fs from "fs";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
}

const ROUTE_SEO: Record<string, RouteMeta> = {
  "/": {
    title: "玩美人生團隊",
    description:
      "玩美人生團隊是專為退休族與樂齡族打造的幸福陪伴社群，提供慢活旅遊、學習課程、溫馨公益服務與樂齡聯誼聚會。結合 AI 智慧退休規劃師，協助長者規劃充實、健康、快樂的退休生活，開啟人生的美好新起點！",
    canonical: "https://wiselohas.com/",
  },
  "/courses": {
    title: "玩美課程｜玩美人生團隊",
    description:
      "玩美人生團隊樂齡學習課程介紹，包含古典舞蹈基礎課程、書法、瑜珈、花藝等多元學習活動資訊，陪伴長輩快樂學習、拓展生活視野。",
    canonical: "https://wiselohas.com/courses",
  },
  "/travel": {
    title: "國內外旅遊｜玩美人生團隊",
    description:
      "玩美人生團隊提供適合樂齡族群的國內旅遊與國外旅遊規劃，以平緩無障礙步道與慢活步調設計旅程，讓長輩安心出遊、留下美好回憶。",
    canonical: "https://wiselohas.com/travel",
  },
  "/about": {
    title: "關於我們｜玩美人生團隊",
    description:
      "認識玩美人生團隊與核心理念，了解團隊成員、發展歷程與聯絡資訊。我們用陪伴與專業，讓每一段樂齡生活更加精彩。",
    canonical: "https://wiselohas.com/about",
  },
  "/charity": {
    title: "玩美公益｜玩美人生團隊",
    description:
      "玩美人生團隊公益關懷紀錄與服務行動，包含社區清潔、偏鄉物資送暖、災害關懷與獨居長輩愛心送餐，邀請夥伴一同傳遞社會溫暖。",
    canonical: "https://wiselohas.com/charity",
  },
  "/anti-fraud": {
    title: "防詐宣導｜玩美人生團隊",
    description:
      "玩美人生團隊防詐宣導專區，整理常見詐騙手法、投資與網路詐騙防範、個人資料安全提醒與政府官方 165 反詐騙資源連結。",
    canonical: "https://wiselohas.com/anti-fraud",
  },
  "/privacy-policy": {
    title: "玩美人生｜隱私權政策",
    description:
      "玩美人生官方網站隱私權政策，說明個人資料蒐集方式、蒐集目的、使用與保存期間、安全保護措施、Cookie 使用及當事人權利。",
    canonical: "https://wiselohas.com/privacy-policy",
  },
  "/terms-of-service": {
    title: "玩美人生｜服務條款",
    description:
      "玩美人生官方網站服務條款，說明網站服務內容、使用規範、課程及活動報名、費用付款、取消退費、活動安全注意事項及智慧財產權等相關規範。",
    canonical: "https://wiselohas.com/terms-of-service",
  },
  "/senior-knowledge": {
    title: "樂齡新知站｜玩美人生團隊",
    description:
      "玩美人生團隊樂齡新知站，精選早晨起床健康指南、樂齡營養早餐、清淡美味飲食、免費健康檢查、敬老卡申請與長者交通優惠實用資訊，陪伴長輩健康樂活每一天。",
    canonical: "https://wiselohas.com/senior-knowledge",
  },
  "/senior-knowledge/morning-routine": {
    title: "早晨起床健康指南｜樂齡新知站｜玩美人生團隊",
    description:
      "早上醒來先別急著下床！認識睡醒伸展、側身慢慢坐起、補充水分與早晨安全活動的樂齡健康指南，幫助長輩安心開啟每一天。",
    canonical: "https://wiselohas.com/senior-knowledge/morning-routine",
  },
  "/senior-knowledge/healthy-breakfast": {
    title: "樂齡營養早餐｜樂齡新知站｜玩美人生團隊",
    description:
      "年紀大了早餐怎麼吃更健康？整理蛋白質、主食、蔬果與水分的樂齡早餐搭配原則及簡單早餐推薦，讓長輩天天吃出營養與活力。",
    canonical: "https://wiselohas.com/senior-knowledge/healthy-breakfast",
  },
  "/senior-knowledge/healthy-cooking": {
    title: "清淡飲食也能美味｜樂齡新知站｜玩美人生團隊",
    description:
      "清淡飲食不必只能吃水煮菜！善用天然辛香料、蒸煮料理與食材天然甜味，搭配簡單家常菜推薦，讓樂齡飲食少鹽又美味。",
    canonical: "https://wiselohas.com/senior-knowledge/healthy-cooking",
  },
  "/senior-knowledge/health-checkup": {
    title: "免費健康檢查｜樂齡新知站｜玩美人生團隊",
    description:
      "認識國民健康署成人預防保健服務與 65 歲以上長者免費健康檢查項目，包括基本身體、血液、尿液檢查與癌症篩檢查詢提醒。",
    canonical: "https://wiselohas.com/senior-knowledge/health-checkup",
  },
  "/senior-knowledge/senior-card": {
    title: "敬老卡申請與使用｜樂齡新知站｜玩美人生團隊",
    description:
      "年滿 65 歲敬老卡申請資格、應備資料、申請地點及常見大眾運輸與運動藝文場所補助用途說明，幫助長者善用政府福利。",
    canonical: "https://wiselohas.com/senior-knowledge/senior-card",
  },
  "/senior-knowledge/transport-discounts": {
    title: "長者交通優惠｜樂齡新知站｜玩美人生團隊",
    description:
      "整理臺灣高鐵、臺鐵敬老半價票、國內航空與各縣市公車捷運敬老優惠及出門前注意事項，讓年滿 65 歲長者輕鬆安心出遊。",
    canonical: "https://wiselohas.com/senior-knowledge/transport-discounts",
  },
  "/news/course-discount": {
    title: "玩美課程限時優惠！指定課程半價開放報名中｜玩美人生團隊",
    description:
      "玩美人生推出指定玩美課程半價優惠，涵蓋舞蹈、歌唱、手作創作與健康養生課程，陪伴長者在輕鬆愉快的氛圍中培養興趣、結識新朋友。",
    canonical: "https://wiselohas.com/news/course-discount",
  },
  "/news/founder-visits": {
    title: "用陪伴傳遞溫暖！創辦人走訪各區關懷長者｜玩美人生團隊",
    description:
      "玩美人生創辦人持續走訪不同地區親自探視長者，透過面對面交流與陪伴傾聽，把實際關懷與溫暖送到每個社區角落。",
    canonical: "https://wiselohas.com/news/founder-visits",
  },
  "/news/2027-charity-new-year-meals": {
    title:
      "喜憨兒基金會2027年菜預購開跑！吃好料過好年，讓愛一起上桌｜玩美人生團隊",
    description:
      "迎接 2027 年農曆新年，邀請大家支持喜憨兒基金會年節商品及公益年菜募集活動，以實際行動支持身心障礙朋友就業並溫暖弱勢家庭。",
    canonical: "https://wiselohas.com/news/2027-charity-new-year-meals",
  },
};

function applyRouteMetaToHtml(html: string, reqPath: string): string {
  const cleanPath = reqPath.length > 1 ? reqPath.replace(/\/+$/, "") : "/";
  const meta =
    ROUTE_SEO[cleanPath] ||
    (cleanPath.startsWith("/travel/") ? ROUTE_SEO["/travel"] : ROUTE_SEO["/"]);

  return html
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /<meta name="title" content=".*?" \/>/,
      `<meta name="title" content="${meta.title}" />`
    )
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${meta.description}" />`
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${meta.canonical}" />`
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${meta.title}" />`
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${meta.description}" />`
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${meta.canonical}" />`
    )
    .replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${meta.title}" />`
    )
    .replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${meta.description}" />`
    );
}

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Google Site Verification
  app.get("/google57664881974e9015.html", (req, res) => {
    res.header("Content-Type", "text/html");
    res.send("google-site-verification: google57664881974e9015.html");
  });

  // robots.txt for search engines
  app.get("/robots.txt", (req, res) => {
    const host = req.get("host") || "wiselohas.com";
    const protocol = req.secure || req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    res.header("Content-Type", "text/plain");
    res.send(`User-agent: *
Allow: /

Sitemap: ${protocol}://${host}/sitemap.xml`);
  });

  // sitemap.xml for Google indexing (6 independent pages)
  app.get("/sitemap.xml", (req, res) => {
    const host = req.get("host") || "wiselohas.com";
    const protocol = req.secure || req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    res.header("Content-Type", "application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/courses</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/travel</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/charity</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/anti-fraud</loc>
    <lastmod>2026-12-14</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/morning-routine</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/healthy-breakfast</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/healthy-cooking</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/health-checkup</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/senior-card</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/senior-knowledge/transport-discounts</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/news/course-discount</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/news/founder-visits</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/news/2027-charity-new-year-meals</loc>
    <lastmod>2026-12-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <lastmod>2025-03-18</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${baseUrl}/terms-of-service</loc>
    <lastmod>2025-03-18</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`);
  });

  // manifest.json for PWA / installation metadata
  app.get("/manifest.json", (req, res) => {
    res.header("Content-Type", "application/json");
    res.json({
      "short_name": "玩美人生團隊",
      "name": "玩美人生團隊",
      "icons": [
        {
          "src": "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=192",
          "type": "image/jpeg",
          "sizes": "192x192"
        },
        {
          "src": "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=512",
          "type": "image/jpeg",
          "sizes": "512x512"
        }
      ],
      "start_url": "/",
      "background_color": "#FAF8F3",
      "theme_color": "#7BBF6A",
      "display": "standalone",
      "orientation": "portrait"
    });
  });

  // API route for AI retirement lifestyle suggestions
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        res.status(400).json({ error: "Message is required." });
        return;
      }

      const client = getGeminiClient();

      // Build context structure
      const systemInstruction = `
你是一位熱心溫暖、有耐心、懂長輩需求的「樂活 AI 退休生活規劃師」（Lohas AI Advisor）。
你的任務是協助退休族、樂齡族規劃充實、健康、快樂的退休生活。
請引導他們參與「樂活旅遊（國內外小旅行）」、「樂活學習課程（書法、瑜珈、陶藝、插花、茶道、鋼琴等）」、以及「公益服務（傳遞愛與分享溫暖）」或「樂齡聯誼聚會」。

請遵守以下規則：
1. 一律使用「繁體中文（台灣）」進行對話，語氣要溫馨、誠懇、親切、尊重，像一個貼心的晚輩或摯友。
2. 字級在視覺上可能很大，所以回答時請多使用「空行、分段、清單（列點）和可愛的表情符號（如 🌸, ✈️, 📚, ❤️, 🚍）」，讓內容非常容易閱讀，避免大段密密麻麻的文字。
3. 如果長輩提到自己孤單、無聊、不知道退休要做什麼，請真誠地關懷他們，並具體推薦本平台提供的活動（例如：報名『書法班』寫一手好字、參加『一日小旅行』走入大自然、或到鄰近社區做『公益陪伴』傳遞溫暖）。
4. 適時鼓勵他們：「退休是精彩人生的新起點，只要您跨出第一步，就會認識一群陪伴彼此的家人！」
      `;

      // Structure historical messages for Gemini SDK
      const contents = [];
      
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "您好，我剛才在整理退休活動資訊，請再跟我說一次好嗎？😊";
      res.json({ reply });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: "抱歉，樂活 AI 規劃師正在忙碌中，請稍等一下再問我喔！🍵",
        details: error?.message || "" 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    const templateHtml = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res) => {
      res.header("Content-Type", "text/html; charset=utf-8");
      res.send(applyRouteMetaToHtml(templateHtml, req.path));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
