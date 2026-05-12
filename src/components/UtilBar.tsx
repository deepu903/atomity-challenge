import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface UtilBarProps {
  value: number; // 0-100
  label: string;
  animate?: boolean;
}

function colorFromValue(v: number): string {
  if (v > 80) return "var(--color-accent-danger)";
  if (v > 60) return "var(--color-accent-warning)";
  return "var(--color-accent-success)";
}

export function UtilBar({ value, label, animate = false }: UtilBarProps) {
  const reduced = useReducedMotion();
  const color = colorFromValue(value);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: "var(--color-text-secondary)", fontFamily: "var(--font-body)", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          {label}
        </span>
        <span style={{ fontSize: 13, color, fontFamily: "var(--font-mono)", fontWeight: 600 }}>
          {value}%
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 8,
          borderRadius: "var(--radius-full)",
          background: "var(--color-bg-card-hover)",
          border: "1px solid var(--color-border-subtle)",
          overflow: "hidden",
          position: "relative"
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            borderRadius: "var(--radius-full)",
            background: color,
          }}
          initial={{ width: 0 }}
          animate={animate && !reduced ? { width: `${value}%` } : { width: reduced ? `${value}%` : 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        />
      </div>
    </div>
  );
}
