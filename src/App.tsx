import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from "@/store/useAppStore";
import { useLangStore } from "@/store/useLangStore";
import BottomNav from "@/components/BottomNav";
import ActiveVisitBar from "@/components/ActiveVisitBar";
import ParkVisitTracker from "@/components/ParkVisitTracker";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import ParkDetail from "@/pages/ParkDetail";
import PlantClue from "@/pages/PlantClue";
import PhotoVerify from "@/pages/PhotoVerify";
import DiscoverySuccess from "@/pages/DiscoverySuccess";
import Garden from "@/pages/Garden";
import Collection from "@/pages/Collection";
import Journal from "@/pages/Journal";
import AnnualReview from "@/pages/AnnualReview";
import VisitSummary from "@/pages/VisitSummary";
import Profile from "@/pages/Profile";

export default function App() {
  const initStore = useAppStore((s) => s.initStore);

  useEffect(() => {
    initStore();
  }, [initStore]);

  // Page title follows the current language
  const lang = useLangStore((s) => s.lang);
  useEffect(() => {
    document.title =
      lang === "en"
        ? "Park Buddies — Park Plant Exploration"
        : "Park Buddies — 公园植物探索";
  }, [lang]);

  // Global language shortcut: press L to toggle 中文/English.
  // Guarded so typing L in inputs/textarea (e.g. AI chat) does not trigger it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.toLowerCase() === "l") {
        e.preventDefault();
        useLangStore.getState().toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Router basename={import.meta.env.PROD ? "/PArkBuddies" : "/"}>
      <div className="app-container pb-28">
        <ParkVisitTracker />
        <ActiveVisitBar />
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/park/:parkId" element={<ParkDetail />} />
          <Route path="/park/:parkId/clue/:plantId" element={<PlantClue />} />
          <Route path="/park/:parkId/verify/:plantId" element={<PhotoVerify />} />
          <Route path="/park/:parkId/discovered/:plantId" element={<DiscoverySuccess />} />
          <Route path="/garden" element={<Garden />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/annual-review" element={<AnnualReview />} />
          <Route path="/visit-summary/:sessionId" element={<VisitSummary />} />
          <Route path="/records" element={<Navigate to="/journal" replace />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}
