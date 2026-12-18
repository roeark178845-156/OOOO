/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Calendar, MapPin, Ticket, X, CheckCircle, ArrowLeft } from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTopButton from "./components/BackToTopButton";
import FinalCTA from "./components/FinalCTA";
import PageHead from "./components/PageHead";
import IntroAnimation, {
  IntroErrorBoundary,
  isReducedMotionPreferred,
} from "./components/IntroAnimation";
import { SITE_BASE_URL, SITE_BRAND_NAME } from "./seoConfig";

import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import TravelPage from "./pages/TravelPage";
import TravelDetailPage from "./pages/TravelDetailPage";
import AboutPage from "./pages/AboutPage";
import CharityPage from "./pages/CharityPage";
import AntiFraudPage from "./pages/AntiFraudPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import SeniorKnowledgePage from "./pages/SeniorKnowledgePage";
import SeniorKnowledgeArticlePage from "./pages/SeniorKnowledgeArticlePage";
import NewsDetailPage from "./pages/NewsDetailPage";

import { EventItem } from "./types";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <>
      <PageHead
        title={`找不到頁面｜${SITE_BRAND_NAME}`}
        description="您造訪的網址不存在，歡迎返回玩美人生團隊首頁瀏覽各項服務。"
        canonical={`${SITE_BASE_URL}/`}
      />
      <section className="py-24 bg-[#FFF9ED]">
        <div className="mx-auto max-w-xl px-5 text-center space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#286B6B] font-wenkai">
            找不到此頁面
          </h1>
          <p className="text-base text-[#3D5859] font-noto">
            您輸入的網址可能已更動或不存在，請點選下方按鈕返回首頁。
          </p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 rounded-2xl bg-[#286B6B] hover:bg-[#1E5555] text-white px-6 py-3 text-base font-bold transition-colors"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>回到首頁</span>
          </Link>
        </div>
      </section>
    </>
  );
}

