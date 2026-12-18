import type { PrincipleId } from "./principles";

export type Trick = { quote: string; principle?: PrincipleId; why: string };
export type Drill = { message: string; tricks: Trick[] };

// Built-in practice messages: the game still works when the AI is offline. All names, numbers and links are made up.
export const DRILLS: Drill[] = [
  {
    message: "Dear customer, your SBl account KYC is pending. Update within 2 hours or your account will be blocked. Click kyc-sbl-update.xyz and enter your debit card PIN to continue banking.",
    tricks: [
      { quote: "within 2 hours", principle: "time", why: "A short deadline stops you from checking with the bank first." },
      { quote: "your SBl account", principle: "social_compliance", why: "It pretends to be your bank, and SBl uses a small L in place of the capital I." },
      { quote: "kyc-sbl-update.xyz", principle: "distraction", why: "A real bank never sends you to an odd .xyz address." },
      { quote: "debit card PIN", principle: "distraction", why: "No real bank ever asks for your PIN." },
    ],
  },
  {
    message: "Hi! Part-time job from home 🎉 Earn ₹3,000 daily just liking YouTube videos. 25,000 members already earning in our Telegram group. Pay ₹499 registration fee to start today.",
    tricks: [
      { quote: "Earn ₹3,000 daily", principle: "need_greed", why: "Easy money for almost no work is bait." },
      { quote: "25,000 members already earning", principle: "herd", why: "A big crowd makes the trap look safe, but the number is invented." },
      { quote: "Pay ₹499 registration fee", principle: "need_greed", why: "Real jobs pay you. They never charge you to join." },
    ],
  },
  {
    message: "Mummy this is my new number, my phone fell in water. I am stuck at the hospital and need ₹8,000 urgently. Please send to 98XXXXXX21 on UPI. Don't tell papa, he will get angry.",
    tricks: [
      { quote: "this is my new number", principle: "kindness", why: "A 'new number' story stops you from calling the real one to check." },
      { quote: "need ₹8,000 urgently", principle: "time", why: "Urgency plus a loved one in trouble pushes you to pay without thinking." },
      { quote: "Don't tell papa", principle: "dishonesty", why: "Secrecy keeps you from asking anyone who would spot the scam." },
    ],
  },
  {
    message: "This is Inspector Rao from Mumbai Cyber Cell. A parcel in your name has drugs. You are under digital arrest. Stay on this video call and do not inform family. Transfer ₹50,000 for verification.",
    tricks: [
      { quote: "Inspector Rao from Mumbai Cyber Cell", principle: "social_compliance", why: "Fake police authority makes you obey without questioning." },
      { quote: "under digital arrest", principle: "dishonesty", why: "There is no such thing as digital arrest in Indian law. It exists to scare you." },
      { quote: "do not inform family", principle: "dishonesty", why: "Cutting you off from family keeps the lie alive." },
      { quote: "Transfer ₹50,000 for verification", principle: "need_greed", why: "Police never ask for money to 'verify' you." },
    ],
  },
  {
    message: "Congratulations! Your number won ₹25 lakh in the KBC lucky draw. Only 3 winners left today. Call 70XXXXXX88 on WhatsApp and pay ₹5,500 GST to release your prize.",
    tricks: [
      { quote: "won ₹25 lakh", principle: "need_greed", why: "You can't win a draw you never entered." },
      { quote: "Only 3 winners left today", principle: "time", why: "Fake scarcity rushes you into acting." },
      { quote: "pay ₹5,500 GST", principle: "need_greed", why: "Real prizes never ask you to pay first to release them." },
    ],
  },
  {
    message: "Your electricity connection will be disconnected tonight at 9.30 pm as last month bill is not updated. Immediately call our officer 89XXXXXX45 and install the BillCheck app he sends.",
    tricks: [
      { quote: "disconnected tonight at 9.30 pm", principle: "time", why: "A deadline tonight leaves no time to check your real bill." },
      { quote: "call our officer", principle: "social_compliance", why: "It borrows the authority of the electricity board." },
      { quote: "install the BillCheck app", principle: "distraction", why: "The app gives the scammer remote control of your phone." },
    ],
  },
];

export const randomDrill = (not?: string) => {
  const pool = DRILLS.filter((d) => d.message !== not);
  return pool[Math.floor(Math.random() * pool.length)];
};

// Topic 25 checklist: tick what you see, count the red flags.
export const RED_FLAGS = [
  { id: "deadline", q: "Does it rush you with a deadline (today, 2 hours, tonight)?" },
  { id: "secret", q: "Does it ask for an OTP, PIN, CVV, password or Aadhaar?" },
  { id: "link", q: "Does it have a link that isn't the official website (short link, .xyz, .top, odd spelling)?" },
  { id: "pay", q: "Does it ask you to pay first, a fee, GST or a 'refund' through UPI?" },
  { id: "authority", q: "Does it claim to be a bank, police, courier or government official?" },
  { id: "prize", q: "Does it offer a prize, job or return that's too good to be true?" },
  { id: "app", q: "Does it ask you to install an app or stay on a call?" },
  { id: "quiet", q: "Does it tell you to keep it secret from family?" },
  { id: "unknown", q: "Is it from an unknown number or a new number of someone you know?" },
  { id: "grammar", q: "Is it full of spelling mistakes, odd capitals or a generic 'Dear customer'?" },
] as const;

/** Checklist for forwards and posts that might be fake news (WhatsApp forwards, viral posts, "breaking" videos). */
export const FAKE_NEWS_FLAGS = [
  { id: "forwarded", q: "Is it marked \"Forwarded many times\", with no idea who first wrote it?" },
  { id: "nosource", q: "Is there no named source, date or link to a real news site?" },
  { id: "emotion", q: "Does it make you angry, scared or shocked enough to share it right away?" },
  { id: "shareall", q: "Does it say \"share with everyone\", \"before it gets deleted\" or \"media won't show this\"?" },
  { id: "toogood", q: "Is it a free scheme, government gift or miracle cure that sounds too good to be true?" },
  { id: "media", q: "Could the photo or video be old, from another place, or edited? (Reverse-search it.)" },
  { id: "url", q: "Is the site a lookalike of a news brand (ndtv-news.co, bbc-hindi.in) or a blog you've never heard of?" },
  { id: "nocover", q: "Is no trusted outlet (PIB Fact Check, PTI, The Hindu, BBC) reporting the same thing?" },
  { id: "caps", q: "Is it full of CAPITALS, !!!, emojis and spelling mistakes?" },
  { id: "link", q: "Does it ask you to click a link, register or pay to get the benefit it describes?" },
] as const;
