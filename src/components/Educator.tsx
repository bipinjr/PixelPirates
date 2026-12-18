"use client";

import { useState } from "react";
import { RED_FLAGS, FAKE_NEWS_FLAGS } from "@/lib/drills";
import { Confetti } from "./magicui/confetti";
import { AnimatedCircularProgressBar } from "./magicui/animated-circular-progress-bar";

/* ---------- Red-flag checklist ---------- */
const MODES = {
  scam: { label: "Phishing message", flags: RED_FLAGS, many: "Almost certainly a scam. Don't reply, don't click, don't pay.", some: "Be careful. Check with the official number before you do anything.", none: "Tick everything the message does." },
  news: { label: "Fake news / forward", flags: FAKE_NEWS_FLAGS, many: "Very likely fake. Don't forward it. Check PIB Fact Check or a trusted news site first.", some: "Doubtful. Search the headline on a trusted news site before you believe or share it.", none: "Tick everything the post or forward does." },
} as const;

export function Checklist({ initial = "scam" }: { initial?: keyof typeof MODES }) {
  const [mode, setMode] = useState<keyof typeof MODES>(initial);
  const [on, setOn] = useState<Set<string>>(new Set());
  const m = MODES[mode];
  const n = on.size;
  const tone = n >= 3 ? "text-red" : n >= 1 ? "text-amber" : "text-green";
  const verdict = n >= 3 ? m.many : n >= 1 ? m.some : m.none;
  const toggle = (id: string) => setOn((s) => { const x = new Set(s); x.has(id) ? x.delete(id) : x.add(id); return x; });
  return (
    <div className="card p-6 sm:p-8">
      <div role="tablist" aria-label="What are you checking?" className="mb-5 grid grid-cols-2 gap-1 rounded-xl border border-border bg-base p-1">
        {(Object.keys(MODES) as (keyof typeof MODES)[]).map((k) => (
          <button key={k} role="tab" aria-selected={mode === k} onClick={() => { setMode(k); setOn(new Set()); }}
            className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors ${mode === k ? "bg-gradient-to-r from-primary to-accent text-base" : "text-muted hover:text-text"}`}>
            {MODES[k].label}
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {m.flags.map((f) => (
          <li key={f.id}>
            <label className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors ${on.has(f.id) ? "border-red/50 bg-red/[0.06]" : "hairline hover:bg-white/[0.03]"}`}>
              <input type="checkbox" checked={on.has(f.id)} onChange={() => toggle(f.id)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-red)]" />
              <span>{f.q}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-4 border-t hairline pt-5" aria-live="polite">
        <p className={`font-mono text-3xl font-bold ${tone}`}>{n} / {m.flags.length} red flags</p>
        <p className="flex-1 text-ink-soft">{verdict}</p>
        {n > 0 && <button onClick={() => setOn(new Set())} className="btn-ghost rounded-xl px-4 py-2">Clear</button>}
      </div>
    </div>
  );
}

/* ---------- Scam or safe? quiz ---------- */
type Q = { text: string; scam: boolean; why: string; news?: boolean };
const QUIZ: Q[] = [
  { text: "Your OTP for login is 482910. Do not share it with anyone, including bank staff. -HDFC Bank", scam: false, why: "It gives you a code and tells you NOT to share it. No link, no request." },
  { text: "Dear user your PAN is blocked. Update now at pan-verify-in.top else ₹10,000 fine will be charged today.", scam: true, why: "Unofficial .top link, a fine and a 'today' deadline. The Income Tax department never texts links like this." },
  { text: "Rs 1,250 spent on your card ending 4417 at AMAZON. Not you? Call the number on the back of your card.", scam: false, why: "A spend alert with no link that sends you to the number printed on your own card." },
  { text: "Your parcel is held at customs. Pay ₹49 re-delivery fee: bit.ly/xX9pq to avoid return.", scam: true, why: "A tiny fee through a short link is the classic courier scam. The goal is your card details." },
  { text: "Hello I am HR from Amazon. You are selected for work-from-home job. Daily ₹5,000. Message on WhatsApp to start.", scam: true, why: "Nobody gets selected for a job they never applied for, and ₹5,000 a day for nothing is bait." },
  { text: "Your Swiggy order #2291 is out for delivery. Share OTP 7712 with the delivery partner only at your door.", scam: false, why: "A delivery OTP meant only for the agent at your door is normal." },
  { text: "Mom I dropped my phone, this is my friend's number. Send ₹6,000 to this UPI now, will explain later. Don't call, I'm in class.", scam: true, why: "A new number, urgent money and 'don't call' is how relative-impersonation scams work. Call the real number." },
  { text: "Scan this QR to RECEIVE your ₹2,000 OLX payment. Enter UPI PIN to accept.", scam: true, why: "You never enter a UPI PIN to receive money. A PIN only ever sends money out." },
  { news: true, text: "⚠️ BREAKING!!! Govt giving FREE ₹5,000 to every student under PM Yojana. Register before midnight: pm-yojana-free.in. Forward to 10 groups!!", scam: true, why: "No source, a lookalike site, a deadline and 'forward to 10 groups'. PIB Fact Check has flagged many fake 'free money' schemes like this." },
  { news: true, text: "PIB Fact Check: A video claiming ₹500 notes with a star (*) are fake is misleading. Star-series notes are legal tender. – Press Information Bureau", scam: false, why: "Named official source, no link to click, nothing to pay, and it corrects a rumour instead of spreading one." },
  { news: true, text: "Forwarded many times: Drinking hot water with lemon every hour kills the virus. Doctors don't want you to know. Share before it's deleted!", scam: true, why: "Miracle cure, 'doctors don't want you to know', 'share before it's deleted' and no named expert: classic health misinformation." },
  { news: true, text: "Video: Massive flood in Bengaluru today!! Whole city underwater 😱😱 (clip shows a 2019 flood in another country)", scam: true, why: "Real footage, wrong place and time. A reverse image search of a frame shows where the video really came from." },
  { news: true, text: "The Hindu, 18 Dec: RBI keeps repo rate unchanged at its policy meeting, says Governor. Full statement on rbi.org.in.", scam: false, why: "Named outlet, a date, an official source you can check yourself on the real RBI site." },
];

export function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUIZ.length;
  const q = QUIZ[i];
  const answer = (scam: boolean) => { if (pick !== null) return; setPick(scam); if (scam === q.scam) setScore((s) => s + 1); };
  const next = () => { setPick(null); setI(i + 1); };
  const restart = () => { setI(0); setPick(null); setScore(0); };

  if (done) {
    const grade = score === QUIZ.length ? "Perfect. Scammers have no chance with you." : score >= QUIZ.length - 2 ? "Sharp eye. Re-read the ones you missed." : "Keep practising. Run the checklist on every odd message or forward.";
    return (
      <div className="card relative p-6 text-center sm:p-10" aria-live="polite">
        {score === QUIZ.length && <Confetti className="pointer-events-none absolute inset-0 z-10 size-full" options={{ colors: ["#34D399", "#22D3EE", "#E6FFFA"] }} />}
        <AnimatedCircularProgressBar className="mx-auto font-mono text-text" max={QUIZ.length} value={score} gaugePrimaryColor="#34D399" gaugeSecondaryColor="#14313F" />
        <p className="mt-2 font-mono text-xl font-bold text-text">{score} / {QUIZ.length}</p>
        <p className="mt-3 text-lg text-ink-soft">{grade}</p>
        <button onClick={restart} className="btn-primary mt-6 rounded-2xl px-6 py-3">Play again</button>
      </div>
    );
  }
  const right = pick !== null && pick === q.scam;
  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-center justify-between text-sm text-ink-soft">
        <span>Question {i + 1} of {QUIZ.length} · <span className={q.news ? "text-accent" : "text-primary"}>{q.news ? "News or forward" : "Message"}</span></span><span className="font-mono">score {score}</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width]" style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
      <p className="mt-6 rounded-2xl bg-chat px-5 py-4 text-lg leading-relaxed">{q.text}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {[true, false].map((s) => (
          <button key={String(s)} onClick={() => answer(s)} disabled={pick !== null}
            className={`min-h-12 rounded-2xl border px-4 py-3 font-semibold transition ${pick === null ? "hairline hover:border-white/40" : s === q.scam ? "border-green bg-green/10" : pick === s ? "border-white/20 opacity-60 line-through" : "hairline opacity-40"}`}>
            {q.news ? (s ? "🚩 Fake" : "✅ Real") : (s ? "🚩 Scam" : "✅ Safe")}
          </button>
        ))}
      </div>
      {pick !== null && (
        <div className="mt-5" aria-live="polite">
          <p className={`font-semibold ${right ? "text-green" : "text-red"}`}>{right ? "Correct!" : `Not quite. This one is ${q.scam ? (q.news ? "fake news" : "a scam") : (q.news ? "real news" : "genuine")}.`}</p>
          <p className="mt-1 text-ink-soft">{q.why}</p>
          <button onClick={next} className="btn-primary mt-4 rounded-2xl px-5 py-3">{i + 1 === QUIZ.length ? "See my score" : "Next question"}</button>
        </div>
      )}
    </div>
  );
}
