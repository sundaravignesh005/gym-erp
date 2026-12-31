import "./globals.css";
import type { ReactNode } from "react";
import { Motion } from "@/components/Motion";
import SiteChrome from "@/components/SiteChrome";

export const metadata = { title: "St Micheal Schools", description: "Learning, growing and finding your next step at St Micheal." };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <Motion>
        <SiteChrome>{children}</SiteChrome>
      </Motion>
    </body></html>
  );
}
