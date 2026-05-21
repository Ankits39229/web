"use client";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { Voxel } from "@/components/ui/Voxel";
import { Pill } from "@/components/ui/Pill";

export function StubPage({
  eyebrow,
  title,
  subtitle,
  effort,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  effort: "S" | "M" | "L" | "XL";
}) {
  return (
    <div className="page">
      <section style={{ padding: "64px 0 32px" }}>
        <div className="container">
          <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
            <span className="pill">
              <span className="dot" style={{ background: "var(--warn)", boxShadow: "0 0 0 3px rgba(245,158,11,0.18)" }} />
              In design · Phase 3
            </span>
            <span className="pill"><Icons.Bolt size={12} /> Effort: {effort}</span>
          </div>
          <span className="eyebrow" style={{ display: "block", marginTop: 24 }}>{eyebrow}</span>
          <h1 className="h-1" style={{ margin: "12px 0 0" }}>{title}</h1>
          <p className="body-lg" style={{ margin: "12px 0 0", maxWidth: 600 }}>{subtitle}</p>
          <div className="row" style={{ gap: 8, marginTop: 24, flexWrap: "wrap" }}>
            <Link href="/fr"><Pill variant="primary" size="md" icon={<Icons.ArrowRight />}>Back to home</Pill></Link>
            <Link href="/fr/shop"><Pill variant="ghost" size="md" icon={<Icons.Cart />}>Visit shop</Pill></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card card-lg" style={{ padding: 0, overflow: "hidden", background: "var(--surface)" }}>
            <Voxel label="layout in progress" h={420} accent="blue" />
            <div style={{ padding: 32 }}>
              <span className="eyebrow">Scope per brief</span>
              <h3 className="h-3" style={{ margin: "8px 0 12px" }}>This zone is part of the 16-zone redesign roadmap.</h3>
              <p className="body" style={{ margin: 0, maxWidth: 600 }}>
                The design system, layout shell, header, footer and pseudo prompt are already wired in.
                Page-level content (cards, listings, article layout) is scheduled in Phase 3 — high-fi
                mockups for remaining zones — before code integration in Phase 4.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
