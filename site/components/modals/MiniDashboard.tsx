"use client";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { Pill } from "@/components/ui/Pill";
import { Avatar } from "@/components/ui/Avatar";
import { useApp } from "@/lib/AppContext";

export function MiniDashboard() {
  const { showDash, closeDash, user } = useApp();
  if (!showDash) return null;

  const links = [
    { i: Icons.Cart, t: "Open shop", to: "/fr/shop" },
    { i: Icons.Trophy, t: "Your rankings", to: "/fr/ranking" },
    { i: Icons.Cog, t: "Account settings", to: null as string | null },
    { i: Icons.Lock, t: "Sign out", to: null as string | null },
  ];

  return (
    <div onClick={closeDash} style={{ position: "fixed", inset: 0, zIndex: 90 }}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="card card-lg"
        style={{
          position: "absolute", top: 96, right: 32,
          width: 380, padding: 0, overflow: "hidden",
          background: "var(--surface)", boxShadow: "0 24px 64px rgba(10,10,8,0.15)",
          animation: "popIn .2s ease",
        }}
      >
        <div style={{
          padding: 20,
          background: "linear-gradient(135deg, #2A5BFF 0%, #1A3AC2 100%)",
          color: "#fff",
          display: "flex", flexDirection: "column", gap: 16,
        }}>
          <div className="row" style={{ gap: 14 }}>
            <Avatar name={user.name} size={48} hue={200} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{user.name}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Knight · since 2024-03</div>
            </div>
            <button
              onClick={closeDash}
              style={{
                width: 28, height: 28, borderRadius: 999, border: "none",
                background: "rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer",
              }}
            >
              <Icons.Close size={12} />
            </button>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <div style={{ flex: 1, padding: 10, borderRadius: 12, background: "rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Gems</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 600 }}>1,247</div>
            </div>
            <div style={{ flex: 1, padding: 10, borderRadius: 12, background: "rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>PvP rank</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 600 }}>#147</div>
            </div>
            <div style={{ flex: 1, padding: 10, borderRadius: 12, background: "rgba(199,249,76,0.2)", border: "1px solid rgba(199,249,76,0.3)" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.85)" }}>Streak</div>
              <div className="num" style={{ fontSize: 18, fontWeight: 600, color: "#C7F94C" }}>23d</div>
            </div>
          </div>
        </div>

        <div style={{ padding: 16, borderBottom: "1px solid var(--border)" }}>
          <div className="between">
            <div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Next vote ready in</div>
              <div className="num" style={{ fontSize: 16, fontWeight: 600 }}>3h 14m 02s</div>
            </div>
            <Link href="/fr/vote" onClick={closeDash}>
              <Pill variant="ghost" size="sm">Vote</Pill>
            </Link>
          </div>
        </div>

        <div style={{ padding: 16, borderBottom: "1px solid var(--border)" }}>
          <div className="between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Next reward tier</span>
            <span className="num" style={{ fontSize: 12, color: "var(--muted)" }}>top 100 in 8,808</span>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: "var(--surface-2)", overflow: "hidden" }}>
            <div style={{ width: "68%", height: "100%", background: "linear-gradient(90deg, #2A5BFF, #C7F94C)" }} />
          </div>
        </div>

        <div style={{ padding: 8 }}>
          {links.map((l) => {
            const inner = (
              <span style={{
                width: "100%", padding: "10px 12px", borderRadius: 10,
                display: "flex", alignItems: "center", gap: 12, fontSize: 14, color: "var(--ink-2)",
              }}>
                <l.i size={16} />
                {l.t}
              </span>
            );
            return l.to ? (
              <Link key={l.t} href={l.to} onClick={closeDash} style={{ display: "block" }}>
                {inner}
              </Link>
            ) : (
              <button
                key={l.t}
                onClick={closeDash}
                style={{
                  width: "100%", padding: 0, border: "none",
                  background: "transparent", cursor: "pointer", textAlign: "left",
                }}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
