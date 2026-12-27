import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/jersey-10/400.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { PageTransitions } from "@/components/SlideLink";
import { ExternalLink } from "@/components/PortfolioLinks";
import { github } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: { default: "Tanish Desai — AI security and embedded systems", template: "%s · Tanish Desai" },
  description: "I study computer science at VIT Chennai. Explore my work on AI security, embedded systems, developer tools and games.",
  icons: { icon: "/coffee.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site">
          <a className="skip" href="#main">Skip to content</a>
          <PageTransitions>
            <SiteHeader />
            <main id="main">{children}</main>
          </PageTransitions>
          <footer className="pair">
            <span>© Tanish Desai</span>
            <div>
              <ExternalLink href="https://drive.google.com/file/d/1g_LEaiAHd3j-K_GlnOA--bbxV0wuvCKH/view">Résumé</ExternalLink>
              <ExternalLink href={github}>GitHub</ExternalLink>
              <ExternalLink href="https://www.linkedin.com/in/tanish-desai-400199326/">LinkedIn</ExternalLink>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
