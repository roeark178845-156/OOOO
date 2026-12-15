import { OUR_SERVICES } from "../data";

export default function OurServices() {
  return (
    <section id="services" className="py-16 md:py-24 bg-[#FFF9ED] border-t border-[#F5DFC6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <span className="rounded-full bg-[#F5C400] px-4 py-1.5 text-sm font-bold text-[#263F40] border border-[#F47721]/40 shadow-xs">
              💎 全方位關懷・全心服務
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#286B6B] tracking-tight font-wenkai">
            我們的服務
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#3D5859] font-semibold">
            專業團隊全程陪伴，從豐富多元的心靈學習，到安心安全的精彩旅程。
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {OUR_SERVICES.map((serv, idx) => {
            const topBars = [
              "bg-[#4F9D9D]",
              "bg-[#70B642]",
              "bg-[#F47721]",
              "bg-[#E65B50]",
              "bg-[#F5C400]",
            ];
            const borders = [
              "border-[#4F9D9D]/30 hover:border-[#4F9D9D]",
              "border-[#70B642]/30 hover:border-[#70B642]",
              "border-[#F47721]/30 hover:border-[#F47721]",
              "border-[#E65B50]/30 hover:border-[#E65B50]",
              "border-[#F5C400]/60 hover:border-[#F47721]",
            ];
            return (
              <div
                key={serv.id}
                className={`relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-white border ${borders[idx % borders.length]} shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
              >
                <div className={`absolute top-0 inset-x-0 h-1.5 ${topBars[idx % topBars.length]}`} />
                <div className="space-y-4 pt-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F8F5] text-3xl shadow-xs border border-[#CFE4E4]">
                    {serv.icon}
                  </div>

                  <h3 className="text-xl font-black text-[#263F40] flex items-center space-x-1 font-wenkai">
                    <span>{serv.title}</span>
                  </h3>

                  <p className="text-base text-[#3D5859] font-medium leading-relaxed">
                    {serv.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Under-grid Trust Card */}
        <div className="mt-12 bg-[#4F9D9D] text-white rounded-3xl border border-[#286B6B]/20 p-6 text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 shadow-sm">
          <span className="text-3xl shrink-0">🤝</span>
          <p className="text-base text-white font-bold leading-relaxed">
            我們致力於打造專屬樂齡族群的全方位生活平台，結合樂齡課程、主題旅遊與公益活動，陪伴每一位樂齡朋友持續學習、探索世界、連結社會，實現健康、快樂、有價值的人生。
          </p>
        </div>
      </div>
    </section>
  );
}
