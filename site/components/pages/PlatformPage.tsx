"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icons } from "@/components/ui/Icons";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { Pill } from "@/components/ui/Pill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs } from "@/components/ui/Tabs";
import { type Platform } from "@/lib/constants";

type Info = {
  label: string;
  primary: string;
  port?: string;
  dnsA?: string;
  dnsB?: string;
};

const PLATFORM_INFO: Record<Platform["id"], Info> = {
  java: { label: "Java Edition · PC", primary: "play.hyping.fr", dnsA: "108.61.187.42", dnsB: "108.61.187.43" },
  bedrock: { label: "Bedrock · PC", primary: "bedrock.hyping.fr", port: "19132" },
  mobile: { label: "Mobile · iOS / Android", primary: "bedrock.hyping.fr", port: "19132" },
  ps: { label: "PlayStation 4 / 5", primary: "Featured Server" },
  xbox: { label: "Xbox One / Series X|S", primary: "Featured Server" },
  switch: { label: "Nintendo Switch", primary: "Featured Server" },
};

export function PlatformPage({ initialPlatform }: { initialPlatform: Platform["id"] }) {
  const router = useRouter();
  const [copied, setCopied] = useState<string | null>(null);
  const p = PLATFORM_INFO[initialPlatform];

  const copy = (s: string, k: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) navigator.clipboard.writeText(s);
    setCopied(k);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <div className="page">
      <section style={{ padding: "32px 0" }}>
        <div className="container">
          <span className="eyebrow">Connect</span>
          <h1 className="h-1" style={{ margin: "12px 0 0" }}>How to join Hyping from your device.</h1>
          <p className="body-lg" style={{ margin: "12px 0 0", maxWidth: 540 }}>
            Pick your platform. Watch the 30-second tutorial. Be in-game by the next minute.
          </p>
          <div style={{ marginTop: 24 }}>
            <Tabs
              value={initialPlatform}
              onChange={(id) => router.push(`/fr/connect/${id}`)}
              items={[
                { id: "java", label: "Java PC", icon: <Icons.Monitor /> },
                { id: "bedrock", label: "Bedrock PC", icon: <Icons.Monitor /> },
                { id: "mobile", label: "Mobile", icon: <Icons.Mobile /> },
                { id: "ps", label: "PlayStation", icon: <Icons.Gamepad /> },
                { id: "xbox", label: "Xbox", icon: <Icons.Gamepad /> },
                { id: "switch", label: "Switch", icon: <Icons.Switch /> },
              ]}
              size="lg"
            />
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 64 }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 380px", gap: 32 }}>
          <div>
            <VideoLoop label={`${p.label} · 0:30 tutorial`} h={480} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 32 }}>
              {[
                { n: "01", t: "Open Minecraft", d: "Launch the game on your device, sign in." },
                { n: "02", t: "Add server", d: "Paste the address — we'll show the exact button next." },
                { n: "03", t: "Hit play", d: "Server appears in your list. Join, pick a world." },
              ].map((s) => (
                <div key={s.n} className="card" style={{ padding: 20, background: "var(--surface)" }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>STEP {s.n}</span>
                  <div className="h-4" style={{ marginTop: 8 }}>{s.t}</div>
                  <p className="body-sm" style={{ margin: "8px 0 0" }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-lg" style={{ padding: 28, background: "var(--surface)", height: "fit-content", position: "sticky", top: 100 }}>
            <span className="eyebrow">Server details</span>
            <div className="h-3" style={{ marginTop: 12 }}>{p.label}</div>
            <div className="divider" style={{ marginTop: 20 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
              <CopyRow label="Primary address" value={p.primary} k="p" copied={copied} copy={copy} />
              {p.port && <CopyRow label="Port" value={p.port} k="port" copied={copied} copy={copy} />}
              {p.dnsA && <CopyRow label="DNS · Primary" value={p.dnsA} k="dnsA" copied={copied} copy={copy} small />}
              {p.dnsB && <CopyRow label="DNS · Secondary" value={p.dnsB} k="dnsB" copied={copied} copy={copy} small />}
            </div>
            <div className="divider" style={{ marginTop: 20 }} />
            <div style={{ marginTop: 20 }}>
              <Pill variant="lime" size="md" icon={<Icons.Play />}>Play now</Pill>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Once you're in" title="Here's what you can do." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 32 }}>
            {[
              { i: Icons.Sword, t: "Jump into PvP", d: "Type /pvp or use the lobby NPC." },
              { i: Icons.Cube, t: "Start a Skyblock", d: "/island create — and you're set." },
              { i: Icons.Cart, t: "Open the shop", d: "Use /shop in-game or visit shop online." },
              { i: Icons.Discord, t: "Link Discord", d: "/discord — sync ranks, get pings." },
            ].map((c) => (
              <div key={c.t} className="card card-lg" style={{ padding: 24, background: "var(--surface)" }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, background: "var(--bg-blue)", color: "var(--blue)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <c.i size={18} />
                </span>
                <div className="h-4" style={{ marginTop: 16 }}>{c.t}</div>
                <p className="body-sm" style={{ margin: "8px 0 0" }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CopyRow({ label, value, k, copied, copy, small }: { label: string; value: string; k: string; copied: string | null; copy: (s: string, k: string) => void; small?: boolean }) {
  return (
    <div>
      <div className="body-sm" style={{ margin: 0, fontSize: 12 }}>{label}</div>
      <button
        onClick={() => copy(value, k)}
        style={{
          width: "100%", textAlign: "left", marginTop: 6,
          padding: small ? "10px 14px" : "12px 14px", borderRadius: 12,
          background: "var(--surface-2)", border: "1px solid var(--border)",
          fontFamily: "var(--f-mono)", fontSize: small ? 13 : 14, cursor: "pointer",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          color: "var(--ink)",
        }}
      >
        <span>{value}</span>
        <span style={{ color: copied === k ? "var(--good)" : "var(--muted)" }}>
          {copied === k ? <Icons.Check size={14} /> : <Icons.Copy size={14} />}
        </span>
      </button>
    </div>
  );
}
