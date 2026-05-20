"use client";
import Link from "next/link";
import { Icons } from "@/components/ui/Icons";
import { Pill } from "@/components/ui/Pill";
import { Voxel } from "@/components/ui/Voxel";

export default function NotFound() {
  return (
    <div className="page">
      <section style={{ padding: "96px 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, alignItems: "center" }}>
          <div>
            <span className="eyebrow">Error 404</span>
            <h1 className="h-display" style={{ margin: "12px 0 16px", fontSize: "clamp(64px, 9vw, 140px)" }}>404.</h1>
            <p className="body-lg" style={{ margin: 0, maxWidth: 480 }}>
              That world doesn&apos;t exist on the server. The address probably got renamed, or this is a season-1 link.
            </p>
            <div className="row" style={{ gap: 8, marginTop: 24 }}>
              <Link href="/fr"><Pill variant="primary" size="md" icon={<Icons.ArrowRight />}>Back to home</Pill></Link>
              <Link href="/fr/shop"><Pill variant="ghost" size="md" icon={<Icons.Cart />}>Shop</Pill></Link>
            </div>
          </div>
          <Voxel label="404 — lost in voxel space" h={360} accent="blue" />
        </div>
      </section>
    </div>
  );
}
