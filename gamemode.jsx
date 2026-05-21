/* global React, Icons, Voxel, VideoLoop, Pill, SplitCTA, SectionHeader, Tabs, Avatar, GAMEMODES */
const { useState: useStateGm } = React;

const GamemodePage = ({ setRoute }) => {
  const [mode, setMode] = useStateGm("pvp");
  const [copied, setCopied] = useStateGm(null);
  const m = GAMEMODES.find(g => g.id === mode);

  const copy = (s, k) => { navigator.clipboard?.writeText(s); setCopied(k); setTimeout(() => setCopied(null), 1400); };

  return (
    <div className="page" data-screen-label="06 Gamemode">
      {/* Mode switcher */}
      <section style={{ padding: "32px 0 0" }}>
        <div className="container">
          <Tabs
            value={mode}
            onChange={setMode}
            items={GAMEMODES.map(g => ({ id: g.id, label: g.name, icon: g.icon }))}
            size="lg"
          />
        </div>
      </section>

      {/* HERO */}
      <section style={{ padding: "32px 0 48px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="eyebrow">
                <m.icon size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }}/>
                Game mode · Season 4
              </span>
              <h1 className="h-display" style={{ fontSize: "clamp(48px, 6vw, 84px)", margin: 0 }}>
                {m.name}.
              </h1>
              <p className="body-lg" style={{ margin: 0, maxWidth: 480 }}>
                {mode === "pvp" && "Hardcore loot. Permadeath optional. 32x32 chunk faction warfare with three-week seasons and full economy reset. Bring friends — or enemies."}
                {mode === "skyblock" && "Start with a 5x5 island. Build it into a kingdom. Trade, automate, and visit your friends' islands. Cozy, but competitive."}
                {mode === "oneblock" && "One block. Mine it forever. Each layer brings new biomes, new mobs, new loot. Solo or co-op islands up to 8 players."}
                {mode === "earth" && "A 1:1000 scale real-world map. Pick a country, build a town, declare war. Or just farm potatoes in Brittany."}
              </p>
              <div className="row" style={{ gap: 8 }}>
                <Pill variant="lime" size="lg" icon={Icons.Play}>Play {m.name}</Pill>
                <Pill variant="outline" size="lg" iconRight={Icons.ChevronDown}>How to connect</Pill>
              </div>
              <div className="row mt-16" style={{ gap: 14, flexWrap: "wrap" }}>
                <span className="pill">
                  <span className="dot"/>
                  <span className="num">{[412, 318, 287, 230][GAMEMODES.findIndex(g => g.id === mode)]}</span> playing now
                </span>
                <span className="pill">
                  <Icons.Trophy size={12}/>
                  Season ends in <span className="num" style={{ marginLeft: 4, color: "var(--ink)" }}>11d</span>
                </span>
                <span className="pill">
                  <Icons.Star size={12} style={{ color: "#FFB800" }}/>
                  4.9 · 1,847 ratings
                </span>
              </div>
            </div>
            <VideoLoop label={`${m.name} · 0:07 loop`} h={420}/>
          </div>
        </div>
      </section>

      {/* Connection card — split JAVA + BEDROCK */}
      <section style={{ paddingBottom: 64 }}>
        <div className="container">
          <div className="card card-lg" style={{ padding: 32, background: "var(--surface)", border: "1.5px solid var(--ink)" }}>
            <div className="between" style={{ marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <div>
                <span className="eyebrow">Connect</span>
                <h3 className="h-3 mt-8" style={{ margin: 0 }}>One server, two doors.</h3>
              </div>
              <button onClick={() => setRoute("platform")} className="nav-link">
                Don't know your edition?
                <Icons.ChevronRight size={14}/>
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { id: "java", label: "Java Edition", desc: "PC, macOS, Linux", addr: "play.hyping.fr", port: null },
                { id: "bedrock", label: "Bedrock Edition", desc: "Console, mobile, Windows 10/11", addr: "bedrock.hyping.fr", port: "19132" },
              ].map(e => (
                <div key={e.id} style={{
                  padding: 20, borderRadius: 20,
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                }}>
                  <div className="between" style={{ marginBottom: 14 }}>
                    <div>
                      <div className="h-4">{e.label}</div>
                      <div className="body-sm" style={{ margin: 0 }}>{e.desc}</div>
                    </div>
                    <span className="badge badge-soft">{e.id.toUpperCase()}</span>
                  </div>
                  <button onClick={() => copy(e.addr, e.id)} style={{
                    width: "100%", textAlign: "left",
                    padding: "12px 16px", borderRadius: 14,
                    background: "var(--surface)", border: "1px solid var(--border)",
                    fontFamily: "var(--f-mono)", fontSize: 14,
                    color: "var(--ink)",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                  }}>
                    <span>{e.addr}</span>
                    <span className="row" style={{ gap: 6, color: copied === e.id ? "var(--good)" : "var(--muted)" }}>
                      {copied === e.id ? <><Icons.Check size={14}/>copied</> : <><Icons.Copy size={14}/>copy</>}
                    </span>
                  </button>
                  {e.port && (
                    <button onClick={() => copy(e.port, e.id + "p")} style={{
                      width: "100%", textAlign: "left",
                      padding: "10px 16px", borderRadius: 14,
                      background: "var(--surface)", border: "1px solid var(--border)",
                      fontFamily: "var(--f-mono)", fontSize: 13,
                      color: "var(--ink-2)",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      cursor: "pointer", marginTop: 8,
                    }}>
                      <span>port · {e.port}</span>
                      <span className="row" style={{ gap: 6, color: copied === e.id + "p" ? "var(--good)" : "var(--muted)" }}>
                        {copied === e.id + "p" ? <><Icons.Check size={14}/>copied</> : <><Icons.Copy size={14}/>copy</>}
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who is this for? */}
      <section className="section bg-soft" style={{ borderRadius: 40, margin: "0 28px" }}>
        <div className="container">
          <SectionHeader
            eyebrow="Who is this for?"
            title="Built for players who like…"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 40 }}>
            {[
              mode === "pvp"
                ? [{i: Icons.Sword, t: "Fast, tense fights", d: "30-second rounds, no kit dancing. Get the kill or get got."}, {i: Icons.Users, t: "Faction politics", d: "Up to 20 players per faction. Wars, treaties, betrayals."}, {i: Icons.Flame, t: "Wiping bases", d: "Raids are real. Bases get destroyed. Bring backups."}]
                : mode === "skyblock"
                ? [{i: Icons.Cube, t: "Slow, deep grinds", d: "10+ hours to your first iron farm. 200+ to top 10."}, {i: Icons.Heart, t: "Cozy progression", d: "No combat unless you ask for it. Build your dream island."}, {i: Icons.Users, t: "Co-op islands", d: "Invite up to 8 friends. Shared inventory, shared mobs."}]
                : mode === "oneblock"
                ? [{i: Icons.Bolt, t: "Quick wins", d: "Phases unlock every ~30 minutes. Constant new content."}, {i: Icons.Trophy, t: "Solo bragging rights", d: "Leaderboards by phase, blocks mined, mobs slain."}, {i: Icons.Sparkles, t: "Pure exploration", d: "Each phase = new biome. You never know what's next."}]
                : [{i: Icons.Map, t: "Real geography", d: "Pick a real city. Build it. Defend it. Conquer the next."}, {i: Icons.Shield, t: "Nation politics", d: "Form alliances. Declare wars. Vote on laws."}, {i: Icons.Globe, t: "Roleplay friendly", d: "Towns can write their own customs, currencies, calendars."}],
            ][0].map((f, i) => (
              <div key={i} className="card" style={{ padding: 28, background: "var(--surface)", border: "1px solid var(--border)" }}>
                <span style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "var(--ink)", color: "#fff",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16,
                }}>
                  <f.i size={20}/>
                </span>
                <div className="h-3" style={{ margin: 0 }}>{f.t}</div>
                <p className="body-sm" style={{ margin: "10px 0 0" }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gameplay screenshots carousel */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="In the world"
            title="Screenshots from the season."
            action={
              <div className="row" style={{ gap: 8 }}>
                <button className="btn btn-ghost btn-sm"><Icons.ChevronRight size={14} style={{ transform: "rotate(180deg)" }}/></button>
                <button className="btn btn-ghost btn-sm"><Icons.ChevronRight size={14}/></button>
              </div>
            }
          />
          <div className="h-scroll" style={{ marginTop: 32 }}>
            {Array.from({length: 6}).map((_, i) => (
              <div key={i} style={{ width: 480, flexShrink: 0 }}>
                <Voxel label={`screenshot · 0${i+1}`} h={300} accent={i % 3 === 0 ? "blue" : i % 3 === 1 ? "lime" : "dark"} />
                <div className="row mt-12" style={{ gap: 8 }}>
                  <Avatar name={["Léo","Mia","Tom","Inès","Jules","Léa"][i]} size={24} hue={[200,30,120,320,40,260][i]}/>
                  <span className="body-sm">by {["Léo","Mia","Tom","Inès","Jules","Léa"][i]} · {[2,5,7,11,13,18]}d ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top players this season — preview */}
      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div className="between" style={{ marginBottom: 32 }}>
            <SectionHeader eyebrow="Live leaderboard" title="Top players · Season 4"/>
            <Pill variant="outline" size="md" iconRight={Icons.ArrowRight} onClick={() => setRoute("ranking")}>Full rankings</Pill>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
            {[
              { r: 1, n: "Maxxor_", k: "84,212", t: "Faction Apex" },
              { r: 2, n: "wht1ng", k: "76,440", t: "Faction Apex" },
              { r: 3, n: "LeoFr", k: "71,308", t: "Faction Bleu" },
            ].map((p, i) => (
              <div key={p.r} className="card card-lg" style={{
                padding: 24, background: i === 0 ? "var(--ink)" : "var(--surface)",
                color: i === 0 ? "#fff" : "var(--ink)",
                border: i === 0 ? "1px solid var(--ink)" : "1px solid var(--border)",
                position: "relative", overflow: "hidden",
              }}>
                {i === 0 && (
                  <div style={{
                    position: "absolute", top: -20, right: -20,
                    width: 120, height: 120, borderRadius: 999,
                    background: "radial-gradient(circle, rgba(199,249,76,0.4), transparent 70%)",
                  }}/>
                )}
                <div className="between" style={{ position: "relative" }}>
                  <span style={{
                    fontFamily: "var(--f-display)", fontSize: 64, fontWeight: 700,
                    letterSpacing: "-0.04em", lineHeight: 1,
                    color: i === 0 ? "#C7F94C" : "var(--ink)",
                  }}>#{p.r}</span>
                  <Avatar name={p.n} size={56} hue={i * 80}/>
                </div>
                <div className="h-3 mt-20" style={{ color: "inherit" }}>{p.n}</div>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4 }}>{p.t}</div>
                <div className="divider mt-16" style={{ background: i === 0 ? "rgba(255,255,255,0.1)" : "var(--border)" }}/>
                <div className="row mt-16" style={{ justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, opacity: 0.7 }}>Kills</span>
                  <span className="num" style={{ fontSize: 22, fontWeight: 600 }}>{p.k}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

window.GamemodePage = GamemodePage;
