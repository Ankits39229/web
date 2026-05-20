/* global React, Icons, Voxel, Pill, SplitCTA, SectionHeader, Tabs, Avatar, GAMEMODES */
const { useState: useStateRk } = React;

const RankingPage = ({ setRoute }) => {
  const [mode, setMode] = useStateRk("network");
  const [category, setCategory] = useStateRk(null);

  if (category) {
    return <RankingDetail category={category} setCategory={setCategory} mode={mode} setRoute={setRoute}/>;
  }

  return (
    <div className="page" data-screen-label="10 Rankings">
      {/* Hero with 3D podium */}
      <section style={{ padding: "32px 0 48px" }}>
        <div className="container">
          <div className="between" style={{ marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="eyebrow">Rankings · Season 4</span>
              <h1 className="h-1 mt-12" style={{ margin: 0 }}>Where do you stand?</h1>
              <p className="body-lg mt-12" style={{ margin: 0, maxWidth: 540 }}>
                Live leaderboards across every Hyping world. Updated every 60 seconds.
              </p>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <span className="pill"><Icons.Clock size={12}/> Refreshed <span className="num" style={{ color: "var(--ink)" }}>0:23</span> ago</span>
              <Pill variant="outline" size="md" icon={Icons.Search}>Find a player</Pill>
            </div>
          </div>

          {/* Mode tabs */}
          <Tabs
            value={mode}
            onChange={setMode}
            items={[
              { id: "network", label: "All servers", icon: Icons.Globe },
              ...GAMEMODES.map(g => ({ id: g.id, label: g.name, icon: g.icon })),
            ]}
          />

          {/* 3D Podium */}
          <div style={{ marginTop: 48 }}>
            <Podium/>
          </div>
        </div>
      </section>

      {/* Illustrated categories grid */}
      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Browse leaderboards" title="Pick a metric. Find your tribe."/>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 40 }}>
            {[
              { id: "kills", t: "PvP Kills", d: "Who's putting people in the ground", n: "4.8M total", i: Icons.Sword, accent: "blue", lead: "Maxxor_" },
              { id: "money", t: "Richest players", d: "Net worth, accounting for assets", n: "$2.1B circulating", i: Icons.Gem, accent: "lime", lead: "Croesus42" },
              { id: "playtime", t: "Most playtime", d: "Hours logged this season", n: "412k hours", i: Icons.Clock, accent: "blue", lead: "no_life_pro" },
              { id: "votes", t: "Top voters", d: "Daily voters who lift the server", n: "84k votes/mo", i: Icons.Vote, accent: "lime", lead: "VoteEnjoyer" },
              { id: "blocks", t: "Blocks mined", d: "Pickaxe lifetime totals", n: "2.4B mined", i: Icons.Pickaxe, accent: "blue", lead: "MinerOf69" },
              { id: "builds", t: "Top builds", d: "Community-voted, jury-selected", n: "1,847 entries", i: Icons.Cube, accent: "blue", lead: "Architecte" },
              { id: "factions", t: "Factions ladder", d: "Coalition power & territory", n: "62 active factions", i: Icons.Shield, accent: "lime", lead: "Apex" },
              { id: "wins", t: "Tournament wins", d: "Official events only", n: "318 events", i: Icons.Trophy, accent: "blue", lead: "Pellos" },
              { id: "ach", t: "Achievements", d: "Hardest grindset on the server", n: "1,200 total", i: Icons.Star, accent: "lime", lead: "Completionist" },
            ].map(c => (
              <button key={c.id} onClick={() => setCategory(c)} className="card card-lg" style={{
                padding: 0, overflow: "hidden", textAlign: "left", cursor: "pointer",
                border: "1px solid var(--border)", background: "var(--surface)",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--sh-3)"; e.currentTarget.style.borderColor = "var(--ink)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "var(--sh-1)"; e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                <Voxel label={c.id} h={140} accent={c.accent}>
                  <c.i size={48} style={{
                    position: "absolute",
                    right: 24, bottom: 24,
                    color: c.accent === "lime" ? "#4F6B14" : "#0F2A8F",
                    opacity: 0.6,
                  }}/>
                </Voxel>
                <div style={{ padding: 20 }}>
                  <div className="between">
                    <span className="h-4">{c.t}</span>
                    <Icons.ArrowUpRight size={16} style={{ color: "var(--muted)" }}/>
                  </div>
                  <p className="body-sm" style={{ margin: "6px 0 16px" }}>{c.d}</p>
                  <div className="between" style={{ paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                    <span className="row" style={{ gap: 6, fontSize: 12 }}>
                      <Avatar name={c.lead} size={20} hue={Math.random() * 360}/>
                      <span className="muted">#1</span>
                      <strong style={{ color: "var(--ink)" }}>{c.lead}</strong>
                    </span>
                    <span className="num" style={{ fontSize: 12, color: "var(--muted)" }}>{c.n}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* "You in numbers" section */}
      <section className="section bg-blue" style={{ borderRadius: 40, margin: "0 28px" }}>
        <div className="container">
          <div className="between" style={{ marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="eyebrow">Your stats</span>
              <h2 className="h-2 mt-12" style={{ margin: 0 }}>You, in numbers.</h2>
            </div>
            <div className="row" style={{ gap: 12 }}>
              <Avatar name="Léo" size={48} hue={200}/>
              <div>
                <div style={{ fontWeight: 600 }}>Léo_M</div>
                <div className="muted" style={{ fontSize: 13 }}>Knight · joined 2024-03</div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { l: "PvP rank", v: "#147", c: "of 18,402", t: 12 },
              { l: "Playtime", v: "238h", c: "S4 only", t: 8 },
              { l: "Gems spent", v: "12.4k", c: "$84 lifetime", t: -4 },
              { l: "Vote streak", v: "23d", c: "personal best: 41", t: 23 },
            ].map(s => (
              <div key={s.l} style={{
                padding: 24, borderRadius: 24,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{s.l}</div>
                <div className="num" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.03em", color: "#fff", marginTop: 8, lineHeight: 1 }}>{s.v}</div>
                <div className="between mt-12">
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{s.c}</span>
                  <span className="num" style={{ fontSize: 12, color: s.t > 0 ? "#C7F94C" : "#FF8888", fontWeight: 600 }}>
                    {s.t > 0 ? "↑" : "↓"} {Math.abs(s.t)}{typeof s.t === "number" && s.l !== "Vote streak" ? "%" : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// 3D Podium component
const Podium = () => {
  const top3 = [
    { r: 2, name: "wht1ng", kills: "76,440", hue: 320 },
    { r: 1, name: "Maxxor_", kills: "84,212", hue: 220 },
    { r: 3, name: "LeoFr", kills: "71,308", hue: 30 },
  ];
  const sizes = { 1: 280, 2: 220, 3: 180 };
  const colors = { 1: "#C7F94C", 2: "#E2E2DC", 3: "#E89B5E" };
  return (
    <div style={{
      padding: "48px 32px 0",
      borderRadius: 32,
      background: "linear-gradient(180deg, #0F1A47 0%, #0A1235 100%)",
      position: "relative", overflow: "hidden",
    }}>
      {/* starfield */}
      <svg viewBox="0 0 800 200" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: 200, opacity: 0.6 }}>
        {Array.from({length: 40}).map((_,i) => (
          <circle key={i} cx={Math.random()*800} cy={Math.random()*200} r={Math.random()*1.2} fill="#fff" opacity={Math.random()*0.8+0.2}/>
        ))}
      </svg>

      <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 16, paddingTop: 40, paddingBottom: 0, minHeight: 360 }}>
        {top3.map((p, i) => (
          <div key={p.r} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
            transform: p.r === 1 ? "translateY(-32px)" : "none",
          }}>
            <div style={{ position: "relative" }}>
              <Avatar name={p.name} size={p.r === 1 ? 84 : 64} hue={p.hue}/>
              {p.r === 1 && (
                <div style={{
                  position: "absolute", top: -32, left: "50%", transform: "translateX(-50%) rotate(-12deg)",
                  background: "#C7F94C", color: "#1A2400",
                  padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                  boxShadow: "0 4px 12px rgba(199,249,76,0.6)",
                }}>👑 CHAMPION</div>
              )}
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--f-display)", fontSize: 18, fontWeight: 600, color: "#fff", letterSpacing: "-0.01em" }}>{p.name}</div>
              <div className="num" style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{p.kills} kills</div>
            </div>
            {/* 3D voxel podium block */}
            <div style={{ position: "relative", height: sizes[p.r], width: 180 }}>
              {/* top face */}
              <div style={{
                position: "absolute", top: 0, left: 20, right: -20,
                height: 18, transform: "skewX(-45deg)",
                background: `linear-gradient(90deg, ${colors[p.r]}, ${colors[p.r]}dd)`,
                transformOrigin: "left",
                borderRadius: "4px 4px 0 0",
              }}/>
              {/* right face */}
              <div style={{
                position: "absolute", top: 9, right: -20, bottom: 0, width: 18,
                background: `linear-gradient(180deg, ${colors[p.r]}99, ${colors[p.r]}66)`,
                transform: "skewY(-45deg)", transformOrigin: "top",
              }}/>
              {/* front face */}
              <div style={{
                position: "absolute", top: 18, left: 0, right: 0, bottom: 0,
                background: `linear-gradient(180deg, ${colors[p.r]}, ${colors[p.r]}aa)`,
                borderRadius: "0 0 4px 4px",
                display: "flex", alignItems: "flex-start", justifyContent: "center",
                paddingTop: 18,
                fontFamily: "var(--f-display)", fontWeight: 700, fontSize: p.r === 1 ? 72 : 56,
                color: "rgba(0,0,0,0.85)", letterSpacing: "-0.04em",
                boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.15)",
              }}>{p.r}</div>
              {/* highlight */}
              <div style={{
                position: "absolute", top: 24, left: 12, bottom: 12, width: 4,
                background: "rgba(255,255,255,0.3)",
                borderRadius: 2,
              }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Detail page for a single category
const RankingDetail = ({ category, setCategory, mode, setRoute }) => {
  const [period, setPeriod] = useStateRk("season");
  const players = Array.from({ length: 12 }).map((_, i) => ({
    r: i + 4,
    name: ["Tarpan","crv_","Joël_","NicoMC","LesGars","Iris","mxlk","Ren_","Pellos","KazikFR","NoName","BlackEye"][i],
    val: Math.round((84212 / (i + 1.5)) * 0.6).toLocaleString(),
    delta: [+12, -3, +5, +1, -8, 0, +21, -2, +4, +7, -1, -5][i],
    hue: [220, 30, 320, 200, 60, 0, 140, 280, 90, 320, 180, 40][i],
  }));

  return (
    <div className="page" data-screen-label="10 Rankings · Detail">
      <section style={{ padding: "32px 0 0" }}>
        <div className="container">
          <button onClick={() => setCategory(null)} className="nav-link" style={{ marginBottom: 24 }}>
            <Icons.ChevronRight size={14} style={{ transform: "rotate(180deg)" }}/>
            All categories
          </button>
          <div className="between" style={{ flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="eyebrow">Rankings · {category.t}</span>
              <h1 className="h-1 mt-12" style={{ margin: 0 }}>{category.t}</h1>
              <p className="body-lg mt-12" style={{ margin: 0, maxWidth: 480 }}>{category.d}</p>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <Tabs value={period} onChange={setPeriod} items={[
                { id: "season", label: "Season 4" },
                { id: "month", label: "30 days" },
                { id: "alltime", label: "All time" },
              ]}/>
            </div>
          </div>
        </div>
      </section>

      {/* Podium */}
      <section style={{ padding: "32px 0 48px" }}>
        <div className="container">
          <Podium/>
        </div>
      </section>

      {/* Your relative position */}
      <section style={{ paddingBottom: 32 }}>
        <div className="container">
          <div className="card card-lg" style={{
            padding: 24, background: "var(--ink)", color: "#fff",
            border: "1px solid var(--ink)",
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center",
          }}>
            <div className="row" style={{ gap: 16 }}>
              <Avatar name="Léo" size={56} hue={200}/>
              <div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>Your position</div>
                <div className="h-2" style={{ margin: 0, color: "#fff" }}>#147 <span style={{ fontSize: 16, color: "#C7F94C", marginLeft: 8 }}>↑ 12</span></div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Distance to top 100</div>
              <div style={{ position: "relative", height: 8, borderRadius: 99, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "68%", background: "linear-gradient(90deg, #2A5BFF, #C7F94C)" }}/>
              </div>
              <div className="row mt-8" style={{ justifyContent: "space-between", fontSize: 12 }}>
                <span style={{ color: "rgba(255,255,255,0.6)" }}>You · 38,402 kills</span>
                <span style={{ color: "rgba(255,255,255,0.6)" }}>Top 100 · 47,210 kills (8,808 to go)</span>
              </div>
            </div>
            <Pill variant="lime" size="md" iconRight={Icons.ArrowRight}>Climb</Pill>
          </div>
        </div>
      </section>

      {/* Rewards per tier */}
      <section style={{ paddingBottom: 48 }}>
        <div className="container">
          <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
            {[
              { t: "Top 1", r: "5,000 gems + Champion title", c: "#FFB800" },
              { t: "Top 3", r: "2,500 gems + 2 cosmetics", c: "#C7F94C" },
              { t: "Top 10", r: "1,000 gems + 1 cosmetic", c: "#6B8FFF" },
              { t: "Top 100", r: "300 gems + badge", c: "var(--muted)" },
            ].map(t => (
              <div key={t.t} className="card" style={{ padding: 16, background: "var(--surface)", display: "flex", gap: 12, alignItems: "center", minWidth: 220, flex: 1 }}>
                <span style={{ width: 32, height: 32, borderRadius: 8, background: t.c, color: "#1A2400", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <Icons.Trophy size={14}/>
                </span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.t}</div>
                  <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>{t.r}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top 100 table — simplified */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container">
          <div className="between" style={{ marginBottom: 16 }}>
            <h3 className="h-3" style={{ margin: 0 }}>Top 100</h3>
            <div className="row" style={{ gap: 8 }}>
              <div style={{ position: "relative" }}>
                <Icons.Search size={14} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }}/>
                <input className="input" style={{ paddingLeft: 36, width: 240 }} placeholder="Search player..."/>
              </div>
              <Pill variant="ghost" size="md" icon={Icons.Filter}>Filter</Pill>
            </div>
          </div>
          <div className="card card-lg" style={{ overflow: "hidden" }}>
            {/* header */}
            <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 120px 120px 100px", padding: "12px 20px", borderBottom: "1px solid var(--border)", background: "var(--surface-2)", fontSize: 12, color: "var(--muted)", fontWeight: 500, letterSpacing: "0.02em", textTransform: "uppercase" }}>
              <span>Rank</span>
              <span>Player</span>
              <span style={{ textAlign: "right" }}>Kills</span>
              <span style={{ textAlign: "right" }}>Trend</span>
              <span style={{ textAlign: "right" }}></span>
            </div>
            {players.map(p => (
              <div key={p.r} style={{
                display: "grid", gridTemplateColumns: "60px 1fr 120px 120px 100px",
                padding: "14px 20px", borderBottom: "1px solid var(--border)", alignItems: "center",
              }}>
                <span className="num" style={{ fontSize: 16, fontWeight: 600 }}>#{p.r}</span>
                <span className="row" style={{ gap: 12 }}>
                  <Avatar name={p.name} size={32} hue={p.hue}/>
                  <span style={{ fontWeight: 500 }}>{p.name}</span>
                </span>
                <span className="num" style={{ textAlign: "right", fontSize: 14, fontWeight: 600 }}>{p.val}</span>
                <span style={{ textAlign: "right" }}>
                  <span className="num" style={{
                    fontSize: 12, fontWeight: 600,
                    color: p.delta > 0 ? "var(--good)" : p.delta < 0 ? "var(--danger)" : "var(--muted)",
                  }}>{p.delta > 0 ? "↑" : p.delta < 0 ? "↓" : "—"} {Math.abs(p.delta)}</span>
                </span>
                <span style={{ textAlign: "right" }}>
                  <button className="nav-link" style={{ height: 28, padding: "0 10px", fontSize: 12 }}>View</button>
                </span>
              </div>
            ))}
            <div style={{ padding: 20, textAlign: "center" }}>
              <Pill variant="ghost" size="md">Load more</Pill>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

window.RankingPage = RankingPage;
