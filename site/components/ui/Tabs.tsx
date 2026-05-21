"use client";
import type { CSSProperties, ReactNode } from "react";

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: number;
};

export const Tabs = ({
  items,
  value,
  onChange,
  size = "md",
}: {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  size?: "md" | "lg";
}) => (
  <div className="tabs">
    {items.map((it) => {
      const active = value === it.id;
      const style: CSSProperties | undefined = size === "lg" ? { height: 40, padding: "0 16px", fontSize: 14 } : undefined;
      return (
        <button
          key={it.id}
          className={`tab ${active ? "active" : ""}`}
          onClick={() => onChange(it.id)}
          style={style}
        >
          {it.icon}
          {it.label}
          {it.count != null && <span className="muted" style={{ marginLeft: 4, fontSize: 12 }}>{it.count}</span>}
        </button>
      );
    })}
  </div>
);
