"use client";
import Link from "next/link";
import { useState } from "react";
import { Icons } from "@/components/ui/Icons";

export function Banner() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div style={{
      background: "linear-gradient(90deg, #2A5BFF, #1A3AC2)",
      color: "#fff",
      borderRadius: 999,
      margin: "16px auto 0",
      maxWidth: 1200,
      padding: "8px 12px 8px 18px",
      display: "flex", alignItems: "center", gap: 14,
      fontSize: 13.5,
      width: "calc(100% - 32px)",
    }}>
      <Icons.Sparkles size={14} style={{ color: "#C7F94C", flexShrink: 0 }} />
      <span>
        <strong>Season 4 — Echo</strong> is live.
        <span style={{ opacity: 0.7, marginLeft: 8 }}>Fresh PvP map, new ranking tiers, S4 cosmetic chest in the shop.</span>
      </span>
      <div style={{ flex: 1 }} />
      <Link href="/fr/gamemode/pvp" style={{
        padding: "5px 12px", borderRadius: 999, border: "none",
        background: "rgba(255,255,255,0.18)", color: "#fff", fontSize: 12, fontWeight: 500,
        display: "inline-flex", alignItems: "center", gap: 6,
      }}>
        Read more <Icons.ArrowRight size={12} />
      </Link>
      <button onClick={() => setShow(false)} style={{
        width: 24, height: 24, borderRadius: 999, border: "none",
        background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icons.Close size={12} />
      </button>
    </div>
  );
}
