import Link from "next/link";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { BentoGrid, BentoCard } from "@/components/magicui/bento-grid";
import { MagicCard } from "@/components/magicui/magic-card";
import { BlurFade } from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Marquee } from "@/components/magicui/marquee";
import { Hero } from "@/components/Hero";
import { Checklist, Quiz } from "@/components/Educator";
import { WordReveal } from "@/components/WordReveal";
import { Dissection } from "@/components/Dissection";
import { Levers } from "@/components/Levers";
import { Ticker } from "@/components/Ticker";
import { CITATIONS } from "@/lib/principles";

const STEPS = [
  { title: "Follow every hop", body: "Short links like bit.ly hide where you really land. PixelScam follows every HTTP, meta-refresh and JavaScript redirect, up to 8 hops, so you see the real destination." },
  { title: "Check the page like a fraud investigator", body: "Live phishing feeds, lookalike domains (sbl for sbi), odd endings like .xyz and .top, and password or OTP forms. It visits as a scanner and as a person to catch two-faced pages." },
  { title: "You get an answer you understand", body: "Do not open, be careful, or looks safe, with every reason in plain words and what to do now: call 1930 or report it at cybercrime.gov.in." },
];

const icon = (d: string) => function Icon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
};
const TOOLS = [
  { href: "/link", cta: "Check a link", name: "Link fraud checker", Icon: icon("M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"), className: "lg:col-span-2", description: "Follows short links to where they really land and catches fake bank and lookalike sites." },
  { href: "/radar", cta: "Open the radar", name: "Scam Radar", Icon: icon("M12 12l7-7M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5"), className: "lg:col-span-1", description: "What people are reporting right now, by scam type, channel and trick, with personal details removed." },
  { href: "/learn", cta: "Start learning", name: "Scam Educator", Icon: icon("M4 19V6a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13M9 8h6"), className: "lg:col-span-1", description: "Red-flag checklist, a scam-or-safe quiz and a practice game that trains your eye." },
  { href: "/extension", cta: "Get the extension", name: "Browser extension", Icon: icon("M3 7h18M3 7v12h18V7M3 7l2-3h14l2 3M8 12h8"), className: "lg:col-span-1", description: "Blocks phishing pages before they load in Chrome and Firefox, and explains why." },
  { href: "/extension", cta: "Get the app", name: "Android app", Icon: icon("M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2"), className: "lg:col-span-1", description: "Share any message or link to PixelScam, and it warns you about scam SMS as they arrive." },
];
const RED_FLAGS = ["sbi-kyc-update.top", "paytm-refund.xyz", "bit.ly/claim-prize", "amaz0n-offers.in", "hdfc-netbanking.top", "indiapost-fee.co", "electricity-bill-pay.site", "kbc-lottery-winner.in"];

export default function Home() {
  return (
    <main>
      <Hero />

      <Ticker />

      {/* The problem statement, answered: checklist + quiz, usable right here */}
      <section id="aware" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-20 sm:px-6" aria-labelledby="aware-h">
        <BlurFade inView>
          <p className="fig">Fake news &amp; scam link awareness checker</p>
          <h2 id="aware-h" className="mt-3 max-w-3xl text-4xl sm:text-5xl">Got a weird message or a viral forward? Run the checklist.</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Tick what it does and get a verdict in seconds. Then test yourself with the quiz: real-style phishing texts and fake news, mixed with genuine ones.</p>
        </BlurFade>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <BlurFade inView delay={0.1}><Checklist /></BlurFade>
          <BlurFade inView delay={0.2}><Quiz /></BlurFade>
        </div>
      </section>

      {/* Numbers */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <WordReveal
          className="max-w-4xl font-display text-4xl leading-tight text-text sm:text-6xl"
          text="Indians lost ₹22,845 crore to cyber fraud in a single year. Most of it started with one message."
          hl={["₹22,845", "crore", "one", "message"]}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border hairline bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: 36, s: " lakh", l: "fraud cases reported in 2024" },
            { n: 206, s: "%", l: "jump in money lost vs 2023" },
            { n: 7, s: "", l: "psychological levers every scam pulls" },
            { n: 8, s: " hops", l: "of redirects followed per link" },
          ].map((s, i) => (
            <MagicCard key={i} className="rounded-none p-7" gradientSize={220}>
              <p className="text-4xl font-semibold tracking-tight text-text"><NumberTicker value={s.n} delay={i * 0.12} className="text-brand" />{s.s}</p>
              <p className="mt-2 text-muted">{s.l}</p>
            </MagicCard>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Source: <a className="underline underline-offset-4 hover:text-white" href={CITATIONS.mha.url} target="_blank" rel="noreferrer">{CITATIONS.mha.label}</a>
        </p>
      </section>

      {/* Everything PixelScam does */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6" aria-labelledby="tools">
        <h2 id="tools" className="text-5xl sm:text-6xl">One shield, <em>five ways in</em></h2>
        <BentoGrid className="mt-10 auto-rows-[17rem] lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <BentoCard key={t.name} {...t} className={`col-span-3 ${t.className}`} background={i === 0 ? (
              <div className="absolute inset-x-0 top-4 [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]">
                <Marquee pauseOnHover className="[--duration:28s]">
                  {RED_FLAGS.map((f) => <span key={f} className="rounded-lg border border-danger/40 bg-base/60 px-3 py-1.5 font-mono text-xs text-[#FCA5A5]">{f}</span>)}
                </Marquee>
                <Marquee reverse className="[--duration:34s]">
                  {RED_FLAGS.slice().reverse().map((f) => <span key={f} className="rounded-lg border border-border bg-base/60 px-3 py-1.5 font-mono text-xs text-muted line-through decoration-danger">{f}</span>)}
                </Marquee>
              </div>
            ) : i === 1 ? (
              <FlickeringGrid className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_80%_10%,#000,transparent)]" squareSize={4} gridGap={6} color="#34D399" maxOpacity={0.35} flickerChance={0.15} />
            ) : <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/.18),transparent)]" />} />
          ))}
        </BentoGrid>
      </section>

      <Dissection />

      <Levers />

      {/* How it works */}
      <section className="mx-auto mt-28 grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-5xl sm:text-6xl">How it checks <em>a link</em></h2>
          <p className="mt-4 text-lg text-ink-soft">Three checks, one plain answer, in a few seconds.</p>
        </div>
        <ol className="steps-track relative space-y-16 pl-16">
          <svg className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-6 overflow-visible" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden>
            <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34D399" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs>
            <path className="pen-path" pathLength={1} d="M12 0 C 2 12, 22 22, 12 34 S 2 56, 12 67 S 22 88, 12 100" fill="none" stroke="url(#g)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal relative">
              <span className="absolute -left-16 -top-1 grid h-10 w-10 place-items-center rounded-full border-2 border-primary bg-base font-mono text-xl font-bold text-primary">{i + 1}</span>
              <h3 className="text-3xl text-white">{s.title}</h3>
              <p className="mt-2 max-w-2xl text-lg text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

    </main>
  );
}
