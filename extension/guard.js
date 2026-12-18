// Offline link heuristics shared by the background worker. Mirrors the server rule engine's domain checks.
const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "is.gd", "rb.gy", "shorturl.at", "tiny.cc", "ow.ly", "rebrand.ly", "t.ly", "s.id", "v.gd", "shorturl.asia", "bitly.ws", "tny.im", "short.gy", "lnkd.in", "surl.li", "t2m.io", "clck.ru", "u.to", "qr.ae", "bit.do", "inshorturl.com"];
const RISKY_TLDS = ["xyz", "top", "click", "live", "icu", "buzz", "shop", "online", "site", "rest", "monster", "cyou", "cfd", "sbs", "lol", "work", "support", "vip", "info", "club", "fun", "space", "website", "pw", "tk", "ml", "ga", "cf", "gq", "win", "bid", "loan", "date", "men", "review", "country", "stream", "download", "racing", "party", "trade", "quest", "bond", "beauty", "hair", "skin", "autos", "mom", "zip", "mov", "run", "today", "link"];
const BRANDS = {
  sbi: ["sbi.co.in", "onlinesbi.sbi", "sbi.bank.in"], hdfc: ["hdfcbank.com", "hdfc.bank.in"], icici: ["icicibank.com", "icici.bank.in"],
  axis: ["axisbank.com", "axis.bank.in"], kotak: ["kotak.com", "kotak.bank.in"], paytm: ["paytm.com"], phonepe: ["phonepe.com"],
  amazon: ["amazon.in", "amazon.com", "amazon.co.uk", "amazonaws.com"], flipkart: ["flipkart.com"], indiapost: ["indiapost.gov.in"],
  incometax: ["incometax.gov.in"], uidai: ["uidai.gov.in"], aadhaar: ["uidai.gov.in"], paypal: ["paypal.com"], netflix: ["netflix.com"],
  whatsapp: ["whatsapp.com", "whatsapp.net"], google: ["google.com", "google.co.in", "googleusercontent.com", "googleapis.com", "gstatic.com"],
  pnb: ["pnbindia.in", "pnb.bank.in"], canara: ["canarabank.com", "canarabank.in"], irctc: ["irctc.co.in"], epfo: ["epfindia.gov.in"],
  airtel: ["airtel.in", "airtel.com"], instagram: ["instagram.com", "cdninstagram.com"], facebook: ["facebook.com", "fbcdn.net", "fb.com"],
  telegram: ["telegram.org", "t.me"], swiggy: ["swiggy.com"], zomato: ["zomato.com"], myntra: ["myntra.com"], bhim: ["bhimupi.org.in"], npci: ["npci.org.in"],
  microsoft: ["microsoft.com", "live.com", "office.com", "microsoftonline.com"], apple: ["apple.com", "icloud.com"],
};
const endsWith = (h, d) => h === d || h.endsWith(`.${d}`);

// Returns a list of reasons; empty means nothing suspicious.
function linkReasons(rawUrl) {
  let u;
  try { u = new URL(rawUrl); } catch { return []; }
  if (!/^https?:$/.test(u.protocol)) return [];
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  // Never interfere with local networks (routers, dev servers).
  if (host === "localhost" || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) || host.endsWith(".local")) return [];
  const reasons = [];
  const rawIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  const risky = RISKY_TLDS.includes(host.split(".").pop());
  if (rawIp) reasons.push({ label: "Link to a raw IP address instead of a website name", weight: 20 });
  if (risky) reasons.push({ label: `Throwaway domain (.${host.split(".").pop()})`, weight: 12 });
  if ((rawIp || risky) && /(log-?in|sign-?in|verify|kyc|otp|password|account|wallet|bank)/i.test(u.pathname + u.search))
    reasons.push({ label: "Asks you to log in or verify on an untrusted address", weight: 12 });
  if (/(sb1|amaz0n|amazom|paytrn|paypa1|g00gle|micros0ft|app1e|faceb00k|netf1ix|whatsap\b|flipkrt|hdfcc|1cici|icicl|axls|kotek|phonep3|paytmm|amazn|arnazon|flipcart|fl1pkart|irctcc|lndiapost|indiap0st|uidal|incometaks|g00gle|gooogle|whatsaap|lnstagram|instagrarn|faceboook|telegrarn|rnicrosoft|paypai)/.test(host)) reasons.push({ label: "Fake look-alike of a well-known brand name", weight: 30 });
  else if (/(-kyc|kyc-|secure-?login|verify-?account|update-?kyc|account-?verify|login-?verify|kyc-?update|pan-?update|aadhaa?r-?update|refund-|-refund|reward-|-reward|rewards-?point|cashback-|-cashback|lottery|lucky-?draw|kbc-|winner-|free-?recharge|free-?gift|prize-|-prize|pm-?yojana|yojana-|subsidy-|electricity-?bill|bill-?update|power-?cut|customs-|-customs|parcel-?hold|track-?parcel|courier-?update|job-?offer|work-?from-?home|task-?job|part-?time-?job|crypto-?double|invest-?double|loan-?approved|instant-?loan|blocked-?account|account-?blocked|unblock-|secure-?update|verify-?now|claim-?now|-claim|claim-)/.test(host)) reasons.push({ label: "Lookalike or scam-bait domain", weight: 30 });
  if (/xn--/.test(host)) reasons.push({ label: "Disguised characters in the address (punycode)", weight: 18 });
  for (const [brand, official] of Object.entries(BRANDS)) {
    if (host.includes(brand) && !official.some((d) => endsWith(host, d))) {
      reasons.push({ label: `Uses the name "${brand.toUpperCase()}" but is not ${brand.toUpperCase()}'s official site`, weight: 30 });
      break;
    }
  }
  if (u.username || u.password) reasons.push({ label: "Hides the real address behind an @ sign", weight: 20 });
  if (SHORTENERS.some((s) => endsWith(host, s))) reasons.push({ label: "Shortened link that hides where it goes", weight: 10 });
  return reasons;
}

// Block only when the evidence is strong enough; shorteners alone never block.
function shouldBlock(reasons) {
  return reasons.reduce((a, r) => a + r.weight, 0) >= 30;
}

if (typeof self !== "undefined") Object.assign(self, { linkReasons, shouldBlock });
if (typeof module !== "undefined") module.exports = { linkReasons, shouldBlock };
