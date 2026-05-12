import { motion } from "framer-motion";
import type { ClusterStatus } from "../types";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface StatusDotProps {
  status: ClusterStatus;
  size?: "sm" | "md";
}

const STATUS_CONFIG: Record<ClusterStatus, { color: string; label: string }> = {
  healthy:   { color: "var(--color-accent-success)",  label: "Healthy"   },
  optimized: { color: "var(--color-accent-savings)",  label: "Optimized" },
  warning:   { color: "var(--color-accent-warning)",  label: "Warning"   },
  critical:  { color: "var(--color-accent-danger)",   label: "Critical"  },
};

export function StatusDot({ status, size = "md" }: StatusDotProps) {
  const reduced = useReducedMotion();
  const cfg = STATUS_CONFIG[status];
  const px = size === "sm" ? 7 : 9;

  return (
    <span
      role="img"
      aria-label={cfg.label}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: px,
        height: px,
        flexShrink: 0,
      }}
    >
      {/* pulse ring */}
      {!reduced && (status === "healthy" || status === "optimized") && (
        <motion.span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: cfg.color,
            opacity: 0,
          }}
          animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <span
        style={{
          width: px,
          height: px,
          borderRadius: "50%",
          background: cfg.color,
          display: "block",
          position: "relative",
          boxShadow: `0 0 6px ${cfg.color}88`,
        }}
      />
    </span>
  );
}
