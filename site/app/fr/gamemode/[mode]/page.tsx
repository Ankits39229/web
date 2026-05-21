import { notFound } from "next/navigation";
import { GamemodePage } from "@/components/pages/GamemodePage";
import { GAMEMODES, type Gamemode } from "@/lib/constants";

export function generateStaticParams() {
  return GAMEMODES.map((g) => ({ mode: g.id }));
}

const VALID: ReadonlyArray<Gamemode["id"]> = ["pvp", "skyblock", "oneblock", "earth"];

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (!VALID.includes(mode as Gamemode["id"])) notFound();
  return <GamemodePage initialMode={mode as Gamemode["id"]} />;
}
