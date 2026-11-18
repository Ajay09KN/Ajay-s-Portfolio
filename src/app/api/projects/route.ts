import { NextResponse } from "next/server";
import { projects } from "@/data/projects";

export const revalidate = 3600;

/** Public project data from the central config (src/data/projects.ts). */
export function GET() {
  return NextResponse.json(
    { count: projects.length, projects },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
  );
}
