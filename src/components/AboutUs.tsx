import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export default function AboutUs() {
  const [isChenExpanded, setIsChenExpanded] = useState(false);
  const [chenSlideIndex, setChenSlideIndex] = useState(0);
  const [isChenHovered, setIsChenHovered] = useState(false);

  const chenImages = [
    "/images/chen-01.jpg",
    "/images/chen-02.jpg"
  ];

  useEffect(() => {
    if (isChenHovered) return;
    const timer = setInterval(() => {
      setChenSlideIndex((prev) => (prev + 1) % chenImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isChenHovered, chenImages.length]);

  return (
    <section id="about" className="py-14 md:py-20 bg-[#FFF9ED]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* New Brand Intro Block */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-[#286B6B] tracking-tight font-wenkai">
              關於玩美人生團隊
            </h2>

            <p className="text-xl sm:text-2xl font-bold text-[#F47721] tracking-wide font-wenkai">
              讓愛發生，讓美好延伸
            </p>

            <div className="mx-auto pt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-[#4F9D9D]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F47721]" />
              <span className="h-1.5 w-5 rounded-full bg-[#F5C400]" />
              <span className="h-1.5 w-8 rounded-full bg-[#70B642]" />
            </div>
          </div>

          <div className="mt-8 sm:mt-10 space-y-5 text-left text-[17px] sm:text-[18.5px] text-[#263F40] leading-[1.9] font-noto">
            <p>
              我們相信：退休不是人生的句點，而是另一段精彩旅程的開始。
            </p>
            <p>
              「玩美人生」致力於推廣樂齡生活，透過多元課程、休閒活動與交流體驗，讓每一位長者在退休後依然能持續學習、拓展生活圈，活出健康、充實且有價值的每一天。
            </p>
            <p>
              除了豐富退休生活，我們更希望將愛與關懷延伸到社會各個角落。透過公益活動、物資募集、弱勢家庭關懷、偏鄉孩童扶助及長者探訪等實際行動，將每一份善意化為溫暖，讓需要幫助的人感受到支持與希望。
            </p>
            <p>
              人生最美好的價值，不只是讓自己過得精彩，更是有能力時願意付出，讓更多生命因為我們而變得更好。
            </p>
            <p>
              未來，玩美人生將持續以樂齡為起點，以公益為使命，串聯更多有愛的人，讓退休生活更有意義，讓善意持續傳遞，讓愛走得更遠。
            </p>
          </div>

          {/* Guiding sentence above team member cards */}
          <div className="mt-12 pt-10 border-t border-[#4F9D9D]/20 text-center">
            <p className="text-lg sm:text-xl font-bold text-[#286B6B] tracking-wide">
              用陪伴與專業，讓每一段樂齡生活更加精彩。
            </p>
          </div>

          {/* Team Member Cards Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-left items-stretch">
            {/* Card 1: 陳柏霖 */}
            <div className="relative rounded-[24px] bg-white border border-[#4F9D9D]/35 shadow-[0_8px_24px_-10px_rgba(38,63,64,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(38,63,64,0.14)] transition-all duration-300 overflow-hidden flex flex-col h-full">
              <div className="h-1.5 w-full bg-[#4F9D9D]" />
              {/* Photo Area 4:5 Aspect Ratio */}
              <div
                className="aspect-[4/5] w-full relative overflow-hidden bg-[#F7F8F5]"
                onMouseEnter={() => setIsChenHovered(true)}
                onMouseLeave={() => setIsChenHovered(false)}
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={chenImages[chenSlideIndex]}
                    src={chenImages[chenSlideIndex]}
                    alt={`玩美人生團隊創辦人陳柏霖 照片 ${chenSlideIndex + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

                {/* Dot Indicators */}
                <div className="absolute bottom-3 inset-x-0 flex justify-center items-center gap-2 z-20 pointer-events-auto">
                  {chenImages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setChenSlideIndex(idx)}
                      aria-label={`切換至第 ${idx + 1} 張照片`}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                        idx === chenSlideIndex
                          ? "bg-[#F47721] scale-110"
                          : "bg-[#4F9D9D]/55 hover:bg-[#286B6B]/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow text-left">
                <div className="mb-3">
                  <h3 className="text-[22px] sm:text-[26px] font-bold text-[#263F40] leading-snug font-wenkai">
                    陳柏霖
                  </h3>
                  <p className="text-[#D45F10] font-semibold text-base mt-1">
                    創辦人 / 樂齡生活推手
                  </p>
                </div>

                <p className="text-[#3D5859] leading-[1.8] text-base font-normal">
                  自 2024 年投入樂齡課程與旅遊活動推廣，秉持「學習沒有年齡限制，陪伴讓人生更加精彩」的理念，致力整合學習、健康、休閒、旅行與公益資源，陪伴每一位長者持續成長、拓展視野，享受充實而有意義的樂齡人生。
                </p>

                {/* Expand Toggle Button */}
                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsChenExpanded(!isChenExpanded)}
                    className="inline-flex items-center gap-1.5 text-[#286B6B] hover:text-[#F47721] font-bold text-base transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{isChenExpanded ? "收起完整介紹" : "閱讀完整介紹"}</span>
                    {isChenExpanded ? (
                      <ChevronUp className="w-5 h-5 text-[#F47721]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#286B6B]" />
                    )}
                  </button>
                </div>

                {/* Expandable Full Bio */}
                <AnimatePresence>
                  {isChenExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden mt-4 pt-4 border-t border-[#F7F8F5] text-[#3D5859] leading-[1.8] text-base space-y-4 text-left"
                    >
                      <p>
                        自 2024 年投入樂齡課程與旅遊活動推廣以來，陳柏霖始終秉持著「學習沒有年齡限制，陪伴讓人生更加精彩」的理念，致力於打造結合學習、健康、休閒與旅行的樂齡生活平台，希望陪伴每一位長者在人生不同階段持續成長、保持健康、拓展視野，享受充實且有意義的第二人生。
                      </p>
                      <p>
                        陳柏霖深信，退休不是人生的終點，而是另一段精彩旅程的開始。透過多元樂齡課程、健康促進、才藝學習、文化體驗，以及精心規劃的國內外旅遊活動，讓長者在學習中成長，在旅行中探索，在交流中建立友誼，不僅提升身心健康，也讓生活更加豐富精彩，留下珍貴的人生回憶。
                      </p>
                      <p>
                        多年來，陳柏霖始終以陪伴與關懷為核心，相信真正的樂齡教育，不只是知識的傳遞，更是幸福生活的實踐。無論是在課堂上共同學習，或是在旅途中攜手同行，都希望讓每一位長者感受到被尊重、被關心、被需要，在每一次課程中收穫成長，在每一趟旅行中收穫感動，在每一次相聚中收穫快樂。
                      </p>
                      <p>
                        未來，陳柏霖將持續整合樂齡教育、健康促進、休閒旅遊、文化體驗、公益關懷、世代共學及多元學習資源，打造更完善、更具溫度的樂齡平台，陪伴每一位長者走出家門、走向人群、走進世界，讓學習成為生活的一部分，讓旅行成為人生最美的風景，共同創造健康、快樂、幸福且充滿回憶的樂齡人生。
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Card 2: 孫潔馨 */}
            <div className="relative rounded-[24px] bg-white border border-[#F47721]/35 shadow-[0_8px_24px_-10px_rgba(38,63,64,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(38,63,64,0.14)] transition-all duration-300 overflow-hidden flex flex-col h-full">
              <div className="h-1.5 w-full bg-[#F47721]" />
              {/* Photo Area 4:5 Aspect Ratio */}
              <div className="aspect-[4/5] w-full relative overflow-hidden bg-[#F7F8F5]">
                <img
                  src="/images/sun.jpg"
                  alt="玩美人生團隊樂齡課程與旅遊企劃 孫潔馨"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow text-left">
                <div className="mb-3">
                  <h3 className="text-[22px] sm:text-[26px] font-bold text-[#263F40] leading-snug font-wenkai">
                    孫潔馨
                  </h3>
                  <p className="text-[#D45F10] font-semibold text-base mt-1">
                    樂齡課程與旅遊企劃
                  </p>
                </div>

                <div className="text-[#3D5859] leading-[1.8] text-base font-normal space-y-3">
                  <p>大家好，我是潔馨，很高興有機會陪伴大家一起學習、一起旅行！</p>
                  <p>我負責規劃樂齡課程與旅遊活動，希望讓每一位朋友都能在輕鬆愉快的氛圍中學習新知、探索美景、認識新朋友，讓生活更加精彩、有趣。</p>
                  <p>期待在樂活學堂與大家相見，一起把每一天都過得充實又快樂，創造屬於我們的美好回憶！🌸</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
