"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronDown, Download } from "lucide-react";
import { useRef, useState } from "react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { useAppReady } from "@/components/providers/ReadyContext";
import { AssetImage, ImagePlaceholder } from "@/components/ui/AssetImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Sfx } from "@/components/ui/Sfx";
import { Skyline } from "@/components/ui/Skyline";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { TextReveal } from "@/components/ui/TextReveal";
import { profile } from "@/data/profile";
import { scrollToId } from "@/lib/utils";

export function Hero() {
  const { slots, resume } = useAssets();
  const ready = useAppReady();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [cityFailed, setCityFailed] = useState(false);

  // Parallax: background drifts slowly, Spider-Man a little faster.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);
  const heroY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90]);
  const heroRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 2.5]);

  const hero = slots.hero;
  const heroIsCutout = Boolean(hero.src && /\.png$/i.test(hero.src)); // transparent PNG → no frame

  return (
    <section id="home" ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-24 sm:pt-28">
      {/* ───────── Backdrop ───────── */}
      <motion.div aria-hidden="true" style={{ y: bgY }} className="absolute inset-x-0 -bottom-[18%] -top-[4%] -z-10">
        {/* DARK: New York at night (your photo) */}
        <div className="absolute inset-0 hidden dark:block">
          {slots.cityNight.src && !cityFailed ? (
            <Image
              src={slots.cityNight.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_62%]"
              onError={() => setCityFailed(true)}
            />
          ) : (
            <div className="loader-fallback absolute inset-0" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.94)_0%,rgba(5,5,5,0.72)_42%,rgba(5,5,5,0.35)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.55)_0%,transparent_30%,transparent_55%,#050505_100%)]" />
          <div className="absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-spider-red/20 blur-[130px]" />
          <div className="absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-full bg-spider-blue/30 blur-[130px]" />
        </div>
{/* here */}
        {/* LIGHT: New York City in daylight */}
        <div className="absolute inset-0 dark:hidden">

          {/* Daylight city image */}
          {slots.cityDay.src ? (
            <Image
              src={slots.cityDay.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_55%]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-blue-100 to-white" />
          )}

          {/* White overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/20" />

          {/* Top sunlight effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/95" />

          {/* Spider-Man red and blue atmosphere */}
          <div className="absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-spider-red/10 blur-[110px]" />

          <div className="absolute -left-40 bottom-10 h-[34rem] w-[34rem] rounded-full bg-spider-blue/10 blur-[110px]" />

          {/* Comic texture */}
          <div className="halftone absolute inset-0 opacity-40 [mask-image:linear-gradient(115deg,#000_0%,transparent_50%)]" />

        </div>
        {/* to here */}
      </motion.div>

      <SpiderWeb className="-left-28 -top-28 w-[30rem] opacity-[0.22] dark:opacity-[0.2]" spokes={10} rings={7} />
      <SpiderWeb className="-bottom-44 right-[-8rem] hidden w-[36rem] opacity-[0.14] md:block" spokes={12} rings={7} />

      {/* ───────── Content ───────── */}
      <div className="section-wrap relative z-10 grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        {/* Art — first on mobile so Spider-Man greets you above the fold */}
        <div className="relative order-first mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:order-last lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={ready ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.9, x: 40 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: heroY, rotate: heroRotate }}
            className="relative"
          >
            {/* DARK: soft blue/red glow behind the art */}
            <div aria-hidden="true" className="absolute inset-[-8%] -z-10 hidden rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.4),rgba(230,36,41,0.2)_55%,transparent_72%)] blur-2xl dark:block" />
            {/* LIGHT: bold red + blue comic slabs, only behind the artwork */}
            <div aria-hidden="true" className="absolute -inset-x-4 -inset-y-3 -z-10 dark:hidden sm:-inset-x-6">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-spider-blue [clip-path:polygon(10%_0,100%_5%,95%_100%,0_93%)]" />
              <div className="absolute inset-0 bg-spider-red [clip-path:polygon(10%_0,100%_5%,95%_100%,0_93%)]" />
            </div>

            {heroIsCutout ? (
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]">
                <Image src={hero.src!} alt={hero.alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="animate-float object-contain" />
              </div>
            ) : (
              <div className="drop-shadow-[8px_8px_0_#050505] dark:drop-shadow-[0_0_50px_rgba(0,168,255,0.38)]">
                <div className="clip-slant relative aspect-[4/4.2] w-full bg-ink sm:aspect-square lg:aspect-[4/4.7]">
                  {hero.src ? (
                    <AssetImage
                      image={hero}
                      sizes="(min-width:1024px) 42vw, 90vw"
                      priority
                      className="absolute inset-0"
                      position="50% 30%"
                    />
                  ) : (
                    <ImagePlaceholder image={hero} className="absolute inset-0" />
                  )}
                  {/* edge vignette + comic ink frame */}
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(5,5,5,0.7)_100%)]" />
                  <div aria-hidden="true" className="halftone absolute inset-0 opacity-40 mix-blend-overlay" />
                  <div aria-hidden="true" className="absolute inset-0 border-[3px] border-white/10 dark:border-white/15" />
                </div>
              </div>
            )}

            {/* floating comic labels */}
            <Sfx className="absolute -left-3 top-[6%] z-10 sm:-left-8 lg:-left-14" size={112} rotate={-12}>
              THWIP!
            </Sfx>
            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 right-1 z-10 max-w-[11rem] -rotate-3 rounded-[3px] border-[3px] border-ink bg-white px-3 py-2 font-comic text-[0.95rem] leading-tight tracking-[0.06em] text-ink shadow-[4px_4px_0_#E62429] sm:-right-2 sm:text-lg"
            >
              With great code comes great responsibility.
              <span className="absolute -top-2 left-6 h-3.5 w-3.5 rotate-45 border-l-[3px] border-t-[3px] border-ink bg-white" />
            </motion.div>
          </motion.div>
        </div>

        {/* Copy */}
        <div className="relative">
          <Reveal mode="ready" delay={0.05} y={16}>
            <span className="chapter-tag">ISSUE #001 — THE ORIGIN</span>
          </Reveal>

          <h1 id="hero-title" className="mt-5 uppercase">
            <TextReveal
              mode="ready"
              text="HEY, I'M AJAY."
              delay={0.2}
              className="block font-display text-[clamp(1.6rem,4.4vw,2.9rem)] leading-none tracking-[0.04em] text-fg"
            />
            <TextReveal
              mode="ready"
              text="YOUR FRIENDLY NEIGHBORHOOD DEVELOPER."
              delay={0.45}
              stagger={0.05}
              className="mt-2 block font-display text-[clamp(0.95rem,2.4vw,1.45rem)] leading-tight tracking-[0.14em] text-muted"
            />
            <TextReveal
              mode="ready"
              text="I AM SPIDER-MAN."
              delay={0.85}
              stagger={0.14}
              highlight="SPIDER-MAN."
              className="mt-4 block font-display text-[clamp(2.9rem,min(9.4vw,15vh),7.4rem)] leading-[0.92] tracking-[0.005em] drop-shadow-[3px_3px_0_rgba(5,5,5,0.25)] dark:drop-shadow-[0_0_30px_rgba(230,36,41,0.35)]"
            />
          </h1>

          <Reveal mode="ready" delay={1.35}>
            <p className="mt-6 font-mono text-[0.8rem] uppercase leading-relaxed tracking-[0.12em] text-blue-text sm:text-sm">{profile.heroSubtitle}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.heroDescription}</p>
          </Reveal>

          <Reveal mode="ready" delay={1.5} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button href="#about" size="lg" icon={<ChevronDown className="h-5 w-5" aria-hidden="true" />}>
              Explore My Universe
            </Button>
            {resume.available ? (
              <Button href={resume.href} download={profile.resume.fileName} variant="outline" size="lg" icon={<Download className="h-5 w-5" aria-hidden="true" />}>
                Download Resume
              </Button>
            ) : null}
          </Reveal>

          <Reveal mode="ready" delay={1.65} className="mt-8">
            <SocialLinks />
          </Reveal>
        </div>
      </div>

      {/* ───────── Scroll indicator ───────── */}
      <Reveal mode="ready" delay={2} className="absolute inset-x-0 bottom-5 z-10 flex justify-center">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("about");
          }}
          className="group flex flex-col items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.32em] text-muted transition-colors hover:text-fg"
        >
          SCROLL TO EXPLORE
          <span aria-hidden="true" className="relative block h-9 w-[22px] rounded-full border-2 border-current">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-spider-red" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
