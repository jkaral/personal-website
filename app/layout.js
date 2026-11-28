import {
  Inter,
  Noto_Serif_Display,
  Space_Grotesk,
  DM_Serif_Display,
  Instrument_Serif,
  Caveat,
} from "next/font/google";
import localFont from "next/font/local";
import site from "../content/site";
import Icon from "../components/Icon";
import ThemeToggle from "../components/ThemeToggle";
import TopBarCollapse from "../components/TopBarCollapse";
import Reveal from "../components/Reveal";
import ParticleBackground from "../components/ParticleBackground";
import SwirlLine from "../components/SwirlLine";
import Sidebar from "../components/Sidebar";
import FeedbackChat from "../components/FeedbackChat";
import CursorTrail from "../components/CursorTrail";
import { Banner } from "../components/sections";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "greek"], variable: "--font-sans" });
// Bundled locally (variable weight 500–700) so headings never fall back if Google Fonts is unreachable.
const playfair = localFont({
  src: "./fonts/PlayfairDisplay-latin.woff2",
  weight: "500 700",
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
// Playfair has no Greek letters, so the Greek name uses a matching high-contrast serif.
const greek = Noto_Serif_Display({ subsets: ["greek"], variable: "--font-greek", weight: ["700"] });
// Extra display fonts the hero name cycles through (components/NameCycle.js)
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", weight: ["700"], display: "swap" });
const dmserif = DM_Serif_Display({ subsets: ["latin"], variable: "--font-dmserif", weight: ["400"], display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument", weight: ["400"], style: ["italic"], display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["700"], display: "swap" });
const cycleFonts = [grotesk, dmserif, instrument, caveat].map((f) => f.variable).join(" ");

export const metadata = {
  title: { default: site.siteTitle, template: `%s · ${site.siteTitle}` },
  description: site.siteDescription,
};

const nav = [
  { href: "/#top", label: "me" },
  { href: "/work-ethic", label: "work ethic" },
  { href: "/identity", label: "identity" },
  { href: "/contact", label: "contact" },
  { href: "/resume.pdf", label: "resume", newTab: true }, // smaller screens (the sidebar has it on wide ones)
];

// Sidebar links (wide screens). "me" is the front page (its top, "/#top"); the rest are pages:
// work ethic = experience + projects + awards, identity = hobbies + writing + my mind.
// (resume is added by Sidebar.js, after these)
const sideLinks = [
  { id: "top", label: "me", href: "/#top" },
  { id: "work-ethic", label: "work ethic", href: "/work-ethic" },
  { id: "identity", label: "identity", href: "/identity" },
  { id: "contact", label: "contact", href: "/contact" },
];

// Applies the saved light/dark choice before paint (no flash).
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${playfair.variable} ${greek.variable} ${cycleFonts}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {site.particles !== false && <ParticleBackground />}
        <SwirlLine />
        {/* images that pop up under the mouse as it moves: every page except /contact (see CursorTrail.js) */}
        <CursorTrail items={site.trail || []} />
        <a className="skip" href="#main">Skip to content</a>
        <header className="topbar">
          <div className="topbar-inner">
            {/* the Creation of Adam hands; the Greek flag slides up in on hover */}
            <a href="/" className="logo" aria-label="Home">
              <span className="en"><img className="logo-light" src="/images/logo/hands.webp" alt="" /><img className="logo-dark" src="/images/logo/hands-dark.webp" alt="" /></span>
              <span className="gr" aria-hidden="true"><img src="/images/logo/greek-flag.svg" alt="" /></span>
            </a>
            <nav aria-label="Main">
              {nav.map((n) => (
                <a key={n.href} href={n.href} {...(n.newTab ? { target: "_blank", rel: "noreferrer" } : {})}>{n.label}</a>
              ))}
            </nav>
            <div className="top-actions">
              <FeedbackChat />
              <a className="app-icon" href={`mailto:${site.email}`} aria-label="Email" title="Email">
                <Icon name="email" size={16} />
              </a>
              {site.social.map((s) => (
                <a className="app-icon social-icon" key={s.url} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
              {/* the logo, after X: collapses the social media icons into itself / expands them again */}
              <TopBarCollapse />
              <ThemeToggle />
            </div>
          </div>
        </header>
        <Sidebar links={sideLinks} songs={site.music} />
        <main id="main">{children}</main>
        {/* the banner sits at the bottom of every page */}
        <Banner />
        {/* footer: signature centred across the window; logo + copyright + credit on the right */}
        <footer className="footer">
          <div className="footer-bar">
            {/* handwritten signature: black ink in light mode, white ink in dark mode */}
            <span className="footer-sign" aria-hidden="true">
              <img className="sign-light" src="/images/signature/signature-black.png" alt="" />
              <img className="sign-dark" src="/images/signature/signature-white.png" alt="" />
            </span>
            <div className="footer-inner">
              <span className="logo small" aria-hidden="true">
                <span className="en"><img className="logo-light" src="/images/logo/hands.webp" alt="" /><img className="logo-dark" src="/images/logo/hands-dark.webp" alt="" /></span>
                <span className="gr"><img src="/images/logo/greek-flag.svg" alt="" /></span>
              </span>
              <p>© {new Date().getFullYear()} {site.name}</p>
              <p className="muted">{site.footer}</p>
            </div>
          </div>
        </footer>
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
