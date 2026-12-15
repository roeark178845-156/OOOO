import { useState } from "react";
import {
  BookOpen,
  Calendar,
  MapPin,
  Users,
  Check,
  X,
  ArrowRight,
  Clock,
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

interface CoursesPageProps {
  onRegisterEvent: (event: EventItem) => void;
  registeredEventIds: string[];
}

export default function CoursesPage({
  onRegisterEvent,
  registeredEventIds,
}: CoursesPageProps) {
  const [selectedCourse, setSelectedCourse] = useState<EventItem | null>(null);

  const courseCategory = BIG_FOUR_CATEGORIES.find((c) => c.id === "course");
  const courseService = OUR_SERVICES.find((s) => s.id === "serv-3");
  const realCourses = LATEST_EVENTS.filter((e) => e.category === "course");
  const courseMemories = GALLERY_IMAGES.filter(
    (g) => g.category === "course" || g.category === "exhibition"
  );
  const courseTimelineNotes = [
    { year: "2024", text: TIMELINE_DATA[0].details[1] },
    { year: "2025", text: TIMELINE_DATA[1].details[1] },
    { year: "2026", text: TIMELINE_DATA[2].details[1] },
  ];

  return (
    <>
      <PageHead
        title={PAGE_SEO["/courses"].title}
        description={PAGE_SEO["/courses"].description}
        canonical={PAGE_SEO["/courses"].canonical}
      />

      {/* Page Title Hero */}
      <section className="relative overflow-hidden bg-[#FFFFFF] pt-14 pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#FFF9ED]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2">
              <span className="h-1.5 w-6 rounded-full bg-[#F47721]" />
              <p className="text-sm font-bold text-[#D45F10] font-noto tracking-wider">
                多元學習・收穫滿滿
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-[#286B6B] font-wenkai">
              玩美課程
            </h1>
            <p className="text-lg sm:text-xl text-[#3D5859] leading-relaxed font-noto">
              {courseCategory?.description}
            </p>
          </div>
        </div>
      </section>

      {/* Course Preface Block */}
      <section className="bg-[#FFFFFF] pt-2 pb-10 sm:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden mx-auto max-w-4xl rounded-3xl bg-[#FFF9ED] border border-[#F5DFC6] p-6 sm:p-9 shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)]">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-[#4F9D9D]" />
            <div aria-hidden="true" className="mb-5 flex items-center gap-1.5 pt-1">
              <span className="h-1.5 w-12 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-4 rounded-full bg-[#F5C400]" />
            </div>
            <div className="space-y-5 text-[16px] sm:text-[18px] leading-[1.9] text-[#263F40] font-noto font-medium">
              <p>
                從2024年的初次相遇，到2026年的一路同行，樂活學堂陪伴大家走過無數充滿歡笑與感動的時光。起初，大家帶著陌生與靦腆踏入教室，如今卻成為彼此生活中最溫暖的夥伴，一起學習、一起成長，也一起創造了無數難忘的回憶。
              </p>
              <p>
                因為有您，每一天都更加幸福；因為相遇，我們的人生更加精彩。期待下一次相聚，繼續一起寫下更多美好的回憶！
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider variant="gentle" fillColor="#FFF9ED" className="bg-[#FFFFFF]" />

      {/* Course Intro Block */}
      <section className="py-12 md:py-16 bg-[#FFF9ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-base font-bold text-[#286B6B]">
                <BookOpen className="h-5 w-5 text-[#F47721]" />
                <h2>課程介紹</h2>
              </div>
              <p className="text-lg text-[#263F40] leading-relaxed font-noto font-medium">
                {courseService?.description}
              </p>
              <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                小班制教學，講師親切溫柔有耐心。課堂上互相陪伴、課後攜手旅遊，結識相伴一生的真摯摯友。
              </p>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#F47721]/30 p-6 space-y-3 shadow-xs">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-[#F47721]" />
              <h3 className="text-lg font-bold text-[#286B6B] font-noto pt-1">
                課程特色方向
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-base font-semibold text-[#263F40]">
                {courseCategory?.details.map((item, idx) => (
                  <li
                    key={idx}
                    className={`rounded-xl border px-4 py-3 ${
                      idx % 3 === 0
                        ? "bg-[#FFF9ED] border-[#F5C400]"
                        : idx % 3 === 1
                        ? "bg-[#F7F8F5] border-[#4F9D9D]/35"
                        : "bg-[#FFFFFF] border-[#F47721]/40"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course List Container & Detail Entry */}
      <section className="py-14 md:py-20 bg-[#F7F8F5]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="border-b border-[#4F9D9D]/25 pb-5">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
                課程列表
              </h2>
              <p className="text-base text-[#3D5859] font-noto">
                保留目前網站已公布之課程資料；點擊「查看課程詳情」可瀏覽完整資訊與報名入口。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {realCourses.map((course) => {
              const isRegistered = registeredEventIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="relative flex flex-col rounded-3xl bg-[#FFFFFF] border border-[#F47721]/30 overflow-hidden shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] hover:shadow-[0_12px_28px_-10px_rgba(38,63,64,0.14)] hover:border-[#4F9D9D] hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="h-1.5 w-full bg-[#F47721]" />
                  <div className="aspect-[16/10] w-full bg-white overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/travel-001.jpg";
                      }}
                    />
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-5 bg-white">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <span className="rounded-md bg-[#F5C400] px-2 py-0.5 text-[#263F40]">
                          樂活課程
                        </span>
                        <span aria-hidden="true" className="text-[#4F9D9D]">
                          ·
                        </span>
                        <span className="text-[#D45F10]">
                          剩餘 {course.slots} / 限 {course.maxSlots} 位
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#263F40] font-wenkai">
                        {course.title}
                      </h3>

                      <div className="space-y-1.5 text-sm text-[#3D5859] font-medium">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-[#4F9D9D] shrink-0" />
                          <span>
                            {course.date}（{course.time}）
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-[#F47721] shrink-0" />
                          <span>{course.location}</span>
                        </div>
                      </div>

                      <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                        {course.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F7F8F5] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="flex items-center space-x-1.5 rounded-xl bg-[#F47721] hover:bg-[#D45F10] text-white px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer"
                      >
                        <span>查看課程詳情</span>
                        <ArrowRight className="h-4 w-4 text-white" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRegisterEvent(course)}
                        className={`flex items-center space-x-1.5 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                          isRegistered
                            ? "bg-[#F7F8F5] text-[#263F40] border border-[#4F9D9D] hover:bg-[#EDF4F4]"
                            : "bg-[#286B6B] hover:bg-[#1E5555] text-white"
                        }`}
                      >
                        {isRegistered && <Check className="h-4 w-4 text-[#70B642]" />}
                        <span>{isRegistered ? "已加入行程表（取消）" : "報名課程"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Expandable Placeholder Container for Future Courses */}
            <div className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-[#F5C400] bg-[#FFF9ED] p-6 sm:p-8">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#D45F10]">
                  <Info className="h-4 w-4 text-[#F47721]" />
                  <span>後續課程擴充版位</span>
                </div>
                <h3 className="text-2xl font-bold text-[#286B6B] font-wenkai">
                  更多新課程資料籌備更新中
                </h3>
                <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                  此區塊預留為後續新增各期玩美課程之展示容器（包含課程名稱、開課日期、地點、名額與報名詳情入口），待團隊正式確認新課程後即會更新上架。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Course Memories & Milestones */}
      <section className="py-14 md:py-20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#286B6B] font-wenkai">
              既有課程紀錄與學習足跡
            </h2>
            <p className="text-base text-[#3D5859] font-noto">
              整理自目前網站已公開之課程剪影與年度紀錄。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseMemories.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-3xl bg-[#F7F8F5] border border-[#CFE4E4] overflow-hidden flex flex-col sm:flex-row shadow-xs hover:-translate-y-0.5 transition-transform"
              >
                <div className="sm:w-48 aspect-4/3 sm:aspect-auto shrink-0 bg-[#FFF9ED]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex flex-col justify-center space-y-2">
                  <span
                    className={`text-xs font-bold ${
                      idx % 2 === 0 ? "text-[#D45F10]" : "text-[#286B6B]"
                    }`}
                  >
                    {item.date}
                  </span>
                  <h3 className="text-lg font-bold text-[#263F40]">{item.title}</h3>
                  <p className="text-sm text-[#3D5859] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courseTimelineNotes.map((note, idx) => {
              const barColors = ["bg-[#4F9D9D]", "bg-[#F47721]", "bg-[#F5C400]"];
              const yearColors = ["text-[#286B6B]", "text-[#D45F10]", "text-[#4E8A28]"];
              return (
                <div
                  key={note.year}
                  className="relative overflow-hidden rounded-2xl bg-[#FFF9ED] border border-[#F5DFC6] p-6 space-y-2 shadow-xs"
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${barColors[idx % 3]}`} />
                  <span className={`inline-block pt-1 text-xl font-black ${yearColors[idx % 3]}`}>
                    {note.year}
                  </span>
                  <p className="text-sm text-[#3D5859] leading-relaxed whitespace-pre-line">
                    {note.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#4F9D9D]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCourse(null)}
              aria-label="關閉課程詳情"
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/95 text-[#263F40] flex items-center justify-center shadow hover:bg-[#FFF9ED] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#FFF9ED]">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="inline-block rounded-md bg-[#F5C400] px-2.5 py-0.5 text-xs font-bold text-[#263F40]">
                  課程詳情
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#286B6B] font-wenkai">
                  {selectedCourse.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#3D5859] bg-[#FFF9ED] p-4 rounded-2xl border border-[#F5DFC6]">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-[#4F9D9D] shrink-0" />
                  <span>開課日期：{selectedCourse.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-[#4F9D9D] shrink-0" />
                  <span>上課時段：{selectedCourse.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-[#F47721] shrink-0" />
                  <span>上課地點：{selectedCourse.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-[#4F9D9D] shrink-0" />
                  <span>
                    名額狀況：剩餘 {selectedCourse.slots} / 限 {selectedCourse.maxSlots} 位
                  </span>
                </div>
              </div>

              <p className="text-base text-[#3D5859] leading-relaxed font-noto">
                {selectedCourse.description}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#F7F8F5]">
                <button
                  type="button"
                  onClick={() => {
                    onRegisterEvent(selectedCourse);
                    setSelectedCourse(null);
                  }}
                  className="rounded-xl bg-[#286B6B] hover:bg-[#1E5555] text-white px-6 py-3 text-sm font-bold transition-colors cursor-pointer"
                >
                  {registeredEventIds.includes(selectedCourse.id)
                    ? "取消預約此課程"
                    : "加入我的樂活行程表"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
