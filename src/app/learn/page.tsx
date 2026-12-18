import type { Metadata } from "next";
import Link from "next/link";
import { LearnPractice } from "./LearnPractice";
import { CITATIONS, PRINCIPLES, PRINCIPLE_IDS } from "@/lib/principles";
import { SpotlightGroup } from "@/components/fx";
import { Checklist, Quiz } from "@/components/Educator";

export const metadata: Metadata = { title: "Learn & practise" };

export default function LearnPage() {
  return (
    <main className="relative isolate">
      <div className="mesh opacity-40" aria-hidden />
      <header className="relative mx-auto max-w-7xl px-4 pb-6 pt-16 sm:px-6">
        <h1 className="max-w-4xl text-4xl leading-[1.05] sm:text-6xl">The seven levers every scam pulls</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Cambridge researchers Frank Stajano and Paul Wilson studied how real con artists work and found seven principles
          that every scam relies on. Learn to see the lever, and the wording stops mattering.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CITATIONS.stajano.pdf} target="_blank" rel="noreferrer" className="btn-ghost rounded-xl px-5 py-3">Read the paper (PDF)</a>
          <Link href="#practice" className="btn-primary rounded-xl px-5 py-3">Practise spotting them</Link>
          <Link href="#checklist" className="btn-ghost rounded-xl px-5 py-3">Checklist &amp; quiz</Link>
        </div>
      </header>

      <SpotlightGroup className="relative mx-auto mt-10 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {PRINCIPLE_IDS.map((id, i) => {
          const p = PRINCIPLES[id];
          return (
            <article key={id} className="spotlight card reveal flex flex-col p-7">
              <span className="text-brand font-mono text-3xl font-bold leading-none">{i + 1}</span>
              <h2 className="mt-3 text-2xl font-semibold">{p.name}</h2>
              <p className="mt-3 text-muted">{p.long}</p>
              <p className="mt-auto rounded-xl bg-base px-4 py-3 text-text">
                <span className="pen-mark scroll-draw">&ldquo;{p.example}&rdquo;</span>
              </p>
            </article>
          );
        })}
        <article className="card reveal relative flex flex-col justify-between overflow-hidden p-7">
          <div className="mesh opacity-70" aria-hidden />
          <p className="text-brand relative text-3xl font-semibold leading-snug">Know the lever, and the next scam stops working on you.</p>
          <p className="relative mt-6 text-sm text-muted">{CITATIONS.stajano.label}. {CITATIONS.stajano.venue}</p>
        </article>
      </SpotlightGroup>

      <div className="mt-24"><LearnPractice /></div>

      <section id="checklist" className="relative mx-auto mt-24 grid max-w-7xl scroll-mt-20 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="reveal">
          <h2 className="text-4xl leading-tight sm:text-5xl">Red-flag checklist</h2>
          <p className="mt-4 text-lg text-muted">Got a strange message or a viral forward? Pick what it is, tick what it does. Three or more red flags and don&apos;t trust it.</p>
          <Link href="/link" className="btn-ghost mt-6 inline-flex rounded-xl px-5 py-3">Got a link in it? Check the link</Link>
        </div>
        <div className="reveal"><Checklist /></div>
      </section>

      <section id="quiz" className="relative mx-auto mt-24 grid max-w-7xl scroll-mt-20 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="reveal">
          <h2 className="text-4xl leading-tight sm:text-5xl">Scam, fake or real?</h2>
          <p className="mt-4 text-lg text-muted">Thirteen real-style messages and forwards. Some are genuine bank texts and real news, some are phishing traps and fake news. Can you tell them apart?</p>
        </div>
        <div className="reveal"><Quiz /></div>
      </section>
    </main>
  );
}
