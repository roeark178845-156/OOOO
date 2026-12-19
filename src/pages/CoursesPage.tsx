import PageHead from "../components/PageHead";
import { PAGE_SEO } from "../seoConfig";
import { BIG_FOUR_CATEGORIES } from "../data";

interface CourseCardItem {
  id: string;
  title: string;
  image: string;
  accentColor: string;
}

const EIGHT_COURSES: CourseCardItem[] = [
  {
    id: "course-f1",
    title: "樂齡桌上園藝課",
    image: "/images/F-1.jpg",
    accentColor: "bg-[#70B642]",
  },
  {
    id: "course-f2",
    title: "身心平衡．樂活人生",
    image: "/images/F-2.jpg",
    accentColor: "bg-[#4F9D9D]",
  },
  {
    id: "course-f3",
    title: "金嗓歌唱班",
    image: "/images/F-3.jpg",
    accentColor: "bg-[#F47721]",
  },
  {
    id: "course-f4",
    title: "日語學習課程",
    image: "/images/F-4.jpg",
    accentColor: "bg-[#E65B50]",
  },
  {
    id: "course-f5",
    title: "樂齡陶藝課",
    image: "/images/F-5.jpg",
    accentColor: "bg-[#F5C400]",
  },
  {
    id: "course-f6",
    title: "樂齡插花班",
    image: "/images/F-6.jpg",
    accentColor: "bg-[#E65B50]",
  },
  {
    id: "course-f7",
    title: "飄扇舞蹈",
    image: "/images/F-7.jpg",
    accentColor: "bg-[#F47721]",
  },
  {
    id: "course-f8",
    title: "八段錦養生功法",
    image: "/images/F-8.jpg",
    accentColor: "bg-[#4F9D9D]",
  },
];

export default function CoursesPage() {
  const courseCategory = BIG_FOUR_CATEGORIES.find((c) => c.id === "course");

  return (
    <>
      <PageHead
        title={PAGE_SEO["/courses"].title}
        description={PAGE_SEO["/courses"].description}
        keywords={PAGE_SEO["/courses"].keywords}
        canonical={PAGE_SEO["/courses"].canonical}
        breadcrumbs={PAGE_SEO["/courses"].breadcrumbs}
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

      {/* Eight Courses Grid (4 cols desktop / 2 cols tablet / 1 col mobile) */}
      <section className="bg-[#FFFFFF] pt-4 pb-14 sm:pt-6 sm:pb-18 font-noto">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {EIGHT_COURSES.map((course) => (
              <article
                key={course.id}
                className="flex flex-col rounded-2xl bg-[#FFFFFF] border border-[#CFE4E4] overflow-hidden shadow-[0_6px_20px_-8px_rgba(38,63,64,0.1)] hover:shadow-[0_12px_26px_-10px_rgba(38,63,64,0.16)] transition-shadow duration-200"
              >
                <div className={`h-1.5 w-full ${course.accentColor}`} aria-hidden="true" />
                <div className="aspect-[3/4] w-full bg-[#FFF9ED] flex items-center justify-center overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="block w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-4 py-4 bg-[#FFFFFF] border-t border-[#F5DFC6]/60 flex-1 flex items-center justify-center">
                  <h2 className="text-center text-lg sm:text-[19px] font-bold text-[#286B6B] font-noto leading-snug">
                    {course.title}
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section Below Eight Courses */}
      <section className="bg-[#FFF9ED] py-12 sm:py-16 font-noto border-t border-[#F5DFC6]/70">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8 text-left sm:text-center space-y-5">
          <p className="text-2xl sm:text-3xl font-bold text-[#286B6B] leading-snug">
            人生的精彩，從來不受年齡限制。
          </p>
          <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
            退休不是停下腳步，而是有更多時間去探索、學習與體驗。無論是培養興趣、認識新朋友，還是挑戰從未嘗試過的事，都能讓生活增添不一樣的色彩。
          </p>
          <p className="text-[17px] sm:text-[18px] text-[#263F40] leading-[1.9]">
            玩美人生陪你一起發現生活的美好，讓每一天都有期待，每個階段都能活出屬於自己的精彩。
          </p>
          <p className="pt-1 text-lg sm:text-xl font-bold text-[#286B6B] leading-relaxed">
            讓退休生活更豐富，讓人生每一刻都值得期待！
          </p>
        </div>
      </section>
    </>
  );
}
