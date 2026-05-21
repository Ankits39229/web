import type { ReactNode } from "react";

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  center,
  action,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  center?: boolean;
  action?: ReactNode;
}) => (
  <div className={`section-title ${center ? "center" : ""}`} style={{ width: "100%" }}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    {title && <h2 className="h-1" style={{ margin: 0 }}>{title}</h2>}
    {subtitle && <p className="body-lg" style={{ margin: 0, maxWidth: 600 }}>{subtitle}</p>}
    {action && <div style={{ marginTop: 8 }}>{action}</div>}
  </div>
);
