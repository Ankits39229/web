import { Icons } from "./Icons";

type Accent = "blue" | "lime";

export const VideoLoop = ({
  label = "5-10s gameplay loop",
  h = 480,
  accent = "blue" as Accent,
  showPlay = true,
}: {
  label?: string;
  h?: number;
  accent?: Accent;
  showPlay?: boolean;
}) => {
  const bg =
    accent === "lime"
      ? "linear-gradient(135deg, #F2FFD1 0%, #84B81E 100%)"
      : "linear-gradient(135deg, #1A3AC2 0%, #0B1F7A 60%, #060F45 100%)";
  return (
    <div style={{
      position: "relative", height: h,
      borderRadius: "var(--r-xl)", overflow: "hidden",
      background: bg,
      boxShadow: "0 24px 64px rgba(10,15,69,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, transparent 12px 32px)",
        animation: "stripeMove 8s linear infinite",
      }} />
      <svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g opacity="0.4">
          {[[100,100,40],[700,80,50],[150,360,60],[680,380,45],[400,60,35]].map(([x,y,s], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d={`M0 ${s/2} L${s/2} 0 L${s} ${s/2} L${s/2} ${s} Z`} fill="#6B8FFF" />
              <path d={`M0 ${s/2} L${s/2} ${s} L${s/2} ${s*1.7} L0 ${s*1.2} Z`} fill="#3A5FE0" />
              <path d={`M${s} ${s/2} L${s/2} ${s} L${s/2} ${s*1.7} L${s} ${s*1.2} Z`} fill="#4D72F0" />
            </g>
          ))}
        </g>
        <g transform="translate(340 200)">
          <rect x="0" y="0" width="120" height="60" fill="#C7F94C" rx="2" />
          <rect x="20" y="-50" width="80" height="80" fill="#E8FF8C" rx="2" />
          <rect x="36" y="-30" width="14" height="14" fill="#0A0F26" />
          <rect x="70" y="-30" width="14" height="14" fill="#0A0F26" />
          <rect x="44" y="-2" width="32" height="6" fill="#0A0F26" />
          <rect x="-10" y="10" width="20" height="50" fill="#A8D635" />
          <rect x="110" y="10" width="20" height="50" fill="#A8D635" />
        </g>
      </svg>

      {showPlay && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{
            width: 76, height: 76, borderRadius: 999,
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 12px 32px rgba(0,0,0,0.3)",
          }}>
            <Icons.Play size={28} style={{ color: "#fff", marginLeft: 4 }} />
          </div>
        </div>
      )}

      <div style={{
        position: "absolute", left: 20, top: 20,
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 12px", borderRadius: 999,
        background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.2)",
        color: "#fff", fontSize: 12, fontFamily: "var(--f-mono)",
      }}>
        <span style={{ width: 7, height: 7, borderRadius: 99, background: "#FF3D3D", boxShadow: "0 0 8px #FF3D3D", animation: "pulse 1.4s infinite" }} />
        <span style={{ letterSpacing: "0.06em" }}>{label}</span>
      </div>

      <div style={{
        position: "absolute", right: 20, bottom: 20,
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 12px", borderRadius: 999,
        background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)",
        color: "rgba(255,255,255,0.85)", fontSize: 12, fontFamily: "var(--f-mono)",
      }}>
        <span style={{ width: 5, height: 5, borderRadius: 99, background: "#C7F94C" }} />
        0:00 / 0:08 · loop
      </div>
    </div>
  );
};
