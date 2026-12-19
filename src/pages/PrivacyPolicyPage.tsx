import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import { PAGE_SEO } from "../seoConfig";

interface PolicySection {
  title: string;
  accentColor: string;
  paragraphs?: string[];
  items?: string[];
  closingParagraphs?: string[];
}

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    title: "一、個人資料蒐集方式及項目",
    accentColor: "bg-[#4F9D9D]",
    paragraphs: [
      "當您瀏覽網站、填寫課程或活動報名表、透過電話、電子郵件、LINE 或其他方式與我們聯繫時，我們可能依服務需求蒐集以下資料：",
    ],
    items: [
      "1. 基本資料：姓名、稱呼、出生年月日或年齡等。",
      "2. 聯絡資料：電話、電子郵件、聯絡地址及其他聯絡方式。",
      "3. 報名資料：參與課程、活動名稱、報名人數及相關需求。",
      "4. 緊急聯絡資料：緊急聯絡人姓名、電話及必要聯絡資訊。",
      "5. 其他資料：您主動提供的意見、問題、回饋或其他與服務相關的資訊。",
    ],
    closingParagraphs: ["我們僅會在提供服務所必要的範圍內蒐集個人資料。"],
  },
  {
    title: "二、個人資料蒐集目的",
    accentColor: "bg-[#F47721]",
    paragraphs: ["蒐集您的個人資料，主要是為了以下用途："],
    items: [
      "1. 處理課程、活動及相關服務的報名事宜。",
      "2. 聯繫報名者，提供活動通知、時間、地點及相關資訊。",
      "3. 提供課程諮詢、活動安排及客戶服務。",
      "4. 處理活動異動、取消、退費及其他相關事項。",
      "5. 提供最新課程、活動消息及相關服務資訊。",
      "6. 進行服務品質改善、意見調查及內部行政管理。",
      "7. 依法令規定或主管機關要求辦理相關事項。",
    ],
  },
  {
    title: "三、個人資料使用及提供方式",
    accentColor: "bg-[#70B642]",
    paragraphs: [
      "我們不會任意販售、交換或公開您的個人資料。",
      "除法律規定、取得您的同意，或為完成報名及活動安排所必要的情況外，不會將您的個人資料提供給無關的第三方。",
      "如因活動執行、場地安排、保險辦理或其他服務需求，必須提供必要資料予合作單位時，我們將在合理且必要的範圍內處理，並要求相關單位妥善保護您的資料。",
    ],
  },
  {
    title: "四、個人資料保存期間",
    accentColor: "bg-[#F5C400]",
    paragraphs: [
      "您的個人資料將依照蒐集目的、服務需求及相關法令規定，在必要期間內保存。",
      "當蒐集目的已完成、保存期限屆滿，或依法得停止使用時，我們將依適當方式刪除、停止處理或停止利用相關個人資料。",
    ],
  },
  {
    title: "五、個人資料安全保護",
    accentColor: "bg-[#E65B50]",
    paragraphs: [
      "我們會採取合理且適當的安全措施，保護您的個人資料，避免資料遭到未經授權的存取、洩漏、竄改、遺失或其他不當使用。",
      "僅有經授權且因業務需要的人員，才能在必要範圍內接觸相關資料。",
    ],
  },
  {
    title: "六、Cookie 及網站瀏覽紀錄",
    accentColor: "bg-[#4F9D9D]",
    paragraphs: [
      "為了提升網站使用體驗及了解訪客瀏覽情形，本網站可能使用 Cookie 或其他類似技術，記錄部分瀏覽資訊，例如瀏覽頁面、使用裝置及網站操作情況。",
      "這些資訊主要用於網站功能維護、流量分析及服務改善。",
      "您可以透過瀏覽器設定管理或停用 Cookie，但部分網站功能可能因此受到影響。",
    ],
  },
  {
    title: "七、照片、影像及活動紀錄",
    accentColor: "bg-[#F47721]",
    paragraphs: [
      "玩美人生可能於課程、活動或公益服務過程中進行照片及影像紀錄，作為活動紀錄、成果展示及內部存檔使用。",
      "如需將可辨識個人身分的照片或影像用於網站、社群媒體、宣傳或其他公開用途，我們將依相關法令及適當方式取得當事人或法定代理人的同意。",
      "您如對照片或影像使用有任何疑問，可與我們聯繫。",
    ],
  },
  {
    title: "八、個人資料當事人權利",
    accentColor: "bg-[#70B642]",
    paragraphs: ["依個人資料保護相關法令，您可以就自己的個人資料依法行使以下權利："],
    items: [
      "1. 查詢或請求閱覽個人資料。",
      "2. 請求提供個人資料複製本。",
      "3. 請求補充或更正個人資料。",
      "4. 請求停止蒐集、處理或利用個人資料。",
      "5. 請求刪除個人資料。",
    ],
    closingParagraphs: [
      "如需行使上述權利，請透過本網站提供的聯絡方式與我們聯繫。我們將依法確認您的身分並協助處理。",
      "但若相關資料依法仍有保存必要，可能無法立即刪除或停止使用。",
    ],
  },
  {
    title: "九、隱私權政策修改",
    accentColor: "bg-[#E65B50]",
    paragraphs: [
      "玩美人生保留依服務內容、法令規定或實際營運需求，適時修改本隱私權政策的權利。",
      "如有重要內容調整，將於本網站公告更新。建議您定期查看本頁面，以了解最新政策內容。",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/privacy-policy"].title}
        description={PAGE_SEO["/privacy-policy"].description}
        keywords={PAGE_SEO["/privacy-policy"].keywords}
        canonical={PAGE_SEO["/privacy-policy"].canonical}
        breadcrumbs={PAGE_SEO["/privacy-policy"].breadcrumbs}
      />

      {/* Page Title Hero */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-10 font-noto">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#FFF9ED]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-8 rounded-full bg-[#4F9D9D]" />
            <span className="h-1.5 w-4 rounded-full bg-[#F47721]" />
            <span className="h-1.5 w-4 rounded-full bg-[#F5C400]" />
            <span className="h-1.5 w-6 rounded-full bg-[#70B642]" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-black text-[#286B6B] leading-tight tracking-tight">
            玩美人生｜隱私權政策
          </h1>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#F7F8F5" className="bg-[#FFFFFF]" />

      {/* Privacy Policy Content */}
      <section className="bg-[#F7F8F5] py-10 sm:py-14 font-noto">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <article className="overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#CFE4E4] shadow-xs">
            <div className="grid grid-cols-4 h-1.5" aria-hidden="true">
              <div className="bg-[#4F9D9D]" />
              <div className="bg-[#F47721]" />
              <div className="bg-[#F5C400]" />
              <div className="bg-[#70B642]" />
            </div>

            <div className="px-6 py-8 sm:px-12 sm:py-12 space-y-10 text-[#263F40]">
              {/* Introduction */}
              <div className="rounded-2xl bg-[#FFF9ED] border border-[#F5DFC6] p-6 sm:p-7 space-y-4 text-base sm:text-[17.5px] leading-[1.9]">
                <p>
                  歡迎來到「玩美人生」官方網站。玩美人生重視每一位訪客及參與者的個人隱私與資料安全，為了讓您安心瀏覽網站、了解課程及參與各項活動，我們將妥善管理您所提供的個人資料。
                </p>
                <p>
                  本隱私權政策說明我們如何蒐集、處理、利用及保護您的個人資料。當您使用本網站、填寫報名資料或與我們聯繫時，即表示您已閱讀並了解本政策內容。
                </p>
              </div>

              {/* Numbered Sections */}
              <div className="space-y-9">
                {PRIVACY_SECTIONS.map((section) => (
                  <section
                    key={section.title}
                    className="space-y-3.5 border-b border-[#CFE4E4]/60 pb-8 last:border-b-0 last:pb-0"
                  >
                    <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-bold text-[#286B6B] leading-snug">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-6 w-1.5 shrink-0 rounded-full ${section.accentColor}`}
                      />
                      <span>{section.title}</span>
                    </h2>

                    {section.paragraphs && (
                      <div className="space-y-3 text-base sm:text-[17px] text-[#263F40] leading-[1.9]">
                        {section.paragraphs.map((text, idx) => (
                          <p key={idx}>{text}</p>
                        ))}
                      </div>
                    )}

                    {section.items && (
                      <ul className="space-y-2 pl-2 sm:pl-4 text-base sm:text-[17px] text-[#3D5859] leading-[1.85]">
                        {section.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}

                    {section.closingParagraphs && (
                      <div className="space-y-3 pt-1 text-base sm:text-[17px] text-[#263F40] leading-[1.9]">
                        {section.closingParagraphs.map((text, idx) => (
                          <p key={idx}>{text}</p>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Last Updated Date */}
              <div className="border-t border-[#CFE4E4] pt-6 text-right">
                <p className="text-sm sm:text-base font-semibold text-[#286B6B]">
                  最後更新日期：2025年3月18日
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
