import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t hairline bg-night">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="PixelScam home"><Logo /></Link>
          <p className="mt-4 max-w-sm text-ink-soft">
            See through the scam. Read the hook. Research-backed scam protection for India. Guidance, not a guarantee. When a message looks like a scam, an anonymised copy goes on
            the Scam Radar to warn others. Genuine messages are never stored.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Use it</p>
          <ul className="mt-3 space-y-2 text-ink-soft">
            <li><Link className="inline-block py-2 transition-colors hover:text-white" href="/radar">Scam Radar</Link></li>
            <li><Link className="inline-block py-2 transition-colors hover:text-white" href="/link">Link checker</Link></li>
            <li><Link className="inline-block py-2 transition-colors hover:text-white" href="/learn">Scam Educator</Link></li>
            <li><Link className="inline-block py-2 transition-colors hover:text-white" href="/extension">Extension & Android app</Link></li>
            <li><Link className="inline-block py-2 transition-colors hover:text-white" href="/brand">Logo &amp; brand</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Lost money to a scam?</p>
          <p className="mt-3 text-ink-soft">Call the helpline right away, or report it online.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn-primary inline-flex items-center rounded-xl px-5 py-3 font-semibold" href="tel:1930">Call 1930</a>
            <a className="btn-ghost inline-flex items-center rounded-xl px-5 py-3 font-semibold" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">cybercrime.gov.in</a>
          </div>
          <p className="mt-6 text-sm text-ink-soft/70">Built for INNOVERSE 2K26, JSSATE Bengaluru, by team Pixel Pirates: Bipin A, Dhanushree and Pavan</p>
        </div>
      </div>
    </footer>
  );
}
