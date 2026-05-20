"use client";
import type { CSSProperties, ReactNode } from "react";

export const Pill = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  onClick,
  style,
  className = "",
}: {
  children?: ReactNode;
  variant?: "primary" | "lime" | "blue" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconRight?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
  className?: string;
}) => {
  const cn = `btn btn-${variant} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""} ${className}`;
  return (
    <button className={cn} onClick={onClick} style={style}>
      {icon}
      {children}
      {iconRight}
    </button>
  );
};

export const SplitCTA = ({
  children,
  icon,
  onClick,
}: {
  children?: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}) => (
  <button className="btn-split" onClick={onClick}>
    <span className="label">{children}</span>
    <span className="icon">{icon ?? <DefaultSplitIcon />}</span>
  </button>
);

function DefaultSplitIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
