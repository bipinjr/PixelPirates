"use client";

import Link from "next/link";
import { useRef } from "react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { BlurFade } from "@/components/magicui/blur-fade";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import { LogoMark } from "@/components/Logo";

const HOPS = [
  { label: "You tap", value: "bit.ly/kyc-sbi", tone: "text-muted" },
  { label: "Hop 1", value: "t.co/x9zQ", tone: "text-muted" },
  { label: "Hop 2", value: "rb.gy/8sk2", tone: "text-muted" },
  { label: "Really lands on", value: "sbi-kyc-update.top/login", tone: "text-[#FCA5A5]" },
];

// Link-first motion: a short link's hidden redirect chain, drawn as beams, caught by PixelScam at the end.
export function LinkJourney() {
  const box = useRef<HTMLDivElement>(null);
  const refs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const guard = useRef<HTMLDivElement>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6" aria-labelledby="journey-h">
      <BlurFade inView>
        <p className="fig">Focus on the link</p>
        <h2 id="journey-h" className="mt-3 max-w-3xl text-4xl sm:text-5xl">One short link. Three hidden hops. One fake bank page.</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">Scammers hide the real address behind short links. PixelScam follows every hop before you do, and stops the page at the end.</p>
      </BlurFade>

      <div ref={box} className="card relative mt-10 overflow-hidden p-6 sm:p-10">
        <div className="relative z-10 grid gap-5 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] md:items-center">
          {HOPS.map((h, i) => (
            <BlurFade key={h.value} inView delay={0.15 + i * 0.15}>
              <div ref={refs[i]} className={`rounded-xl border bg-base px-4 py-3 ${i === 3 ? "border-danger/60 shadow-[0_0_30px_-8px_#EF4444]" : "border-border"}`}>
                <p className="text-xs uppercase tracking-widest text-muted">{h.label}</p>
                <p className={`mt-1 break-all font-mono text-sm ${h.tone}`}>{i === 0 ? <TypingAnimation duration={70} startOnView className="text-sm font-normal leading-normal tracking-normal">{h.value}</TypingAnimation> : h.value}</p>
              </div>
            </BlurFade>
          ))}
          <BlurFade inView delay={0.8}>
            <div ref={guard} className="flex items-center gap-3 rounded-xl border border-primary/50 bg-base px-4 py-3">
              <span className="relative grid place-items-center">
                <span className="absolute h-12 w-12 animate-ping rounded-full bg-primary/20" aria-hidden />
                <LogoMark size={36} id="journey-mark" />
              </span>
              <div>
                <p className="text-sm font-semibold text-danger">Blocked</p>
                <p className="text-xs text-muted">Fake SBI page, risk 92</p>
              </div>
            </div>
          </BlurFade>
        </div>
        {[0, 1, 2].map((i) => (
          <AnimatedBeam key={i} containerRef={box} fromRef={refs[i]} toRef={refs[i + 1]} curvature={i % 2 ? 20 : -20} delay={i * 0.4} duration={3} gradientStartColor="#34D399" gradientStopColor={i === 2 ? "#EF4444" : "#22D3EE"} />
        ))}
        <AnimatedBeam containerRef={box} fromRef={refs[3]} toRef={guard} delay={1.2} duration={3} gradientStartColor="#EF4444" gradientStopColor="#34D399" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/link" className="btn-primary rounded-xl px-6 py-3.5">Follow a link yourself</Link>
        <Link href="/extension" className="btn-ghost rounded-xl px-6 py-3.5">Block these in your browser</Link>
      </div>
    </section>
  );
}
