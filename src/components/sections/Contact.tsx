"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { useAssets } from "@/components/providers/AssetsProvider";
import { AssetImage } from "@/components/ui/AssetImage";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { PanelReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sfx } from "@/components/ui/Sfx";
import { getSocialItems, SocialLinks } from "@/components/ui/SocialLinks";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { profile } from "@/data/profile";
import { cn, isDev } from "@/lib/utils";
import { CONTACT_LIMITS, contactFormSchema, type ContactFormValues } from "@/lib/validations";
import type { ContactResponse } from "@/types";

const now = () => Date.now();

type Status = "idle" | "loading" | "success" | "error";

const FIELD =
  "w-full border-2 border-line-soft bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 hover:border-fg/40 focus:border-electric focus:shadow-[0_0_0_4px_rgba(0,168,255,0.2)] focus:outline-none aria-[invalid=true]:border-spider-red aria-[invalid=true]:shadow-[0_0_0_4px_rgba(230,36,41,0.15)]";

function Field({ label, error, htmlFor, hint, children }: { label: string; error?: FieldError; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="font-display text-sm uppercase tracking-[0.14em]">
          {label} <span aria-hidden="true" className="text-spider-red">*</span>
        </label>
        {hint ? <span className="font-mono text-xs text-muted">{hint}</span> : null}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${htmlFor}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 text-sm font-semibold text-red-text"
          >
            {error.message}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const { slots } = useAssets();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  // Bots submit instantly; remember when the form first rendered.
  useEffect(() => {
    startedAt.current = now();
  }, []);

  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;
  const socials = getSocialItems();

  async function onSubmit(values: ContactFormValues) {
    setStatus("loading");
    setServerMessage("");
    const honeypot = (document.getElementById(`${uid}-website`) as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && data?.ok) {
        setServerMessage(data.message);
        setStatus("success");
        reset();
        startedAt.current = now();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }

      if (data && !data.ok) {
        if (data.fieldErrors) {
          (Object.entries(data.fieldErrors) as [keyof ContactFormValues, string[]][]).forEach(([field, msgs]) => {
            if (field in values) setError(field, { type: "server", message: msgs[0] });
          });
        }
        setServerMessage(data.error);
      } else {
        setServerMessage("Something went wrong. Please try again in a moment.");
      }
      setStatus("error");
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setServerMessage("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const loading = status === "loading";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative overflow-hidden bg-bg-soft">
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-50" />
      <SpiderWeb className="-right-44 -top-40 w-[42rem] opacity-[0.12]" spokes={14} rings={8} />

      <div className="section-wrap relative">
        <SectionHeading id="contact-title" chapter="CHAPTER 07 — THE CONNECTION" title="NEED A FRIENDLY NEIGHBORHOOD DEVELOPER?" highlight="FRIENDLY NEIGHBORHOOD DEVELOPER?" sfx="THWIP!">
          Have a project, an opportunity or just want to say hi? Drop a message — it lands straight in the Spider Network.
        </SectionHeading>

        <div className="grid items-stretch gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Artwork + direct links */}
          <PanelReveal from="left" className="order-2 lg:order-1">
            <div className="flex h-full flex-col gap-6">
              <ComicPanel accent="blue" label="WEB-SHOOTER" className="relative min-h-[20rem] flex-1 bg-bg">
                <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(8,120,209,0.22),transparent_70%)]" />
                <AssetImage
                  image={slots.contact}
                  sizes="(min-width:1024px) 36vw, 90vw"
                  className="absolute inset-0"
                  imgClassName={cn("object-contain p-6", slots.contact.silhouette && "dark:invert")}
                />
                <SpiderWeb className="-left-16 -top-16 w-72 opacity-25" spokes={9} rings={6} animate={false} />
                </div>
                <Sfx className="absolute -right-1 bottom-4 z-10" size={96} rotate={-8}>
                  THWIP!
                </Sfx>
              </ComicPanel>

              <div className="comic-panel p-5" data-accent="red">
                <h3 className="font-display text-xl uppercase tracking-[0.14em]">Direct links</h3>
                {socials.length ? (
                  <SocialLinks className="mt-4" size="lg" />
                ) : (
                  <p className="mt-2 text-muted">The contact form is the fastest way to reach me.</p>
                )}
                {isDev && !socials.length ? (
                  <p className="mt-3 border-l-4 border-electric bg-electric/10 p-3 font-mono text-xs leading-relaxed text-muted">
                    DEV NOTE — set <code>socials.github</code>, <code>socials.linkedin</code> and <code>socials.email</code> in <code>src/data/profile.ts</code>; buttons appear automatically.
                  </p>
                ) : null}
                {profile.socials.email ? <p className="mt-4 break-all font-mono text-sm text-muted">{profile.socials.email}</p> : null}
              </div>
            </div>
          </PanelReveal>

          {/* Form */}
          <Reveal className="order-1 lg:order-2" x={30} y={0}>
            <ComicPanel accent="red" className="relative h-full overflow-hidden p-5 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                  >
                    <Sfx size={140} rotate={-6}>
                      THWIP!
                    </Sfx>
                    <div ref={statusRef} tabIndex={-1} role="status" className="mt-4 outline-none">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-[clamp(1.6rem,4.4vw,2.4rem)] uppercase leading-tight tracking-[0.03em]">
                        <span className="text-gradient">{serverMessage}</span>
                      </h3>
                      <p className="mx-auto mt-3 max-w-sm text-muted">Thanks for reaching out — I&apos;ll swing back to you as soon as I can.</p>
                    </div>
                    <button type="button" onClick={() => setStatus("idle")} className="mt-7 border-2 border-fg/70 px-6 py-3 font-display uppercase tracking-[0.12em] transition-colors hover:bg-fg hover:text-bg">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                    noValidate
                    aria-busy={loading}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" htmlFor={`${uid}-name`} error={errors.name}>
                        <input
                          id={`${uid}-name`}
                          type="text"
                          autoComplete="name"
                          placeholder="Peter Parker"
                          maxLength={CONTACT_LIMITS.name.max}
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                          className={FIELD}
                          {...register("name")}
                        />
                      </Field>
                      <Field label="Email" htmlFor={`${uid}-email`} error={errors.email}>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          maxLength={CONTACT_LIMITS.email.max}
                          aria-invalid={errors.email ? true : undefined}
                          aria-describedby={errors.email ? `${uid}-email-error` : undefined}
                          className={FIELD}
                          {...register("email")}
                        />
                      </Field>
                    </div>

                    <Field label="Subject" htmlFor={`${uid}-subject`} error={errors.subject}>
                      <input
                        id={`${uid}-subject`}
                        type="text"
                        placeholder="What's the mission?"
                        maxLength={CONTACT_LIMITS.subject.max}
                        aria-invalid={errors.subject ? true : undefined}
                        aria-describedby={errors.subject ? `${uid}-subject-error` : undefined}
                        className={FIELD}
                        {...register("subject")}
                      />
                    </Field>

                    <Field label="Message" htmlFor={`${uid}-message`} error={errors.message} hint={`${messageLength}/${CONTACT_LIMITS.message.max}`}>
                      <textarea
                        id={`${uid}-message`}
                        rows={6}
                        placeholder="Tell me about your project or idea…"
                        maxLength={CONTACT_LIMITS.message.max}
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={errors.message ? `${uid}-message-error` : undefined}
                        className={cn(FIELD, "min-h-36 resize-y")}
                        {...register("message")}
                      />
                    </Field>

                    {/* Honeypot: invisible to people, irresistible to bots. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor={`${uid}-website`}>Leave this field empty</label>
                      <input id={`${uid}-website`} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </div>

                    <AnimatePresence initial={false}>
                      {status === "error" ? (
                        <motion.div
                          ref={statusRef}
                          tabIndex={-1}
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex gap-3 border-2 border-spider-red bg-spider-red/10 p-4 outline-none"
                        >
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-text" aria-hidden="true" />
                          <p className="font-semibold leading-snug">{serverMessage}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group/btn relative inline-flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-[3px] border border-white/20 bg-[linear-gradient(120deg,#E62429,#0878D1,#050505)] bg-[length:220%_100%] bg-left font-display text-lg uppercase tracking-[0.12em] text-white shadow-[0_0_26px_-6px_rgba(230,36,41,0.75)] transition-[background-position,transform,box-shadow] duration-500 hover:bg-right hover:shadow-[0_0_36px_-4px_rgba(0,168,255,0.8)] enabled:hover:scale-[1.015] enabled:active:scale-[0.985] disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:px-10"
                    >
                      {loading ? (
                        <>
                          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Shooting web…
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-1" aria-hidden="true" /> Send message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </ComicPanel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
