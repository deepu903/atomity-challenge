import type { CloudProvider, ClusterStatus } from "../types";

type BadgeVariant = CloudProvider | ClusterStatus | "savings" | "neutral";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  size?: "sm" | "md";
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; color: string; border: string }> = {
  aws:       { bg: "rgba(251,191,36,0.08)",  color: "var(--color-accent-warning)",  border: "rgba(251,191,36,0.2)"  },
  gcp:       { bg: "rgba(79,142,247,0.08)",  color: "var(--color-accent-primary)",  border: "rgba(79,142,247,0.2)"  },
  azure:     { bg: "rgba(124,92,246,0.08)",  color: "var(--color-accent-secondary)",border: "rgba(124,92,246,0.2)"  },
  healthy:   { bg: "rgba(52,211,153,0.08)",  color: "var(--color-accent-success)",  border: "rgba(52,211,153,0.2)"  },
  optimized: { bg: "rgba(16,185,129,0.08)",  color: "var(--color-accent-savings)",  border: "rgba(16,185,129,0.2)"  },
  warning:   { bg: "rgba(251,191,36,0.08)",  color: "var(--color-accent-warning)",  border: "rgba(251,191,36,0.2)"  },
  critical:  { bg: "rgba(248,113,113,0.08)", color: "var(--color-accent-danger)",   border: "rgba(248,113,113,0.2)" },
  savings:   { bg: "rgba(16,185,129,0.12)",  color: "var(--color-accent-savings)",  border: "rgba(16,185,129,0.25)" },
  neutral:   { bg: "rgba(255,255,255,0.05)", color: "var(--color-text-secondary)",  border: "rgba(255,255,255,0.1)" },
};

export function Badge({ variant, children, size = "md" }: BadgeProps) {
  const s = VARIANT_STYLES[variant] ?? VARIANT_STYLES.neutral;
  const pad = size === "sm" ? "2px 7px" : "3px 10px";
  const fs  = size === "sm" ? "10px" : "11px";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: pad,
        borderRadius: "var(--radius-full)",
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        fontFamily: "var(--font-mono)",
        fontSize: fs,
        fontWeight: 500,
        letterSpacing: "0.05em",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
