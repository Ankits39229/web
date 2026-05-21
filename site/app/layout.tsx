import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/AppContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Banner } from "@/components/layout/Banner";
import { PseudoModal } from "@/components/modals/PseudoModal";
import { MiniDashboard } from "@/components/modals/MiniDashboard";

export const metadata: Metadata = {
  title: "Hyping · French-speaking Minecraft network",
  description:
    "The largest French-speaking Minecraft community. Four worlds, one server, live since 2020. Play on PC, console, mobile.",
  openGraph: {
    title: "Hyping",
    description: "Four worlds. One server. Built for the long run.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        <AppProvider>
          <Header />
          <Banner />
          {children}
          <Footer />
          <PseudoModal />
          <MiniDashboard />
        </AppProvider>
      </body>
    </html>
  );
}
