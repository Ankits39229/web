import { notFound } from "next/navigation";
import { PlatformPage } from "@/components/pages/PlatformPage";
import { PLATFORMS, type Platform } from "@/lib/constants";

export function generateStaticParams() {
  return PLATFORMS.map((p) => ({ platform: p.id }));
}

const VALID: ReadonlyArray<Platform["id"]> = ["java", "bedrock", "mobile", "ps", "xbox", "switch"];

export default async function Page({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  if (!VALID.includes(platform as Platform["id"])) notFound();
  return <PlatformPage initialPlatform={platform as Platform["id"]} />;
}
