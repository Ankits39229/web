/* global React, Icons, Pill, Avatar, Voxel */
// Header (sticky pill) + mega menu + Footer

const { useState, useRef, useEffect } = React;

const GAMEMODES = [
  { id: "pvp", name: "Survival PvP", desc: "Hardcore loot raids, factions, war", icon: Icons.Sword, hue: 0 },
  { id: "skyblock", name: "Skyblock", desc: "Cozy island progression & economy", icon: Icons.Cube, hue: 200 },
  { id: "oneblock", name: "OneBlock", desc: "One block. Infinite worlds.", icon: Icons.Pickaxe, hue: 120 },
  { id: "earth", name: "Earth", desc: "Real-world map. Build your nation.", icon: Icons.Globe, hue: 30 },
];

const PLATFORMS = [
  { id: "java", name: "Java Edition", desc: "PC · macOS · Linux", icon: Icons.Monitor },
  { id: "bedrock", name: "Bedrock (PC)", desc: "Windows store version", icon: Icons.Monitor },
  { id: "mobile", name: "iOS & Android", desc: "Tap to connect", icon: Icons.Mobile },
  { id: "ps", name: "PlayStation", desc: "PS4 & PS5", icon: Icons.Gamepad },
  { id: "xbox", name: "Xbox", desc: "Series X|S, One", icon: Icons.Gamepad },
  { id: "switch", name: "Nintendo Switch", desc: "Joy-Con friendly", icon: Icons.Switch },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "play", label: "Play", mega: "modes" },
  { id: "connect", label: "Connect", mega: "platforms" },
  { id: "shop", label: "Shop" },
  { id: "vote", label: "Vote" },
  { id: "ranking", label: "Rankings" },
  { id: "wiki", label: "Wiki" },
  { id: "blog", label: "Blog" },
];

const Header = ({ route, setRoute, theme, setTheme, user, openDashboard }) => {
  const [mega, setMega] = useState(null);
  const closeTimer = useRef();

  const openMega = (id) => {
    clearTimeout(closeTimer.current);
    setMega(id);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(null), 150);
  };

  return (
    <div className="hdr-wrap">
      <div className="hdr">
        <div className="brand" onClick={() => setRoute("home")} style={{ cursor: "pointer" }}>
          <span className="brand-logo" />
          <span>hyping</span>
          <span className="badge badge-soft" style={{ marginLeft: 4, fontSize: 10 }}>FR</span>
        </div>

        <nav className="row" style={{ gap: 2, flex: 1, justifyContent: "center" }}>
          {NAV.slice(0, 5).map((n) => (
            <div key={n.id} style={{ position: "relative" }}
              onMouseEnter={n.mega ? () => openMega(n.mega) : undefined}
              onMouseLeave={n.mega ? closeMega : undefined}
            >
              <button
                className={`nav-link ${route === n.id ? "active" : ""}`}
                onClick={() => {
                  if (n.mega) { setMega(mega === n.mega ? null : n.mega); }
                  else { setRoute(n.id); setMega(null); }
                }}
              >
                {n.label}
                {n.mega && <Icons.ChevronDown size={14} />}
              </button>
              {n.mega && mega === n.mega && (
                <div className="mega"
                  onMouseEnter={() => openMega(n.mega)}
                  onMouseLeave={closeMega}
                >
                  {(n.mega === "modes" ? GAMEMODES : PLATFORMS).map((m) => (
                    <button key={m.id} className="mega-item" onClick={() => { setRoute(n.mega === "modes" ? "gamemode" : "platform"); setMega(null); }}
                      style={{
                        display: "flex", alignItems: "flex-start", gap: 14,
                        padding: 12, borderRadius: 14,
                        background: "transparent", border: "none",
                        cursor: "pointer", textAlign: "left",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <span style={{
                        width: 38, height: 38, borderRadius: 10,
                        background: "var(--bg-blue)", color: "var(--blue)",
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        <m.icon size={18} />
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{m.name}</span>
                        <span style={{ fontSize: 12.5, color: "var(--muted)" }}>{m.desc}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="row" style={{ gap: 6 }}>
          <button className="nav-link" title="Search" style={{ width: 36, padding: 0, justifyContent: "center" }}>
            <Icons.Search size={16} />
          </button>
          <button className="nav-link" title="Theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} style={{ width: 36, padding: 0, justifyContent: "center" }}>
            {theme === "dark" ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
          </button>
          {user ? (
            <button onClick={openDashboard} title="Your dashboard" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer" }}>
              <Avatar name={user.name} size={36} hue={210} />
            </button>
          ) : (
            <Pill variant="primary" size="md" iconRight={Icons.ArrowRight} onClick={() => setRoute("home")}>Play now</Pill>
          )}
        </div>
      </div>
    </div>
  );
};

const Footer = ({ setRoute }) => (
  <footer className="foot">
    <div className="container" style={{ padding: "72px 28px 32px" }}>
      {/* About moved here from home */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr", gap: 48, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="brand" style={{ color: "#fff", fontSize: 20 }}>
            <span className="brand-logo" />
            <span>hyping</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.7)", margin: 0, maxWidth: 320 }}>
            The largest French-speaking Minecraft community. Four worlds, one server,
            live since 2020. Play on PC, console, mobile.
          </p>
          <div className="row" style={{ gap: 10, marginTop: 8 }}>
            <a href="#" style={{
              padding: "10px 16px", borderRadius: 999,
              background: "#5865F2", color: "#fff",
              display: "inline-flex", alignItems: "center", gap: 8,
              fontSize: 14, fontWeight: 500,
            }}>
              <Icons.Discord size={16} />
              Join 40k on Discord
            </a>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 12, color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: "#C7F94C", boxShadow: "0 0 6px #C7F94C" }}/>
              1,247 players online
            </span>
            <span>·</span>
            <span>EU & NA · Java + Bedrock</span>
          </div>
        </div>

        <div>
          <h4>Play</h4>
          {GAMEMODES.map(m => <a key={m.id} href="#" onClick={(e)=>{e.preventDefault(); setRoute("gamemode");}}>{m.name}</a>)}
        </div>
        <div>
          <h4>Connect</h4>
          {PLATFORMS.slice(0,6).map(p => <a key={p.id} href="#" onClick={(e)=>{e.preventDefault(); setRoute("platform");}}>{p.name}</a>)}
        </div>
        <div>
          <h4>Site</h4>
          <a href="#" onClick={(e)=>{e.preventDefault(); setRoute("shop");}}>Shop</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); setRoute("vote");}}>Vote</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); setRoute("ranking");}}>Rankings</a>
          <a href="#">Wiki</a>
          <a href="#">Blog</a>
          <a href="#">Status</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Refund policy</a>
          <a href="#">Legal notice</a>
          <a href="#">Contact</a>
        </div>
      </div>

      <div className="divider" style={{ background: "rgba(255,255,255,0.1)", margin: "48px 0 24px" }} />

      <div className="between" style={{ flexWrap: "wrap", gap: 16 }}>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
          © 2026 Hyping · Made by players, for players · Not affiliated with Mojang AB
        </div>
        <div className="row" style={{ gap: 8 }}>
          <span className="pill" style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.7)" }}>
            <span className="dot" style={{ background: "#C7F94C", boxShadow: "0 0 0 3px rgba(199,249,76,0.2)" }} />
            All systems operational
          </span>
        </div>
      </div>
    </div>
  </footer>
);

Object.assign(window, { Header, Footer, GAMEMODES, PLATFORMS });
