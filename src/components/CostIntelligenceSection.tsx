import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCloudReport } from "../hooks/useCloudReport";
import { ClusterRow } from "./ClusterRow";
import { KpiCard } from "./KpiCard";
import { SavingsBanner } from "./SavingsBanner";
import { RowSkeleton } from "./Skeleton";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function CostIntelligenceSection() {
  const { data, isLoading, isError, error } = useCloudReport();
  const reduced = useReducedMotion();

  const headerRef  = useRef<HTMLDivElement>(null);
  const kpiRef     = useRef<HTMLDivElement>(null);
  const tableRef   = useRef<HTMLDivElement>(null);
  const bannerRef  = useRef<HTMLDivElement>(null);

  const headerVisible  = useInView(headerRef,  { once: true, margin: "-60px" });
  const kpiVisible     = useInView(kpiRef,     { once: true, margin: "-60px" });
  const tableVisible   = useInView(tableRef,   { once: true, margin: "-60px" });
  const bannerVisible  = useInView(bannerRef,  { once: true, margin: "-60px" });

  return (
    <section
      aria-labelledby="cost-intelligence-heading"
      style={{
        paddingInline: "clamp(1rem, 5vw, 4rem)",
        paddingBlock: "clamp(3rem, 8vw, 7rem)",
        maxWidth: 1100,
        marginInline: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(1.5rem, 4vw, 3rem)",
      }}
    >
      {/* ── HEADER ── */}
      <div ref={headerRef}>
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--color-accent-primary)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 28,
                height: 1,
                background: "var(--color-accent-primary)",
              }}
            />
            Unified Cost Intelligence
          </span>

          <h2
            id="cost-intelligence-heading"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--color-text-primary)",
            }}
          >
            In-cluster costs meet
            <br />
            cloud billing — unified.
          </h2>

          <p
            style={{
              fontSize: "clamp(0.8rem, 1.5vw, 0.95rem)",
              color: "var(--color-text-secondary)",
              maxWidth: 520,
              fontFamily: "var(--font-mono)",
              lineHeight: 1.7,
            }}
          >
            Merge Kubernetes compute + memory costs with external cloud service spend.
            Surface optimization opportunities across every cluster, automatically.
          </p>
        </motion.div>
      </div>

      {/* ── KPI CARDS ── */}
      <div ref={kpiRef}>
        {isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border-subtle)", borderRadius: "var(--radius-xl)", padding: "20px 22px", height: 90 }}>
                <div style={{ height: 10, width: "60%", background: "var(--color-border-subtle)", borderRadius: 4, marginBottom: 12 }} />
                <div style={{ height: 24, width: "80%", background: "var(--color-border-subtle)", borderRadius: 4 }} />
              </div>
            ))}
          </div>
        ) : data ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 14,
            }}
          >
            <KpiCard
              label="Total Spend"
              value={data.kpi.totalSpend}
              format="currency"
              accent="var(--color-accent-primary)"
              index={0}
              isVisible={kpiVisible}
              sublabel="across all clusters"
            />
            <KpiCard
              label="Total Savings"
              value={data.kpi.totalSavings}
              format="currency"
              accent="var(--color-accent-savings)"
              index={1}
              isVisible={kpiVisible}
              sublabel="identified by Atomity"
            />
            <KpiCard
              label="Avg Reduction"
              value={data.kpi.avgSavingsPct}
              format="percent"
              accent="var(--color-accent-secondary)"
              index={2}
              isVisible={kpiVisible}
              sublabel="per cluster"
            />
            <KpiCard
              label="Clusters"
              value={data.kpi.clusterCount}
              format="plain"
              index={3}
              isVisible={kpiVisible}
              sublabel={`${data.kpi.optimizedCount} optimized`}
            />
          </div>
        ) : null}
      </div>

      {/* ── MERGE LABEL ── */}
      {data && (
        <motion.div
          initial={reduced ? {} : { opacity: 0 }}
          animate={tableVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--color-border-subtle))" }} />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-text-muted)",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "var(--color-accent-primary)", opacity: 0.7 }}>◈</span>
            In-cluster + Cloud Billing
            <span style={{ color: "var(--color-accent-secondary)", opacity: 0.7 }}>◈</span>
          </span>
          <div style={{ height: 1, background: "linear-gradient(90deg, var(--color-border-subtle), transparent)" }} />
        </motion.div>
      )}

      {/* ── CLUSTER TABLE ── */}
      <div ref={tableRef}>
        {isLoading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[...Array(5)].map((_, i) => <RowSkeleton key={i} />)}
          </div>
        )}

        {isError && (
          <div
            role="alert"
            style={{
              padding: "24px",
              borderRadius: "var(--radius-lg)",
              background: "rgba(248,113,113,0.06)",
              border: "1px solid rgba(248,113,113,0.2)",
              color: "var(--color-accent-danger)",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              textAlign: "center",
            }}
          >
            ⚠ Failed to load cluster data.{" "}
            {error instanceof Error ? error.message : "Please try again."}
          </div>
        )}

        {data && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: 10 }}
            role="list"
            aria-label="Cluster cost reports"
          >
            {data.reports.map((report, i) => (
              <div key={report.cluster.id} role="listitem">
                <ClusterRow
                  report={report}
                  index={i}
                  isVisible={tableVisible}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── SAVINGS BANNER ── */}
      {data && (
        <div ref={bannerRef}>
          <SavingsBanner
            totalSavings={data.kpi.totalSavings}
            avgPct={data.kpi.avgSavingsPct}
            isVisible={bannerVisible}
          />
        </div>
      )}
    </section>
  );
}
