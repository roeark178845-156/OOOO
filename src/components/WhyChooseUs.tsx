import { CheckCircle2, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "../data";
import ElderlyHandshake from "./ElderlyHandshake";
import AnimatedShield from "./AnimatedShield";

export default function WhyChooseUs() {
  return (
    <section id="why-choose" className="py-16 md:py-24 bg-[#EFF7F7] relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <ElderlyHandshake />
          <div className="flex justify-center">
            <span className="rounded-full bg-[#FFF1D9] px-8 py-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#286B6B] leading-none tracking-tight select-none shadow-xs border border-[#F7D9BA]">
              我們的承諾與堅持
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#263F40] tracking-tight font-wenkai">
            為什麼選擇我們？
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#3D5859] font-semibold">
            安全、專業與滿滿的歡笑，是我們絕不妥協的初衷，讓長輩放心，子女寬心。
          </p>
        </div>

        {/* 6 Grid features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const isWarm = index % 2 === 0;
            return (
              <div
                key={index}
                className="flex items-start space-x-4 bg-white p-6 sm:p-8 rounded-3xl border border-[#CDE2E2] shadow-[0_6px_20px_-8px_rgba(38,63,64,0.08)] hover:border-[#286B6B]/60 transition-all duration-300"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl font-bold ${
                    isWarm
                      ? "bg-[#FFF1D9] text-[#C25E41] border-[#F7D9BA]"
                      : "bg-[#EFF7F7] text-[#286B6B] border-[#CDE2E2]"
                  }`}
                >
                  {item.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="flex items-center text-xl font-bold text-[#263F40] font-wenkai">
                    <CheckCircle2
                      className={`h-5 w-5 mr-2 shrink-0 ${
                        isWarm ? "text-[#C25E41]" : "text-[#286B6B]"
                      }`}
                    />
                    {item.title}
                  </h3>
                  <p className="text-base text-[#3D5859] font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight footer bar in WhyChooseUs */}
        <div className="mt-16 rounded-3xl bg-white border-2 border-[#4F9D9D] shadow-sm px-6 py-6 md:py-10 text-center flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center text-center md:flex-row md:text-left md:items-center md:space-x-6 space-y-4 md:space-y-0">
            <AnimatedShield />
            <div>
              <p className="text-2xl md:text-3xl font-black text-[#263F40] leading-tight font-wenkai">
                所有活動皆投保足額旅行業責任險與公共意外責任險
              </p>
              <p className="text-lg text-[#3D5859] font-bold mt-2">
                專業認證樂齡安全領隊全程隨護，打造 100% 零事故安心保障
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center space-x-2 bg-[#286B6B] text-white font-bold rounded-2xl px-5 py-3 select-none">
            <ShieldCheck className="h-5 w-5" />
            <span>安全保障 100%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
