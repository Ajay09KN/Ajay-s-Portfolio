"use client";

import { Download, ExternalLink, FileWarning, Send } from "lucide-react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { Button } from "@/components/ui/Button";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { SpiderEmblem } from "@/components/ui/SpiderEmblem";
import { PanelReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { isDev } from "@/lib/utils";

/** A live "resume at a glance" sheet built from the central config (so it can
 *  never drift from the rest of the site), next to the real PDF download. */
export function Resume() {
  const { resume } = useAssets();

  return (
    <section id="resume" aria-labelledby="resume-title" className="section-pad relative overflow-hidden">
      <div className="section-wrap relative">
        <SectionHeading id="resume-title" chapter="CHAPTER 06 — NEXT MISSION" title="READY FOR THE NEXT MISSION?" highlight="NEXT MISSION?" sfx="THWIP!">
          A quick look at the briefing — grab the full PDF or send a message.
        </SectionHeading>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Resume preview sheet */}
          <PanelReveal from="left">
            <div className="relative mx-auto max-w-xl rotate-[-1.2deg] transition-transform duration-500 hover:rotate-0">
              <ComicPanel accent="red" className="!bg-white p-6 text-[#0a0a0e] sm:p-9 dark:!bg-[#f6f6f9]">
                <div className="flex items-start justify-between gap-4 border-b-[3px] border-ink pb-4">
                  <div>
                    <h3 className="font-display text-3xl uppercase leading-none tracking-[0.04em] sm:text-4xl">{profile.name}</h3>
                    <p className="mt-2 font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.12em] text-[#444b5a]">{profile.role}</p>
                  </div>
                  <SpiderEmblem className="h-11 w-11 shrink-0 text-ink" />
                </div>

                <dl className="mt-5 space-y-5 text-[0.95rem]">
                  <div>
                    <dt className="font-display text-sm uppercase tracking-[0.16em] text-spider-red">Education</dt>
                    <dd className="mt-1 leading-snug">
                      {profile.education.degree}
                      <br />
                      <span className="text-[#444b5a]">
                        {profile.education.university} · Expected {profile.education.graduation}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm uppercase tracking-[0.16em] text-spider-red">Skills</dt>
                    <dd className="mt-1 space-y-1 leading-snug">
                      {skillCategories.map((c) => (
                        <p key={c.id}>
                          <strong>{c.label}:</strong> <span className="text-[#444b5a]">{c.skills.map((s) => s.name).join(", ")}</span>
                        </p>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm uppercase tracking-[0.16em] text-spider-red">Projects</dt>
                    <dd className="mt-1">
                      <ul className="list-inside list-disc space-y-0.5">
                        {projects.map((p) => (
                          <li key={p.slug}>{p.title}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-dashed border-[#999] pt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[#666]">Summary preview · full details in the PDF</p>
              </ComicPanel>
            </div>
          </PanelReveal>

          {/* Actions */}
          <div>
            <Reveal className="space-y-5">
              <p className="text-lg leading-relaxed text-muted sm:text-xl">
                Looking for the details? The resume covers education, skills and projects in one page. Prefer to talk first? Send a message and let&apos;s start the next mission together.
              </p>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                {resume.available ? (
                  <>
                    <Button href={resume.href} download={profile.resume.fileName} size="lg" icon={<Download className="h-5 w-5" aria-hidden="true" />}>
                      Download Resume
                    </Button>
                    <Button href={resume.href} variant="outline" size="lg" icon={<ExternalLink className="h-5 w-5" aria-hidden="true" />}>
                      Open in new tab
                    </Button>
                  </>
                ) : null}
                <Button href="#contact" variant={resume.available ? "outline" : "gradient"} size="lg" icon={<Send className="h-5 w-5" aria-hidden="true" />}>
                  Contact Me
                </Button>
              </div>

              {!resume.available ? (
                isDev ? (
                  <div role="note" className="flex gap-3 border-l-4 border-amber-400 bg-amber-400/10 p-4 text-sm leading-relaxed">
                    <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                    <p>
                      <strong>Configuration reminder (development only):</strong> no resume was found, so the download button is hidden. Put your PDF at <code className="font-mono">public{profile.resume.href}</code> and reload.
                    </p>
                  </div>
                ) : (
                  <p className="text-muted">The PDF resume is available on request — just send a message.</p>
                )
              ) : null}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
