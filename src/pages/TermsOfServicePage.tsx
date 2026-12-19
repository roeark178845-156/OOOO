import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import { PAGE_SEO } from "../seoConfig";

interface TermsSection {
  title: string;
  accentColor: string;
  paragraphs?: string[];
  items?: string[];
  closingParagraphs?: string[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    title: "一、服務內容",
    accentColor: "bg-[#4F9D9D]",
    paragraphs: ["本網站主要提供以下資訊及服務："],
    items: [
      "1. 樂齡課程、講座及學習活動資訊。",
      "2. 休閒娛樂、生活體驗及社區交流活動。",
      "3. 公益活動、關懷服務及相關成果資訊。",
      "4. 課程及活動報名、諮詢與聯繫服務。",
      "5. 其他由玩美人生提供或公告的相關服務。",
    ],
    closingParagraphs: [
      "實際課程內容、活動時間、地點、費用及參與方式，均以各活動頁面或官方公告為準。",
    ],
  },
  {
    title: "二、網站使用規範",
    accentColor: "bg-[#F47721]",
    paragraphs: [
      "使用者使用本網站時，應遵守相關法令及社會秩序，不得有以下行為：",
    ],
    items: [
      "1. 利用本網站從事違法或侵害他人權益的行為。",
      "2. 提供不實、錯誤或冒用他人身分的資料。",
      "3. 未經授權擷取、複製或使用本網站內容。",
      "4. 惡意干擾網站正常運作或破壞網站安全。",
      "5. 發布不當、誹謗、騷擾或侵害他人權益的內容。",
      "6. 其他違反法律或影響本網站正常服務的行為。",
    ],
    closingParagraphs: ["如有上述情形，玩美人生得視情況採取必要措施。"],
  },
  {
    title: "三、課程及活動報名",
    accentColor: "bg-[#70B642]",
    items: [
      "1. 使用者可依各課程或活動頁面所提供的方式進行報名。",
      "2. 報名時請提供正確且完整的資料，以利後續聯繫及活動安排。",
      "3. 報名是否成功，應以主辦單位確認結果或正式通知為準。",
      "4. 各項活動可能因名額、場地、師資或其他安排而有人數限制。",
      "5. 部分課程或活動可能有年齡、身體狀況或其他參與條件，請依活動公告為準。",
      "6. 如報名資料有異動，請儘早與主辦單位聯繫。",
    ],
  },
  {
    title: "四、活動費用及付款方式",
    accentColor: "bg-[#F5C400]",
    paragraphs: [
      "各項課程或活動如有收費，費用、付款方式及繳費期限，將依個別活動公告為準。",
      "使用者應依主辦單位提供的正式付款資訊完成繳費。如對費用或付款方式有疑問，請先透過官方聯絡管道確認。",
      "任何未經主辦單位正式公告或確認的私人帳戶、付款要求及不明收款資訊，請勿任意匯款或提供個人金融資料。",
    ],
  },
  {
    title: "五、活動取消、延期及退費",
    accentColor: "bg-[#E65B50]",
    items: [
      "1. 如因天候、場地、師資、設備、報名人數或其他不可預期因素，導致活動無法如期舉行，主辦單位得視實際情況調整、延期或取消活動。",
      "2. 如活動內容、時間或地點有所異動，將透過適當方式通知已報名者。",
      "3. 使用者如因個人因素無法參加活動，應儘早聯繫主辦單位。",
      "4. 取消報名、退費及相關費用處理方式，依各活動公告、報名時約定及適用法令辦理。",
      "5. 如依法享有解除契約或退費權利，將依相關法令規定辦理。",
    ],
  },
  {
    title: "六、活動參與及安全注意事項",
    accentColor: "bg-[#4F9D9D]",
    paragraphs: ["為維護所有參與者的安全與活動品質，請配合以下事項："],
    items: [
      "1. 依活動通知準時抵達，並遵守現場工作人員指引。",
      "2. 參與活動前，請自行評估身體狀況及活動內容是否適合。",
      "3. 如有需要特別留意的身體狀況、飲食需求或其他安全考量，請事先告知主辦單位。",
      "4. 活動中請遵守場地規定及安全指示。",
      "5. 如有身體不適或其他緊急情況，請立即告知現場工作人員。",
      "6. 如活動涉及特殊設備、戶外環境或體能體驗，請依主辦單位公告做好相關準備。",
    ],
    closingParagraphs: ["如活動有特別注意事項，應以該場次活動公告為準。"],
  },
  {
    title: "七、未成年人及陪同參與",
    accentColor: "bg-[#F47721]",
    paragraphs: [
      "如活動涉及未成年人報名或參與，應由法定代理人或監護人協助確認報名資訊及相關注意事項。",
      "如活動公告有年齡限制、陪同規定或其他參與條件，請依公告內容辦理。",
    ],
  },
  {
    title: "八、照片及影像使用",
    accentColor: "bg-[#70B642]",
    paragraphs: [
      "活動期間可能進行照片或影像紀錄，作為活動成果、紀錄及宣傳素材。",
      "涉及可辨識個人身分的影像，如需公開使用於網站、社群平台或其他宣傳用途，將依相關法令及適當方式取得當事人或法定代理人的同意。",
    ],
  },
  {
    title: "九、智慧財產權",
    accentColor: "bg-[#F5C400]",
    paragraphs: [
      "本網站所刊載的文字、圖片、照片、影片、圖像、商標、設計及其他內容，除另有標示外，其相關智慧財產權依法受到保護。",
      "未經權利人事先同意，不得擅自重製、修改、散布、公開傳輸或作其他商業使用。",
      "如需引用或使用本網站內容，請事先取得授權。",
    ],
  },
  {
    title: "十、第三方網站及外部連結",
    accentColor: "bg-[#E65B50]",
    paragraphs: [
      "本網站可能提供其他網站、社群平台或第三方服務的連結，方便使用者取得相關資訊。",
      "第三方網站的內容、隱私權政策及服務規範，均由該網站或服務提供者負責。使用者進入第三方網站後，應自行留意其相關規定。",
    ],
  },
  {
    title: "十一、服務調整及中斷",
    accentColor: "bg-[#4F9D9D]",
    paragraphs: [
      "玩美人生可能因網站維護、系統更新、設備故障或其他必要因素，暫時調整、中止或停止部分網站服務。",
      "如有相關情形，我們將在合理可行的範圍內進行公告或通知。",
    ],
  },
  {
    title: "十二、條款修改",
    accentColor: "bg-[#F47721]",
    paragraphs: [
      "玩美人生保留因服務內容、營運需求或法令變更而修改本服務條款的權利。",
      "修改後的內容將公告於本網站，並自公告或另行指定的日期起生效。使用者如繼續使用本網站或相關服務，應留意更新後的條款內容。",
    ],
  },
  {
    title: "十三、準據法及爭議處理",
    accentColor: "bg-[#70B642]",
    paragraphs: [
      "本服務條款的解釋及適用，依中華民國（臺灣）相關法令辦理。",
      "如因使用本網站或相關服務而發生爭議，雙方應先秉持誠信原則協商處理；如協商不成，依相關法令及法定管轄規定處理。",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <PageHead
        title={PAGE_SEO["/terms-of-service"].title}
        description={PAGE_SEO["/terms-of-service"].description}
        keywords={PAGE_SEO["/terms-of-service"].keywords}
        canonical={PAGE_SEO["/terms-of-service"].canonical}
        breadcrumbs={PAGE_SEO["/terms-of-service"].breadcrumbs}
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
            玩美人生｜服務條款
          </h1>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#F7F8F5" className="bg-[#FFFFFF]" />

      {/* Terms of Service Content */}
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
                <p>歡迎使用「玩美人生」官方網站。</p>
                <p>
                  玩美人生致力於推廣樂齡生活、終身學習、休閒活動及公益服務，希望透過多元課程與活動，讓每個人都能找到生活中的樂趣與價值。
                </p>
                <p>
                  為保障使用者及本網站的權益，請您在使用本網站或參與相關服務前，詳閱以下服務條款。
                </p>
              </div>

              {/* Numbered Sections */}
              <div className="space-y-9">
                {TERMS_SECTIONS.map((section) => (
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
