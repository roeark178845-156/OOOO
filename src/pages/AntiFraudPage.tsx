import {
  ShieldAlert,
  TrendingUp,
  Globe,
  Lock,
  ExternalLink,
  PhoneCall,
} from "lucide-react";
import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import AntiFraud from "../components/AntiFraud";
import { PAGE_SEO } from "../seoConfig";

const EDUCATION_TOPICS = [
  {
    id: "common",
    title: "常見詐騙手法",
    icon: ShieldAlert,
    points: [
      "假檢警與公務機關：謊稱涉及刑案、健保卡遭盜用或需監管帳戶，要求匯款或交付提款卡與現金。",
      "假親友與通訊軟體盜用：冒用親友帳號借錢週轉，或傳送不明投票／抽獎連結誘導登入。",
      "解除分期付款與假網購：假冒客服或賣家要求操作 ATM、網銀轉帳或提供簡訊驗證碼。",
    ],
  },
  {
    id: "investment",
    title: "投資詐騙防範",
    icon: TrendingUp,
    points: [
      "拒絕「保證獲利、穩賺不賠、內線消息」等話術，高報酬通常伴隨高風險或詐騙陷阱。",
      "不隨意加入陌生股票投資 LINE 群組，也不下載來路不明的投資 App 或匯款至個人帳戶。",
      "進行金融投資前，務必透過金管會核准之合法金融機構或官方窗口查證。",
    ],
  },
  {
    id: "online",
    title: "網路詐騙防範",
    icon: Globe,
    points: [
      "不輕易點擊來源不明的簡訊網址、電子郵件或社群廣告連結，留意是否為仿冒官方網域。",
      "網路交易優先選擇具備第三方安全機制之平台，避免私下透過通訊軟體匯款。",
      "對突如其來的中獎通知、低價搶購或一頁式廣告保持警覺，先行多方比對查證。",
    ],
  },
  {
    id: "privacy",
    title: "個人資料安全",
    icon: Lock,
    points: [
      "絕不將身分證正反面照片、存摺、提款卡、印章及密碼交付或寄送給他人。",
      "切勿向任何人透露銀行一次性簡訊驗證碼（OTP）或網路銀行帳號密碼。",
      "接獲要求提供個資或轉帳之電話時，先掛斷電話，改由官方公開電話或向家人查證。",
    ],
  },
];

const OFFICIAL_RESOURCES = [
  {
    name: "內政部警政署 165 全民防騙網",
    url: "https://165.npa.gov.tw/",
    description: "查詢最新高風險賣場、常見詐騙手法公告與線上檢舉報案資訊。",
  },
  {
    name: "內政部警政署 165 打詐儀錶板",
    url: "https://165dashboard.tw/",
    description: "瀏覽官方彙整之詐騙案件趨勢與最新案例解析提醒。",
  },
  {
    name: "金融監督管理委員會全球資訊網",
    url: "https://www.fsc.gov.tw/",
    description: "查證合法金融業者名單與防範非法金融投資宣導資訊。",
  },
];

export default function AntiFraudPage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/anti-fraud"].title}
        description={PAGE_SEO["/anti-fraud"].description}
        canonical={PAGE_SEO["/anti-fraud"].canonical}
      />

      {/* Page Title Hero */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#FFF9ED]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2">
              <span className="h-1.5 w-6 rounded-full bg-[#E65B50]" />
              <p className="text-sm font-bold text-[#C94137] font-noto tracking-wider">
                全齡共好・財產防護教育專區
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-[#286B6B] font-wenkai">
              防詐宣導
            </h1>
            <p className="text-lg sm:text-xl text-[#3D5859] leading-relaxed font-noto">
              提供樂齡族群與家庭實用的防詐教育觀念、圖解宣導與政府官方防詐查詢入口。
            </p>
          </div>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#F7F8F5" className="bg-[#FFFFFF]" />

      {/* Existing AntiFraud Visual Carousel & 165 Steps Lightbox */}
      <AntiFraud />

      {/* Four Educational Guides */}
      <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#CFE4E4]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
              防詐教育與安全守則
            </h2>
            <p className="text-base text-[#3D5859] font-noto">
              掌握常見詐騙手法與保護個人資料原則，與家人共同建立安全防線。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_TOPICS.map((topic, index) => {
              const Icon = topic.icon;
              const themes = [
                {
                  topBar: "bg-[#E65B50]",
                  border: "border-[#E65B50]/30",
                  iconBg: "bg-[#FFF9ED] border-[#E65B50]/40 text-[#E65B50]",
                  dot: "text-[#E65B50]",
                },
                {
                  topBar: "bg-[#F47721]",
                  border: "border-[#F47721]/30",
                  iconBg: "bg-[#FFF9ED] border-[#F47721]/40 text-[#F47721]",
                  dot: "text-[#F47721]",
                },
                {
                  topBar: "bg-[#4F9D9D]",
                  border: "border-[#4F9D9D]/30",
                  iconBg: "bg-[#F7F8F5] border-[#4F9D9D]/40 text-[#286B6B]",
                  dot: "text-[#4F9D9D]",
                },
                {
                  topBar: "bg-[#70B642]",
                  border: "border-[#70B642]/30",
                  iconBg: "bg-[#F7F8F5] border-[#70B642]/40 text-[#4E8A28]",
                  dot: "text-[#70B642]",
                },
              ];
              const theme = themes[index % themes.length];
              return (
                <article
                  key={topic.id}
                  className={`relative overflow-hidden rounded-3xl bg-[#F7F8F5] border ${theme.border} p-6 sm:p-8 space-y-4`}
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${theme.topBar}`} />
                  <div className="flex items-center space-x-3 pt-1">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${theme.iconBg}`}
                    >
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#263F40] font-wenkai">
                      {topic.title}
                    </h3>
                  </div>

                  <ul className="space-y-3 text-base text-[#263F40] leading-relaxed font-noto">
                    {topic.points.map((point, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className={`font-bold mt-0.5 ${theme.dot}`}>•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Anti-Fraud Government Resources */}
      <section className="py-14 md:py-18 bg-[#FFF9ED] border-t border-[#F5DFC6]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
                官方防詐資源
              </h2>
              <p className="text-base text-[#3D5859] font-noto">
                以下連結前往中華民國政府主管機關公開防詐網站供民眾查證參考（本頁面僅提供公開資訊宣導與導覽，非屬官方授權或合作背書）。
              </p>
            </div>

            <div className="inline-flex items-center space-x-2.5 rounded-2xl bg-[#F5C400] border border-[#E65B50] px-5 py-3 text-[#263F40] font-black shadow-xs">
              <PhoneCall className="h-5 w-5 text-[#C94137]" />
              <span>24 小時反詐騙諮詢專線：165 ／ 報案專線：110</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICIAL_RESOURCES.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl bg-white border border-[#4F9D9D]/30 p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-xs hover:shadow-md hover:border-[#4F9D9D] hover:-translate-y-0.5 transition-all"
              >
                <div className="absolute top-0 inset-x-0 h-1.5 bg-[#4F9D9D]" />
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#263F40] group-hover:text-[#286B6B] transition-colors">
                      {res.name}
                    </h3>
                    <ExternalLink className="h-4.5 w-4.5 text-[#F47721] shrink-0" />
                  </div>
                  <p className="text-sm text-[#3D5859] leading-relaxed font-noto">
                    {res.description}
                  </p>
                </div>

                <span className="text-xs font-bold text-[#286B6B] break-all">
                  {res.url}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
