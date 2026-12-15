import { OUR_SERVICES } from "../data";

export default function OurServices() {
  return (
    <section id="services" className="py-16 md:py-24 bg-[#FFFFFF] border-t border-[#CDE2E2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <span className="rounded-full bg-[#EFF7F7] px-4 py-1.5 text-sm font-bold text-[#347878] border border-[#CDE2E2]">
              💎 全方位關懷・全心服務
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263F40] tracking-tight font-wenkai">
            我們的服務
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#466162] font-semibold">
            專業團隊全程陪伴，從豐富多元的心靈學習，到安心安全的精彩旅程。
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {OUR_SERVICES.map((serv) => {
            const isHighlighted = serv.id === "serv-3" || serv.id === "serv-7";
            return (
              <div
                key={serv.id}
                className={`flex flex-col justify-between p-6 sm:p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? "bg-[#EFF7F7] border-[#347878] shadow-sm"
                    : "bg-[#EFF7F7]/60 border-[#CDE2E2] hover:bg-[#EFF7F7] hover:shadow-sm"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs border border-[#CDE2E2]">
                    {serv.icon}
                  </div>

                  <h3 className="text-xl font-black text-[#263F40] flex items-center space-x-1 font-wenkai">
                    <span>{serv.title}</span>
                  </h3>

                  <p className="text-base text-[#466162] font-medium leading-relaxed">
                    {serv.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Under-grid Trust Card */}
        <div className="mt-12 bg-[#EFF7F7] rounded-3xl border border-[#CDE2E2] p-6 text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="text-3xl shrink-0">🤝</span>
          <p className="text-base text-[#263F40] font-bold leading-relaxed">
            我們致力於打造專屬樂齡族群的全方位生活平台，結合樂齡課程、主題旅遊與公益活動，陪伴每一位樂齡朋友持續學習、探索世界、連結社會，實現健康、快樂、有價值的人生。
          </p>
        </div>
      </div>
    </section>
  );
}
