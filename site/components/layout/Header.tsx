"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "@/components/ui/Icons";
import { Pill } from "@/components/ui/Pill";
import { Avatar } from "@/components/ui/Avatar";
import { GAMEMODES, PLATFORMS } from "@/lib/constants";
import { useApp } from "@/lib/AppContext";

type MegaKey = "modes" | "platforms" | null;

const NAV = [
  { id: "home", label: "Home", href: "/fr" },
  { id: "play", label: "Play", mega: "modes" as const },
  { id: "connect", label: "Connect", mega: "platforms" as const },
  { id: "shop", label: "Shop", href: "/fr/shop" },
  { id: "vote", label: "Vote", href: "/fr/vote" },
];

export function Header() {
  const [mega, setMega] = useState<MegaKey>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const { user, openDash } = useApp();

  const openMega = (id: MegaKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(id);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(null), 150);
  };

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/fr") return pathname === "/fr";
    return pathname?.startsWith(href);
  };

  return (
    <div className="hdr-wrap">
      <div className="hdr">
        <Link href="/fr" className="brand" style={{ cursor: "pointer" }}>
          <span className="brand-logo" />
          <span>hyping</span>
          <span className="badge badge-soft" style={{ marginLeft: 4, fontSize: 10 }}>FR</span>
        </Link>

        <nav className="row" style={{ gap: 2, flex: 1, justifyContent: "center" }}>
          {NAV.map((n) => (
            <div
              key={n.id}
              style={{ position: "relative" }}
              onMouseEnter={n.mega ? () => openMega(n.mega!) : undefined}
              onMouseLeave={n.mega ? closeMega : undefined}
            >
              {n.href ? (
                <Link href={n.href} className={`nav-link ${isActive(n.href) ? "active" : ""}`}>
                  {n.label}
                </Link>
              ) : (
                <button
                  className="nav-link"
                  onClick={() => setMega(mega === n.mega ? null : n.mega!)}
                >
                  {n.label}
                  <Icons.ChevronDown size={14} />
                </button>
              )}
              {n.mega && mega === n.mega && (
                <div
                  className="mega"
                  onMouseEnter={() => openMega(n.mega!)}
                  onMouseLeave={closeMega}
                >
                  {(n.mega === "modes" ? GAMEMODES : PLATFORMS).map((m) => {
                    const href = n.mega === "modes" ? `/fr/gamemode/${m.id}` : `/fr/connect/${m.id}`;
                    return (
                      <Link
                        key={m.id}
                        href={href}
                        onClick={() => setMega(null)}
                        style={{
                          display: "flex", alignItems: "flex-start", gap: 14,
                          padding: 12, borderRadius: 14,
                          background: "transparent", border: "none",
                          textDecoration: "none",
                        }}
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
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="row" style={{ gap: 6 }}>
          <button className="nav-link" title="Search" style={{ width: 36, padding: 0, justifyContent: "center" }}>
            <Icons.Search size={16} />
          </button>
          <button
            className="nav-link"
            title="Theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            style={{ width: 36, padding: 0, justifyContent: "center" }}
          >
            {theme === "dark" ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
          </button>
          {user.confirmed ? (
            <button onClick={openDash} title="Your dashboard" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer" }}>
              <Avatar name={user.name} size={36} hue={210} />
            </button>
          ) : (
            <Link href="/fr/gamemode/pvp">
              <Pill variant="primary" size="md" iconRight={<Icons.ArrowRight />}>Play now</Pill>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
