import { unmask } from "@/lib/unmask";
import { saveReport } from "@/lib/radar";

export const runtime = "nodejs";
export const maxDuration = 30;

// Follows a link's redirect chain and compares what scanners vs people are shown.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const url = typeof b?.url === "string" ? b.url.trim().slice(0, 2000) : "";
  if (!url) return Response.json({ error: "Send a link to unmask." }, { status: 400 });
  try {
    const origin = new URL(req.url).origin;
    const r = await unmask(url, origin);
    // Scam and suspicious links go on the Scam Radar (demo /lab/ links don't). Safe links are never stored.
    if (r.verdict !== "likely_safe" && !r.final.startsWith(`${origin}/lab/`)) {
      await saveReport({
        text: r.final, risk: r.risk, verdict: r.verdict, principles: ["distraction"], channel: "other", language: "English",
        scamType: r.cloak?.cloaked ? "Cloaked phishing link" : r.verdict === "scam" ? "Phishing link" : "Suspicious link",
      }).catch(() => {});
    }
    return Response.json(r);
  } catch (e) {
    return Response.json({ error: e instanceof Error && /Private|Only http/.test(e.message) ? e.message : "That doesn't look like a valid link." }, { status: 400 });
  }
}
