import type { Metadata } from "next";
import { LogoMark, PixelWord, Logo, LogoStacked } from "@/components/Logo";
import { MagicCard } from "@/components/magicui/magic-card";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShineBorder } from "@/components/magicui/shine-border";

export const metadata: Metadata = { title: "Logo & brand" };

const COLORS = [
  { name: "Base", hex: "#04121A", use: "Page background" },
  { name: "Surface", hex: "#0A1F2B", use: "Cards" },
  { name: "Border", hex: "#14313F", use: "1px card edges" },
  { name: "Primary", hex: "#34D399", use: "Brand, safe" },
  { name: "Accent", hex: "#22D3EE", use: "Gradient end" },
  { name: "Danger", hex: "#EF4444", use: "Scam, the skull's eyes" },
  { name: "Warning", hex: "#F59E0B", use: "Be careful" },
  { name: "Text", hex: "#E6FFFA", use: "Body text" },
  { name: "Muted", hex: "#8FB3B8", use: "Secondary text" },
];

function Tile({ label, note, children, light }: { label: string; note: string; children: React.ReactNode; light?: boolean }) {
  return (
    <MagicCard className="rounded-2xl">
      <div className={`grid min-h-56 place-items-center rounded-t-2xl p-8 ${light ? "bg-[#E6FFFA]" : ""}`}>{children}</div>
      <div className="border-t border-border px-5 py-4">
        <p className="font-semibold text-text">{label}</p>
        <p className="text-sm text-muted">{note}</p>
      </div>
    </MagicCard>
  );
}

export default function BrandPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <BlurFade>
        <p className="fig">Pixel Pirates · brand kit</p>
        <h1 className="mt-3 text-5xl sm:text-6xl">The PixelScam mark</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          A pirate&apos;s shield that stands guard over your links. The skull wears the hat of the Pixel Pirates; its eyes glow red when it spots a scam.
          The name is drawn in the same 8-bit pixels. Hover any wordmark to see it glitch.
        </p>
      </BlurFade>

      {/* Hero lockup */}
      <BlurFade delay={0.1}>
        <div className="relative mt-12 grid place-items-center overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16">
          <ShineBorder shineColor={["#34D399", "#22D3EE"]} borderWidth={1.5} duration={12} />
          <LogoStacked size={130} id="brand-hero" />
        </div>
      </BlurFade>

      <h2 className="mt-20 text-4xl">Logo designs</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Tile label="Primary mark" note="Gradient shield, dark skull. Use anywhere the brand needs to be seen first.">
          <LogoMark size={130} id="b1" />
        </Tile>
        <Tile label="Outline mark" note="Line shield with a gradient skull. For busy backgrounds and watermarks.">
          <LogoMark size={130} id="b2" variant="outline" />
        </Tile>
        <Tile label="App icon" note="Mark on a base tile. Android launcher, extension toolbar, favicon.">
          <LogoMark size={130} id="b3" tile />
        </Tile>
        <Tile label="Horizontal lockup" note="Nav bar and footer. PIXEL in light, SCAM in the gradient.">
          <Logo className="scale-125" />
        </Tile>
        <Tile label="Pixel wordmark" note="The name alone, full gradient, in the 5×7 pixel font.">
          <PixelWord cell={5} id="b5" />
        </Tile>
        <Tile label="Team wordmark" note="For the hackathon slides and credits.">
          <span className="flex flex-col items-center gap-4">
            <LogoMark size={64} id="b6" />
            <PixelWord text="Pixel Pirates" cell={3.4} id="b6w" />
          </span>
        </Tile>
        <Tile label="On light" note="Outline mark and dark wordmark for printed handouts." light>
          <span className="flex items-center gap-3">
            <LogoMark size={64} id="b7" variant="outline" />
            <PixelWord cell={4} id="b7w" gradient={false} className="[&_g:last-child]:fill-[#04121A]" />
          </span>
        </Tile>
        <Tile label="Stamp" note="Warning badge the extension shows on a blocked page.">
          <span className="flex items-center gap-3 rounded-xl border-2 border-danger px-4 py-3 shadow-[0_0_40px_-12px_#EF4444]">
            <LogoMark size={44} id="b8" />
            <span className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-[#FCA5A5]">Scam blocked</span>
          </span>
        </Tile>
        <Tile label="Safe badge" note="Shown when a link checks out.">
          <span className="flex items-center gap-3 rounded-xl border-2 border-primary px-4 py-3 shadow-[0_0_40px_-12px_#34D399]">
            <LogoMark size={44} id="b9" variant="outline" />
            <span className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-primary">Looks safe</span>
          </span>
        </Tile>
      </div>

      <h2 className="mt-20 text-4xl">Colours</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-border bg-gradient-to-r from-primary to-accent p-5 sm:col-span-3 lg:col-span-5">
          <p className="font-mono text-sm font-bold text-base">Brand gradient · #34D399 → #22D3EE · logo, headings, main button</p>
        </div>
        {COLORS.map((c) => (
          <div key={c.hex} className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="h-20" style={{ background: c.hex }} />
            <div className="p-4">
              <p className="font-semibold text-text">{c.name}</p>
              <p className="font-mono text-sm text-muted">{c.hex}</p>
              <p className="text-sm text-muted">{c.use}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-20 text-4xl">Type</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="card p-6"><p className="fig">Display</p><p className="mt-3 font-display text-4xl font-bold">Space Grotesk</p></div>
        <div className="card p-6"><p className="fig">Body</p><p className="mt-3 text-2xl">Inter, for everything you read.</p></div>
        <div className="card p-6"><p className="fig">Data</p><p className="mt-3 font-mono text-xl text-primary">JetBrains Mono · bit.ly/x9z</p></div>
      </div>
    </main>
  );
}
