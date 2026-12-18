import Link from "next/link";
import { LogoMark } from "./Logo";
import { AnimatedShinyText } from "./magicui/animated-shiny-text";
import { HyperText } from "./magicui/hyper-text";
import { WordRotate } from "./magicui/word-rotate";
import { TypingAnimation } from "./magicui/typing-animation";
import { OrbitingCircles } from "./magicui/orbiting-circles";
import { Ripple } from "./magicui/ripple";
import { BorderBeam } from "./magicui/border-beam";
import { BlurFade } from "./magicui/blur-fade";

const SCAMS = ["fake KYC links", "fake news forwards", "lottery traps", "fake bank pages", "viral hoaxes", "parcel scams"];
const LINKS = ["bit.ly/sbi-kyc-update", "paytm-refund.xyz/claim", "hdfc-netbanking.top/login", "india-post.parcel-fee.in"];

const Chip = ({ children, bad }: { children: React.ReactNode; bad?: boolean }) => (
  <span className={`whitespace-nowrap rounded-md border bg-surface px-2 py-1 font-mono text-[11px] ${bad ? "border-danger/50 text-[#FCA5A5]" : "border-primary/50 text-primary"}`}>{children}</span>
);

// Landing hero: what PixelScam does in one look. A link being checked, and the shield that catches it.
export function Hero() {
  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:pt-20">
      <div className="min-w-0">
        <BlurFade delay={0.05}>
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-4 py-1.5 text-sm">
            <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
            <AnimatedShinyText className="mx-0 max-w-none">Built for INNOVERSE 2K26 by Pixel Pirates</AnimatedShinyText>
          </span>
        </BlurFade>
        <h1 className="mt-6 text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.03]">
          <HyperText as="span" className="block py-0 text-[length:inherit] font-bold" duration={900}>DECODE THE LINK.</HyperText>
          <span className="block">Dodge the scam.</span>
        </h1>
        <BlurFade delay={0.25}>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-2 text-lg text-muted sm:text-xl">
            <span>Catch</span>
            <WordRotate className="font-semibold text-text" words={SCAMS} duration={2200} />
            <span>before you tap.</span>
          </div>
          <p className="mt-3 max-w-xl text-muted">
            Check any link from an SMS, WhatsApp or email, run the red-flag checklist on a message or forward, and train your eye with a quick quiz.
          </p>
        </BlurFade>

        <BlurFade delay={0.4}>
          <Link href="/link" className="group relative mt-7 flex max-w-xl items-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface p-2 pl-4">
            <span className="font-mono text-sm text-muted">https://</span>
            <TypingAnimation className="min-w-0 flex-1 truncate font-mono text-sm text-text" words={LINKS} typeSpeed={55} deleteSpeed={25} pauseDelay={1600} loop />
            <span className="btn-primary shrink-0 rounded-xl px-4 py-2.5 text-sm">Check it</span>
            <BorderBeam size={90} duration={7} />
          </Link>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/link" className="btn-primary rounded-xl px-6 py-3.5 text-lg">Check a link</Link>
            <Link href="/#aware" className="btn-ghost rounded-xl px-6 py-3.5 text-lg">Checklist &amp; quiz</Link>
          </div>
        </BlurFade>
      </div>

      <div className="relative mx-auto flex aspect-square w-full max-w-[30rem] items-center justify-center overflow-hidden" aria-hidden>
        <div className="absolute inset-0 grid scale-[.78] place-items-center sm:scale-100"><Ripple mainCircleSize={170} numCircles={6} />
        <LogoMark size={130} id="px-hero" className="relative z-10 drop-shadow-[0_0_40px_rgb(52_211_153/.45)]" />
        <OrbitingCircles radius={120} duration={28} iconSize={100} path>
          <Chip bad>Fake deadline</Chip>
          <Chip>Real bank: safe</Chip>
          <Chip bad>Lookalike domain</Chip>
        </OrbitingCircles>
        <OrbitingCircles radius={190} duration={40} iconSize={110} reverse path>
          <Chip bad>Asks for OTP</Chip>
          <Chip bad>Hidden redirect</Chip>
          <Chip>HTTPS, real site</Chip>
          <Chip bad>.top domain</Chip>
        </OrbitingCircles>
        </div>
      </div>
    </section>
  );
}
