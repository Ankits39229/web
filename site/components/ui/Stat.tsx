import type { ReactNode } from "react";

export const Stat = ({
  label,
  value,
  suffix,
  icon,
  accent,
}: {
  label: string;
  value: string;
  suffix?: string;
  icon?: ReactNode;
  accent?: "lime" | "blue";
}) => (
  <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{
      width: 36, height: 36, borderRadius: 12,
      background: accent === "lime" ? "var(--lime)" : "var(--bg-blue)",
      color: accent === "lime" ? "var(--lime-ink)" : "var(--blue-ink)",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}>
      {icon}
    </div>
    <div className="num h-1" style={{ fontSize: 40, lineHeight: 1, letterSpacing: "-0.03em" }}>
      {value}
      {suffix && <span className="muted" style={{ fontSize: 22, fontWeight: 500, marginLeft: 4 }}>{suffix}</span>}
    </div>
    <div className="body-sm">{label}</div>
  </div>
);
