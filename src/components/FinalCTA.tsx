import { useState, FormEvent } from "react";
import { UserCheck, Phone, User, Award, ShieldCheck, Download } from "lucide-react";
import GlowingHeart from "./GlowingHeart";

interface FinalCTAProps {
  isModalMode?: boolean;
  onCloseModal?: () => void;
}

export default function FinalCTA({ isModalMode = false, onCloseModal }: FinalCTAProps) {
  // Membership Card generator states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ageRange, setAgeRange] = useState("60-69");
  const [interests, setInterests] = useState<string[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [memberCardNo, setMemberCardNo] = useState("");
  const [joinDate, setJoinDate] = useState("");

  const interestOptions = [
    { id: "travel", label: "✈️ 慢活旅遊" },
    { id: "course", label: "📚 學習課程" },
    { id: "service", label: "❤️ 暖心公益" },
    { id: "party", label: "😆 樂齡活動" }
  ];

  const handleInterestToggle = (id: string) => {
    setInterests((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const handleSubmitJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const randomNo = Math.floor(10000 + Math.random() * 90000);
    setMemberCardNo(`LH-2026-${randomNo}`);

    const today = new Date();
    setJoinDate(`${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`);

    setIsJoined(true);
  };

  return (
    <section id="cta-join" className={`py-14 ${isModalMode ? "p-1" : "md:py-20 bg-[#FFFFFF]"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* If already joined: Show membership card */}
        {isJoined ? (
          <div className="mx-auto max-w-2xl bg-white border border-[#CDE2E2] rounded-3xl p-6 sm:p-10 shadow-lg text-center space-y-8">
            <div className="space-y-3">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF7F7] text-[#347878] border border-[#CDE2E2] text-4xl">
                🎉
              </span>
              <h2 className="text-3xl font-extrabold text-[#263F40] font-wenkai">
                歡迎加入樂活大家庭！
              </h2>
              <p className="text-base text-[#466162] font-semibold max-w-md mx-auto">
                您的入會申請已成功！下面是您的專屬樂活尊榮會員卡，截圖或保存，下次報名活動出示可享獨家優惠喔！
              </p>
            </div>

            {/* VIP Card Frame */}
            <div className="relative mx-auto max-w-md rounded-2xl bg-[#4F9D9D] p-[2px] shadow-md text-left overflow-hidden">
              <div className="relative rounded-[14px] bg-[#263F40] p-6 text-white flex flex-col justify-between h-[250px]">
                {/* Card Top Brand */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F9D9D] text-white font-bold text-sm">
                      樂
                    </div>
                    <div>
                      <h4 className="text-base font-bold tracking-tight">樂活退休生活網</h4>
                      <p className="text-[9px] text-[#A8D5D5] tracking-widest uppercase">
                        Lohas Academy VIP Card
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-[#4F9D9D]/60 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#EFF7F7] tracking-wider">
                    ⭐ 尊榮會員
                  </span>
                </div>

                {/* Card Middle Name */}
                <div className="space-y-1">
                  <p className="text-[10px] text-[#A8D5D5] tracking-wider">MEMBER NAME</p>
                  <p className="text-2xl font-black tracking-wide flex items-center space-x-2">
                    <span>{name}</span>
                    <span className="text-xs bg-white/15 px-1.5 py-0.5 rounded text-[#EFF7F7] font-normal">
                      {ageRange} 歲
                    </span>
                  </p>
                </div>

                {/* Card Bottom Metadata */}
                <div className="flex items-end justify-between border-t border-white/15 pt-3">
                  <div>
                    <p className="text-[8px] text-[#A8D5D5]">會員編號 CARD NO.</p>
                    <p className="font-mono text-sm font-bold tracking-wider text-[#EFF7F7]">
                      {memberCardNo}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] text-[#A8D5D5]">入會日期 JOIN DATE</p>
                    <p className="text-[11px] font-bold">{joinDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Back instructions */}
            <div className="text-sm font-bold text-[#466162] bg-[#EFF7F7] p-4 rounded-xl border border-[#CDE2E2]">
              💡 我們的秘書將於 24 小時內與您電話聯絡 ({phone})，為您寄送紙本入會歡迎信與精美保溫杯小禮物喔！
            </div>

            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center space-x-1.5 rounded-xl border border-[#CDE2E2] hover:bg-[#EFF7F7] text-[#263F40] px-5 py-2.5 text-base font-bold transition-colors cursor-pointer"
              >
                <Download className="h-4.5 w-4.5" />
                <span>列印 / 存為PDF</span>
              </button>

              {isModalMode && onCloseModal && (
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="rounded-xl bg-[#286B6B] text-white px-6 py-2.5 text-base font-bold hover:bg-[#1E5555] cursor-pointer"
                >
                  確認關閉
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Normal form card */
          <div className="mx-auto max-w-4xl bg-white border border-[#CDE2E2] rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_8px_28px_-12px_rgba(38,63,64,0.1)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Message Column */}
              <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                <div className="flex justify-center lg:justify-start">
                  <GlowingHeart />
                </div>

                <h3 className="text-3xl font-extrabold text-[#263F40] tracking-tight leading-tight font-wenkai">
                  一起創造下一段
                  <br />
                  <span className="text-[#286B6B]">幸福旅程</span>
                </h3>

                <p className="text-base text-[#263F40] font-bold leading-relaxed">
                  人生最美的風景，
                  <br />
                  不是去了多少地方，
                  <br />
                  而是遇見了一群願意陪伴彼此的人。
                </p>

                <p className="text-sm text-[#3D5859] font-medium leading-relaxed">
                  歡迎加入樂活大家庭，一起旅行、一起學習、一起歡笑，讓退休生活更加精彩。
                </p>

                <div className="pt-2 border-t border-[#F7F8F5] space-y-3 text-left hidden lg:block text-xs font-semibold text-[#3D5859]">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-4 w-4 text-[#4F9D9D]" />
                    <span>個資安全保護・無任何推銷騷擾</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-[#F47721]" />
                    <span>快和我們一起參與有趣的活動</span>
                  </div>
                </div>
              </div>

              {/* Form Input Column */}
              <div className="lg:col-span-7 bg-[#FFF9ED] p-6 sm:p-8 rounded-2xl border border-[#F5DFC6]">
                <h4 className="text-xl font-extrabold text-[#286B6B] text-center mb-6 font-wenkai">
                  立即加入我們的行列
                </h4>

                <form onSubmit={handleSubmitJoin} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-bold text-[#263F40] mb-1">
                        尊姓大名 <span className="text-[#E65B50]">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4.5 w-4.5 text-[#4F9D9D]" />
                        <input
                          type="text"
                          required
                          placeholder="例如：王小明"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded-xl border border-[#CFE4E4] bg-white pl-10 pr-3 py-3 text-base font-bold text-[#263F40] focus:border-[#286B6B] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-bold text-[#263F40] mb-1">
                        聯絡電話 <span className="text-[#E65B50]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4.5 w-4.5 text-[#4F9D9D]" />
                        <input
                          type="tel"
                          required
                          placeholder="例如：0912-345678"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-xl border border-[#CFE4E4] bg-white pl-10 pr-3 py-3 text-base font-bold text-[#263F40] focus:border-[#286B6B] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Age Range */}
                  <div>
                    <label className="block text-sm font-bold text-[#263F40] mb-1">
                      年齡區間
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["50-59", "60-69", "70+"].map((age) => (
                        <button
                          key={age}
                          type="button"
                          onClick={() => setAgeRange(age)}
                          className={`py-2 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                            ageRange === age
                              ? "bg-[#286B6B] border-[#286B6B] text-white shadow-xs"
                              : "bg-white border-[#CFE4E4] text-[#263F40] hover:bg-[#F7F8F5]"
                          }`}
                        >
                          {age === "70+" ? "70 歲以上" : `${age} 歲`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interest Checklist */}
                  <div>
                    <label className="block text-sm font-bold text-[#263F40] mb-1">
                      感興趣的幸福板塊 (可多選)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {interestOptions.map((opt) => {
                        const isSel = interests.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleInterestToggle(opt.id)}
                            className={`flex items-center p-3 gap-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                              isSel
                                ? "bg-[#F5C400]/25 border-[#F47721] text-[#263F40]"
                                : "bg-white border-[#CFE4E4] text-[#263F40] hover:bg-[#F7F8F5]"
                            }`}
                          >
                            <span
                              className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 text-[9px] ${
                                isSel
                                  ? "bg-[#F47721] border-[#F47721] text-white"
                                  : "border-[#4F9D9D]"
                              }`}
                            >
                              {isSel ? "✓" : ""}
                            </span>
                            <span className="whitespace-nowrap shrink-0">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-2 rounded-xl bg-[#286B6B] hover:bg-[#1E5555] text-white py-4 text-lg font-black shadow-xs transition-colors cursor-pointer"
                    >
                      <UserCheck className="h-5 w-5" />
                      <span>加入我們</span>
                    </button>
                  </div>
                </form>

                <p className="text-[10px] text-[#3D5859] font-semibold text-center mt-4">
                  🔒 所有送出資訊均經加密處理，僅供樂活秘書核對入會資格與聯絡，絕不對外洩漏。
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
