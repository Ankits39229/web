"use client";
import Link from "next/link";
import { useState } from "react";
import { Icons } from "@/components/ui/Icons";
import { Voxel } from "@/components/ui/Voxel";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { Pill } from "@/components/ui/Pill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stat } from "@/components/ui/Stat";
import { Avatar } from "@/components/ui/Avatar";
import { GAMEMODES, ONLINE_COUNTS } from "@/lib/constants";

export function HomePage() {
  return (
    <div className="page">
      <section style={{ paddingTop: 48, paddingBottom: 24 }}>
        <div className="container">
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <span className="pill rise">
              <span className="dot" />
              <span className="num">1,247</span> players online · <span style={{ color: "var(--blue)" }}>S4 — Echo</span> live now
            </span>
            <h1 className="h-display rise rise-1" style={{ maxWidth: 980 }}>
              Four worlds.<br />
              One server.<br />
              <span style={{
                background: "linear-gradient(90deg, #2A5BFF, #84B81E)",
                WebkitBackgroundClip: "text", backgroundClip: "text",
                color: "transparent",
              }}>Built for the long run.</span>
            </h1>
            <p className="body-lg rise rise-2" style={{ maxWidth: 580, margin: 0 }}>
              The largest French-speaking Minecraft network. PvP, Skyblock, OneBlock, Earth — playable
              on every device, on Java and Bedrock, since 2020.
            </p>

            <div className="rise rise-3" style={{
              display: "inline-flex", gap: 6, padding: 8,
              borderRadius: 999,
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(10,10,8,0.08)",
              boxShadow: "0 12px 40px rgba(42,91,255,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
              marginTop: 16,
              flexWrap: "wrap", justifyContent: "center",
            }}>
              <Link href="/fr/gamemode/pvp"><Pill variant="lime" size="lg" icon={<Icons.Play />}>Play now</Pill></Link>
              <Link href="/fr/shop"><Pill variant="ghost" size="lg" icon={<Icons.Cart />}>Shop</Pill></Link>
              <Link href="/fr/vote"><Pill variant="ghost" size="lg" icon={<Icons.Vote />}>Vote</Pill></Link>
              <Pill variant="ghost" size="lg" icon={<Icons.Discord />}>Discord</Pill>
            </div>

            <div className="row mono" style={{ gap: 8, color: "var(--muted)", fontSize: 12.5, marginTop: 4, flexWrap: "wrap", justifyContent: "center" }}>
              <span>play.hyping.fr</span>
              <span>·</span>
              <span>Java 1.21.4</span>
              <span>·</span>
              <span>Bedrock 1.21.50</span>
              <button className="kbd" style={{ cursor: "pointer", background: "var(--surface)", borderColor: "var(--border-strong)" }}>
                <Icons.Copy size={11} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                copy
              </button>
            </div>
          </div>

          <div style={{ marginTop: 56 }} className="rise">
            <VideoLoop label="Live gameplay · 0:08 loop" h={520} />
          </div>

          <div className="between" style={{ marginTop: 32, flexWrap: "wrap", gap: 12, padding: "0 8px" }}>
            <span className="body-sm" style={{ color: "var(--muted)" }}>Featured on</span>
            <div className="row" style={{ gap: 28, flexWrap: "wrap", opacity: 0.7 }}>
              {["Minecraft-MP", "TopG", "Serveur-PE", "Liste-Serveurs", "Minecraft.fr", "MCList"].map((n) => (
                <span key={n} className="mono" style={{ fontSize: 13, letterSpacing: "-0.01em", color: "var(--ink-2)" }}>{n}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Game modes"
            title="Four worlds. One launcher."
            subtitle="Pick your fight. Or your farm. Cross-progress your cosmetics across every mode."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 48 }}>
            {GAMEMODES.map((m, i) => {
              const accent: "blue" | "lime" | "dark" = i === 0 ? "blue" : i === 1 ? "lime" : i === 2 ? "blue" : "dark";
              return (
                <Link key={m.id} href={`/fr/gamemode/${m.id}`} className="card card-lg"
                  style={{ padding: 0, overflow: "hidden", textAlign: "left", background: "var(--surface)" }}
                >
                  <Voxel label={m.id} h={200} accent={accent} />
                  <div style={{ padding: 20 }}>
                    <div className="row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
                      <div className="row" style={{ gap: 10 }}>
                        <span style={{
                          width: 32, height: 32, borderRadius: 10,
                          background: "var(--bg-blue)", color: "var(--blue)",
                          display: "inline-flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <m.icon size={16} />
                        </span>
                        <span className="h-4" style={{ margin: 0 }}>{m.name}</span>
                      </div>
                      <Icons.ArrowUpRight size={16} style={{ color: "var(--muted)" }} />
                    </div>
                    <p className="body-sm" style={{ margin: 0 }}>{m.desc}</p>
                    <div className="row" style={{ gap: 14, marginTop: 16, fontSize: 12, color: "var(--muted)" }}>
                      <span className="num">{ONLINE_COUNTS[m.id]} online</span>
                      <span>·</span>
                      <span>{["Season 4", "Season 9", "Season 2", "Season 1"][i]}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "32px 0 96px" }}>
        <div className="container">
          <SectionHeader
            eyebrow="Hyping in numbers"
            title="Six years. Counting."
            subtitle="Real metrics, updated nightly. Audited by our Discord moderation team."
            center
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 56 }}>
            <Stat icon={<Icons.Users />} label="Total players since launch" value="2.4" suffix="M" accent="blue" />
            <Stat icon={<Icons.Discord />} label="Discord community" value="40" suffix="k" accent="blue" />
            <Stat icon={<Icons.Trophy />} label="In-game tournaments hosted" value="318" accent="lime" />
            <Stat icon={<Icons.Cube />} label="Blocks placed (lifetime)" value="14.7" suffix="B" accent="blue" />
            <Stat icon={<Icons.Sword />} label="PvP kills this season" value="4.8" suffix="M" accent="blue" />
            <Stat icon={<Icons.Clock />} label="Average uptime (2024-25)" value="99.97" suffix="%" accent="lime" />
            <Stat icon={<Icons.Globe />} label="Countries connected last 30d" value="68" accent="blue" />
            <Stat icon={<Icons.Star />} label="Avg Trustpilot rating" value="4.8" suffix="/5" accent="lime" />
            <Stat icon={<Icons.Heart />} label="Active staff & helpers" value="42" accent="blue" />
          </div>
        </div>
      </section>

      <section className="section bg-soft" style={{ borderRadius: 40, margin: "0 28px" }}>
        <div className="container">
          <SectionHeader
            eyebrow="How to join"
            title="Connect in under a minute."
            subtitle="Same address, every device. No mods required."
            center
          />
          <div style={{ position: "relative", marginTop: 64, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            <div className="lifeline-h" />
            {[
              { n: "01", t: "Pick your platform", d: "PC, console or mobile — pick the device you actually own. We support all of them, on Java and Bedrock.", icon: <Icons.Gamepad /> },
              { n: "02", t: "Add the server", d: "Copy play.hyping.fr (Java) or use port 19132 (Bedrock). One tap on mobile. Instructions per platform.", icon: <Icons.Copy /> },
              { n: "03", t: "Pick a mode & go", d: "Survival PvP, Skyblock, OneBlock or Earth. Your cosmetics and ranks follow you across all four.", icon: <Icons.Play /> },
            ].map((s) => (
              <div key={s.n} className="card" style={{
                position: "relative", padding: 28, background: "var(--surface)",
                borderRadius: 24, display: "flex", flexDirection: "column", gap: 16,
              }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span className="mono badge badge-dark" style={{ fontSize: 12, padding: "4px 10px" }}>{s.n}</span>
                  <span style={{
                    width: 36, height: 36, borderRadius: 999,
                    background: "var(--lime)", color: "var(--lime-ink)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(199,249,76,0.5)",
                  }}>
                    {s.icon}
                  </span>
                </div>
                <h3 className="h-3" style={{ margin: 0 }}>{s.t}</h3>
                <p className="body" style={{ margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSplit />
      <TestimonialsCarousel />

      <section className="section bg-blue" style={{ borderRadius: 40, margin: "32px 28px 0" }}>
        <div className="container" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 32, padding: "32px 0" }}>
          <span className="eyebrow">Our mission</span>
          <h2 className="h-display" style={{ color: "#fff", maxWidth: 900, fontSize: "clamp(40px, 5.5vw, 80px)" }}>
            Keep Minecraft <em style={{ fontStyle: "normal", color: "#C7F94C" }}>fun</em> — for the next decade.
          </h2>
          <p className="body-lg" style={{ color: "rgba(255,255,255,0.75)", maxWidth: 620 }}>
            We run Hyping like a long-term project, not a quarterly hype cycle. Honest pricing,
            stable seasons, no pay-to-win. Built by players who got tired of servers shutting down.
          </p>
          <div className="row" style={{ gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <Pill variant="lime" size="lg" icon={<Icons.Play />}>Play now</Pill>
            <Pill variant="ghost" size="lg" iconRight={<Icons.ArrowRight />}
              style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
              Read our manifesto
            </Pill>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Available everywhere" title="Pick your device. Skip the setup." center />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 48 }}>
            {[
              { i: Icons.Monitor, t: "PC", s: "Java + Bedrock · Windows, macOS, Linux", to: "/fr/connect/java" },
              { i: Icons.Gamepad, t: "Console", s: "PS4 · PS5 · Xbox One · Series X|S · Switch", to: "/fr/connect/ps" },
              { i: Icons.Mobile, t: "Mobile", s: "iOS 14+ · Android 9+ · One-tap connect", to: "/fr/connect/mobile" },
            ].map((p) => (
              <Link key={p.to} href={p.to} className="card card-lg" style={{
                padding: 32, textAlign: "left", border: "1px solid var(--border)", background: "var(--surface)", display: "block",
              }}>
                <div className="between">
                  <span style={{ width: 44, height: 44, borderRadius: 14, background: "var(--ink)", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <p.i size={20} />
                  </span>
                  <Icons.ArrowUpRight size={16} style={{ color: "var(--muted)" }} />
                </div>
                <div className="h-3" style={{ marginTop: 20 }}>{p.t}</div>
                <p className="body-sm" style={{ margin: "6px 0 0" }}>{p.s}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureSplit() {
  const features = [
    { id: "anti", t: "Anti-cheat that actually works", d: "Custom rules tuned for Minecraft 1.21. We ban first, ask never." },
    { id: "seasons", t: "Seasons, not graveyards", d: "Every 3 months: reset the leaderboard, keep your cosmetics." },
    { id: "fair", t: "No pay-to-win, ever", d: "Gems buy cosmetics & convenience. They never buy power." },
    { id: "fr", t: "FR staff, 24/7 Discord", d: "Real humans, real fast. <2h average ticket response." },
    { id: "back", t: "Backups every 6 minutes", d: "Lost a base? We've got every version of it." },
  ];
  const [active, setActive] = useState("anti");
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Why Hyping"
          title="Built like a service. Played like a server."
          subtitle="The boring infrastructure decisions that make the fun parts possible."
        />
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 380px) 1fr", gap: 32, marginTop: 48, alignItems: "stretch" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {features.map((f) => {
              const a = active === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className="card"
                  style={{
                    padding: 20, textAlign: "left", border: "1px solid var(--border)",
                    background: a ? "var(--surface)" : "transparent",
                    boxShadow: a ? "var(--sh-2)" : "none",
                    cursor: "pointer",
                    borderColor: a ? "var(--ink)" : "var(--border)",
                    display: "flex", flexDirection: "column", gap: 6,
                  }}
                >
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="h-4" style={{ color: a ? "var(--ink)" : "var(--ink-2)" }}>{f.t}</span>
                    {a && <Icons.ArrowRight size={14} style={{ color: "var(--ink)" }} />}
                  </div>
                  {a && <p className="body-sm" style={{ margin: 0 }}>{f.d}</p>}
                </button>
              );
            })}
          </div>
          <div className="card card-lg" style={{ padding: 0, overflow: "hidden", background: "var(--surface)" }}>
            <Voxel label={`mockup · ${active}`} h={520} accent="blue" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsCarousel() {
  const items = [
    { name: "Léo M.", role: "Skyblock S9 · Top 3", hue: 30, q: "I've been on Hyping since 2021. Four resets later, I'm still here. The staff actually listens to feedback in Discord — that's rare." },
    { name: "Mathys T.", role: "PvP S4 · Faction lead", hue: 200, q: "The anti-cheat is the best I've seen in French Minecraft. Cheaters get banned same-day. PvP feels fair again." },
    { name: "Inès B.", role: "Earth S1 · Mayor of Lyon", hue: 320, q: "Started a town with 4 friends, now we're 40. The world is huge and there's basically no lag, even at 1,200 players." },
    { name: "Tom R.", role: "OneBlock S2", hue: 130, q: "Played on a phone for two months before getting a PC. Same account, same progress, no fuss. That's a flex." },
  ];
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="What players say" title="40,000 players. A handful of quotes." center />
      </div>
      <div style={{ marginTop: 56, overflow: "hidden", paddingBottom: 8 }}>
        <div style={{
          display: "flex", gap: 24, padding: "0 28px",
          animation: "marquee 36s linear infinite",
          width: "max-content",
        }}>
          {[...items, ...items].map((t, i) => (
            <div key={i} className="card card-lg" style={{ padding: 32, width: 480, flexShrink: 0, background: "var(--surface)", display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="row" style={{ gap: 4 }}>
                {Array.from({ length: 5 }).map((_, j) => (
                  <Icons.Star key={j} fill="#FFB800" style={{ color: "#FFB800" }} />
                ))}
              </div>
              <p className="h-3" style={{ margin: 0, color: "var(--ink)", fontWeight: 500, lineHeight: 1.35 }}>&ldquo;{t.q}&rdquo;</p>
              <div className="row" style={{ gap: 12 }}>
                <Avatar name={t.name} hue={t.hue} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                  <div className="body-sm" style={{ margin: 0 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
