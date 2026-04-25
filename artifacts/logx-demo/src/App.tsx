import { useEffect, useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LogXLogo from "@/components/LogXLogo";

import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import TagPage from "@/pages/TagPage";
import JournalPage from "@/pages/JournalPage";
import JourneyPage from "@/pages/JourneyPage";
import InsightsPage from "@/pages/InsightsPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/tag" component={TagPage} />
      <Route path="/journal" component={JournalPage} />
      <Route path="/journey" component={JourneyPage} />
      <Route path="/insights" component={InsightsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function LoadingSplash() {
  return (
    <motion.div
      key="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
    >
      {/* ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,255,174,0.08), transparent 60%)",
        }}
      />

      <div className="relative flex items-center gap-4">
        {/* Logo: starts centered, shifts left after the wordmark appears */}
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.6, delay: 1.6, ease: "easeOut" }}
        >
          <LogXLogo size={110} />
        </motion.div>

        {/* Wordmark: hidden width at start, then expands and fades in */}
        <motion.div
          initial={{ opacity: 0, x: -20, width: 0 }}
          animate={{ opacity: 1, x: 0, width: "auto" }}
          transition={{
            opacity: { duration: 0.6, delay: 1.8 },
            x: { duration: 0.6, delay: 1.8, ease: "easeOut" },
            width: { duration: 0.5, delay: 1.7, ease: "easeOut" },
          }}
          className="overflow-hidden whitespace-nowrap"
        >
          <div
            className="text-5xl font-sans font-bold tracking-tight text-white"
            style={{ filter: "drop-shadow(0 0 12px rgba(0,255,174,0.4))" }}
          >
            Log<span style={{ color: "#00ffae" }}>X</span>
          </div>
        </motion.div>
      </div>

      {/* tagline */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 0.55, y: 0 }}
        transition={{ duration: 0.6, delay: 2.4 }}
        className="absolute bottom-[28%] left-1/2 -translate-x-1/2 text-[11px] font-sans uppercase tracking-[0.4em] text-[#00ffae]"
      >
        Trade · Analyze · Edge
      </motion.div>

      {/* pulsing dots */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#00ffae]"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AnimatePresence>
            {loading && <LoadingSplash />}
          </AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: loading ? 0 : 1 }}
            transition={{ duration: 0.6, delay: loading ? 0 : 0.1 }}
          >
            <Router />
          </motion.div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
