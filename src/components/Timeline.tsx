import { useState } from "react";
import { CalendarDays, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { TIMELINE_DATA } from "../data";

export default function Timeline() {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  return (
    <section id="timeline" className="py-16 md:py-24 bg-[#F7F8F5] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <span className="rounded-full bg-[#F5C400] px-4 py-1.5 text-sm font-bold text-[#263F40] border border-[#F47721]/40 shadow-xs">
              🖼️ 歲月痕跡・滿滿感動
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#286B6B] tracking-tight font-wenkai">
            我們一起走過的精彩
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#3D5859] font-semibold">
            從相遇到陪伴，每個腳印都記錄著夥伴們的歡笑與幸福淚水。
          </p>
        </div>

        {/* Timeline Line & Grid */}
        <div className="mt-16 relative">
          {/* Vertical central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#4F9D9D]/40 -translate-x-1/2"></div>

          <div className="space-y-12 relative">
            {TIMELINE_DATA.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isHovered = hoveredYear === item.year;
              const dotColors = ["bg-[#4F9D9D]", "bg-[#F47721]", "bg-[#70B642]"];
              const dotColor = dotColors[idx % dotColors.length];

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
                  <div
                    className={`absolute left-4 md:left-1/2 h-10 w-10 rounded-full border-4 border-white ${dotColor} shadow-sm -translate-x-1/2 z-10 flex items-center justify-center text-white transition-transform duration-300 hover:scale-110`}
                  >
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>

                  {/* Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div
                      className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${
                        isHovered
                          ? "bg-[#FFF9ED] border-[#F47721] shadow-md"
                          : "bg-[#FFFFFF] border-[#CFE4E4] shadow-xs"
                      }`}
                    >
                      <div className={`absolute top-0 inset-x-0 h-1.5 ${dotColor}`} />
                      {/* Year badge */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-4xl font-black text-[#286B6B] tracking-wider">
                          {item.year}
                        </span>
                        <CalendarDays className="h-6 w-6 text-[#F47721]" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-extrabold text-[#263F40] mt-3 font-wenkai">
                        {item.title}
                      </h3>

                      {/* Sub-desc */}
                      <p className="text-base font-bold text-[#D45F10] mt-1.5">
                        {item.description}
                      </p>

                      {/* Bullet points detailing the memories */}
                      <div className="mt-6 space-y-3.5 border-t border-dashed border-[#4F9D9D]/30 pt-4">
                        {item.details.map((detail, index) => {
                          const hasPrefixIcon =
                            detail.trim().startsWith("✔️") || detail.trim().startsWith("⭕️");
                          return (
                            <div key={index} className="flex items-start space-x-2 text-[#263F40]">
                              {!hasPrefixIcon && (
                                <CheckCircle2 className="h-5 w-5 text-[#70B642] shrink-0 mt-0.5" />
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
                        <div className="mt-6 block md:hidden relative overflow-hidden rounded-2xl border border-[#CFE4E4] p-1.5 bg-white">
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
                      <div className="flex justify-end space-x-1 mt-6">
                        <Heart className="h-4.5 w-4.5 fill-current text-[#F5C400]" />
                        <Heart className="h-4.5 w-4.5 fill-current text-[#F47721]" />
                        <Heart className="h-4.5 w-4.5 fill-current text-[#E65B50]" />
                      </div>
                    </div>
                  </div>

                  {/* Desktop Image */}
                  <div className="hidden md:block w-1/2 px-8">
                    {item.image && (
                      <div className="relative overflow-hidden rounded-3xl border border-[#4F9D9D]/30 shadow-sm bg-white p-2 transition-all duration-300 hover:shadow-md group">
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
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-2xl bg-[#FFF9ED] border-2 border-[#F5C400] shadow-xs">
          <p className="text-lg text-[#263F40] font-bold leading-relaxed">
            💚 「歲月不老，熱情常在。」這不只是一部歷史，更是我們攜手走向更幸福明天的進行式。精彩，因您的加入而更耀眼。
          </p>
        </div>
      </div>
    </section>
  );
}
