import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Calendar,
  MapPin,
  ArrowRight,
  Check,
  Plane,
  Bus,
  Info,
} from "lucide-react";
import PageHead from "../components/PageHead";
import WaveDivider from "../components/WaveDivider";
import { PAGE_SEO } from "../seoConfig";
import {
  BIG_FOUR_CATEGORIES,
  GALLERY_IMAGES,
  LATEST_EVENTS,
  OUR_SERVICES,
  TIMELINE_DATA,
} from "../data";
import { EventItem } from "../types";

interface TravelPageProps {
  onRegisterEvent: (event: EventItem) => void;
  registeredEventIds: string[];
  onOpenJoinModal: () => void;
}

export default function TravelPage({
  onRegisterEvent,
  registeredEventIds,
  onOpenJoinModal,
}: TravelPageProps) {
  const [activeTab, setActiveTab] = useState<"all" | "domestic" | "international">("all");

  const travelCategory = BIG_FOUR_CATEGORIES.find((c) => c.id === "travel");
  const domesticService = OUR_SERVICES.find((s) => s.id === "serv-1");
  const internationalService = OUR_SERVICES.find((s) => s.id === "serv-2");
  const domesticTrips = LATEST_EVENTS.filter((e) => e.category === "travel");
  const travelMemories = GALLERY_IMAGES.filter((g) => g.category === "travel");

  return (
    <>
      <PageHead
        title={PAGE_SEO["/travel"].title}
        description={PAGE_SEO["/travel"].description}
        canonical={PAGE_SEO["/travel"].canonical}
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#F7F8F5]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center space-x-2">
                <span className="h-1.5 w-6 rounded-full bg-[#70B642]" />
                <p className="text-sm font-bold text-[#4E8A28] font-noto tracking-wider">
                  走遍台灣・探索世界
                </p>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-[#286B6B] font-wenkai">
                國內外旅遊
              </h1>
              <p className="text-lg sm:text-xl text-[#3D5859] leading-relaxed font-noto">
                {travelCategory?.description}
              </p>
            </div>

            {/* Category Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 bg-[#F7F8F5] p-1.5 rounded-2xl border border-[#70B642]/30 self-start">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "all"
                    ? "bg-[#286B6B] text-white shadow-xs"
                    : "text-[#263F40] hover:bg-white"
                }`}
              >
                全部旅遊分類
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("domestic")}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "domestic"
                    ? "bg-[#70B642] text-white shadow-xs"
                    : "text-[#263F40] hover:bg-white"
                }`}
              >
                國內旅遊
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("international")}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "international"
                    ? "bg-[#4F9D9D] text-white shadow-xs"
                    : "text-[#263F40] hover:bg-white"
                }`}
              >
                國外旅遊
              </button>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="arc" fillColor="#F7F8F5" className="bg-[#FFFFFF]" />

      {/* Domestic Travel Section */}
      {(activeTab === "all" || activeTab === "domestic") && (
        <section className="py-14 md:py-18 bg-[#F7F8F5]">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#70B642]/25 pb-5">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#4E8A28]">
                  <Bus className="h-4.5 w-4.5 text-[#70B642]" />
                  <span>分類一</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
                  國內旅遊
                </h2>
                <p className="text-base text-[#3D5859] max-w-2xl font-noto">
                  {domesticService?.description}
                </p>
              </div>
              <p className="text-xs font-semibold text-[#3D5859]">
                本站各項旅遊活動與全台樂友旅行社（乙種旅行業）合作承辦
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {domesticTrips.map((trip) => {
                const isRegistered = registeredEventIds.includes(trip.id);
                return (
                  <article
                    key={trip.id}
                    className="relative flex flex-col rounded-3xl bg-[#FFFFFF] border border-[#70B642]/30 overflow-hidden shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] hover:shadow-[0_12px_28px_-10px_rgba(38,63,64,0.14)] hover:border-[#70B642] hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="h-1.5 w-full bg-[#70B642]" />
                    <div className="aspect-[16/10] w-full bg-[#F7F8F5] overflow-hidden">
                      <img
                        src={trip.image}
                        alt={trip.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/travel-001.jpg";
                        }}
                      />
                    </div>

                    <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-bold">
                          <span className="rounded-md bg-[#70B642] px-2 py-0.5 text-white">
                            國內旅遊
                          </span>
                          <span aria-hidden="true" className="text-[#4F9D9D]">
                            ·
                          </span>
                          <span className="text-[#D45F10]">
                            剩餘 {trip.slots} / 限 {trip.maxSlots} 位
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold text-[#263F40] font-wenkai">
                          {trip.title}
                        </h3>

                        <div className="space-y-1.5 text-sm text-[#3D5859] font-medium">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-[#4F9D9D] shrink-0" />
                            <span>
                              {trip.date}（{trip.time}）
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-[#70B642] shrink-0" />
                            <span>{trip.location}</span>
                          </div>
                        </div>

                        <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                          {trip.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#F7F8F5] flex flex-wrap items-center gap-3">
                        <Link
                          to={`/travel/${trip.id}`}
                          className="flex items-center space-x-1.5 rounded-xl bg-[#F47721] hover:bg-[#D45F10] text-white px-4 py-2.5 text-sm font-bold transition-colors"
                        >
                          <span>查看行程詳情</span>
                          <ArrowRight className="h-4 w-4 text-white" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => onRegisterEvent(trip)}
                          className={`flex items-center space-x-1.5 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                            isRegistered
                              ? "bg-[#F7F8F5] text-[#263F40] border border-[#70B642] hover:bg-[#EDF4F4]"
                              : "bg-[#286B6B] hover:bg-[#1E5555] text-white"
                          }`}
                        >
                          {isRegistered && <Check className="h-4 w-4 text-[#70B642]" />}
                          <span>{isRegistered ? "已加入行程表（取消）" : "報名行程"}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* International Travel Section */}
      {(activeTab === "all" || activeTab === "international") && (
        <section className="py-14 md:py-18 bg-[#FFF9ED] border-t border-[#F5DFC6]">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-2 border-b border-[#4F9D9D]/25 pb-5">
              <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#286B6B]">
                <Plane className="h-4.5 w-4.5 text-[#4F9D9D]" />
                <span>分類二</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
                國外旅遊
              </h2>
              <p className="text-base text-[#3D5859] max-w-2xl font-noto">
                {internationalService?.description}
              </p>
            </div>

            <div className="rounded-3xl bg-[#FFFFFF] border-2 border-dashed border-[#70B642]/50 p-6 sm:p-10 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 rounded-2xl bg-[#F7F8F5] border border-[#70B642]/30 aspect-[4/3] flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <Compass className="h-10 w-10 text-[#70B642]" />
                  <p className="text-base font-bold text-[#263F40]">
                    國外旅遊行程照片預留版位
                  </p>
                  <p className="text-sm text-[#3D5859]">
                    將用於展示確認出發之海外行程實景圖片
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#4E8A28]">
                    <Info className="h-4 w-4 text-[#70B642]" />
                    <span>未來國外行程展示版型</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#286B6B] font-wenkai">
                    最新國外旅遊梯次整理籌備中
                  </h3>

                  <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                    待確認實際海外旅遊行程後，本區塊將依序展示「行程名稱」、「行程照片」、「出發日期」、「行程介紹」與「獨立詳情頁面／報名資訊」，目前尚未提供具體梯次，不作預先虛構上架。
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-[#263F40]">
                    <div className="rounded-xl bg-[#F7F8F5] border border-[#CFE4E4] p-3">
                      行程名稱（預留）
                    </div>
                    <div className="rounded-xl bg-[#F7F8F5] border border-[#CFE4E4] p-3">
                      行程日期（預留）
                    </div>
                    <div className="rounded-xl bg-[#F7F8F5] border border-[#CFE4E4] p-3">
                      集合地點（預留）
                    </div>
                    <div className="rounded-xl bg-[#F7F8F5] border border-[#CFE4E4] p-3">
                      報名詳情（預留）
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={onOpenJoinModal}
                      className="rounded-xl bg-[#70B642] hover:bg-[#4E8A28] text-white px-6 py-3 text-sm font-bold transition-colors cursor-pointer"
                    >
                      預約接收最新旅遊通知
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Existing Travel Memories & Notes */}
      <section className="py-14 md:py-18 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
              既有旅遊紀錄與足跡
            </h2>
            <p className="text-base text-[#3D5859] font-noto">
              保留網站既有公開之旅遊活動紀錄與照片。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {travelMemories.map((mem) => (
              <div
                key={mem.id}
                className="relative rounded-3xl bg-[#F7F8F5] border border-[#70B642]/30 overflow-hidden shadow-xs"
              >
                <div className="h-1.5 w-full bg-[#4F9D9D]" />
                <div className="aspect-[16/10] bg-[#FFF9ED] overflow-hidden">
                  <img
                    src={mem.image}
                    alt={mem.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 space-y-2 bg-white">
                  <span className="text-xs font-bold text-[#4E8A28]">{mem.date}</span>
                  <h3 className="text-xl font-bold text-[#263F40]">{mem.title}</h3>
                  <p className="text-base text-[#3D5859] leading-relaxed">{mem.description}</p>
                </div>
              </div>
            ))}

            <div className="relative rounded-3xl bg-[#F7F8F5] border border-[#F5C400] overflow-hidden flex flex-col shadow-xs">
              <div className="h-1.5 w-full bg-[#F5C400]" />
              <div className="aspect-[16/10] bg-[#FFF9ED] overflow-hidden">
                <img
                  src={TIMELINE_DATA[1].image}
                  alt={TIMELINE_DATA[1].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-2 bg-white flex-1">
                <span className="text-xs font-bold text-[#D45F10]">
                  {TIMELINE_DATA[1].year} 年度足跡
                </span>
                <p className="text-base text-[#3D5859] leading-relaxed whitespace-pre-line">
                  {TIMELINE_DATA[1].details[0]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
