import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { cn, externalLinkProps } from "@/lib/utils";

/* lucide-react v1 no longer ships brand icons, so these two are inline SVGs. */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

interface SocialItem {
  key: "github" | "linkedin" | "email";
  label: string;
  href: string;
  Icon: (props: { className?: string }) => React.ReactElement;
}

/** Only socials with a configured URL are returned — no dead or fake links. */
export function getSocialItems(): SocialItem[] {
  const { github, linkedin, email } = profile.socials;
  const items: SocialItem[] = [];
  if (github) items.push({ key: "github", label: "GitHub", href: github, Icon: GithubIcon });
  if (linkedin) items.push({ key: "linkedin", label: "LinkedIn", href: linkedin, Icon: LinkedinIcon });
  if (email) items.push({ key: "email", label: "Email", href: `mailto:${email}`, Icon: ({ className }) => <Mail className={className} aria-hidden="true" /> });
  return items;
}

export function SocialLinks({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const items = getSocialItems();
  if (!items.length) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)} aria-label="Social links">
      {items.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...externalLinkProps(href)}
            className={cn(
              "grid place-items-center rounded-full border border-line-soft bg-surface-2/70 text-fg transition-all duration-300",
              "hover:-translate-y-1 hover:scale-110 hover:border-spider-red hover:bg-spider-red hover:text-white hover:shadow-[0_8px_24px_-6px_rgba(230,36,41,0.75)]",
              size === "lg" ? "h-14 w-14" : "h-11 w-11",
            )}
          >
            <Icon className={size === "lg" ? "h-6 w-6" : "h-5 w-5"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
