import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Sfx } from "@/components/ui/Sfx";

export const metadata = { title: "404 — Lost in the web" };

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-dvh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-70" />
      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <Logo size={72} />
        <Sfx className="mt-4" size={150} rotate={-6}>
          OOPS!
        </Sfx>
        <h1 className="mt-4 font-display text-[clamp(3rem,12vw,6rem)] uppercase leading-none">
          <span className="text-gradient">404</span> — LOST IN THE WEB
        </h1>
        <p className="mt-4 text-lg text-muted">Even your friendly neighborhood developer can&apos;t find this page. Let&apos;s swing back to safety.</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-[3px] border border-white/20 bg-[linear-gradient(120deg,#E62429,#0878D1,#050505)] px-8 font-display uppercase tracking-[0.09em] text-white transition-transform hover:scale-105"
        >
          Back to AJAYVERSE
        </Link>
      </div>
    </main>
  );
}
