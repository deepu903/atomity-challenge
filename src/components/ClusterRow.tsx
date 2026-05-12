import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MergedClusterReport } from "../types";
import { StatusDot } from "./StatusDot";
import { Badge } from "./Badge";
import { UtilBar } from "./UtilBar";
import { AnimatedNumber } from "./AnimatedNumber";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface ClusterRowProps {
  report: MergedClusterReport;
  index: number;
  isVisible: boolean;
}

const PROVIDER_ICON: Record<string, string> = {
  aws:   "AWS",
  gcp:   "GCP",
  azure: "AZR",
};

export function ClusterRow({ report, index, isVisible }: ClusterRowProps) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const { cluster, cloudBilling, totalCost, totalSavings, savingsPct } = report;

  const rowVariants = {
    hidden:  { opacity: 0, x: -24 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  return (
    <motion.div
      variants={reduced ? {} : rowVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      style={{ containerType: "inline-size" }}
    >
      {/* ── Main Row ── */}
      <motion.button
        onClick={() => setExpanded((p) => !p)}
        whileHover={reduced ? {} : { y: -2, boxShadow: "0 12px 32px rgba(0,0,0,0.12)" }}
        whileTap={reduced ? {} : { scale: 0.995 }}
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "12px",
          padding: "20px 24px",
          background: "#FFFFFF",
          color: "#112E20",
          border: "none",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
          borderRadius: expanded ? "24px 24px 0 0" : "24px",
          cursor: "pointer",
          textAlign: "left",
          transition: "background 0.2s, border-radius 0.2s, box-shadow 0.2s",
          outline: "none",
        }}
        aria-expanded={expanded}
        aria-controls={`billing-${cluster.id}`}
      >
        {/* Left: cluster info */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
          <StatusDot status={cluster.status} />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#112E20",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {cluster.name}
              </span>
              <Badge variant={cluster.provider} size="sm">
                {PROVIDER_ICON[cluster.provider]}
              </Badge>
              <Badge variant={cluster.status} size="sm">
                {cluster.status}
              </Badge>
            </div>
            <div style={{ fontSize: 12, color: "#5D7D6A", marginTop: 4, fontFamily: "var(--font-mono)" }}>
              {cluster.region} · cpu {cluster.cpuUtilization}% · mem {cluster.memUtilization}%
            </div>
          </div>
        </div>

        {/* Right: costs + savings */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexShrink: 0 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#5D7D6A", fontFamily: "var(--font-mono)", fontWeight: 500 }}>total</div>
            <AnimatedNumber
              value={totalCost}
              format="currency"
              start={isVisible}
              duration={1200 + index * 80}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 16,
                fontWeight: 600,
                color: "#112E20",
              }}
            />
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#5D7D6A", fontFamily: "var(--font-mono)", fontWeight: 500 }}>savings</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <AnimatedNumber
                value={totalSavings}
                format="currency"
                start={isVisible}
                duration={1400 + index * 80}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "var(--color-accent-savings)",
                }}
              />
              <Badge variant="savings" size="sm">
                -{savingsPct}%
              </Badge>
            </div>
          </div>
          {/* Trend */}
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              fontWeight: 600,
              color: cluster.trend > 0 ? "var(--color-accent-danger)" : "var(--color-accent-success)",
              minWidth: 44,
              textAlign: "right",
            }}
          >
            {cluster.trend > 0 ? "▲" : "▼"} {Math.abs(cluster.trend)}%
          </div>
          {/* Expand chevron */}
          <motion.span
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: 14, color: "#5D7D6A", display: "inline-block", fontWeight: 600 }}
          >
            ›
          </motion.span>
        </div>
      </motion.button>

      {/* ── Expanded: cloud billing breakdown ── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`billing-${cluster.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                background: "#F5F7F2",
                borderTop: "1px solid rgba(17, 46, 32, 0.08)",
                borderRadius: "0 0 24px 24px",
                padding: "24px 28px 28px",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                color: "#112E20",
              }}
            >
              {/* utilization bars */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 32px", marginBottom: 24 }}>
                <UtilBar value={cluster.cpuUtilization} label="CPU util" animate={expanded} />
                <UtilBar value={cluster.memUtilization} label="Memory util" animate={expanded} />
              </div>

              {/* cloud billing items */}
              <div style={{ fontSize: 11, letterSpacing: "0.1em", color: "#5D7D6A", textTransform: "uppercase", marginBottom: 12, fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                Cloud Service Billing
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {cloudBilling.map((item, bi) => (
                  <motion.div
                    key={item.id}
                    initial={reduced ? {} : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: bi * 0.04, duration: 0.2 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto auto auto",
                      gap: 16,
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: bi < cloudBilling.length - 1 ? "1px solid rgba(17, 46, 32, 0.08)" : "none",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#2E523E", fontWeight: 500 }}>
                      {item.service}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#5D7D6A", textDecoration: "line-through" }}>
                      ${item.cost.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#112E20", fontWeight: 600 }}>
                      ${item.optimizedCost.toLocaleString()}
                    </span>
                    <Badge variant="savings" size="sm">-{item.savingsPct}%</Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
