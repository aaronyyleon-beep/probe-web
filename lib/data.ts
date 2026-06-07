// Mock data for Probe — grounded in real Backpack Discord cycle history
// (GO2MARS pipeline, cycles 2026-05-08 → 2026-05-28). Demo only; no live backend.

export const project = {
  name: "Backpack",
  handle: "backpack-exchange",
  platform: "Discord",
  cadence: "60 min",
  lastCycle: "2026-05-28 03:04 UTC",
  members: "128.4k",
};

// Community health across the last 9 cycles (real cycle_health_mean values)
export const healthSeries = [
  { ts: "05-08", v: 50.2 },
  { ts: "05-12", v: 48.8 },
  { ts: "05-15", v: 43.0 },
  { ts: "05-15", v: 47.5 },
  { ts: "05-18", v: 56.0 },
  { ts: "05-22", v: 45.2 },
  { ts: "05-25", v: 19.4 },
  { ts: "05-26", v: 19.8 },
  { ts: "05-28", v: 47.4 },
];

export const health = {
  score: 47.4,
  prev: 19.8,
  delta: +27.6,
  p1: 10,
  satisfied: 0,
  threads: 49,
  messages: 122,
  crisisLow: { v: 19.4, ts: "05-25" },
};

export const topics = [
  { name: "product", msgs: 55, health: 49.4, tone: "neutral" },
  { name: "team", msgs: 21, health: 44.8, tone: "negative" },
  { name: "token", msgs: 8, health: 34.3, tone: "negative" },
  { name: "community", msgs: 7, health: 49.5, tone: "neutral" },
  { name: "market", msgs: 2, health: 36.6, tone: "negative" },
  { name: "operation", msgs: 3, health: 44.1, tone: "neutral" },
];

export type AlertSeverity = "P0" | "P1" | "watch";
export type AlertStatus = "open" | "ack";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  rule: string;
  title: string;
  evidence: string[];
  action: string;
  time: string;
  status: AlertStatus;
}

export const alerts: Alert[] = [
  {
    id: "a1",
    severity: "P0",
    rule: "team_negative_surge · count(strength≤-2, mother=team, 1h) ≥ 3",
    title: "Team-topic negative rate hit 54% over 24h",
    evidence: [
      "10 P1 threads, 0 marked satisfied this cycle",
      "Top puller: “@Armani Ferrante Hello boss, we need an update on community …” (-69.6)",
      "Repeated founder @-mentions across 3 separate threads",
    ],
    action: "Page founder · draft community update · escalate to #bp-ops",
    time: "14m ago",
    status: "open",
  },
  {
    id: "a2",
    severity: "P1",
    rule: "severe_negative · strength ≤ -3 ∧ entity ∈ {withdrawal, scam}",
    title: "Single message: stuck withdrawal, money-loss language",
    evidence: [
      "“I need help, i have doing face reverification for change ma…” (strength -3)",
      "urgency=high · entity matched: withdrawal · verification",
      "no team reply in 6h",
    ],
    action: "Draft support reply · route to risk desk",
    time: "1h ago",
    status: "open",
  },
  {
    id: "a3",
    severity: "watch",
    rule: "new_term_repeated · ner_candidate across ≥ 3 cycles",
    title: "New term “stocks” emerging across cycles",
    evidence: [
      "0 → 21 mentions in 18h · cross-thread ≥ 3",
      "Grok auto-define: Backpack × Superstate tokenized-equity beta",
      "not yet in ontology",
    ],
    action: "Auto-define · queue for ontology review",
    time: "3h ago",
    status: "ack",
  },
];

// 21-factor breakdown for the evidence drill-down (one thread example)
export const factorGroups = [
  {
    group: "Sentiment",
    factors: [
      { k: "polarity_net", v: -0.41, neg: true },
      { k: "strength_mean", v: -2.1, neg: true },
      { k: "irony_flag", v: 0.0 },
      { k: "urgency", v: 0.8, neg: true },
      { k: "negation_adj", v: -0.12, neg: true },
    ],
  },
  {
    group: "Activity",
    factors: [
      { k: "msg_velocity", v: 3.4 },
      { k: "reply_depth", v: 2.1 },
      { k: "continuity", v: 0.62 },
      { k: "burstiness", v: 0.77, neg: true },
      { k: "unique_authors", v: 9 },
    ],
  },
  {
    group: "KOC / Bot",
    factors: [
      { k: "koc_weight", v: 1.8 },
      { k: "koc_present", v: 1 },
      { k: "bot_ratio", v: 0.04 },
      { k: "influence", v: 0.71 },
    ],
  },
  {
    group: "Structure",
    factors: [
      { k: "thread_len", v: 14 },
      { k: "qa_pattern", v: 1 },
      { k: "isolation", v: 0.0 },
    ],
  },
  {
    group: "Ontology",
    factors: [
      { k: "mother=team", v: 1 },
      { k: "attr=transparency", v: -0.6, neg: true },
      { k: "entity_density", v: 0.33 },
      { k: "relevance", v: 0.88 },
    ],
  },
];

export interface ChatMsg {
  id: string;
  role: "user" | "agent";
  text: string;
  health?: number;
  hasEvidence?: boolean;
}

export const initialChat: ChatMsg[] = [
  {
    id: "m0",
    role: "agent",
    text:
      "Probe is live on Backpack · Discord. I scanned the last cycle (122 msgs, 49 threads). Ask me anything — or check the 1 open P0 on the right.",
  },
  {
    id: "m1",
    role: "user",
    text: "Any P0 risks this week?",
  },
  {
    id: "m2",
    role: "agent",
    text:
      "Yes — 1 escalation. Team-topic negative rate hit 54% over 24h: 10 P1 threads, 0 satisfied. Top puller is a repeated founder @-mention thread (“we need an update on community…”). Overall health is 47.4 — recovering from the 19.4 crisis low on 05-25.",
    health: 47.4,
    hasEvidence: true,
  },
];

export const suggestedPrompts = [
  "What drove the 05-25 crash to 19.4?",
  "Show negative threads in token topic",
  "Is the “stocks” term worth adding to ontology?",
  "Compare team sentiment vs last week",
];
