import type { Metadata } from "next";
import Link from "next/link";
import { LearnPractice } from "./LearnPractice";
import { CITATIONS, PRINCIPLES, PRINCIPLE_IDS } from "@/lib/principles";
import { SpotlightGroup } from "@/components/fx";
import { Checklist, Quiz } from "@/components/Educator";

export const metadata: Metadata = { title: "Scam Educator: checklist and quiz" };

export default function LearnPage() {
  return (
    <main className="relative isolate">
      <div className="mesh opacity-40" aria-hidden />
      <header className="relative mx-auto max-w-7xl px-4 pb-6 pt-16 sm:px-6">
        <p className="fig">Scam Educator</p>
        <h1 className="mt-3 max-w-4xl text-4xl leading-[1.05] sm:text-6xl">Spot the scam link. Spot the fake news.</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          A simple checklist you can run on any message or forward, and a quick quiz that trains your eye on real-style phishing texts and viral fake news.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#checklist" className="btn-primary rounded-xl px-5 py-3">Open the checklist</Link>
          <Link href="#quiz" className="btn-ghost rounded-xl px-5 py-3">Take the quiz</Link>
          <Link href="/link" className="btn-ghost rounded-xl px-5 py-3">Check a link</Link>
        </div>
      </header>

      <section id="checklist" className="relative mx-auto mt-16 grid max-w-7xl scroll-mt-20 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="reveal">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Red-flag checklist</h2>
          <p className="mt-4 text-lg text-ink-soft">Got a strange message or a viral forward? Pick what it is, tick what it does. Three or more red flags and don't trust it.</p>
          <Link href="/link" className="btn-ghost mt-6 inline-flex rounded-xl px-5 py-3">Got a link in it? Check the link</Link>
        </div>
        <div className="reveal"><Checklist /></div>
      </section>

      <section id="quiz" className="relative mx-auto mt-24 grid max-w-7xl scroll-mt-20 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="reveal">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Scam, fake or real?</h2>
          <p className="mt-4 text-lg text-ink-soft">Thirteen real-style messages and forwards. Some are genuine bank texts and real news, some are phishing traps and fake news. Can you tell them apart?</p>
        </div>
        <div className="reveal"><Quiz /></div>
      </section>

      <section className="relative mx-auto mt-28 max-w-7xl px-4 sm:px-6">
        <h2 className="max-w-3xl text-4xl sm:text-5xl">Why it works on us: the seven levers</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Cambridge researchers Frank Stajano and Paul Wilson studied real con artists and found seven principles every scam relies on. Fake news pulls the same levers.{" "}
          <a href={CITATIONS.stajano.pdf} target="_blank" rel="noreferrer" className="underline underline-offset-4">Read the paper (PDF)</a>
        </p>
      </section>
      <SpotlightGroup className="relative mx-auto mt-8 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {PRINCIPLE_IDS.map((id, i) => {
          const p = PRINCIPLES[id];
          return (
            <article key={id} className="spotlight card reveal flex flex-col p-7">
              <span className="font-mono text-3xl font-bold leading-none text-primary">{i + 1}</span>
              <h2 className="mt-3 text-2xl font-semibold text-white">{p.name}</h2>
              <p className="mt-3 text-ink-soft">{p.long}</p>
              <p className="mt-auto rounded-xl bg-chat px-4 py-3 pt-3 text-ink">
                <span className="pen-mark scroll-draw">&ldquo;{p.example}&rdquo;</span>
              </p>
            </article>
          );
        })}
        <article className="card reveal relative flex flex-col justify-between overflow-hidden p-7">
          <div className="mesh opacity-70" aria-hidden />
          <p className="relative font-pen text-3xl leading-snug text-white">Know the lever, and the next scam stops working on you.</p>
          <p className="relative mt-6 text-sm text-ink-soft">{CITATIONS.stajano.label}. {CITATIONS.stajano.venue}</p>
        </article>
      </SpotlightGroup>

      <div className="mt-24"><LearnPractice /></div>
    </main>
  );
}
