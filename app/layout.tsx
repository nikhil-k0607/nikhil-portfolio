import Link from "next/link";
import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import Header from "@/components/Header";
import { origin, description, profile } from "@/data/profile";

const title = profile.name + " | AI & Data Engineering";
export const metadata: Metadata = {
  metadataBase: origin,
  title: { default: title, template: "%s | " + profile.name },
  description,
  openGraph: { type: "website", title, description, siteName: profile.name },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
          }}
        />
      </head>
      <body>
        <Link className="skip" href="#content">
          Skip to content
        </Link>
        <Header />
        <main id="content">{children}</main>
        <footer className="wrap flex justify-between py-7 text-sm">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Link href="/#home">Back to top ↑</Link>
        </footer>
      </body>
    </html>
  );
}
