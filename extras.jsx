/* global React, Icons, Voxel, VideoLoop, Pill, SplitCTA, SectionHeader, Tabs, Avatar */
const { useState: useStateExtras, useEffect: useEffectExtras } = React;

// ============ PLATFORM LANDING ============
const PlatformPage = ({ setRoute }) => {
  const [tab, setTab] = useStateExtras("java");
  const [copied, setCopied] = useStateExtras(null);
  const copy = (s, k) => { navigator.clipboard?.writeText(s); setCopied(k); setTimeout(() => setCopied(null), 1400); };

  const platforms = {
    java:    { label: "Java Edition · PC", primary: "play.hyping.fr", dnsA: "108.61.187.42", dnsB: "108.61.187.43", icon: Icons.Monitor },
    bedrock: { label: "Bedrock · PC", primary: "bedrock.hyping.fr", port: "19132", icon: Icons.Monitor },
    mobile:  { label: "Mobile · iOS / Android", primary: "bedrock.hyping.fr", port: "19132", icon: Icons.Mobile },
    ps:      { label: "PlayStation 4 / 5", primary: "Featured Server", icon: Icons.Gamepad },
    xbox:    { label: "Xbox One / Series X|S", primary: "Featured Server", icon: Icons.Gamepad },
    switch:  { label: "Nintendo Switch", primary: "Featured Server", icon: Icons.Switch },
  };
  const p = platforms[tab];

  return (
    <div className="page" data-screen-label="07 Platform">
      <section style={{ padding: "32px 0" }}>
        <div className="container">
          <span className="eyebrow">Connect</span>
          <h1 className="h-1 mt-12" style={{ margin: 0 }}>How to join Hyping from your device.</h1>
          <p className="body-lg mt-12" style={{ margin: 0, maxWidth: 540 }}>
            Pick your platform. Watch the 30-second tutorial. Be in-game by the next minute.
          </p>
          <div className="mt-24">
            <Tabs
              value={tab}
              onChange={setTab}
              items={[
                { id: "java", label: "Java PC", icon: Icons.Monitor },
                { id: "bedrock", label: "Bedrock PC", icon: Icons.Monitor },
                { id: "mobile", label: "Mobile", icon: Icons.Mobile },
                { id: "ps", label: "PlayStation", icon: Icons.Gamepad },
                { id: "xbox", label: "Xbox", icon: Icons.Gamepad },
                { id: "switch", label: "Switch", icon: Icons.Switch },
              ]}
              size="lg"
            />
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 64 }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32 }}>
          {/* Embedded tutorial video */}
          <div>
            <VideoLoop label={`${p.label} · 0:30 tutorial`} h={480}/>

            <div className="grid mt-32" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {[
                { n: "01", t: "Open Minecraft", d: "Launch the game on your device, sign in." },
                { n: "02", t: "Add server", d: "Paste the address — we'll show the exact button next." },
                { n: "03", t: "Hit play", d: "Server appears in your list. Join, pick a world." },
              ].map(s => (
                <div key={s.n} className="card" style={{ padding: 20, background: "var(--surface)" }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>STEP {s.n}</span>
                  <div className="h-4 mt-8">{s.t}</div>
                  <p className="body-sm mt-8" style={{ margin: 0 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Connection details */}
          <div className="card card-lg" style={{ padding: 28, background: "var(--surface)", height: "fit-content", position: "sticky", top: 100 }}>
            <span className="eyebrow">Server details</span>
            <div className="h-3 mt-12">{p.label}</div>
            <div className="divider mt-20"/>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
              <div>
                <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Primary address</div>
                <button onClick={() => copy(p.primary, "p")} style={{
                  width: "100%", textAlign: "left", marginTop: 6,
                  padding: "12px 14px", borderRadius: 12,
                  background: "var(--surface-2)", border: "1px solid var(--border)",
                  fontFamily: "var(--f-mono)", fontSize: 14, cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  color: "var(--ink)",
                }}>
                  <span>{p.primary}</span>
                  <span style={{ color: copied === "p" ? "var(--good)" : "var(--muted)" }}>
                    {copied === "p" ? <Icons.Check size={14}/> : <Icons.Copy size={14}/>}
                  </span>
                </button>
              </div>
              {p.port && (
                <div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>Port</div>
                  <button onClick={() => copy(p.port, "port")} style={{
                    width: "100%", textAlign: "left", marginTop: 6,
                    padding: "12px 14px", borderRadius: 12,
                    background: "var(--surface-2)", border: "1px solid var(--border)",
                    fontFamily: "var(--f-mono)", fontSize: 14, cursor: "pointer",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <span>{p.port}</span>
                    <span style={{ color: copied === "port" ? "var(--good)" : "var(--muted)" }}>
                      {copied === "port" ? <Icons.Check size={14}/> : <Icons.Copy size={14}/>}
                    </span>
                  </button>
                </div>
              )}
              {p.dnsA && (
                <>
                  <div>
                    <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>DNS · Primary</div>
                    <button onClick={() => copy(p.dnsA, "dnsA")} style={{
                      width: "100%", textAlign: "left", marginTop: 6,
                      padding: "10px 14px", borderRadius: 12,
                      background: "var(--surface-2)", border: "1px solid var(--border)",
                      fontFamily: "var(--f-mono)", fontSize: 13, cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                    }}>
                      <span>{p.dnsA}</span>
                      <span style={{ color: copied === "dnsA" ? "var(--good)" : "var(--muted)" }}>
                        {copied === "dnsA" ? <Icons.Check size={14}/> : <Icons.Copy size={14}/>}
                      </span>
                    </button>
                  </div>
                  <div>
                    <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>DNS · Secondary</div>
                    <button onClick={() => copy(p.dnsB, "dnsB")} style={{
                      width: "100%", textAlign: "left", marginTop: 6,
                      padding: "10px 14px", borderRadius: 12,
                      background: "var(--surface-2)", border: "1px solid var(--border)",
                      fontFamily: "var(--f-mono)", fontSize: 13, cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                    }}>
                      <span>{p.dnsB}</span>
                      <span style={{ color: copied === "dnsB" ? "var(--good)" : "var(--muted)" }}>
                        {copied === "dnsB" ? <Icons.Check size={14}/> : <Icons.Copy size={14}/>}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="divider mt-20"/>
            <div className="mt-20">
              <Pill variant="lime" size="md" icon={Icons.Play}>Play now</Pill>
            </div>
          </div>
        </div>
      </section>

      {/* "What you can do once connected" — bridge to gameplay */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Once you're in" title="Here's what you can do."/>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 32 }}>
            {[
              { i: Icons.Sword, t: "Jump into PvP", d: "Type /pvp or use the lobby NPC." },
              { i: Icons.Cube, t: "Start a Skyblock", d: "/island create — and you're set." },
              { i: Icons.Cart, t: "Open the shop", d: "Use /shop in-game or visit shop online." },
              { i: Icons.Discord, t: "Link Discord", d: "/discord — sync ranks, get pings." },
            ].map((c, i) => (
              <div key={i} className="card card-lg" style={{ padding: 24, background: "var(--surface)" }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, background: "var(--bg-blue)", color: "var(--blue)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><c.i size={18}/></span>
                <div className="h-4 mt-16">{c.t}</div>
                <p className="body-sm mt-8" style={{ margin: 0 }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============ PSEUDO PROMPT MODAL ============
const PseudoModal = ({ open, onClose, onConfirm }) => {
  const [val, setVal] = useStateExtras("");
  const suggestions = ["Léo_M", "LéoMC", "LeoFr", "LeoFrGamer", "Léo_2026"].filter(s => s.toLowerCase().includes(val.toLowerCase()));
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(10,10,8,0.6)",
      backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24,
      animation: "fadeIn .2s ease",
    }} onClick={onClose}>
      <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } } @keyframes popIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: none; } }`}</style>
      <div onClick={e => e.stopPropagation()} className="card card-lg" style={{
        background: "var(--surface)",
        width: "100%", maxWidth: 520,
        padding: 0,
        overflow: "hidden",
        animation: "popIn .25s ease",
        boxShadow: "0 32px 64px rgba(10,10,8,0.4)",
      }}>
        <div style={{ position: "relative" }}>
          <Voxel label="hi, player!" h={180} accent="blue">
            <svg viewBox="0 0 200 120" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              {/* Voxel mascot — original original */}
              <g transform="translate(78 20)">
                <rect x="0" y="0" width="44" height="44" fill="#C7F94C" rx="2"/>
                <rect x="8" y="14" width="10" height="10" fill="#0A0F26"/>
                <rect x="26" y="14" width="10" height="10" fill="#0A0F26"/>
                <rect x="14" y="30" width="16" height="4" fill="#0A0F26"/>
                <rect x="6" y="44" width="32" height="22" fill="#2A5BFF"/>
                <rect x="-4" y="48" width="10" height="18" fill="#84B81E"/>
                <rect x="38" y="48" width="10" height="18" fill="#84B81E"/>
              </g>
            </svg>
          </Voxel>
          <button onClick={onClose} style={{
            position: "absolute", top: 14, right: 14, width: 32, height: 32,
            borderRadius: 999, border: "none", background: "rgba(255,255,255,0.9)",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "var(--sh-1)",
          }}>
            <Icons.Close size={14}/>
          </button>
        </div>
        <div style={{ padding: 32 }}>
          <h3 className="h-2" style={{ margin: 0, fontSize: 28 }}>What's your Minecraft pseudo?</h3>
          <p className="body mt-12" style={{ margin: 0 }}>
            We'll deliver your purchases & votes straight to that account. No password needed —
            this is just so we know where to send the gems.
          </p>

          <div className="mt-24" style={{ position: "relative" }}>
            <input
              autoFocus
              value={val}
              onChange={e => setVal(e.target.value)}
              className="input input-lg"
              placeholder="e.g. Léo_M (your in-game name)"
              style={{ paddingLeft: 48 }}
            />
            <Icons.Users size={16} style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }}/>
            {val.length >= 2 && suggestions.length > 0 && (
              <div className="card" style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, padding: 6, zIndex: 2, boxShadow: "var(--sh-3)" }}>
                {suggestions.slice(0,4).map(s => (
                  <button key={s} onClick={() => setVal(s)} style={{
                    width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: 10,
                    border: "none", background: "transparent", cursor: "pointer", fontSize: 14,
                    display: "flex", alignItems: "center", gap: 10,
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <Avatar name={s} size={24} hue={Math.random()*360}/>
                    {s}
                    <span className="muted" style={{ marginLeft: "auto", fontSize: 12 }}>match · Hyping account</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="row mt-20" style={{ justifyContent: "space-between" }}>
            <button className="nav-link" style={{ fontSize: 12, color: "var(--muted)" }}>
              <Icons.Sparkles size={12}/>
              Why my pseudo?
            </button>
            <span className="body-sm" style={{ margin: 0, fontSize: 12 }}>
              <Icons.Check size={12} style={{ display: "inline", verticalAlign: "-2px", color: "var(--good)" }}/> We remember it across sessions.
            </span>
          </div>

          <div className="mt-24">
            <Pill variant="primary" size="lg" iconRight={Icons.ArrowRight} onClick={onConfirm}
              style={{ width: "100%", justifyContent: "center", opacity: val.length < 2 ? 0.5 : 1, pointerEvents: val.length < 2 ? "none" : "auto" }}>
              Confirm pseudo · Léo_M
            </Pill>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ MINI DASHBOARD (header avatar dropdown) ============
const MiniDashboard = ({ open, onClose, setRoute }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 90,
    }}>
      <div onClick={e => e.stopPropagation()} className="card card-lg" style={{
        position: "absolute", top: 96, right: 32,
        width: 380, padding: 0, overflow: "hidden",
        background: "var(--surface)", boxShadow: "0 24px 64px rgba(10,10,8,0.15)",
        animation: "popIn .2s ease",
      }}>
        {/* Profile header */}
        <div style={{
          padding: 20,
          background: "linear-gradient(135deg, #2A5BFF 0%, #1A3AC2 100%)",
          color: "#fff",
          display: "flex", flexDirection: "column", gap: 16,
        }}>
          <div className="row" style={{ gap: 14 }}>
            <Avatar name="Léo" size={48} hue={200}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>Léo_M</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Knight · since 2024-03</div>
            </div>
            <button onClick={onClose} style={{
              width: 28, height: 28, borderRadius: 999, border: "none",
              background: "rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer",
            }}><Icons.Close size={12}/></button>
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

        {/* Last vote cooldown */}
        <div style={{ padding: 16, borderBottom: "1px solid var(--border)" }}>
          <div className="between">
            <div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Next vote ready in</div>
              <div className="num" style={{ fontSize: 16, fontWeight: 600 }}>3h 14m 02s</div>
            </div>
            <Pill variant="ghost" size="sm" onClick={() => setRoute("vote")}>Vote</Pill>
          </div>
        </div>

        {/* Reward progress */}
        <div style={{ padding: 16, borderBottom: "1px solid var(--border)" }}>
          <div className="between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Next reward tier</span>
            <span className="num" style={{ fontSize: 12, color: "var(--muted)" }}>top 100 in 8,808</span>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: "var(--surface-2)", overflow: "hidden" }}>
            <div style={{ width: "68%", height: "100%", background: "linear-gradient(90deg, #2A5BFF, #C7F94C)" }}/>
          </div>
        </div>

        {/* Quick links */}
        <div style={{ padding: 8 }}>
          {[
            { i: Icons.Cart, t: "Open shop", to: "shop" },
            { i: Icons.Trophy, t: "Your rankings", to: "ranking" },
            { i: Icons.Cog, t: "Account settings" },
            { i: Icons.Lock, t: "Sign out" },
          ].map(l => (
            <button key={l.t} onClick={() => { l.to && setRoute(l.to); onClose(); }} style={{
              width: "100%", padding: "10px 12px", borderRadius: 10, border: "none",
              background: "transparent", cursor: "pointer", textAlign: "left",
              display: "flex", alignItems: "center", gap: 12, fontSize: 14, color: "var(--ink-2)",
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <l.i size={16} style={{ color: "var(--muted)" }}/>
              {l.t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { PlatformPage, PseudoModal, MiniDashboard });
