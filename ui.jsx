/* global React */
// Shared UI primitives for Hyping redesign — icons, voxel placeholders, video loop placeholder.

// --- Icons (Lucide-style, hand-traced minimal set) ---
const Icon = ({ d, size = 16, sw = 2, fill = "none", style }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

const Icons = {
  ArrowRight: (p) => <Icon {...p} d="M5 12h14M13 6l6 6-6 6" />,
  ArrowUpRight: (p) => <Icon {...p} d="M7 17 17 7M8 7h9v9" />,
  ChevronDown: (p) => <Icon {...p} d="m6 9 6 6 6-6" />,
  ChevronRight: (p) => <Icon {...p} d="m9 6 6 6-6 6" />,
  Check: (p) => <Icon {...p} d="M20 6 9 17l-5-5" />,
  Plus: (p) => <Icon {...p} d="M12 5v14M5 12h14" />,
  Search: (p) => <Icon {...p} d="m21 21-4.3-4.3M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />,
  Sun: (p) => <Icon {...p} d="M12 4v2M12 18v2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  Moon: (p) => <Icon {...p} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  Cart: (p) => <Icon {...p} d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.6 8H6M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />,
  Play: (p) => <Icon {...p} d="M6 4 20 12 6 20V4Z" fill="currentColor" sw={0} />,
  Vote: (p) => <Icon {...p} d="m4 12 4 4 12-12M4 20h16" />,
  Heart: (p) => <Icon {...p} d="M12 21s-7-4.5-9.3-9.1A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5.9C19 16.5 12 21 12 21Z" />,
  Trophy: (p) => <Icon {...p} d="M7 4h10v4a5 5 0 0 1-10 0V4ZM5 4H3v2a3 3 0 0 0 3 3M19 4h2v2a3 3 0 0 1-3 3M9 13h6v3l1 4H8l1-4v-3Z" />,
  Flame: (p) => <Icon {...p} d="M8.5 14a3.5 3.5 0 1 0 7 0c0-2.5-3-3.5-3.5-7.5C11 9 7 10.5 7 14a5 5 0 0 0 10 0" />,
  Sparkles: (p) => <Icon {...p} d="M12 3 13.5 8.5 19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3ZM19 17l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3L16 20l2.3-.7L19 17Z" />,
  Discord: (p) => <Icon {...p} d="M8 6c-2 .5-3 1-3 1L4 16s2 2 5 2l1-2c-2-.4-3-1-3-1M16 6c2 .5 3 1 3 1l1 9s-2 2-5 2l-1-2c2-.4 3-1 3-1M9 12a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Zm8.4 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" />,
  Copy: (p) => <Icon {...p} d="M8 8h11v11H8V8ZM5 5h11v3M5 5v11h3" />,
  Bolt: (p) => <Icon {...p} d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />,
  Users: (p) => <Icon {...p} d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1A4 4 0 0 1 16 11" />,
  Globe: (p) => <Icon {...p} d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10Z" />,
  Shield: (p) => <Icon {...p} d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3Z" />,
  Pickaxe: (p) => <Icon {...p} d="M14 4a6 6 0 0 1 6 6c-3 0-6-3-6-6Zm-4 8L4 22M14 4l-4 8m4-8 6 6m-6-6-2 2 6 6 2-2" />,
  Sword: (p) => <Icon {...p} d="m14.5 17.5 6-6L14 5l-9 9 1.5 1.5M14.5 17.5 18 21M14.5 17.5 6.5 9.5" />,
  Map: (p) => <Icon {...p} d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2Zm0 0v16m6-14v16" />,
  Cube: (p) => <Icon {...p} d="M12 3 3 7v10l9 4 9-4V7l-9-4ZM3 7l9 4 9-4M12 11v10" />,
  Cog: (p) => <Icon {...p} d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a8 8 0 0 0-.2-1.6l2-1.5-2-3.4-2.3 1a8 8 0 0 0-2.8-1.6L14 2h-4l-.7 2.4A8 8 0 0 0 6.5 6L4.2 5l-2 3.4 2 1.5A8 8 0 0 0 4 12c0 .5 0 1 .2 1.6l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 2.8 1.6L10 22h4l.7-2.4a8 8 0 0 0 2.8-1.6l2.3 1 2-3.4-2-1.5c.2-.5.2-1 .2-1.6Z" />,
  Star: (p) => <Icon {...p} d="m12 3 2.7 5.7 6.3.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.3-.9L12 3Z" />,
  Clock: (p) => <Icon {...p} d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v4l3 2" />,
  Lock: (p) => <Icon {...p} d="M5 11h14v10H5V11Zm2 0V7a5 5 0 0 1 10 0v4" />,
  Apple: (p) => <Icon {...p} d="M17 13c0-2 1.5-3 2-3.3-1-1.6-2.7-1.8-3.3-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.7 2.3-1.6 2.8-.4 7 1.2 9.3.7 1.1 1.6 2.3 2.8 2.3 1.1 0 1.5-.7 2.9-.7 1.4 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.3a10 10 0 0 0 1.3-2.5C18.4 16.5 17 15 17 13ZM14 6c.6-.7 1-1.7 1-2.7-.9 0-2 .6-2.6 1.3-.5.6-1 1.6-1 2.6 1 .1 2-.5 2.6-1.2Z" fill="currentColor" sw={0}/>,
  Android: (p) => <Icon {...p} d="M5 12h14v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6Zm0 0a7 7 0 0 1 14 0M9 8 7 5m8 3 2-3M9 16v3m6-3v3M3 13v4m18-4v4" />,
  Switch: (p) => <Icon {...p} d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 0v18M11 8h.01M11 16h.01M17 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  Gamepad: (p) => <Icon {...p} d="M6 12h4M8 10v4M15 11h.01M17 13h.01M2 12a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.5 1.5l-.5-1h-8l-.5 1A3 3 0 0 1 2 15v-3Z" />,
  Monitor: (p) => <Icon {...p} d="M3 4h18v12H3V4Zm6 16h6M12 16v4" />,
  Book: (p) => <Icon {...p} d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Zm0 0v13a3 3 0 0 0 3 3" />,
  Menu: (p) => <Icon {...p} d="M4 6h16M4 12h16M4 18h16" />,
  Close: (p) => <Icon {...p} d="M6 6l12 12M18 6 6 18" />,
  ExternalLink: (p) => <Icon {...p} d="M7 17 17 7M10 7h7v7" />,
  Gem: (p) => <Icon {...p} d="m6 3 6 18 6-18-3 5H9L6 3Zm3 5h6M6 3h12" />,
  Filter: (p) => <Icon {...p} d="M4 4h16l-6 8v6l-4 2v-8L4 4Z" />,
  Mobile: (p) => <Icon {...p} d="M7 2h10v20H7V2Zm5 17h.01" />,
};

// --- Voxel placeholder (used everywhere instead of fake hand-drawn art) ---
const Voxel = ({ label = "voxel art", h = 240, style, children, accent = "blue" }) => {
  const bg = accent === "lime"
    ? "linear-gradient(135deg, #F2FFD1 0%, #C7F94C 100%)"
    : accent === "dark"
    ? "linear-gradient(135deg, #1F2A4F 0%, #0A0F26 100%)"
    : "linear-gradient(135deg, #EDF2FF 0%, #C9D8FF 100%)";
  return (
    <div className="voxel" style={{ height: h, background: bg, ...style }}>
      {/* Decorative blocks */}
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.65 }}>
        <defs>
          <pattern id={`p-${accent}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 0h12v12H0z" fill="none" stroke={accent === "dark" ? "rgba(255,255,255,0.05)" : "rgba(42,91,255,0.07)"} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="200" height="120" fill={`url(#p-${accent})`} />
        {/* Floating cubes */}
        <g transform="translate(140 30)">
          <path d="M0 8 L16 0 L32 8 L16 16 Z" fill={accent === "dark" ? "#3A4A8F" : "#2A5BFF"} opacity="0.85"/>
          <path d="M0 8 L16 16 L16 32 L0 24 Z" fill={accent === "dark" ? "#26305F" : "#1F45CC"} opacity="0.85"/>
          <path d="M32 8 L16 16 L16 32 L32 24 Z" fill={accent === "dark" ? "#2F3A75" : "#234FE0"} opacity="0.85"/>
        </g>
        <g transform="translate(30 70)">
          <path d="M0 6 L12 0 L24 6 L12 12 Z" fill={accent === "lime" ? "#84B81E" : (accent === "dark" ? "#C7F94C" : "#C7F94C")} opacity="0.9"/>
          <path d="M0 6 L12 12 L12 24 L0 18 Z" fill={accent === "lime" ? "#6B9418" : "#A8D635"} opacity="0.85"/>
          <path d="M24 6 L12 12 L12 24 L24 18 Z" fill={accent === "lime" ? "#75A21C" : "#B8E63E"} opacity="0.85"/>
        </g>
      </svg>
      {children}
      <span className="voxel-label" style={accent === "dark" ? { color: "#C7F94C", background: "rgba(0,0,0,0.4)", borderColor: "rgba(199,249,76,0.3)" } : null}>{label}</span>
    </div>
  );
};

// Gameplay video loop placeholder — animated diagonal stripes + play overlay
const VideoLoop = ({ label = "5-10s gameplay loop", h = 480, accent = "blue", showPlay = true }) => {
  const bg = accent === "lime"
    ? "linear-gradient(135deg, #F2FFD1 0%, #84B81E 100%)"
    : "linear-gradient(135deg, #1A3AC2 0%, #0B1F7A 60%, #060F45 100%)";
  return (
    <div style={{
      position: "relative",
      height: h,
      borderRadius: "var(--r-xl)",
      overflow: "hidden",
      background: bg,
      boxShadow: "0 24px 64px rgba(10,15,69,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
    }}>
      {/* Animated stripes */}
      <div style={{
        position: "absolute", inset: 0,
        background: "repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, transparent 12px 32px)",
        animation: "stripeMove 8s linear infinite",
      }} />
      <style>{`@keyframes stripeMove { from { background-position: 0 0; } to { background-position: 64px 64px; } }`}</style>

      {/* Voxel sprites */}
      <svg viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* Distant cubes */}
        <g opacity="0.4">
          {[[100,100,40],[700,80,50],[150,360,60],[680,380,45],[400,60,35]].map(([x,y,s],i)=>(
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d={`M0 ${s/2} L${s/2} 0 L${s} ${s/2} L${s/2} ${s} Z`} fill="#6B8FFF"/>
              <path d={`M0 ${s/2} L${s/2} ${s} L${s/2} ${s*1.7} L0 ${s*1.2} Z`} fill="#3A5FE0"/>
              <path d={`M${s} ${s/2} L${s/2} ${s} L${s/2} ${s*1.7} L${s} ${s*1.2} Z`} fill="#4D72F0"/>
            </g>
          ))}
        </g>
        {/* Foreground sprite (player) */}
        <g transform="translate(340 200)">
          <rect x="0" y="0" width="120" height="60" fill="#C7F94C" rx="2"/>
          <rect x="20" y="-50" width="80" height="80" fill="#E8FF8C" rx="2"/>
          <rect x="36" y="-30" width="14" height="14" fill="#0A0F26"/>
          <rect x="70" y="-30" width="14" height="14" fill="#0A0F26"/>
          <rect x="44" y="-2" width="32" height="6" fill="#0A0F26"/>
          <rect x="-10" y="10" width="20" height="50" fill="#A8D635"/>
          <rect x="110" y="10" width="20" height="50" fill="#A8D635"/>
        </g>
      </svg>

      {showPlay && (
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 76, height: 76, borderRadius: 999,
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 12px 32px rgba(0,0,0,0.3)",
          }}>
            <Icons.Play size={28} style={{ color: "#fff", marginLeft: 4 }}/>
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
        <span style={{ width: 7, height: 7, borderRadius: 99, background: "#FF3D3D", boxShadow: "0 0 8px #FF3D3D", animation: "pulse 1.4s infinite" }}/>
        <span style={{ letterSpacing: "0.06em" }}>{label}</span>
      </div>
      <style>{`@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>

      <div style={{
        position: "absolute", right: 20, bottom: 20,
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 12px", borderRadius: 999,
        background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)",
        color: "rgba(255,255,255,0.85)", fontSize: 12, fontFamily: "var(--f-mono)",
      }}>
        <span style={{ width: 5, height: 5, borderRadius: 99, background: "#C7F94C" }}/>
        0:00 / 0:08 · loop
      </div>
    </div>
  );
};

// Pill button (declarative)
const Pill = ({ children, variant = "primary", size = "md", icon: I, iconRight: IR, onClick, style, className = "" }) => {
  const cn = `btn btn-${variant} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""} ${className}`;
  return (
    <button className={cn} onClick={onClick} style={style}>
      {I && <I size={16} />}
      {children}
      {IR && <IR size={16} />}
    </button>
  );
};

// Split-design CTA (text + action icon in same pill — taap.it style)
const SplitCTA = ({ children, icon: I = Icons.ArrowUpRight, onClick }) => (
  <button className="btn-split" onClick={onClick}>
    <span className="label">{children}</span>
    <span className="icon"><I size={16} /></span>
  </button>
);

// Section header
const SectionHeader = ({ eyebrow, title, subtitle, center, action }) => (
  <div className={`section-title ${center ? "center" : ""}`} style={{ width: "100%" }}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    {title && <h2 className="h-1" style={{ margin: 0 }}>{title}</h2>}
    {subtitle && <p className="body-lg" style={{ margin: 0, maxWidth: 600 }}>{subtitle}</p>}
    {action && <div style={{ marginTop: 8 }}>{action}</div>}
  </div>
);

// Tabs
const Tabs = ({ items, value, onChange, size = "md" }) => (
  <div className="tabs">
    {items.map((it) => (
      <button
        key={it.id || it}
        className={`tab ${value === (it.id || it) ? "active" : ""}`}
        onClick={() => onChange && onChange(it.id || it)}
        style={size === "lg" ? { height: 40, padding: "0 16px", fontSize: 14 } : null}
      >
        {it.icon && <it.icon size={14} />}
        {it.label || it}
        {it.count != null && <span className="muted" style={{ marginLeft: 4, fontSize: 12 }}>{it.count}</span>}
      </button>
    ))}
  </div>
);

// Stat block
const Stat = ({ label, value, suffix, icon: I, accent }) => (
  <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{
      width: 36, height: 36, borderRadius: 12,
      background: accent === "lime" ? "var(--lime)" : "var(--bg-blue)",
      color: accent === "lime" ? "var(--lime-ink)" : "var(--blue-ink)",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
    }}>
      {I && <I size={18} />}
    </div>
    <div className="num h-1" style={{ fontSize: 40, lineHeight: 1, letterSpacing: "-0.03em" }}>{value}{suffix && <span className="muted" style={{ fontSize: 22, fontWeight: 500, marginLeft: 4 }}>{suffix}</span>}</div>
    <div className="body-sm">{label}</div>
  </div>
);

// Avatar (initials block-style)
const Avatar = ({ name = "?", size = 36, hue = 220 }) => {
  const initial = (name[0] || "?").toUpperCase();
  const bg = `linear-gradient(135deg, oklch(0.72 0.18 ${hue}), oklch(0.55 0.2 ${(hue + 60) % 360}))`;
  return (
    <span className="avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.4, borderRadius: size * 0.32 }}>
      {initial}
    </span>
  );
};

Object.assign(window, { Icon, Icons, Voxel, VideoLoop, Pill, SplitCTA, SectionHeader, Tabs, Stat, Avatar });
