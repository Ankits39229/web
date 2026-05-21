"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { Pill } from "@/components/ui/Pill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Avatar } from "@/components/ui/Avatar";

type SiteId = "minecraft-mp" | "topg" | "serveur-pe";

export function VotePage() {
  const [cooldowns, setCooldowns] = useState<Record<SiteId, number>>({
    "minecraft-mp": 0,
    topg: 8442,
    "serveur-pe": 0,
  });

  useEffect(() => {
    const t = setInterval(() => {
      setCooldowns((cd) => {
        const next = { ...cd };
        (Object.keys(next) as SiteId[]).forEach((k) => { next[k] = Math.max(0, next[k] - 1); });
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const sites: Array<{ id: SiteId; name: string; n: number; reward: string; url: string }> = [
    { id: "minecraft-mp", name: "Minecraft-MP", n: 1, reward: "100 gems + 1 vote crate", url: "minecraft-mp.com" },
    { id: "topg", name: "TopG", n: 2, reward: "75 gems + 1 vote crate", url: "topg.org" },
    { id: "serveur-pe", name: "Serveur-PE", n: 3, reward: "50 gems + 1 vote crate", url: "serveur-pe.com" },
  ];

  const fmtCooldown = (s: number) => {
    if (s <= 0) return null;
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h}h ${m.toString().padStart(2, "0")}m ${sec.toString().padStart(2, "0")}s`;
  };

  return (
    <div className="page">
      <section style={{ padding: "32px 0" }}>
        <div className="container">
          <div className="between" style={{ flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="eyebrow">Vote</span>
              <h1 className="h-1" style={{ margin: "12px 0 0" }}>Plus tu votes, plus on monte.</h1>
              <p className="body-lg" style={{ margin: "12px 0 0", maxWidth: 540 }}>
                Voting lifts Hyping in Minecraft listings — and brings new players to your servers.
                You get gems. We get neighbours. Everyone wins.
              </p>
            </div>
            <div className="card" style={{ padding: 20, minWidth: 280, display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="row" style={{ gap: 12 }}>
                <Avatar name="Léo" size={48} hue={200} />
                <div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Logged in as</div>
                  <div style={{ fontWeight: 600 }}>Léo_M</div>
                </div>
              </div>
              <div className="row" style={{ gap: 14 }}>
                <div>
                  <div className="num" style={{ fontSize: 24, fontWeight: 600 }}>147</div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Total votes</div>
                </div>
                <div>
                  <div className="num" style={{ fontSize: 24, fontWeight: 600 }}>23<span className="muted" style={{ fontSize: 13 }}>d</span></div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Current streak</div>
                </div>
                <div>
                  <div className="num" style={{ fontSize: 24, fontWeight: 600, color: "var(--lime-deep)" }}>+225</div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Gems if you vote x3</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 64 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {sites.map((s) => {
              const remaining = cooldowns[s.id];
              const ready = remaining <= 0;
              return (
                <div key={s.id} className="card card-lg" style={{
                  padding: 28, background: "var(--surface)",
                  border: ready ? "1.5px solid var(--ink)" : "1px solid var(--border)",
                  display: "flex", flexDirection: "column", gap: 20, position: "relative",
                  opacity: ready ? 1 : 0.95,
                }}>
                  <div className="between">
                    <span className="badge badge-dark" style={{ fontSize: 14, padding: "5px 12px", fontFamily: "var(--f-display)" }}>VOTE #{s.n}</span>
                    {ready ? (
                      <span className="pill" style={{ background: "var(--lime)", color: "#1A2400", borderColor: "#A8D635" }}>
                        <span className="dot" style={{ background: "#1A2400", boxShadow: "0 0 0 3px rgba(0,0,0,0.1)" }} />
                        Ready
                      </span>
                    ) : (
                      <span className="pill"><Icons.Clock size={12} />Cooldown</span>
                    )}
                  </div>

                  <div>
                    <div className="h-3" style={{ margin: 0 }}>{s.name}</div>
                    <div className="mono body-sm" style={{ margin: "4px 0 0", fontSize: 12 }}>{s.url}</div>
                  </div>

                  <div style={{ padding: 14, borderRadius: 14, background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                    <div className="row" style={{ gap: 8, fontSize: 13 }}>
                      <Icons.Gem size={14} style={{ color: "var(--blue)" }} />
                      <span style={{ fontWeight: 500 }}>{s.reward}</span>
                    </div>
                  </div>

                  {!ready && (
                    <div>
                      <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Next vote available in</div>
                      <div className="num" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 2 }}>
                        {fmtCooldown(remaining)}
                      </div>
                      <div style={{ position: "relative", height: 6, borderRadius: 99, background: "var(--surface-2)", overflow: "hidden", marginTop: 12 }}>
                        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${100 - (remaining / 86400) * 100}%`, background: "var(--ink)" }} />
                      </div>
                    </div>
                  )}

                  <div style={{ marginTop: "auto" }}>
                    {ready ? (
                      <Pill
                        variant="lime"
                        size="lg"
                        iconRight={<Icons.ArrowUpRight />}
                        onClick={() => setCooldowns({ ...cooldowns, [s.id]: 86400 })}
                      >
                        Vote on {s.name}
                      </Pill>
                    ) : (
                      <Pill variant="outline" size="lg" icon={<Icons.Lock />} style={{ opacity: 0.7, cursor: "not-allowed" }}>Voted</Pill>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-soft" style={{ borderRadius: 40, margin: "0 28px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 64, alignItems: "center" }}>
            <div>
              <span className="eyebrow">Why we ask</span>
              <h2 className="h-2" style={{ margin: "12px 0 0" }}>Each vote moves Hyping one notch up the listings.</h2>
              <p className="body-lg" style={{ margin: "16px 0 0" }}>
                Minecraft listing sites rank servers by daily vote count. The higher we are, the more
                new players we get. They join, the community grows, and seasons get more interesting
                for everyone — including you.
              </p>
              <div className="row" style={{ gap: 14, flexWrap: "wrap", marginTop: 20 }}>
                <span className="pill"><Icons.Bolt size={12} /> 1 click = 1 vote = 30s</span>
                <span className="pill"><Icons.Heart size={12} /> No spam, no email signup</span>
                <span className="pill"><Icons.Shield size={12} /> Anonymous on listings</span>
              </div>
            </div>
            <div className="card card-lg" style={{ padding: 28, background: "var(--surface)" }}>
              <div style={{ fontSize: 12, fontFamily: "var(--f-mono)", color: "var(--muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>Listing position trend · 30d</div>
              <svg viewBox="0 0 400 140" style={{ width: "100%", height: 140 }}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#2A5BFF" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2A5BFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 100 L40 90 L80 95 L120 70 L160 75 L200 55 L240 60 L280 35 L320 40 L360 20 L400 25 L400 140 L0 140 Z" fill="url(#lineGrad)" />
                <path d="M0 100 L40 90 L80 95 L120 70 L160 75 L200 55 L240 60 L280 35 L320 40 L360 20 L400 25" stroke="#2A5BFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {[[0, 100],[80, 95],[160, 75],[240, 60],[320, 40],[400, 25]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke="#2A5BFF" strokeWidth="2" />
                ))}
              </svg>
              <div className="between" style={{ paddingTop: 16, borderTop: "1px solid var(--border)", marginTop: 16 }}>
                <div>
                  <div className="num" style={{ fontSize: 24, fontWeight: 600 }}>#3</div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Current rank · FR Minecraft</div>
                </div>
                <div className="num" style={{ fontSize: 14, color: "var(--good)", fontWeight: 600 }}>↑ 9 in 30d</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="between" style={{ marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
            <SectionHeader eyebrow="Top voters · 30 days" title="Thank you, MVPs." />
            <Link href="/fr/ranking"><Pill variant="outline" size="md" iconRight={<Icons.ArrowRight />}>Full ranking</Pill></Link>
          </div>
          <div className="card card-lg" style={{ overflow: "hidden" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "60px 1fr 140px 100px",
                padding: "14px 20px", borderBottom: i < 7 ? "1px solid var(--border)" : "none",
                alignItems: "center",
                background: i === 0 ? "linear-gradient(90deg, rgba(199,249,76,0.15), transparent)" : "transparent",
              }}>
                <span className="num" style={{ fontSize: 16, fontWeight: 600 }}>#{i + 1}</span>
                <span className="row" style={{ gap: 12 }}>
                  <Avatar name={["VoteEnjoyer", "Mxlk_", "TopGAddict", "Jules84", "Inès_FR", "Nico", "BlackEye", "KazikFR"][i]} size={32} hue={i * 45} />
                  <span style={{ fontWeight: 500 }}>{["VoteEnjoyer", "Mxlk_", "TopGAddict", "Jules84", "Inès_FR", "Nico", "BlackEye", "KazikFR"][i]}</span>
                  {i === 0 && <span className="badge" style={{ background: "var(--lime)", fontSize: 10 }}>MVP</span>}
                </span>
                <span className="num" style={{ textAlign: "right", fontWeight: 600 }}>{90 - i * 7} votes</span>
                <span style={{ textAlign: "right" }}>
                  <span className="num" style={{ fontSize: 12, color: "var(--good)", fontWeight: 600 }}>+{30 - i * 2}d streak</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
