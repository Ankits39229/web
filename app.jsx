/* global React, ReactDOM, Icons, Pill, Header, Footer, HomePage, ShopPage, GamemodePage, RankingPage, VotePage, PlatformPage, PseudoModal, MiniDashboard, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakColor, TweakToggle */

const { useState, useEffect } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "lime",
  "accentHex": "#C7F94C",
  "density": "comfortable",
  "blueRatio": "balanced",
  "showVoxelPlaceholders": true,
  "headerStyle": "glass"
}/*EDITMODE-END*/;

const App = () => {
  const [t, setTweak] = useTweaks(DEFAULTS);
  const [route, setRoute] = useState("home");
  const [theme, setTheme] = useState("light");
  const [showPseudo, setShowPseudo] = useState(false);
  const [showDash, setShowDash] = useState(false);
  const [user, setUser] = useState({ name: "Léo_M", confirmed: false });

  useEffect(() => { document.documentElement.style.scrollBehavior = "smooth"; }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [route]);

  // Apply tweaks to CSS vars
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--lime", t.accentHex || "#C7F94C");
    if (t.density === "compact") {
      r.style.setProperty("--container", "1120px");
    } else if (t.density === "spacious") {
      r.style.setProperty("--container", "1280px");
    } else {
      r.style.setProperty("--container", "1200px");
    }
  }, [t.accentHex, t.density]);

  // Show pseudo on first checkout-y action
  useEffect(() => {
    if ((route === "shop" || route === "vote") && !user.confirmed) {
      const id = setTimeout(() => setShowPseudo(true), 800);
      return () => clearTimeout(id);
    }
  }, [route, user.confirmed]);

  const Page =
    route === "home" ? HomePage :
    route === "shop" ? ShopPage :
    route === "gamemode" ? GamemodePage :
    route === "ranking" ? RankingPage :
    route === "vote" ? VotePage :
    route === "platform" ? PlatformPage :
    HomePage;

  return (
    <div>
      <Header
        route={route}
        setRoute={setRoute}
        theme={theme}
        setTheme={setTheme}
        user={user.confirmed ? user : null}
        openDashboard={() => setShowDash(true)}
      />

      {/* Sticky announcement banner */}
      <Banner setRoute={setRoute}/>

      <Page setRoute={setRoute}/>
      <Footer setRoute={setRoute}/>

      <PseudoModal
        open={showPseudo}
        onClose={() => setShowPseudo(false)}
        onConfirm={() => { setUser({ ...user, confirmed: true }); setShowPseudo(false); }}
      />
      <MiniDashboard
        open={showDash}
        onClose={() => setShowDash(false)}
        setRoute={setRoute}
      />

      <TweaksPanel title="Tweaks" defaultOpen={false}>
        <TweakSection title="Look & feel">
          <TweakColor
            label="Accent color"
            value={t.accentHex}
            options={["#C7F94C", "#2A5BFF", "#FF6B35", "#FF3D8C", "#A78BFA"]}
            onChange={(v) => setTweak("accentHex", v)}
          />
          <TweakRadio
            label="Density"
            value={t.density}
            options={["compact", "comfortable", "spacious"]}
            onChange={(v) => setTweak("density", v)}
          />
          <TweakRadio
            label="Blue ratio"
            value={t.blueRatio}
            options={["minimal", "balanced", "heavy"]}
            onChange={(v) => setTweak("blueRatio", v)}
          />
        </TweakSection>
        <TweakSection title="Navigate prototype">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {[
              ["home", "Home"],
              ["shop", "Shop"],
              ["gamemode", "Gamemode"],
              ["ranking", "Rankings"],
              ["vote", "Vote"],
              ["platform", "Platform"],
            ].map(([id, label]) => (
              <button key={id} onClick={() => setRoute(id)} style={{
                padding: "10px 12px", borderRadius: 12,
                background: route === id ? "var(--ink)" : "var(--surface-2)",
                color: route === id ? "#fff" : "var(--ink-2)",
                border: "1px solid var(--border)",
                fontSize: 13, fontWeight: 500, cursor: "pointer", textAlign: "left",
              }}>{label}</button>
            ))}
          </div>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            <button onClick={() => setShowPseudo(true)} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start", width: "100%" }}>
              <Icons.Users size={14}/> Show pseudo modal
            </button>
            <button onClick={() => setShowDash(true)} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start", width: "100%" }}>
              <Icons.Cog size={14}/> Show mini-dashboard
            </button>
            <button onClick={() => setUser({ ...user, confirmed: !user.confirmed })} className="btn btn-ghost btn-sm" style={{ justifyContent: "flex-start", width: "100%" }}>
              <Icons.Sparkles size={14}/> Toggle signed-in ({user.confirmed ? "ON" : "OFF"})
            </button>
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

const Banner = ({ setRoute }) => {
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
      <Icons.Sparkles size={14} style={{ color: "#C7F94C", flexShrink: 0 }}/>
      <span>
        <strong>Season 4 — Echo</strong> is live.
        <span style={{ opacity: 0.7, marginLeft: 8 }}>Fresh PvP map, new ranking tiers, S4 cosmetic chest in the shop.</span>
      </span>
      <div style={{ flex: 1 }}/>
      <button onClick={() => setRoute("gamemode")} style={{
        padding: "5px 12px", borderRadius: 999, border: "none",
        background: "rgba(255,255,255,0.18)", color: "#fff", fontSize: 12, fontWeight: 500, cursor: "pointer",
        display: "inline-flex", alignItems: "center", gap: 6,
      }}>Read more <Icons.ArrowRight size={12}/></button>
      <button onClick={() => setShow(false)} style={{
        width: 24, height: 24, borderRadius: 999, border: "none",
        background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icons.Close size={12}/>
      </button>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
