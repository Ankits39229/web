import { StubPage } from "@/components/pages/StubPage";

const TITLES: Record<string, { eyebrow: string; title: string }> = {
  terms: { eyebrow: "Legal · Terms", title: "Terms of Service" },
  privacy: { eyebrow: "Legal · Privacy", title: "Privacy Policy" },
  refund: { eyebrow: "Legal · Refund", title: "Refund Policy" },
  notice: { eyebrow: "Legal · Notice", title: "Legal Notice" },
};

export function generateStaticParams() {
  return Object.keys(TITLES).map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = TITLES[slug] ?? { eyebrow: "Legal", title: slug };
  return (
    <StubPage
      eyebrow={meta.eyebrow}
      title={meta.title}
      subtitle="Aerated body typography, sticky TOC, breadcrumb, normalized date format, download/print buttons. Reading width capped at 700-800px."
      effort="S"
    />
  );
}
