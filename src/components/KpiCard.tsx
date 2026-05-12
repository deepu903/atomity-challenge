import { motion } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface KpiCardProps {
  label: string;
  value: number;
  format?: "currency" | "percent" | "plain";
  accent?: string;
  index: number;
  isVisible: boolean;
  sublabel?: string;
}

export function KpiCard({
  label,
  value,
  format = "currency",
  accent,
  index,
  isVisible,
  sublabel,
}: KpiCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 32 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={reduced ? {} : { y: -3, transition: { duration: 0.2 }, boxShadow: "0 12px 32px rgba(0,0,0,0.15)" }}
      style={{
        background: "#FFFFFF",
        color: "#112E20",
        border: "none",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
        borderRadius: "24px",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
        containerType: "inline-size",
      }}
    >
      {/* glow accent top-left */}
      {accent && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: accent,
          }}
        />
      )}

      <div
        style={{
          fontSize: 12,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#5D7D6A",
          fontFamily: "var(--font-mono)",
          marginBottom: 12,
          fontWeight: 600,
        }}
      >
        {label}
      </div>

      <AnimatedNumber
        value={value}
        format={format}
        start={isVisible}
        duration={1600}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.5rem, 4cqi, 2.2rem)",
          fontWeight: 700,
          color: accent ?? "#112E20",
          display: "block",
          lineHeight: 1.1,
        }}
      />

      {sublabel && (
        <div style={{ fontSize: 12, color: "#5D7D6A", marginTop: 8, fontFamily: "var(--font-mono)" }}>
          {sublabel}
        </div>
      )}
    </motion.div>
  );
}
