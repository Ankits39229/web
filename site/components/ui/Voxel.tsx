import type { CSSProperties, ReactNode } from "react";

type Accent = "blue" | "lime" | "dark";

export const Voxel = ({
  label = "voxel art",
  h = 240,
  style,
  children,
  accent = "blue" as Accent,
}: {
  label?: string;
  h?: number;
  style?: CSSProperties;
  children?: ReactNode;
  accent?: Accent;
}) => {
  const bg =
    accent === "lime"
      ? "linear-gradient(135deg, #F2FFD1 0%, #C7F94C 100%)"
      : accent === "dark"
      ? "linear-gradient(135deg, #1F2A4F 0%, #0A0F26 100%)"
      : "linear-gradient(135deg, #EDF2FF 0%, #C9D8FF 100%)";
  const stroke = accent === "dark" ? "rgba(255,255,255,0.05)" : "rgba(42,91,255,0.07)";
  return (
    <div className="voxel" style={{ height: h, background: bg, ...style }}>
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.65 }}>
        <defs>
          <pattern id={`p-${accent}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 0h12v12H0z" fill="none" stroke={stroke} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="200" height="120" fill={`url(#p-${accent})`} />
        <g transform="translate(140 30)">
          <path d="M0 8 L16 0 L32 8 L16 16 Z" fill={accent === "dark" ? "#3A4A8F" : "#2A5BFF"} opacity="0.85" />
          <path d="M0 8 L16 16 L16 32 L0 24 Z" fill={accent === "dark" ? "#26305F" : "#1F45CC"} opacity="0.85" />
          <path d="M32 8 L16 16 L16 32 L32 24 Z" fill={accent === "dark" ? "#2F3A75" : "#234FE0"} opacity="0.85" />
        </g>
        <g transform="translate(30 70)">
          <path d="M0 6 L12 0 L24 6 L12 12 Z" fill={accent === "lime" ? "#84B81E" : "#C7F94C"} opacity="0.9" />
          <path d="M0 6 L12 12 L12 24 L0 18 Z" fill={accent === "lime" ? "#6B9418" : "#A8D635"} opacity="0.85" />
          <path d="M24 6 L12 12 L12 24 L24 18 Z" fill={accent === "lime" ? "#75A21C" : "#B8E63E"} opacity="0.85" />
        </g>
      </svg>
      {children}
      <span className="voxel-label" style={accent === "dark" ? { color: "#C7F94C", background: "rgba(0,0,0,0.4)", borderColor: "rgba(199,249,76,0.3)" } : undefined}>{label}</span>
    </div>
  );
};
