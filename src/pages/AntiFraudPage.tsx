import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";

const ANTI_FRAUD_POINTS = [
  {
    title: "一、認明官方聯絡方式",
    accentBar: "bg-[#4F9D9D]",
    borderClass: "border-[#4F9D9D]/35",
    body: "課程、活動及相關資訊，請以玩美人生官方網站及正式公告的聯絡方式為準。如果收到不熟悉的帳號或電話通知，建議先與我們確認，不要急著相信。",
  },
  {
    title: "二、小心有人冒用團隊名義",
    accentBar: "bg-[#F47721]",
    borderClass: "border-[#F47721]/35",
    body: "請留意假冒玩美人生、工作人員、講師或合作單位的訊息。如果有人以活動名額、優惠、退款等理由要求您配合操作，請先確認是否為官方通知。",
  },
  {
    title: "三、個人及金融資料不要隨便給",
    accentBar: "bg-[#E65B50]",
    borderClass: "border-[#E65B50]/35",
    body: "身分證字號、銀行帳戶、存摺、提款卡、信用卡資料、驗證碼及網路銀行密碼，都屬於重要的個人資訊。請不要隨意提供給陌生人，也不要拍照傳送給不明對象。",
  },
];

export default function AntiFraudPage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/anti-fraud"].title}
        description={PAGE_SEO["/anti-fraud"].description}
        keywords={PAGE_SEO["/anti-fraud"].keywords}
        canonical={PAGE_SEO["/anti-fraud"].canonical}
        breadcrumbs={PAGE_SEO["/anti-fraud"].breadcrumbs}
      />

      {/* Parts 1-5: Title, Intro Paragraphs, and Three Key Anti-Fraud Points */}
      <section className="bg-[#FFFFFF] pt-12 pb-12 sm:pt-16 sm:pb-16 font-noto">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          {/* Part 1: Main Title */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-[42px] font-black text-[#286B6B] leading-tight tracking-tight">
              玩美人生｜防詐騙宣導
            </h1>
            <div
              className="mx-auto flex items-center justify-center gap-1.5"
              aria-hidden="true"
            >
              <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
              <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
            </div>
          </div>

          {/* Part 2: Intro Paragraphs */}
          <div className="mt-8 sm:mt-10 space-y-5 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.9]">
            <p>
              玩美人生重視每一位參與者的權益與安全。隨著網路及通訊方式日益普及，詐騙手法也不斷翻新，尤其長者更需要多一分留意與保護。
            </p>
            <p>
              玩美人生希望每位參與課程及活動的朋友，都能安心參與、不必擔心受騙。因此提醒大家，收到任何與玩美人生相關的訊息或付款通知時，記得先確認來源，不要因為一時著急就提供資料或進行匯款。
            </p>
          </div>

          {/* Parts 3-5: Three Vertical Anti-Fraud Points */}
          <div className="mt-10 sm:mt-12 space-y-6">
            {ANTI_FRAUD_POINTS.map((point) => (
              <article
                key={point.title}
                className={`rounded-2xl bg-[#FFFFFF] border ${point.borderClass} px-6 py-6 sm:px-8 sm:py-7 space-y-3`}
              >
                <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-[#286B6B] leading-snug">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-6 w-1.5 shrink-0 rounded-full ${point.accentBar}`}
                  />
                  <span>{point.title}</span>
                </h2>
                <p className="text-left text-[17.5px] sm:text-[19px] text-[#263F40] leading-[1.9]">
                  {point.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 6: Full-Bleed BB-01 Original Image (Zero Frame, Zero Padding, Natural 2:4 Ratio) */}
      <div className="w-full m-0 p-0 overflow-hidden">
        <img
          src="/images/BB-01.png"
          alt="常見詐騙手法與防詐提醒圖解"
          className="block w-full h-auto object-contain border-0 rounded-none shadow-none m-0 p-0"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Part 7: Closing Paragraphs */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16 font-noto">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 space-y-5 text-left text-[18px] sm:text-[19px] text-[#263F40] leading-[1.9]">
          <p>
            玩美人生不會要求參與者提供銀行密碼、網路銀行驗證碼或提款卡。若收到疑似冒用團隊名義的訊息，或發現任何可疑情況，歡迎透過官方聯絡管道與我們確認。
          </p>
          <p>
            玩美人生希望陪伴大家享受精彩生活，也希望每位長者與家人都能多一份安心，讓每一份信任都受到好好保護。
          </p>
        </div>
      </section>
    </>
  );
}
