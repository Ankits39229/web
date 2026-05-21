"use client";
import { useState } from "react";
import { Icons } from "@/components/ui/Icons";
import { Voxel } from "@/components/ui/Voxel";
import { Pill } from "@/components/ui/Pill";
import { Avatar } from "@/components/ui/Avatar";
import { useApp } from "@/lib/AppContext";

export function PseudoModal() {
  const { showPseudo, closePseudo, user, setUser } = useApp();
  const [val, setVal] = useState("");
  if (!showPseudo) return null;

  const suggestions = ["Léo_M", "LéoMC", "LeoFr", "LeoFrGamer", "Léo_2026"].filter((s) =>
    s.toLowerCase().includes(val.toLowerCase())
  );

  const confirm = () => {
    if (val.length < 2) return;
    setUser({ name: val, confirmed: true });
    closePseudo();
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(10,10,8,0.6)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
        animation: "fadeIn .2s ease",
      }}
      onClick={closePseudo}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card card-lg"
        style={{
          background: "var(--surface)",
          width: "100%", maxWidth: 520,
          padding: 0, overflow: "hidden",
          animation: "popIn .25s ease",
          boxShadow: "0 32px 64px rgba(10,10,8,0.4)",
        }}
      >
        <div style={{ position: "relative" }}>
          <Voxel label="hi, player!" h={180} accent="blue">
            <svg viewBox="0 0 200 120" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <g transform="translate(78 20)">
                <rect x="0" y="0" width="44" height="44" fill="#C7F94C" rx="2" />
                <rect x="8" y="14" width="10" height="10" fill="#0A0F26" />
                <rect x="26" y="14" width="10" height="10" fill="#0A0F26" />
                <rect x="14" y="30" width="16" height="4" fill="#0A0F26" />
                <rect x="6" y="44" width="32" height="22" fill="#2A5BFF" />
                <rect x="-4" y="48" width="10" height="18" fill="#84B81E" />
                <rect x="38" y="48" width="10" height="18" fill="#84B81E" />
              </g>
            </svg>
          </Voxel>
          <button
            onClick={closePseudo}
            style={{
              position: "absolute", top: 14, right: 14, width: 32, height: 32,
              borderRadius: 999, border: "none", background: "rgba(255,255,255,0.9)",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "var(--sh-1)",
            }}
          >
            <Icons.Close size={14} />
          </button>
        </div>
        <div style={{ padding: 32 }}>
          <h3 className="h-2" style={{ margin: 0, fontSize: 28 }}>What&apos;s your Minecraft pseudo?</h3>
          <p className="body" style={{ margin: "12px 0 0" }}>
            We&apos;ll deliver your purchases &amp; votes straight to that account. No password needed —
            this is just so we know where to send the gems.
          </p>

          <div style={{ position: "relative", marginTop: 24 }}>
            <input
              autoFocus
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="input input-lg"
              placeholder="e.g. Léo_M (your in-game name)"
              style={{ paddingLeft: 48 }}
            />
            <Icons.Users size={16} style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
            {val.length >= 2 && suggestions.length > 0 && (
              <div
                className="card"
                style={{
                  position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
                  padding: 6, zIndex: 2, boxShadow: "var(--sh-3)",
                }}
              >
                {suggestions.slice(0, 4).map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setVal(s)}
                    style={{
                      width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: 10,
                      border: "none", background: "transparent", cursor: "pointer", fontSize: 14,
                      display: "flex", alignItems: "center", gap: 10,
                    }}
                  >
                    <Avatar name={s} size={24} hue={i * 70} />
                    {s}
                    <span className="muted" style={{ marginLeft: "auto", fontSize: 12 }}>match · Hyping account</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="row" style={{ justifyContent: "space-between", marginTop: 20 }}>
            <button className="nav-link" style={{ fontSize: 12, color: "var(--muted)" }}>
              <Icons.Sparkles size={12} />
              Why my pseudo?
            </button>
            <span className="body-sm" style={{ margin: 0, fontSize: 12 }}>
              <Icons.Check size={12} style={{ display: "inline", verticalAlign: "-2px", color: "var(--good)" }} /> We remember it across sessions.
            </span>
          </div>

          <div style={{ marginTop: 24 }}>
            <Pill
              variant="primary"
              size="lg"
              iconRight={<Icons.ArrowRight />}
              onClick={confirm}
              style={{ width: "100%", justifyContent: "center", opacity: val.length < 2 ? 0.5 : 1, pointerEvents: val.length < 2 ? "none" : "auto" }}
            >
              Confirm pseudo · {val || user.name}
            </Pill>
          </div>
        </div>
      </div>
    </div>
  );
}
