import type { CSSProperties, ReactNode } from "react";

type IconProps = {
  d?: string | ReactNode;
  size?: number;
  sw?: number;
  fill?: string;
  style?: CSSProperties;
};

const Icon = ({ d, size = 16, sw = 2, fill = "none", style }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

type P = Omit<IconProps, "d">;

export const Icons = {
  ArrowRight: (p: P) => <Icon {...p} d="M5 12h14M13 6l6 6-6 6" />,
  ArrowUpRight: (p: P) => <Icon {...p} d="M7 17 17 7M8 7h9v9" />,
  ChevronDown: (p: P) => <Icon {...p} d="m6 9 6 6 6-6" />,
  ChevronRight: (p: P) => <Icon {...p} d="m9 6 6 6-6 6" />,
  Check: (p: P) => <Icon {...p} d="M20 6 9 17l-5-5" />,
  Plus: (p: P) => <Icon {...p} d="M12 5v14M5 12h14" />,
  Search: (p: P) => <Icon {...p} d="m21 21-4.3-4.3M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />,
  Sun: (p: P) => <Icon {...p} d="M12 4v2M12 18v2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  Moon: (p: P) => <Icon {...p} d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  Cart: (p: P) => <Icon {...p} d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.6 8H6M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />,
  Play: (p: P) => <Icon {...p} d="M6 4 20 12 6 20V4Z" fill="currentColor" sw={0} />,
  Vote: (p: P) => <Icon {...p} d="m4 12 4 4 12-12M4 20h16" />,
  Heart: (p: P) => <Icon {...p} d="M12 21s-7-4.5-9.3-9.1A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5.9C19 16.5 12 21 12 21Z" />,
  Trophy: (p: P) => <Icon {...p} d="M7 4h10v4a5 5 0 0 1-10 0V4ZM5 4H3v2a3 3 0 0 0 3 3M19 4h2v2a3 3 0 0 1-3 3M9 13h6v3l1 4H8l1-4v-3Z" />,
  Flame: (p: P) => <Icon {...p} d="M8.5 14a3.5 3.5 0 1 0 7 0c0-2.5-3-3.5-3.5-7.5C11 9 7 10.5 7 14a5 5 0 0 0 10 0" />,
  Sparkles: (p: P) => <Icon {...p} d="M12 3 13.5 8.5 19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3ZM19 17l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3L16 20l2.3-.7L19 17Z" />,
  Discord: (p: P) => <Icon {...p} d="M8 6c-2 .5-3 1-3 1L4 16s2 2 5 2l1-2c-2-.4-3-1-3-1M16 6c2 .5 3 1 3 1l1 9s-2 2-5 2l-1-2c2-.4 3-1 3-1M9 12a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Zm8.4 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" />,
  Copy: (p: P) => <Icon {...p} d="M8 8h11v11H8V8ZM5 5h11v3M5 5v11h3" />,
  Bolt: (p: P) => <Icon {...p} d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />,
  Users: (p: P) => <Icon {...p} d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1A4 4 0 0 1 16 11" />,
  Globe: (p: P) => <Icon {...p} d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10Z" />,
  Shield: (p: P) => <Icon {...p} d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3Z" />,
  Pickaxe: (p: P) => <Icon {...p} d="M14 4a6 6 0 0 1 6 6c-3 0-6-3-6-6Zm-4 8L4 22M14 4l-4 8m4-8 6 6m-6-6-2 2 6 6 2-2" />,
  Sword: (p: P) => <Icon {...p} d="m14.5 17.5 6-6L14 5l-9 9 1.5 1.5M14.5 17.5 18 21M14.5 17.5 6.5 9.5" />,
  Map: (p: P) => <Icon {...p} d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2Zm0 0v16m6-14v16" />,
  Cube: (p: P) => <Icon {...p} d="M12 3 3 7v10l9 4 9-4V7l-9-4ZM3 7l9 4 9-4M12 11v10" />,
  Cog: (p: P) => <Icon {...p} d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a8 8 0 0 0-.2-1.6l2-1.5-2-3.4-2.3 1a8 8 0 0 0-2.8-1.6L14 2h-4l-.7 2.4A8 8 0 0 0 6.5 6L4.2 5l-2 3.4 2 1.5A8 8 0 0 0 4 12c0 .5 0 1 .2 1.6l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 2.8 1.6L10 22h4l.7-2.4a8 8 0 0 0 2.8-1.6l2.3 1 2-3.4-2-1.5c.2-.5.2-1 .2-1.6Z" />,
  Star: (p: P) => <Icon {...p} d="m12 3 2.7 5.7 6.3.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.3-.9L12 3Z" />,
  Clock: (p: P) => <Icon {...p} d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v4l3 2" />,
  Lock: (p: P) => <Icon {...p} d="M5 11h14v10H5V11Zm2 0V7a5 5 0 0 1 10 0v4" />,
  Switch: (p: P) => <Icon {...p} d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 0v18M11 8h.01M11 16h.01M17 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
  Gamepad: (p: P) => <Icon {...p} d="M6 12h4M8 10v4M15 11h.01M17 13h.01M2 12a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.5 1.5l-.5-1h-8l-.5 1A3 3 0 0 1 2 15v-3Z" />,
  Monitor: (p: P) => <Icon {...p} d="M3 4h18v12H3V4Zm6 16h6M12 16v4" />,
  Book: (p: P) => <Icon {...p} d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Zm0 0v13a3 3 0 0 0 3 3" />,
  Menu: (p: P) => <Icon {...p} d="M4 6h16M4 12h16M4 18h16" />,
  Close: (p: P) => <Icon {...p} d="M6 6l12 12M18 6 6 18" />,
  ExternalLink: (p: P) => <Icon {...p} d="M7 17 17 7M10 7h7v7" />,
  Gem: (p: P) => <Icon {...p} d="m6 3 6 18 6-18-3 5H9L6 3Zm3 5h6M6 3h12" />,
  Filter: (p: P) => <Icon {...p} d="M4 4h16l-6 8v6l-4 2v-8L4 4Z" />,
  Mobile: (p: P) => <Icon {...p} d="M7 2h10v20H7V2Zm5 17h.01" />,
};
