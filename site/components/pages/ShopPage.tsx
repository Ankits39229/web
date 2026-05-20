"use client";
import { useEffect, useState } from "react";
import { Icons } from "@/components/ui/Icons";
import { Voxel } from "@/components/ui/Voxel";
import { Pill, SplitCTA } from "@/components/ui/Pill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs } from "@/components/ui/Tabs";
import { GAMEMODES, ONLINE_COUNTS, type Gamemode } from "@/lib/constants";
import { useApp } from "@/lib/AppContext";

type CartItem = { id: string; name: string; price: number; type: string };

const PRODUCTS = {
  gems: [
    { id: "g100", name: "100 Gems", price: 2.99, was: null as number | null, badge: null as string | null, popular: false },
    { id: "g500", name: "500 Gems", price: 9.99, was: 14.95, badge: "-33%", popular: false },
    { id: "g1200", name: "1,200 Gems", price: 19.99, was: 35.88, badge: "-44%", popular: true },
    { id: "g3000", name: "3,000 Gems", price: 39.99, was: 89.7, badge: "-55%", popular: false },
    { id: "g7500", name: "7,500 Gems", price: 79.99, was: 224.25, badge: "-64%", popular: false },
    { id: "g20000", name: "20,000 Gems", price: 169.99, was: 598, badge: "-71%", popular: false },
  ],
  ranks: [
    { id: "rookie", name: "Rookie", price: 4.99, perks: ["Coloured nick", "/fly in lobby", "Priority queue"], color: "#6B8FFF", popular: false },
    { id: "knight", name: "Knight", price: 12.99, perks: ["All Rookie perks", "+2 homes (8 total)", "/feed every 5 min", "Custom join message"], color: "#C7F94C", popular: true },
    { id: "champion", name: "Champion", price: 24.99, perks: ["All Knight perks", "+4 homes (12 total)", "/heal every 10 min", "Cosmetic chest x1/week", "Discord role"], color: "#FFB800", popular: false },
    { id: "legend", name: "Legend", price: 49.99, perks: ["All Champion perks", "Unlimited homes", "Particle trails (8)", "Custom prefix", "Beta access"], color: "#FF6B6B", popular: false },
  ],
  cosmetics: [
    { id: "c1", name: "Voxel Wings", price: 6.99, type: "Wings · Animated" },
    { id: "c2", name: "Ember Trail", price: 3.99, type: "Trail · Particle" },
    { id: "c3", name: "Galaxy Cape", price: 8.99, type: "Cape · Animated" },
    { id: "c4", name: "Cube Crown", price: 4.99, type: "Hat · Limited" },
    { id: "c5", name: "Frost Aura", price: 5.99, type: "Aura · Particle" },
    { id: "c6", name: "Phantom Pet", price: 12.99, type: "Pet · Follows you" },
    { id: "c7", name: "Lime Sneakers", price: 2.99, type: "Boots · Cosmetic" },
    { id: "c8", name: "Hyping Banner", price: 1.99, type: "Banner · S4" },
  ],
  promotions: [
    { id: "p1", name: "S4 Starter Pack", price: 9.99, was: 24.99, badge: "-60%", desc: "500 gems + Knight 30d + 2 cosmetics" },
    { id: "p2", name: "Faction Bundle", price: 29.99, was: 79.99, badge: "-62%", desc: "5x Knight ranks · perfect for a crew" },
    { id: "p3", name: "Builder's Box", price: 14.99, was: 34.99, badge: "-57%", desc: "1,500 gems + WorldEdit cosmetics" },
  ],
};

