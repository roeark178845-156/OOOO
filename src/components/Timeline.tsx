import { useState } from "react";
import { CalendarDays, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { TIMELINE_DATA } from "../data";

export default function Timeline() {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  return (
    <section id="timeline" className="py-16 md:py-24 bg-[#FFFFFF] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <span className="rounded-full bg-[#EFF7F7] px-4 py-1.5 text-sm font-bold text-[#347878] border border-[#CDE2E2]">
              🖼️ 歲月痕跡・滿滿感動
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263F40] tracking-tight font-wenkai">
            我們一起走過的精彩
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#466162] font-semibold">
            從相遇到陪伴，每個腳印都記錄著夥伴們的歡笑與幸福淚水。
          </p>
        </div>

        {/* Timeline Line & Grid */}
        <div className="mt-16 relative">
          {/* Vertical central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#CDE2E2] -translate-x-1/2"></div>

          <div className="space-y-12 relative">
            {TIMELINE_DATA.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isHovered = hoveredYear === item.year;

              return (
                <div
                  key={item.year}
                  onMouseEnter={() => setHoveredYear(item.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 h-10 w-10 rounded-full border-4 border-white bg-[#347878] shadow-sm -translate-x-1/2 z-10 flex items-center justify-center text-white transition-transform duration-300 hover:scale-110">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>

                  {/* Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div
                      className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${
                        isHovered
                          ? "bg-[#EFF7F7] border-[#347878] shadow-md"
                          : "bg-[#EFF7F7]/65 border-[#CDE2E2] shadow-xs"
                      }`}
                    >
                      {/* Year badge */}
                      <div className="flex items-center justify-between">
                        <span className="text-4xl font-black text-[#347878] tracking-wider">
                          {item.year}
                        </span>
                        <CalendarDays className="h-6 w-6 text-[#4F9D9D]" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-extrabold text-[#263F40] mt-3 font-wenkai">
                        {item.title}
                      </h3>

                      {/* Sub-desc */}
                      <p className="text-base font-bold text-[#347878] mt-1.5">
                        {item.description}
                      </p>

                      {/* Bullet points detailing the memories */}
                      <div className="mt-6 space-y-3.5 border-t border-dashed border-[#CDE2E2] pt-4">
                        {item.details.map((detail, index) => {
                          const hasPrefixIcon =
                            detail.trim().startsWith("✔️") || detail.trim().startsWith("⭕️");
                          return (
                            <div key={index} className="flex items-start space-x-2 text-[#466162]">
                              {!hasPrefixIcon && (
                                <CheckCircle2 className="h-5 w-5 text-[#347878] shrink-0 mt-0.5" />
                              )}
                              <span className="text-base font-medium leading-relaxed whitespace-pre-line">
                                {detail}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Mobile Image */}
                      {item.image && (
                        <div className="mt-6 block md:hidden relative overflow-hidden rounded-2xl border border-[#CDE2E2] p-1.5 bg-white">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-52 object-cover rounded-xl"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/images/travel-001.jpg";
                            }}
                          />
                        </div>
                      )}

                      {/* Hearts container */}
                      <div className="flex justify-end space-x-1 mt-6 text-[#347878]">
                        <Heart className="h-4.5 w-4.5 fill-current opacity-60" />
                        <Heart className="h-4.5 w-4.5 fill-current opacity-80" />
                        <Heart className="h-4.5 w-4.5 fill-current" />
                      </div>
                    </div>
                  </div>

                  {/* Desktop Image */}
                  <div className="hidden md:block w-1/2 px-8">
                    {item.image && (
                      <div className="relative overflow-hidden rounded-3xl border border-[#CDE2E2] shadow-sm bg-white p-2 transition-all duration-300 hover:shadow-md group">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-[360px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/images/travel-001.jpg";
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emotion Callout */}
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-2xl bg-[#EFF7F7] border border-[#CDE2E2]">
          <p className="text-lg text-[#263F40] font-semibold leading-relaxed">
            💚 「歲月不老，熱情常在。」這不只是一部歷史，更是我們攜手走向更幸福明天的進行式。精彩，因您的加入而更耀眼。
          </p>
        </div>
      </div>
    </section>
  );
}
