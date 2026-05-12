import { useCountUp } from "../hooks/useCountUp";

interface AnimatedNumberProps {
  value: number;
  format?: "currency" | "percent" | "plain";
  duration?: number;
  start: boolean;
  style?: React.CSSProperties;
}

function fmt(value: number, format: "currency" | "percent" | "plain"): string {
  if (format === "currency") {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000)     return `$${(value / 1_000).toFixed(1)}k`;
    return `$${value.toLocaleString()}`;
  }
  if (format === "percent") return `${value}%`;
  return value.toLocaleString();
}

export function AnimatedNumber({
  value,
  format = "currency",
  duration = 1400,
  start,
  style,
}: AnimatedNumberProps) {
  const current = useCountUp(value, duration, start);
  return <span style={style}>{fmt(current, format)}</span>;
}
