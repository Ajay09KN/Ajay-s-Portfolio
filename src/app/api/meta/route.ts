import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { isEmailConfigured } from "@/lib/email";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

/** Public site metadata. Contains nothing secret. */
export function GET() {
  return NextResponse.json(
    {
      name: siteConfig.name,
      title: siteConfig.title,
      description: siteConfig.description,
      version: siteConfig.version,
      url: siteConfig.url,
      owner: {
        name: profile.name,
        role: profile.role,
        university: profile.education.university,
        expectedGraduation: profile.education.graduation,
      },
      skillCategories: skillCategories.map((c) => ({ id: c.id, label: c.label, count: c.skills.length })),
      palette: siteConfig.brandColors,
      features: {
        contactForm: isMongoConfigured() || isEmailConfigured(),
      },
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } },
  );
}
