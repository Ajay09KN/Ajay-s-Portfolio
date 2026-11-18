import { cn } from "@/lib/utils";

/* Original, procedurally drawn city skyline (three depth layers) used for the
 * LIGHT-mode "comic page" backdrop. Deterministic seeded PRNG so server and
 * client render the same markup. */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Building {
  x: number;
  w: number;
  h: number;
  spire: boolean;
}

function layer(seed: number, minW: number, maxW: number, minH: number, maxH: number, width = 1600): Building[] {
  const rnd = mulberry32(seed);
  const out: Building[] = [];
  let x = -20;
  while (x < width) {
    const w = minW + rnd() * (maxW - minW);
    out.push({ x, w, h: minH + rnd() * (maxH - minH), spire: rnd() > 0.82 });
    x += w + rnd() * 6;
  }
  return out;
}

const LAYERS = [
  { b: layer(11, 60, 130, 120, 250), opacity: 0.12 },
  { b: layer(23, 50, 120, 150, 330), opacity: 0.22 },
  { b: layer(37, 70, 150, 90, 280), opacity: 0.38 },
];

export function Skyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={cn("pointer-events-none", className)}>
      {LAYERS.map((l, li) => (
        <g key={li} fill="currentColor" opacity={l.opacity}>
          {l.b.map((b, i) => (
            <g key={i}>
              <rect x={b.x.toFixed(1)} y={(400 - b.h).toFixed(1)} width={b.w.toFixed(1)} height={b.h.toFixed(1)} />
              {b.spire ? <polygon points={`${(b.x + b.w / 2 - 5).toFixed(1)},${(400 - b.h).toFixed(1)} ${(b.x + b.w / 2).toFixed(1)},${(400 - b.h - 46).toFixed(1)} ${(b.x + b.w / 2 + 5).toFixed(1)},${(400 - b.h).toFixed(1)}`} /> : null}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
