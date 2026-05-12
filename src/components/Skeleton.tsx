import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
}

export function Skeleton({ width = "100%", height = 16, borderRadius = "var(--radius-sm)" }: SkeletonProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      style={{
        width,
        height,
        borderRadius,
        background: "var(--color-border-subtle)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {!reduced && (
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
          }}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        />
      )}
    </motion.div>
  );
}

export function RowSkeleton() {
  return (
    <div
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <Skeleton width={9} height={9} borderRadius="50%" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        <Skeleton width="45%" height={13} />
        <Skeleton width="30%" height={10} />
      </div>
      <Skeleton width={60} height={18} />
      <Skeleton width={70} height={18} />
    </div>
  );
}
