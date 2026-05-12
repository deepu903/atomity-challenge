import { motion } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface SavingsBannerProps {
  totalSavings: number;
  avgPct: number;
  isVisible: boolean;
}

export function SavingsBanner({ totalSavings, avgPct, isVisible }: SavingsBannerProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, scale: 0.96 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "relative",
        borderRadius: "var(--radius-xl)",
        padding: "28px 32px",
        overflow: "hidden",
        background: "linear-gradient(135deg, color-mix(in srgb, var(--color-accent-savings) 12%, var(--color-bg-card)), var(--color-bg-card))",
        border: "1px solid color-mix(in srgb, var(--color-accent-savings) 30%, transparent)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        flexWrap: "wrap",
      }}
    >
      {/* animated shimmer */}
      {!reduced && (
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(105deg, transparent 40%, rgba(52,211,153,0.04) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
        />
      )}

      <div>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-accent-savings)",
            fontFamily: "var(--font-mono)",
            marginBottom: 6,
            opacity: 0.8,
          }}
        >
          ✦ Total Identified Savings
        </div>
        <AnimatedNumber
          value={totalSavings}
          format="currency"
          start={isVisible}
          duration={2000}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: 800,
            color: "var(--color-accent-savings)",
            letterSpacing: "-0.02em",
            display: "block",
          }}
        />
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4, fontFamily: "var(--font-mono)" }}>
          avg{" "}
          <span style={{ color: "var(--color-accent-savings)", fontWeight: 500 }}>
            {avgPct}% reduction
          </span>{" "}
          across all clusters
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
        }}
      >
        {[
          { label: "Compute savings", pct: Math.round(avgPct * 0.9) },
          { label: "Storage savings",  pct: Math.round(avgPct * 1.1) },
          { label: "Network savings",  pct: Math.round(avgPct * 0.7) },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={reduced ? {} : { opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <span style={{ fontSize: 11, color: "var(--color-text-muted)", fontFamily: "var(--font-mono)" }}>
              {item.label}
            </span>
            <div
              style={{
                width: 80,
                height: 4,
                borderRadius: "var(--radius-full)",
                background: "var(--color-border-subtle)",
                overflow: "hidden",
              }}
            >
              <motion.div
                style={{
                  height: "100%",
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-accent-savings)",
                }}
                initial={{ width: 0 }}
                animate={isVisible ? { width: `${item.pct}%` } : {}}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.7, ease: "easeOut" }}
              />
            </div>
            <span style={{ fontSize: 11, color: "var(--color-accent-savings)", fontFamily: "var(--font-mono)", minWidth: 28, textAlign: "right" }}>
              {item.pct}%
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
