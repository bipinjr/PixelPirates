import Link from "next/link";
import type { CSSProperties } from "react";
import { DecodeText, SpotlightGroup } from "@/components/fx";
import { LivePhone } from "@/components/LivePhone";
import { WordReveal } from "@/components/WordReveal";
import { Dissection } from "@/components/Dissection";
import { Ticker } from "@/components/Ticker";
import { LinkJourney } from "@/components/LinkJourney";
import { Checklist, Quiz } from "@/components/Educator";
import { LogoMark } from "@/components/Logo";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { MagicCard } from "@/components/magicui/magic-card";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BorderBeam } from "@/components/magicui/border-beam";
import { CITATIONS } from "@/lib/principles";
import { BENCHMARK } from "@/lib/benchmark";

const FEATURES = [
  {
    title: "Check any link",
    body: "Paste a link from an SMS, WhatsApp or email. PixelScam follows every redirect to where it really lands and flags lookalike and fake bank sites.",
    span: "md:col-span-2",
    art: (
      <p className="flex flex-wrap items-center gap-2 font-mono text-xs" aria-hidden>
        <span className="rounded-lg border border-border bg-base px-2.5 py-1.5 text-muted">bit.ly/kyc-sbi</span><span className="text-muted">→</span>
        <span className="rounded-lg border border-border bg-base px-2.5 py-1.5 text-muted">t.co/x9z</span><span className="text-muted">→</span>
        <span className="rounded-lg border border-danger/50 bg-red-wash px-2.5 py-1.5 text-[#FCA5A5]">sbi-kyc-update.top/login</span>
      </p>
    ),
  },
  {
    title: "Fake news checklist",
    body: "A viral forward? Tick what it does: no source, 'share before it's deleted', old photos. Get a verdict in seconds.",
    art: (
      <ul className="space-y-1.5 text-xs text-muted" aria-hidden>
        {["Forwarded many times", "No source or date", "Share before it's deleted"].map((t) => (
          <li key={t} className="flex items-center gap-2"><span className="grid h-4 w-4 place-items-center rounded bg-danger text-[10px] font-bold text-base">✓</span>{t}</li>
        ))}
      </ul>
    ),
  },
  {
    title: "Screenshots and QR codes",
    body: "Got it as an image? Share it from your gallery. The text and any QR code are read and checked.",
    art: <div className="grid h-12 place-items-center rounded-xl border border-dashed border-border font-mono text-xs text-muted">screenshot.png → link → verdict</div>,
  },
  {
    title: "Live Scam Radar",
    body: "Every scam link checked, anonymised, warns everyone else. See what is trending this week.",
    span: "md:col-span-2",
    art: (
      <div className="space-y-2.5" aria-hidden>
        {([["Fake bank KYC", 92], ["Phishing link", 78], ["Fake govt scheme", 66], ["Parcel fee scam", 48]] as const).map(([l, w], i) => (
          <div key={l} className="flex items-center gap-3 text-xs text-muted">
            <span className="w-32 shrink-0">{l}</span>
            <span className="bar-grow h-2 rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${w}%`, "--i": i } as CSSProperties} />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Train your eye",
    body: "Practise on a harmless, made-up scam built from the same tricks, then take the scam-or-fake quiz. Research says this builds lasting resistance.",
    art: <p className="text-sm leading-8 text-text"><span className="rounded bg-primary px-1.5 py-0.5 text-base">Act now</span> or your <span className="rounded bg-primary px-1.5 py-0.5 text-base">account</span> closes</p>,
  },
  {
    span: "md:col-span-2",
    title: "In your browser and on your phone",
    body: "The browser extension blocks phishing pages before they load. The Android app checks links you tap, messages you copy and screenshots from your gallery.",
    art: <p className="flex flex-wrap gap-2 text-xs" aria-hidden>{["Chrome", "Firefox", "Android", "Share to PixelScam", "Paste copied text"].map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-muted">{t}</span>)}</p>,
  },
];

const STEPS = [
  { title: "Follow every hop", body: "Short links like bit.ly hide where you really land. PixelScam follows every HTTP, meta-refresh and JavaScript redirect, up to 8 hops, so you see the real destination." },
  { title: "Rule engine finds hard evidence", body: "Live phishing feeds, lookalike domains (sbl for sbi), odd endings like .xyz and .top, password or OTP forms, and pages that show one face to scanners and another to people." },
  { title: "You get an answer you understand", body: "Do not open, be careful, or looks safe, with every reason in plain words and what to do now: call 1930, report it at cybercrime.gov.in, or warn your family." },
  { title: "You practise, so next time you won't need us", body: "The checklist, the quiz and a fresh practice scam made of the same tricks. Tap the traps yourself, then see what you caught." },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
          <div className="min-w-0">
            <BlurFade>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-4 text-sm">
                <LogoMark size={24} id="hero-badge" />
                <AnimatedShinyText className="mx-0 max-w-none">Fake news &amp; scam link awareness checker</AnimatedShinyText>
              </span>
            </BlurFade>
            <h1 className="mt-6 text-[2.6rem] leading-[1.04] sm:text-7xl">
              <DecodeText text="Stop the scam" /><br />
              <DecodeText text="before it stops you." delay={300} duration={1300} />
            </h1>
            <BlurFade delay={0.2}>
              <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
                Paste a link, run the checklist on a message or a viral forward, or drop a screenshot. PixelScam shows where it really goes and every trick it uses,
                in plain words, and teaches you to spot the next one.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/link" className="btn-primary relative overflow-hidden rounded-xl px-6 py-3.5 text-lg">Check a link free<BorderBeam size={60} duration={5} colorFrom="#E6FFFA" colorTo="#04121A" /></Link>
                <Link href="/learn" className="btn-ghost rounded-xl px-6 py-3.5 text-lg">Learn &amp; practise</Link>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
                <div><dt className="sr-only">Detection</dt><dd><b className="text-text">{BENCHMARK.detection}</b> of unseen test scams caught</dd></div>
                <div><dt className="sr-only">False alarms</dt><dd><b className="text-text">{BENCHMARK.falseAlarms}</b> false alarms on genuine messages</dd></div>
                <div><dt className="sr-only">Speed</dt><dd><b className="text-text">~{BENCHMARK.medianSec}s</b> median answer</dd></div>
              </dl>
            </BlurFade>
          </div>
          <LivePhone />
        </div>
      </section>

      <Ticker />

      <LinkJourney />

      {/* Numbers */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <WordReveal
          className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-text sm:text-5xl"
          text="Indians lost ₹22,845 crore to cyber fraud in a single year. Most of it started with one message or one link."
          hl={["₹22,845", "crore", "one", "link."]}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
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
        <p className="mt-4 text-sm text-muted">
          Source: <a className="underline underline-offset-4 hover:text-text" href={CITATIONS.mha.url} target="_blank" rel="noreferrer">{CITATIONS.mha.label}</a>
        </p>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="max-w-2xl text-4xl sm:text-5xl">However the scam reaches you, it gets checked</h2>
        <SpotlightGroup className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <BlurFade key={f.title} inView delay={i * 0.05} className={f.span ?? ""}>
              <article className="spotlight card flex h-full flex-col gap-6 p-7">
                <div className="min-h-12">{f.art}</div>
                <div className="mt-auto">
                  <h3 className="text-xl font-semibold text-text">{f.title}</h3>
                  <p className="mt-2 text-muted">{f.body}</p>
                </div>
              </article>
            </BlurFade>
          ))}
        </SpotlightGroup>
      </section>

      {/* The problem statement, answered: checklist + quiz, usable right here */}
      <section id="aware" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-28 sm:px-6" aria-labelledby="aware-h">
        <BlurFade inView>
          <p className="fig">Try it now</p>
          <h2 id="aware-h" className="mt-3 max-w-3xl text-4xl sm:text-5xl">Got a weird message or a viral forward? Run the checklist.</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Tick what it does and get a verdict in seconds. Then test yourself with the quiz: real-style phishing texts and fake news, mixed with genuine ones.</p>
        </BlurFade>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <BlurFade inView delay={0.1}><Checklist /></BlurFade>
          <BlurFade inView delay={0.2}><Quiz /></BlurFade>
        </div>
      </section>

      <Dissection />

      {/* How it works */}
      <section className="mx-auto mt-28 grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-4xl sm:text-5xl">How it checks a link</h2>
          <p className="mt-4 text-lg text-muted">Independent checks, one plain answer, in a few seconds.</p>
          <Link href="/link" className="btn-ghost mt-8 inline-flex rounded-xl px-5 py-3">Try the link checker</Link>
        </div>
        <ol className="steps-track relative space-y-16 pl-16">
          <svg className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-6 overflow-visible" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden>
            <defs><linearGradient id="steps-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34D399" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs>
            <path className="pen-path" pathLength={1} d="M12 0 C 2 12, 22 22, 12 34 S 2 56, 12 67 S 22 88, 12 100" fill="none" stroke="url(#steps-g)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-16 -top-1 grid h-10 w-10 place-items-center rounded-full border-2 border-primary bg-base font-mono text-xl font-bold text-primary">{i + 1}</span>
              <h3 className="text-2xl font-semibold text-text">{s.title}</h3>
              <p className="mt-2 max-w-2xl text-lg text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Research teaser */}
      <section className="mx-auto mt-32 max-w-7xl px-4 sm:px-6">
        <div className="card relative overflow-hidden p-8 sm:p-14">
          <div className="mesh opacity-60" aria-hidden />
          <BorderBeam size={180} duration={12} />
          <div className="relative">
            <WordReveal
              className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-text sm:text-5xl"
              text="Every scam pulls the same seven levers in your head. Learn them once, and the next scam stops working."
              hl={["seven", "levers", "stops", "working."]}
            />
            <p className="mt-6 max-w-2xl text-lg text-muted">
              Built on Cambridge research into how con artists think, and on the science of psychological inoculation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/learn" className="btn-primary rounded-xl px-6 py-3.5">Learn the 7 levers</Link>
              <a href={CITATIONS.stajano.pdf} target="_blank" rel="noreferrer" className="btn-ghost rounded-xl px-6 py-3.5">Read the paper (PDF)</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
