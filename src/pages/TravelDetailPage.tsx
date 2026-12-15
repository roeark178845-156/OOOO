import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Users, Check, ShieldCheck } from "lucide-react";
import PageHead from "../components/PageHead";
import { SITE_BASE_URL, SITE_BRAND_NAME } from "../seoConfig";
import { LATEST_EVENTS, WHY_CHOOSE_US } from "../data";
import { EventItem } from "../types";

interface TravelDetailPageProps {
  onRegisterEvent: (event: EventItem) => void;
  registeredEventIds: string[];
}

export default function TravelDetailPage({
  onRegisterEvent,
  registeredEventIds,
}: TravelDetailPageProps) {
  const { tripId } = useParams<{ tripId: string }>();
  const trip = LATEST_EVENTS.find(
    (item) => item.id === tripId && item.category === "travel"
  );

  if (!trip) {
    return (
      <>
        <PageHead
          title={`找不到旅遊行程｜${SITE_BRAND_NAME}`}
          description="您查詢的旅遊行程不存在或尚未上架，歡迎返回國內外旅遊頁面瀏覽其他活動。"
          canonical={`${SITE_BASE_URL}/travel`}
        />
        <section className="py-20 bg-[#FFFFFF]">
          <div className="mx-auto max-w-2xl px-5 text-center space-y-6">
            <h1 className="text-3xl font-bold text-[#263F40] font-wenkai">
              尚未找到對應的旅遊行程
            </h1>
            <p className="text-base text-[#466162] font-noto">
              請返回「國內外旅遊」頁面查看目前已公開的行程資訊。
            </p>
            <Link
              to="/travel"
              className="inline-flex items-center space-x-2 rounded-xl bg-[#347878] text-white px-6 py-3 text-base font-bold hover:bg-[#285F5F] transition-colors"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
              <span>返回國內外旅遊</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const isRegistered = registeredEventIds.includes(trip.id);

  return (
    <>
      <PageHead
        title={`${trip.title}｜國內外旅遊｜${SITE_BRAND_NAME}`}
        description={trip.description}
        canonical={`${SITE_BASE_URL}/travel/${trip.id}`}
      />

      <section className="pt-14 pb-14 md:py-18 bg-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/travel"
            className="inline-flex items-center space-x-2 text-sm font-bold text-[#263F40] hover:text-[#347878] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回國內外旅遊列表</span>
          </Link>

          <article className="rounded-3xl bg-[#EFF7F7] border border-[#CDE2E2] overflow-hidden shadow-sm">
            <div className="aspect-[16/9] w-full bg-white overflow-hidden">
              <img
                src={trip.image}
                alt={trip.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-10 space-y-8 bg-white">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#347878]">
                  <span>國內旅遊</span>
                  <span aria-hidden="true">·</span>
                  <span>樂活旅遊行程詳情</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#263F40] font-wenkai">
                  {trip.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-[#EFF7F7] border border-[#CDE2E2] p-5 text-sm text-[#466162]">
                <div className="flex items-start space-x-2.5">
                  <Calendar className="h-5 w-5 text-[#347878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#263F40]">出發日期與時間</p>
                    <p className="mt-0.5">
                      {trip.date}
                      {trip.time ? `（${trip.time}）` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <MapPin className="h-5 w-5 text-[#347878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#263F40]">目的地與集合資訊</p>
                    <p className="mt-0.5">{trip.location}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <Users className="h-5 w-5 text-[#347878] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#263F40]">名額資訊</p>
                    <p className="mt-0.5">
                      剩餘 {trip.slots} 位 / 總名額 {trip.maxSlots} 位
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-bold text-[#263F40] font-noto">行程介紹</h2>
                <p className="text-lg text-[#466162] leading-relaxed font-noto">
                  {trip.description}
                </p>
              </div>

              <div className="rounded-2xl bg-[#EFF7F7] border border-[#CDE2E2] p-6 space-y-3">
                <div className="flex items-center space-x-2 text-base font-bold text-[#263F40]">
                  <ShieldCheck className="h-5 w-5 text-[#347878]" />
                  <span>旅遊隨行與安全說明</span>
                </div>
                <ul className="space-y-2 text-sm text-[#466162] font-noto">
                  <li>• {WHY_CHOOSE_US[0].title}：{WHY_CHOOSE_US[0].description}</li>
                  <li>• {WHY_CHOOSE_US[1].title}：{WHY_CHOOSE_US[1].description}</li>
                  <li>• 本站各項旅遊活動與全台樂友旅行社（乙種旅行業）合作承辦</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#CDE2E2] flex flex-wrap items-center justify-end gap-4">

                <button
                  type="button"
                  onClick={() => onRegisterEvent(trip)}
                  className={`flex items-center space-x-2 rounded-2xl px-7 py-3.5 text-base font-bold transition-colors cursor-pointer ${
                    isRegistered
                      ? "bg-[#EFF7F7] text-[#263F40] border border-[#CDE2E2] hover:bg-[#CDE2E2]"
                      : "bg-[#347878] hover:bg-[#285F5F] text-white shadow-xs"
                  }`}
                >
                  {isRegistered && <Check className="h-5 w-5" />}
                  <span>{isRegistered ? "已加入我的樂活行程表（點此取消）" : "報名此旅遊行程"}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
