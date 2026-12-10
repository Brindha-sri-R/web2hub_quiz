import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { apiRequest, getToken, setToken } from "./lib/api";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LandingPage from "./pages/LandingPage";
import CompetitionDetailsPage from "./pages/CompetitionDetailsPage";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import QuizInterfacePage from "./pages/QuizInterfacePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

const VALID_ROUTES = new Set([
  "landing",
  "competition",
  "register",
  "login",
  "dashboard",
  "quiz",
  "leaderboard",
  "admin",
]);

function getRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  return VALID_ROUTES.has(raw) ? raw : "landing";
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash);
  const [user, setUser] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [config, setConfig] = useState(null);
  const [registrationStats, setRegistrationStats] = useState(null);
  const [activeRound, setActiveRound] = useState(1);

  const refreshSession = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setAttempts([]);
      return;
    }
    try {
      const data = await apiRequest("/auth/me");
      setUser(data.user || null);
      setAttempts(data.attempts || []);
      if (data.config) setConfig(data.config);
    } catch {
      setToken("");
      setUser(null);
      setAttempts([]);
    }
  }, []);

  useEffect(() => {
    refreshSession();
    apiRequest("/quiz/config")
      .then((d) => {
        if (d.config) setConfig(d.config);
        if (d.registrationStats) setRegistrationStats(d.registrationStats);
      })
      .catch(() => {});
  }, [refreshSession]);

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (nextRoute, options = {}) => {
    if (options.round) setActiveRound(options.round);
    const target = VALID_ROUTES.has(nextRoute) ? nextRoute : "landing";
    window.location.hash = target === "landing" ? "" : `/${target}`;
    setRoute(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAuthSuccess = ({ token, user: authUser }) => {
    setToken(token);
    setUser(authUser);
    refreshSession();
    navigate(authUser?.role === "admin" ? "admin" : "dashboard");
  };

  const handleLogout = () => {
    setToken("");
    setUser(null);
    setAttempts([]);
    navigate("landing");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentRoute={route}
        user={user}
        onNavigate={navigate}
        onLogout={handleLogout}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {route === "landing" && (
              <LandingPage
                onNavigate={navigate}
                registrationStats={registrationStats}
              />
            )}
            {route === "competition" && (
              <CompetitionDetailsPage onNavigate={navigate} />
            )}
            {route === "register" && (
              <RegistrationPage
                onNavigate={navigate}
                onAuthSuccess={handleAuthSuccess}
                registrationStats={registrationStats}
              />
            )}
            {route === "login" && (
              <LoginPage
                onNavigate={navigate}
                onAuthSuccess={handleAuthSuccess}
              />
            )}
            {route === "dashboard" && (
              <StudentDashboardPage
                user={user}
                attempts={attempts}
                config={config}
                onNavigate={navigate}
              />
            )}
            {route === "quiz" && (
              <QuizInterfacePage
                user={user}
                round={activeRound}
                onNavigate={navigate}
                onSubmitted={refreshSession}
              />
            )}
            {route === "leaderboard" && <LeaderboardPage />}
            {route === "admin" && <AdminDashboardPage user={user} onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {route !== "quiz" && <Footer onNavigate={navigate} />}
    </div>
  );
}
