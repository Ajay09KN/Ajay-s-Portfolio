import { NextResponse } from "next/server";
import { isEmailConfigured } from "@/lib/email";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

/** Liveness probe. Reports only whether services are CONFIGURED (booleans) —
 *  never connection strings, keys, env values, or internal errors. */
export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "ajayverse",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      services: {
        database: isMongoConfigured() ? "configured" : "not-configured",
        email: isEmailConfigured() ? "configured" : "not-configured",
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
