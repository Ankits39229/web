import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { GAMEMODES, PLATFORMS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container" style={{ padding: "72px 28px 32px" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr", gap: 48, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="brand" style={{ color: "#fff", fontSize: 20 }}>
              <span className="brand-logo" />
              <span>hyping</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.7)", margin: 0, maxWidth: 320 }}>
              The largest French-speaking Minecraft community. Four worlds, one server, live since 2020. Play on PC, console, mobile.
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
                <span style={{ width: 7, height: 7, borderRadius: 99, background: "#C7F94C", boxShadow: "0 0 6px #C7F94C" }} />
                1,247 players online
              </span>
              <span>·</span>
              <span>EU & NA · Java + Bedrock</span>
            </div>
          </div>

          <div>
            <h4>Play</h4>
            {GAMEMODES.map((m) => (
              <Link key={m.id} href={`/fr/gamemode/${m.id}`}>{m.name}</Link>
            ))}
          </div>
          <div>
            <h4>Connect</h4>
            {PLATFORMS.map((p) => (
              <Link key={p.id} href={`/fr/connect/${p.id}`}>{p.name}</Link>
            ))}
          </div>
          <div>
            <h4>Site</h4>
            <Link href="/fr/shop">Shop</Link>
            <Link href="/fr/vote">Vote</Link>
            <Link href="/fr/ranking">Rankings</Link>
            <Link href="/fr/wiki">Wiki</Link>
            <Link href="/fr/blog">Blog</Link>
            <a href="#">Status</a>
          </div>
          <div>
            <h4>Legal</h4>
            <Link href="/fr/legal/terms">Terms</Link>
            <Link href="/fr/legal/privacy">Privacy</Link>
            <Link href="/fr/legal/refund">Refund policy</Link>
            <Link href="/fr/legal/notice">Legal notice</Link>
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
}