export function ShopPage() {
  const { user, openPseudo } = useApp();
  const [step, setStep] = useState<"server" | "catalog">("server");
  const [serverId, setServerId] = useState<Gamemode["id"] | "network" | null>(null);
  const [tab, setTab] = useState<"gems" | "ranks" | "cosmetics" | "promotions">("gems");
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    if (!user.confirmed) {
      const id = setTimeout(openPseudo, 800);
      return () => clearTimeout(id);
    }
  }, [user.confirmed, openPseudo]);

  const addToCart = (p: { id: string; name: string; price: number }, type: string) =>
    setCart((c) => [...c, { id: p.id, name: p.name, price: p.price, type }]);

  return (
    <div className="page">
      <section style={{ padding: "48px 0 32px" }}>
        <div className="container">
          <div className="between" style={{ flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="eyebrow">Shop</span>
              <h1 className="h-1" style={{ margin: "12px 0 0" }}>Power up your account.</h1>
              <p className="body-lg" style={{ margin: "12px 0 0", maxWidth: 560 }}>
                Cosmetics, ranks, and gems that work across every Hyping world. No pay-to-win — ever.
              </p>
            </div>
            <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
              <span className="pill">
                <Icons.Shield size={13} style={{ color: "var(--good)" }} />
                Secure payment by Stripe
              </span>
              <span className="pill">
                <Icons.Clock size={13} />
                14-day refund
              </span>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 16px" }}>
        <div className="container">
          <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => setStep("server")} className="pill" style={{
              padding: "8px 14px", fontSize: 13, cursor: "pointer",
              background: step === "server" ? "var(--ink)" : "var(--surface)",
              color: step === "server" ? "#fff" : "var(--ink-2)",
              borderColor: step === "server" ? "var(--ink)" : "var(--border)",
            }}>
              <span className="mono" style={{ fontSize: 11, opacity: 0.7 }}>01</span>
              Choose your server
              {serverId && <Icons.Check size={13} />}
            </button>
            <span style={{ color: "var(--muted-2)" }}>—</span>
            <button
              onClick={() => serverId && setStep("catalog")}
              className="pill"
              style={{
                padding: "8px 14px", fontSize: 13,
                background: step === "catalog" ? "var(--ink)" : "var(--surface)",
                color: step === "catalog" ? "#fff" : serverId ? "var(--ink-2)" : "var(--muted-2)",
                borderColor: step === "catalog" ? "var(--ink)" : "var(--border)",
                cursor: serverId ? "pointer" : "not-allowed", opacity: serverId ? 1 : 0.6,
              }}
            >
              <span className="mono" style={{ fontSize: 11, opacity: 0.7 }}>02</span>
              Shop catalog
            </button>
            <div style={{ flex: 1 }} />
            <button className="nav-link" onClick={() => { setServerId("network"); setStep("catalog"); }}>
              <Icons.Bolt size={14} />
              Skip — shop across all servers
            </button>
          </div>
        </div>
      </section>

      {step === "server" && (
        <section className="section" style={{ paddingTop: 16 }}>
          <div className="container">
            <SectionHeader
              eyebrow="Step 01"
              title="Where do you play?"
              subtitle="Some perks are server-specific. Some apply across the whole network. Pick where you spend your time."
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 40 }}>
              {GAMEMODES.map((m, i) => {
                const accent: "blue" | "lime" | "dark" = i === 0 ? "blue" : i === 1 ? "lime" : i === 2 ? "blue" : "dark";
                return (
                  <button
                    key={m.id}
                    onClick={() => { setServerId(m.id); setStep("catalog"); }}
                    className="card card-lg"
                    style={{
                      cursor: "pointer", padding: 0, overflow: "hidden",
                      border: "1px solid var(--border)", textAlign: "left", background: "var(--surface)",
                    }}
                  >
                    <Voxel label={m.id} h={180} accent={accent} />
                    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                      <div className="row" style={{ justifyContent: "space-between" }}>
                        <span className="h-4">{m.name}</span>
                        <span className="pill" style={{ padding: "3px 8px", fontSize: 11 }}>
                          <span className="dot" />
                          <span className="num">{ONLINE_COUNTS[m.id]}</span>
                        </span>
                      </div>
                      <p className="body-sm" style={{ margin: 0 }}>{m.desc}</p>
                      <div className="row" style={{ gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                        {["Gems", "Ranks", "Cosmetics"].map((t) => (
                          <span key={t} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: "var(--surface-2)", color: "var(--muted)" }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {step === "catalog" && (
        <section className="section" style={{ paddingTop: 24 }}>
          <div className="container">
            <div className="between" style={{ marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
              <Tabs
                value={tab}
                onChange={(id) => setTab(id as typeof tab)}
                items={[
                  { id: "gems", label: "Gems", icon: <Icons.Gem />, count: 6 },
                  { id: "ranks", label: "Ranks", icon: <Icons.Shield />, count: 4 },
                  { id: "cosmetics", label: "Cosmetics", icon: <Icons.Sparkles />, count: 8 },
                  { id: "promotions", label: "Promotions", icon: <Icons.Flame />, count: 3 },
                ]}
              />
              {serverId && (
                <span className="pill">
                  Playing on{" "}
                  <strong style={{ color: "var(--ink)", marginLeft: 4 }}>
                    {GAMEMODES.find((g) => g.id === serverId)?.name || "All servers"}
                  </strong>
                  <button onClick={() => setStep("server")} className="kbd" style={{ cursor: "pointer", marginLeft: 4 }}>change</button>
                </span>
              )}
            </div>

            {tab === "gems" && <GemsGrid products={PRODUCTS.gems} addToCart={(p) => addToCart(p, "gems")} />}
            {tab === "ranks" && <RanksGrid products={PRODUCTS.ranks} addToCart={(p) => addToCart(p, "ranks")} />}
            {tab === "cosmetics" && <CosmeticsGrid products={PRODUCTS.cosmetics} addToCart={(p) => addToCart(p, "cosmetics")} />}
            {tab === "promotions" && <PromosGrid products={PRODUCTS.promotions} addToCart={(p) => addToCart(p, "promotions")} />}
          </div>
        </section>
      )}

      {cart.length > 0 && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          zIndex: 50, background: "var(--ink)", color: "#fff",
          padding: "10px 10px 10px 20px", borderRadius: 999,
          display: "inline-flex", alignItems: "center", gap: 14,
          boxShadow: "0 20px 60px rgba(10,10,8,0.25)",
        }}>
          <Icons.Cart size={16} />
          <span style={{ fontSize: 14 }}>
            {cart.length} item{cart.length > 1 ? "s" : ""} · ${cart.reduce((s, c) => s + c.price, 0).toFixed(2)}
          </span>
          <Pill variant="lime" size="md" iconRight={<Icons.ArrowRight />}>Checkout</Pill>
        </div>
      )}
    </div>
  );
}

function GemsGrid({ products, addToCart }: { products: typeof PRODUCTS.gems; addToCart: (p: { id: string; name: string; price: number }) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
      {products.map((p, i) => (
        <div key={p.id} className="card card-lg" style={{
          padding: 28, position: "relative",
          border: p.popular ? "1.5px solid var(--ink)" : "1px solid var(--border)",
          background: "var(--surface)",
        }}>
          {p.popular && <span className="badge badge-dark" style={{ position: "absolute", top: -10, left: 24 }}>Most popular</span>}
          {p.badge && <span className="badge" style={{ position: "absolute", top: 20, right: 20, background: "var(--lime)" }}>{p.badge}</span>}
          <div style={{
            width: 80, height: 80, borderRadius: 20,
            background: "linear-gradient(135deg, #EDF2FF, #C9D8FF)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            marginBottom: 20, position: "relative", overflow: "hidden",
          }}>
            <svg viewBox="0 0 60 60" width="60" height="60">
              {Array.from({ length: Math.min(6, i + 2) }).map((_, j) => (
                <g key={j} transform={`translate(${20 + (j % 3) * 8} ${10 + Math.floor(j / 3) * 16})`}>
                  <path d="M 0 6 L 6 0 L 12 6 L 6 12 Z" fill="#2A5BFF" />
                  <path d="M 6 0 L 12 6 L 8 6 L 6 0 Z" fill="#6B8FFF" />
                </g>
              ))}
            </svg>
          </div>
          <div className="h-3" style={{ margin: 0 }}>{p.name}</div>
          <div className="num" style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 8 }}>
            ${p.price}
            {p.was && <span className="muted" style={{ fontSize: 16, fontWeight: 400, textDecoration: "line-through", marginLeft: 8 }}>${p.was}</span>}
          </div>
          <p className="body-sm" style={{ margin: "8px 0 20px" }}>
            {p.was ? `Save $${(p.was - p.price).toFixed(2)}` : "Best for trying things out"}
          </p>
          <SplitCTA onClick={() => addToCart(p)}>Add to cart</SplitCTA>
        </div>
      ))}
    </div>
  );
}

function RanksGrid({ products, addToCart }: { products: typeof PRODUCTS.ranks; addToCart: (p: { id: string; name: string; price: number }) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
      {products.map((p) => (
        <div key={p.id} className="card card-lg" style={{
          padding: 0, overflow: "hidden",
          border: p.popular ? "1.5px solid var(--ink)" : "1px solid var(--border)",
          background: "var(--surface)", display: "flex", flexDirection: "column", position: "relative",
        }}>
          {p.popular && <span className="badge badge-dark" style={{ position: "absolute", top: 16, right: 16, zIndex: 2 }}>Most chosen</span>}
          <div style={{
            height: 140,
            background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`,
            position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              fontFamily: "var(--f-display)", fontSize: 40, fontWeight: 700, letterSpacing: "-0.03em",
              color: "rgba(0,0,0,0.85)", mixBlendMode: "overlay",
            }}>{p.name.toUpperCase()}</div>
            <Icons.Shield size={36} style={{ position: "absolute", color: "rgba(0,0,0,0.3)" }} />
          </div>
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
            <div>
              <div className="h-3" style={{ margin: 0 }}>{p.name}</div>
              <div className="num" style={{ fontSize: 28, fontWeight: 600, marginTop: 4, letterSpacing: "-0.02em" }}>
                ${p.price}<span className="muted" style={{ fontSize: 13, fontWeight: 400 }}> / forever</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {p.perks.map((perk) => (
                <div key={perk} className="row" style={{ gap: 8, fontSize: 13.5, color: "var(--ink-2)" }}>
                  <Icons.Check size={14} style={{ color: "var(--lime-deep)", flexShrink: 0 }} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "auto" }}>
              <Pill variant={p.popular ? "lime" : "outline"} size="md" iconRight={<Icons.ArrowRight />} onClick={() => addToCart(p)}>
                Get {p.name}
              </Pill>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CosmeticsGrid({ products, addToCart }: { products: typeof PRODUCTS.cosmetics; addToCart: (p: { id: string; name: string; price: number }) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
      {products.map((p, i) => {
        const accent: "blue" | "lime" | "dark" = i % 3 === 0 ? "lime" : i % 3 === 1 ? "blue" : "dark";
        return (
          <div key={p.id} className="card card-lg" style={{ padding: 0, overflow: "hidden", border: "1px solid var(--border)", background: "var(--surface)" }}>
            <Voxel label={p.name.toLowerCase()} h={180} accent={accent} />
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              <div className="row" style={{ justifyContent: "space-between" }}>
                <span className="h-4">{p.name}</span>
                <span className="num" style={{ fontSize: 16, fontWeight: 600 }}>${p.price}</span>
              </div>
              <span className="body-sm" style={{ margin: 0 }}>{p.type}</span>
              <button className="btn btn-ghost btn-sm" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} onClick={() => addToCart(p)}>
                <Icons.Plus size={14} />
                Add to cart
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PromosGrid({ products, addToCart }: { products: typeof PRODUCTS.promotions; addToCart: (p: { id: string; name: string; price: number }) => void }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
      {products.map((p, i) => (
        <div key={p.id} className="card card-lg" style={{ padding: 0, overflow: "hidden", border: "1px solid var(--border)", background: "var(--surface)", position: "relative" }}>
          <span className="badge" style={{ position: "absolute", top: 20, left: 20, zIndex: 2, background: "var(--lime)", fontSize: 13, padding: "5px 10px" }}>
            <Icons.Flame size={12} />
            {p.badge}
          </span>
          <Voxel label="bundle" h={180} accent={i % 2 === 0 ? "lime" : "blue"} />
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="h-3" style={{ margin: 0 }}>{p.name}</div>
            <p className="body-sm" style={{ margin: 0 }}>{p.desc}</p>
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", marginTop: 8 }}>
              <div>
                <div className="num" style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em" }}>${p.price}</div>
                <div className="muted" style={{ fontSize: 13, textDecoration: "line-through" }}>${p.was}</div>
              </div>
              <SplitCTA onClick={() => addToCart(p)}>Grab it</SplitCTA>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
