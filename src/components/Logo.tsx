// PixelScam brand, after the Pixel Pirates logo: a green-to-cyan shield holding a pixel skull in a pirate hat,
// and a wordmark drawn in the same 8-bit pixels.
export const SHIELD = "M100 10L178 36V94C178 146 144 176 100 192C56 176 22 146 22 94V36Z";
export const SKULL = [
  "....XXXX....",
  "..XXXXXXXX..",
  "XXXXXXXXXXXX",
  "............",
  "..XXXXXXXX..",
  ".XX..XX..XX.",
  ".XX..XX..XX.",
  ".XXXXXXXXXX.",
  "..XXX..XXX..",
  "...X.XX.X...",
  ".X........X.",
  "..XX....XX..",
  "....XXXX....",
  "..XX....XX..",
  ".X........X.",
];
export const U = 8, X0 = 52, Y0 = 36; // 12 x 15 pixels of 8 units, centred in the shield

const Grad = ({ id }: { id: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#34D399" /><stop offset="1" stopColor="#22D3EE" />
  </linearGradient>
);

const Skull = ({ fill }: { fill: string }) => (
  <g fill={fill} shapeRendering="crispEdges">
    {SKULL.flatMap((row, y) => [...row].map((c, x) => c === "X" ? <rect key={`${x}-${y}`} x={X0 + x * U} y={Y0 + y * U} width={U} height={U} /> : null))}
  </g>
);

// Red glints in the eye sockets: the "scam spotted" look. They blink now and then.
const Eyes = () => (
  <g fill="#EF4444" shapeRendering="crispEdges">
    <rect className="px-eye" x={X0 + 3 * U} y={Y0 + 6 * U} width={U} height={U} />
    <rect className="px-eye" x={X0 + 8 * U} y={Y0 + 6 * U} width={U} height={U} />
  </g>
);

export function HookMark({ tile = true, id = "px", variant = "solid" }: { tile?: boolean; id?: string; variant?: "solid" | "outline" }) {
  return (
    <>
      <defs><Grad id={`${id}-g`} /></defs>
      {tile && <rect width="200" height="200" rx="44" fill="#04121A" />}
      {variant === "solid" ? (
        <><path d={SHIELD} fill={`url(#${id}-g)`} /><Skull fill="#04121A" /></>
      ) : (
        <><path d={SHIELD} fill="none" stroke={`url(#${id}-g)`} strokeWidth="9" strokeLinejoin="round" /><Skull fill={`url(#${id}-g)`} /></>
      )}
      <Eyes />
    </>
  );
}

export function LogoMark({ size = 32, className = "", id, variant, tile = false }: { size?: number; className?: string; id?: string; variant?: "solid" | "outline"; tile?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden>
      <HookMark tile={tile} id={id} variant={variant} />
    </svg>
  );
}

/* ---------- Pixel wordmark: a 5x7 bitmap font with just the letters the brand needs ---------- */
const FONT: Record<string, string[]> = {
  P: ["XXXX.", "X...X", "X...X", "XXXX.", "X....", "X....", "X...."],
  I: ["XXX", ".X.", ".X.", ".X.", ".X.", ".X.", "XXX"],
  X: ["X...X", "X...X", ".X.X.", "..X..", ".X.X.", "X...X", "X...X"],
  E: ["XXXXX", "X....", "X....", "XXXX.", "X....", "X....", "XXXXX"],
  L: ["X....", "X....", "X....", "X....", "X....", "X....", "XXXXX"],
  S: [".XXXX", "X....", "X....", ".XXX.", "....X", "....X", "XXXX."],
  C: [".XXXX", "X....", "X....", "X....", "X....", "X....", ".XXXX"],
  A: [".XXX.", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  M: ["X...X", "XX.XX", "X.X.X", "X.X.X", "X...X", "X...X", "X...X"],
  R: ["XXXX.", "X...X", "X...X", "XXXX.", "X.X..", "X..X.", "X...X"],
  T: ["XXXXX", "..X..", "..X..", "..X..", "..X..", "..X..", "..X.."],
  " ": ["..", "..", "..", "..", "..", "..", ".."],
};

function cells(text: string) {
  const out: { x: number; y: number }[] = [];
  let cx = 0;
  for (const ch of text.toUpperCase()) {
    const g = FONT[ch] ?? FONT[" "];
    g.forEach((row, y) => [...row].forEach((c, x) => c === "X" && out.push({ x: cx + x, y })));
    cx += g[0].length + 1;
  }
  return { out, w: cx - 1 };
}

/** The name in 8-bit pixels. Builds in pixel by pixel on load; glitches red/cyan on hover. */
export function PixelWord({ text = "PixelScam", cell = 4, className = "", id = "pw", gradient = true, split }: {
  text?: string; cell?: number; className?: string; id?: string; gradient?: boolean;
  /** letters from this index on get the gradient; the ones before stay light (e.g. split=5 for PIXEL|SCAM) */
  split?: number;
}) {
  const { out, w } = cells(text);
  const splitX = split === undefined ? -1 : cells(text.slice(0, split)).w + 1;
  const rect = (p: { x: number; y: number }, i: number) => (
    <rect key={i} x={p.x} y={p.y} width="1" height="1" className="px-cell" style={{ "--d": `${p.x * 18}ms` } as React.CSSProperties} />
  );
  const fillFor = (p: { x: number }) => (!gradient ? "#E6FFFA" : split !== undefined && p.x < splitX ? "#E6FFFA" : `url(#${id}-g)`);
  return (
    <svg viewBox={`-0.5 -0.5 ${w + 1} 8`} width={(w + 1) * cell} height={8 * cell} className={`px-word ${className}`} role="img" aria-label={text} shapeRendering="crispEdges">
      <defs><linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w} y2="0"><stop offset="0" stopColor="#34D399" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs>
      <g className="px-g1" fill="#EF4444">{out.map(rect)}</g>
      <g className="px-g2" fill="#22D3EE">{out.map(rect)}</g>
      {split === undefined
        ? <g fill={fillFor({ x: 0 })}>{out.map(rect)}</g>
        : <><g fill="#E6FFFA">{out.filter((p) => p.x < splitX).map(rect)}</g><g fill={`url(#${id}-g)`}>{out.filter((p) => p.x >= splitX).map(rect)}</g></>}
    </svg>
  );
}

/** Horizontal lockup for the nav: shield + pixel wordmark. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`group/logo inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={38} id="px-nav" className="transition-transform duration-300 group-hover/logo:-rotate-6 group-hover/logo:scale-110" />
      <span className="flex flex-col gap-1">
        <PixelWord cell={3.2} id="pw-nav" split={5} />
        <span className="hidden font-mono text-[9px] uppercase leading-none tracking-[0.32em] text-muted sm:block">by Pixel Pirates</span>
      </span>
    </span>
  );
}

/** Stacked lockup: mark over the name, with the team line. */
export function LogoStacked({ size = 96, className = "", id = "stk" }: { size?: number; className?: string; id?: string }) {
  return (
    <span className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <LogoMark size={size} id={`${id}-m`} className="drop-shadow-[0_0_30px_rgb(52_211_153/.35)]" />
      <PixelWord cell={size / 20} id={`${id}-w`} />
      <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted">Decode the link</span>
    </span>
  );
}