function AppShell() {
  const [registeredEvents, setRegisteredEvents] = useState<EventItem[]>([]);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const handleRegisterEvent = (event: EventItem) => {
    const isAlreadyReg = registeredEvents.some((e) => e.id === event.id);
    if (isAlreadyReg) {
      setRegisteredEvents((prev) => prev.filter((e) => e.id !== event.id));
    } else {
      setRegisteredEvents((prev) => [...prev, event]);
      setIsScheduleOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] font-sans antialiased text-[#263F40]">
      <ScrollToTop />

      {/* Shared Navigation Header across all pages */}
      <Header />

      {/* Main Page Router Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route
            path="/travel"
            element={
              <TravelPage
                onRegisterEvent={handleRegisterEvent}
                registeredEventIds={registeredEvents.map((e) => e.id)}
                onOpenJoinModal={() => setIsJoinModalOpen(true)}
              />
            }
          />
          <Route
            path="/travel/:tripId"
            element={
              <TravelDetailPage
                onRegisterEvent={handleRegisterEvent}
                registeredEventIds={registeredEvents.map((e) => e.id)}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/charity"
            element={
              <CharityPage
                onRegisterEvent={handleRegisterEvent}
                registeredEventIds={registeredEvents.map((e) => e.id)}
              />
            }
          />
          <Route path="/anti-fraud" element={<AntiFraudPage />} />
          <Route path="/senior-knowledge" element={<SeniorKnowledgePage />} />
          <Route
            path="/senior-knowledge/morning-routine"
            element={<SeniorKnowledgeArticlePage slug="morning-routine" />}
          />
          <Route
            path="/senior-knowledge/healthy-breakfast"
            element={<SeniorKnowledgeArticlePage slug="healthy-breakfast" />}
          />
          <Route
            path="/senior-knowledge/healthy-cooking"
            element={<SeniorKnowledgeArticlePage slug="healthy-cooking" />}
          />
          <Route
            path="/senior-knowledge/health-checkup"
            element={<SeniorKnowledgeArticlePage slug="health-checkup" />}
          />
          <Route
            path="/senior-knowledge/senior-card"
            element={<SeniorKnowledgeArticlePage slug="senior-card" />}
          />
          <Route
            path="/senior-knowledge/transport-discounts"
            element={<SeniorKnowledgeArticlePage slug="transport-discounts" />}
          />
          <Route
            path="/senior-knowledge/respiratory-health"
            element={<SeniorKnowledgeArticlePage slug="respiratory-health" />}
          />
          <Route
            path="/senior-knowledge/six-capacities"
            element={<SeniorKnowledgeArticlePage slug="six-capacities" />}
          />
          <Route
            path="/senior-knowledge/bone-health"
            element={<SeniorKnowledgeArticlePage slug="bone-health" />}
          />
          <Route
            path="/news/course-discount"
            element={<NewsDetailPage slug="course-discount" />}
          />
          <Route
            path="/news/founder-visits"
            element={<NewsDetailPage slug="founder-visits" />}
          />
          <Route
            path="/news/2027-charity-new-year-meals"
            element={<NewsDetailPage slug="2027-charity-new-year-meals" />}
          />
          <Route
            path="/news/international-volunteer-year-2026"
            element={<NewsDetailPage slug="international-volunteer-year-2026" />}
          />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Shared Footer across all pages */}
      <Footer />

      {/* Shared Fixed Back-to-Top Button across all pages */}
      <BackToTopButton />

      {/* Interactive Schedule Tray */}
      {registeredEvents.length > 0 && (
        <div className="fixed bottom-6 left-6 z-40">
          {!isScheduleOpen ? (
            <button
              type="button"
              onClick={() => setIsScheduleOpen(true)}
              className="flex items-center space-x-2 rounded-full bg-[#F47721] hover:bg-[#D45F10] text-white px-5 py-3.5 shadow-lg border-2 border-white transition-all hover:scale-105 cursor-pointer"
            >
              <Ticket className="h-5 w-5" />
              <span className="text-base font-black">
                我的行程表 ({registeredEvents.length})
              </span>
            </button>
          ) : (
            <div className="w-[90vw] sm:w-[350px] bg-white border border-[#4F9D9D]/40 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#F7F8F5] pb-2">
                <h4 className="text-lg font-black text-[#286B6B] flex items-center space-x-1.5">
                  <Calendar className="h-5 w-5 text-[#F47721]" />
                  <span>我的樂活日程</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setIsScheduleOpen(false)}
                  aria-label="收合行程表"
                  className="text-[#3D5859] hover:text-[#263F40] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                {registeredEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-3.5 rounded-xl bg-[#FFF9ED] border border-[#F5DFC6] space-y-1 relative group"
                  >
                    <button
                      type="button"
                      onClick={() => handleRegisterEvent(evt)}
                      className="absolute top-2 right-2 text-xs font-semibold text-[#C94137] hover:text-[#286B6B] cursor-pointer"
                    >
                      取消預約
                    </button>
                    <p className="text-sm font-black text-[#263F40] pr-16">{evt.title}</p>
                    <div className="flex items-center space-x-1.5 text-xs text-[#3D5859] font-bold">
                      <Calendar className="h-3.5 w-3.5 text-[#4F9D9D]" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-[#3D5859] font-semibold">
                      <MapPin className="h-3.5 w-3.5 text-[#F47721]" />
                      <span className="truncate max-w-[180px]">{evt.location}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#F7F8F5] flex flex-col items-center space-y-2">
                <div className="flex items-center space-x-1 text-[11px] font-bold text-[#4E8A28]">
                  <CheckCircle className="h-3.5 w-3.5 text-[#70B642]" />
                  <span>預約成功！報名資訊已幫您妥善暫存。</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsScheduleOpen(false);
                    setIsJoinModalOpen(true);
                  }}
                  className="w-full rounded-xl bg-[#286B6B] hover:bg-[#1E5555] text-white py-2.5 text-sm font-bold text-center transition-colors shadow-xs cursor-pointer"
                >
                  確認填寫會員資料，完成保留 ➔
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Global Join Membership Modal */}
      {isJoinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setIsJoinModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsJoinModalOpen(false)}
              aria-label="關閉加入視窗"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/10 hover:bg-black/20 text-gray-600 hover:text-gray-900 shadow cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="max-h-[85vh] overflow-y-auto">
              <FinalCTA isModalMode={true} onCloseModal={() => setIsJoinModalOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !isReducedMotionPreferred());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && (
        <IntroErrorBoundary onErrorFallback={handleIntroComplete}>
          <IntroAnimation onComplete={handleIntroComplete} />
        </IntroErrorBoundary>
      )}
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </>
  );
}
