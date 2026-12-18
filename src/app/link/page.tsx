import type { Metadata } from "next";
import { FeaturePage } from "@/components/FeaturePage";
import { Unmasker } from "@/components/HurdleTools";

export const metadata: Metadata = { title: "Link Fraud Checker" };

const TELLS = [
  { k: "1", t: "Lookalike names", d: "sbi-kyc-update.top, paytm-refund.xyz, amaz0n.in. One letter off is all it takes." },
  { k: "2", t: "Hidden destinations", d: "bit.ly and other short links hide where you really land. We follow every hop to the end." },
  { k: "3", t: "Two-faced pages", d: "Some phishing pages show security scanners a harmless page and show people a fake login. We visit as both." },
];

// /link?url=… runs straight away (used by the extension and shared links).
export default async function LinkPage({ searchParams }: { searchParams: Promise<{ url?: string }> }) {
  const { url } = await searchParams;
  return (
    <FeaturePage n="02" fig="Link fraud checker"
      title={<>Where does <em>that link</em> really go?</>}
      lead="Paste any link from an SMS, WhatsApp, email or ad. PixelScam follows every redirect, checks the final page against live phishing feeds and lookalike rules, and tells you in plain words whether it is safe to open."
      cia="Integrity" ciaNote="You see the real destination, not the one the message claims."
      tool={<Unmasker initial={url} autoRun={!!url} />}
      steps={[
        { t: "Follow every hop", d: "HTTP, meta-refresh and JavaScript redirects, up to 8 hops." },
        { t: "Check the landing page", d: "Phishing feeds, lookalike domains, password and OTP forms." },
        { t: "Plain verdict", d: "Do not open, be careful, or looks safe, with every reason shown." },
      ]}
      notes={
        <div className="grid gap-px overflow-hidden rounded-3xl border hairline bg-white/[0.06] md:grid-cols-3">
          {TELLS.map((c) => (
            <div key={c.k} className="spotlight bg-paper p-8">
              <span className="font-display text-7xl italic leading-none text-teal">{c.k}</span>
              <h2 className="mt-4 text-3xl">{c.t}</h2>
              <p className="mt-2 text-ink-soft">{c.d}</p>
            </div>
          ))}
        </div>
      } />
  );
}
