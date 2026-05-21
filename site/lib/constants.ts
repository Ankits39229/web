import type { ComponentType, SVGProps } from "react";
import { Icons } from "@/components/ui/Icons";

export type IconType = ComponentType<{ size?: number; sw?: number; fill?: string; style?: SVGProps<SVGSVGElement>["style"] }>;

export type Gamemode = {
  id: "pvp" | "skyblock" | "oneblock" | "earth";
  name: string;
  desc: string;
  icon: IconType;
  hue: number;
};

export type Platform = {
  id: "java" | "bedrock" | "mobile" | "ps" | "xbox" | "switch";
  name: string;
  desc: string;
  icon: IconType;
};

export const GAMEMODES: Gamemode[] = [
  { id: "pvp", name: "Survival PvP", desc: "Hardcore loot raids, factions, war", icon: Icons.Sword, hue: 0 },
  { id: "skyblock", name: "Skyblock", desc: "Cozy island progression & economy", icon: Icons.Cube, hue: 200 },
  { id: "oneblock", name: "OneBlock", desc: "One block. Infinite worlds.", icon: Icons.Pickaxe, hue: 120 },
  { id: "earth", name: "Earth", desc: "Real-world map. Build your nation.", icon: Icons.Globe, hue: 30 },
];

export const PLATFORMS: Platform[] = [
  { id: "java", name: "Java Edition", desc: "PC · macOS · Linux", icon: Icons.Monitor },
  { id: "bedrock", name: "Bedrock (PC)", desc: "Windows store version", icon: Icons.Monitor },
  { id: "mobile", name: "iOS & Android", desc: "Tap to connect", icon: Icons.Mobile },
  { id: "ps", name: "PlayStation", desc: "PS4 & PS5", icon: Icons.Gamepad },
  { id: "xbox", name: "Xbox", desc: "Series X|S, One", icon: Icons.Gamepad },
  { id: "switch", name: "Nintendo Switch", desc: "Joy-Con friendly", icon: Icons.Switch },
];

export const ONLINE_COUNTS: Record<Gamemode["id"], number> = {
  pvp: 412, skyblock: 318, oneblock: 287, earth: 230,
};
