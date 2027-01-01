import { ThemeToggle } from "@/components/theme-toggle";
import { themeBootstrap } from "@/lib/theme";
import "./globals.css";
import Link from "next/link";
import { Menu } from "@/components/interactive";
import { sections } from "@/lib/portfolio";
import { Details } from "@/components/company";
export const metadata = {
  metadataBase: new URL("https://fos.co.th"),
  title: { default: "FOS — Foundry of Space", template: "%s — FOS" },
  description:
    "Foundry of Space. Architecture, interior and master planning. Bangkok, Thailand.",
  openGraph: {
    title: "FOS — Foundry of Space",
    description:
      "Architecture, interior and master planning. Bangkok, Thailand.",
    type: "website",
    url: "https://fos.co.th",
    siteName: "Foundry of Space",
    images: [
      {
        url: "/social/home.jpg",
        width: 1200,
        height: 630,
        alt: "Architecture by Foundry of Space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FOS — Foundry of Space",
    images: ["/social/home.jpg"],
  },
  alternates: { canonical: "/" },
};

function Logo() {
  return (
    <Link href="/" className="fos-logo" aria-label="FOS home">
      <img
        src="/fos.svg"
        width="2006"
        height="817"
        alt="FOS — Foundry of Space"
      />
    </Link>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <Logo />
          <Menu />
          <ThemeToggle />
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="footer-head">
            <div>
              <p className="eyebrow">Let’s create something meaningful.</p>
              <a className="footer-title" href="mailto:office@fos.co.th">
                A space for possibility.
              </a>
            </div>
            <nav aria-label="Footer">
              {sections.map((x) => (
                <Link key={x} href={"/" + x.toLowerCase()}>
                  {x}
                </Link>
              ))}
              <Link href="/projects#search">Search ＋</Link>
            </nav>
          </div>
          <div className="footer-grid">
            <Logo />
            <p>
              87/2 Soi Phaholyothin 5<br />
              Phayathai, Bangkok 10400
              <br />
              Thailand
            </p>
            <Details />
            <p>
              <a href="https://instagram.com/foundryofspace">Instagram →</a>
              <br />
              <a href="https://facebook.com/foundryofspace">Facebook →</a>
            </p>
          </div>
          <div className="footnote">
            <small>© {new Date().getFullYear()} Foundry of Space</small>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
