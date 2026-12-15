import {
  Heart,
  Calendar,
  MapPin,
  Check,
  CheckCircle2,
  Clock,
  Info,
} from "lucide-react";
import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import ImageSlider from "../components/ImageSlider";
import { PAGE_SEO } from "../seoConfig";
import {
  BIG_FOUR_CATEGORIES,
  GALLERY_IMAGES,
  LATEST_EVENTS,
  OUR_SERVICES,
  TIMELINE_DATA,
} from "../data";
import { EventItem } from "../types";

interface CharityPageProps {
  onRegisterEvent: (event: EventItem) => void;
  registeredEventIds: string[];
}

export default function CharityPage({
  onRegisterEvent,
  registeredEventIds,
}: CharityPageProps) {
  const charityCategory = BIG_FOUR_CATEGORIES.find((c) => c.id === "service");
  const charityService = OUR_SERVICES.find((s) => s.id === "serv-4");
  const completedCharityRecords = GALLERY_IMAGES.filter(
    (g) => g.category === "service" || g.category === "party"
  );
  const activeCharityEvents = LATEST_EVENTS.filter((e) => e.category === "service");

  return (
    <>
      <PageHead
        title={PAGE_SEO["/charity"].title}
        description={PAGE_SEO["/charity"].description}
        canonical={PAGE_SEO["/charity"].canonical}
      />

      {/* Page Header */}
      <section className="bg-[#FFFFFF] pt-14 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-bold text-[#347878] font-noto tracking-wider">
              傳遞溫暖・關懷社會
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#263F40] font-wenkai">
              玩美公益
            </h1>
            <p className="text-lg sm:text-xl text-[#466162] leading-relaxed font-noto">
              {charityCategory?.description}
            </p>
          </div>
        </div>
      </section>

      <WaveDivider variant="asymmetric" fillColor="#EFF7F7" className="bg-[#FFFFFF]" />

      {/* 1. Charity Philosophy */}
      <section className="py-12 md:py-16 bg-[#EFF7F7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-base font-bold text-[#263F40]">
                <Heart className="h-5 w-5 text-[#347878]" />
                <h2>公益理念</h2>
              </div>
              <p className="text-lg text-[#466162] leading-relaxed font-noto">
                {charityService?.description}
              </p>
              <p className="text-base text-[#466162] leading-relaxed font-noto whitespace-pre-line">
                {TIMELINE_DATA[1].details[2]}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#CDE2E2] p-6 space-y-3 shadow-xs">
              <h3 className="text-lg font-bold text-[#263F40] font-noto">
                公益關懷面向
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-[#466162]">
                {charityCategory?.details.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-[#EFF7F7] rounded-xl border border-[#CDE2E2] px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Existing Charity Photo Slider */}
      <section className="py-12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-4">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#263F40] font-wenkai">
              公益活動照片紀實
            </h2>
            <p className="text-base text-[#466162] font-noto">
              記錄樂活愛心團隊集結物資與走入社區服務的真實剪影。
            </p>
          </div>
          <ImageSlider />
        </div>
      </section>

      {/* 3. Completed Charity Records */}
      <section className="py-14 md:py-18 bg-[#EFF7F7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 border-b border-[#CDE2E2] pb-5">
            <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#347878]">
              <CheckCircle2 className="h-4.5 w-4.5" />
              <span>已執行完成</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#263F40] font-wenkai">
              已完成的公益活動紀錄
            </h2>
            <p className="text-base text-[#466162] font-noto">
              以下僅呈現目前已實際完成並於網站記錄之公益活動。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {completedCharityRecords.map((record) => (
              <article
                key={record.id}
                className="rounded-3xl bg-white border border-[#CDE2E2] overflow-hidden flex flex-col shadow-[0_6px_20px_-8px_rgba(74,59,64,0.08)] hover:-translate-y-1 transition-transform"
              >
                <div className="aspect-[4/3] bg-[#EFF7F7] overflow-hidden">
                  <img
                    src={record.image}
                    alt={record.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#347878]">
                    <span>已完成活動</span>
                    <span aria-hidden="true">·</span>
                    <span>{record.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#263F40] font-wenkai">
                    {record.title}
                  </h3>
                  <p className="text-sm text-[#466162] leading-relaxed font-noto">
                    {record.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-3xl bg-white border border-[#CDE2E2] p-6 sm:p-8 space-y-3">
            <h3 className="text-xl font-bold text-[#263F40] font-noto">
              既有公益行動成果整理
            </h3>
            <ul className="space-y-2 text-base text-[#466162] font-noto">
              <li>• 完成「歲末愛心物資義賣暨偏鄉送暖」，志工與學員共同製作手工餅乾並書寫春聯送往偏鄉社區。</li>
              <li>• 完成「花蓮馬太鞍救災」愛心物資與關懷行動，協助受災鄉親獲得實質支持。</li>
              <li>• 完成「參與社區清潔活動」與「樂活關懷活動」，凝聚社區夥伴力量守護環境與關懷長輩。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Planned / Recruiting Charity Projects */}
      <section className="py-14 md:py-18 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 border-b border-[#CDE2E2] pb-5">
            <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#347878]">
              <Clock className="h-4.5 w-4.5" />
              <span>招募與未來規劃中</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#263F40] font-wenkai">
              規劃中與開放參與之公益項目
            </h2>
            <p className="text-base text-[#466162] font-noto">
              此區塊獨立顯示進行中招募與未來規劃中之公益項目，尚未正式成立或執行的計畫絕不標示為已完成。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeCharityEvents.map((evt) => {
              const isRegistered = registeredEventIds.includes(evt.id);
              return (
                <article
                  key={evt.id}
                  className="rounded-3xl bg-[#EFF7F7] border border-[#CDE2E2] overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="aspect-[16/10] bg-white overflow-hidden">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4 bg-white">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#347878]">
                        <span>開放志工報名中</span>
                        <span aria-hidden="true">·</span>
                        <span>剩餘 {evt.slots} / 限 {evt.maxSlots} 位</span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#263F40] font-wenkai">
                        {evt.title}
                      </h3>

                      <div className="space-y-1 text-sm text-[#466162] font-medium">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-[#347878]" />
                          <span>
                            {evt.date}（{evt.time}）
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-[#347878]" />
                          <span>{evt.location}</span>
                        </div>
                      </div>

                      <p className="text-base text-[#466162] leading-relaxed font-noto">
                        {evt.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#CDE2E2]">
                      <button
                        type="button"
                        onClick={() => onRegisterEvent(evt)}
                        className={`inline-flex items-center space-x-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors cursor-pointer ${
                          isRegistered
                            ? "bg-[#EFF7F7] text-[#263F40] border border-[#CDE2E2] hover:bg-[#CDE2E2]"
                            : "bg-[#347878] hover:bg-[#285F5F] text-white"
                        }`}
                      >
                        {isRegistered && <Check className="h-4 w-4" />}
                        <span>{isRegistered ? "已加入行程表（取消）" : "報名參與志工服務"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Future Charity Expansion Placeholder */}
            <div className="rounded-3xl bg-[#EFF7F7]/75 border border-dashed border-[#4F9D9D] p-6 sm:p-8 flex flex-col justify-center">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#347878]">
                  <Info className="h-4 w-4" />
                  <span>未來公益計畫擴充版位</span>
                </div>
                <h3 className="text-2xl font-bold text-[#263F40] font-wenkai">
                  未來規劃中公益項目（待正式公告）
                </h3>
                <p className="text-base text-[#466162] leading-relaxed font-noto">
                  後續若有新規劃之公益專案、物資募集或跨單位合作，將於確認執行細節後正式更新於此頁面。尚未執行或尚未成立之相關單位與計畫，皆不會先行宣稱完成。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
