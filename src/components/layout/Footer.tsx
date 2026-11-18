import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { FooterBackToTop } from "./FooterBackToTop";

/** Server component — the copyright year is computed at request/build time. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t-4 border-spider-red bg-bg-soft">
      <SpiderWeb className="-left-24 -top-24 w-[28rem] opacity-[0.16]" animate={false} />
      <SpiderWeb className="-bottom-40 -right-32 w-[34rem] opacity-[0.12]" spokes={10} rings={6} animate={false} />
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-60" />

      <div className="section-wrap relative z-10 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3" aria-label="AJAYVERSE home">
              <Logo size={52} />
              <span className="font-display text-4xl uppercase leading-none tracking-[0.18em] sm:text-5xl">
                AJAY<span className="text-gradient">VERSE</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm font-comic text-xl leading-snug tracking-[0.08em] text-red-text">{siteConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-muted">
              The digital universe of {profile.name} — {profile.education.degree.replace("Bachelor of Technology in ", "B.Tech ")}, {profile.education.university}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-lg uppercase tracking-[0.18em]">Chapters</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
              {navigation.map((n) => (
                <li key={n.id}>
                  <a href={n.href} className="inline-block py-1 text-muted transition-colors hover:text-red-text">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-lg uppercase tracking-[0.18em]">Connect</h2>
            <SocialLinks className="mt-4" />
            {!profile.socials.github && !profile.socials.linkedin && !profile.socials.email ? (
              <a href="#contact" className="mt-1 inline-block text-muted transition-colors hover:text-red-text">
                Use the contact form &rarr;
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line-soft pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            &copy; {year} {profile.name} · All rights reserved · Built as AJAYVERSE
          </p>
          <FooterBackToTop />
        </div>
      </div>
    </footer>
  );
}
