import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Petals } from "@/components/motion/Petals";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "LittleVoices — Small voices. Big feelings.", template: "%s · LittleVoices" },
  description:
    "LittleVoices helps children share their feelings, discomfort and comfort needs during medical visits using pictures and simple words. A communication aid — not a diagnostic tool.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#30432B" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-motion="on" className={`${cormorant.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement,n=navigator;d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches||(n.connection&&n.connection.saveData)||(matchMedia('(pointer: coarse)').matches&&(n.hardwareConcurrency||8)<=4))d.dataset.motion='off';})();",
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
            {children}
          </main>
          <SiteFooter />
          <Petals />
        </MotionProvider>
      </body>
    </html>
  );
}
