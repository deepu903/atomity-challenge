import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { CostIntelligenceSection } from "./components/CostIntelligenceSection";
import { ThemeToggle } from "./components/ThemeToggle";
import { useReducedMotion } from "./hooks/useReducedMotion";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000, retry: 2 } },
});

function AppInner() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const reduced = useReducedMotion();

  return (
    <div data-theme={theme} style={{ minHeight: "100vh", background: "var(--color-bg-primary)", transition: "background 0.3s", position: "relative" }}>
      {/* Navbar */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", paddingInline: "clamp(1rem, 5vw, 4rem)", paddingBlock: "14px", background: "var(--color-bg-primary)", borderBottom: "1px solid var(--color-border-subtle)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, letterSpacing: "-0.03em", color: "var(--color-text-primary)", display: "flex", alignItems: "center", gap: 8 }}>
          atomity
        </div>
        <nav>
          <ThemeToggle theme={theme} onToggle={() => setTheme(t => t === "dark" ? "light" : "dark")} />
        </nav>
      </header>

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 1, paddingInline: "clamp(1rem, 5vw, 4rem)", paddingTop: "clamp(4rem, 10vw, 8rem)", paddingBottom: "clamp(1rem, 3vw, 2rem)", maxWidth: 1100, marginInline: "auto", textAlign: "center" }}>
        <motion.div initial={reduced ? {} : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: "var(--radius-full)", background: "var(--color-bg-secondary)", border: "1px solid var(--color-border-subtle)", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.1em", color: "var(--color-text-primary)", textTransform: "uppercase" as const, marginBottom: 24 }}>
            Cloud Cost Intelligence
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.04em", color: "var(--color-text-primary)", marginBottom: 20 }}>
            Stop guessing.<br />
            Start optimizing.
          </h1>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(0.78rem, 1.6vw, 0.95rem)", color: "var(--color-text-secondary)", maxWidth: 480, marginInline: "auto", lineHeight: 1.7 }}>
            Scroll to explore unified Kubernetes + cloud billing intelligence — live across all your clusters.
          </p>
          <motion.div animate={reduced ? {} : { y: [0, 7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} style={{ marginTop: 48, color: "var(--color-text-muted)", fontSize: 18 }} aria-hidden>↓</motion.div>
        </motion.div>
      </div>

      {/* Main feature section */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <CostIntelligenceSection />
      </div>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--color-border-subtle)", paddingInline: "clamp(1rem, 5vw, 4rem)", paddingBlock: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 8 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-muted)" }}>atomity © 2025 — cost intelligence</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-muted)" }}>
          data via <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent-primary)", textDecoration: "none" }}>dummyjson.com</a>
        </span>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
