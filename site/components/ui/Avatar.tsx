export const Avatar = ({
  name = "?",
  size = 36,
  hue = 220,
}: {
  name?: string;
  size?: number;
  hue?: number;
}) => {
  const initial = (name[0] || "?").toUpperCase();
  const bg = `linear-gradient(135deg, oklch(0.72 0.18 ${hue}), oklch(0.55 0.2 ${(hue + 60) % 360}))`;
  return (
    <span className="avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.4, borderRadius: size * 0.32 }}>
      {initial}
    </span>
  );
};
