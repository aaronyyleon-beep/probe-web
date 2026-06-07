"use client";

import { useEffect, useRef, useState } from "react";
import {
  initialChat,
  suggestedPrompts,
  factorGroups,
  ChatMsg,
} from "@/lib/data";
import { IconSend, IconChevron, IconUp, IconDown } from "./icons";

const cannedReplies: { match: RegExp; text: string }[] = [
  {
    match: /crash|19\.4|05-25|drop/i,
    text:
      "The 05-25 crash (health 19.4, 18 P1, 0 satisfied) was token-led: $BP buyback skepticism plus price complaints (“Nearly every coin green BP red”) pushed token health to 4.5. Team-transparency threads compounded it. It recovered to 47.4 within three cycles.",
  },
  {
    match: /token|buyback|\$bp/i,
    text:
      "Token topic sits at 34.3 (negative). Top pullers: “Buybacks solve nothing…” and “How is staked BP rising while price falls?”. 8 msgs, strength mean -1.9, low KOC engagement.",
  },
  {
    match: /stock|ontology|term/i,
    text:
      "Yes — “stocks” went 0 → 21 mentions in 18h across ≥3 threads. Grok auto-defines it as the Backpack × Superstate tokenized-equity beta. I’ve queued it for ontology review (see watch alert on the right).",
  },
  {
    match: /team|compare|last week/i,
    text:
      "Team health is 44.8 now vs 38.8 two cycles ago — improving, but still the #2 negative pull. Recurring trigger: founder @-mention threads asking for a community update.",
  },
];

const fallback =
  "I scanned the latest cycle (122 msgs / 49 threads). Net sentiment is mixed at 47.4. The one thing to act on is the open P0 — a team-topic negative surge. Want me to draft the community update?";

function replyFor(q: string): string {
  return cannedReplies.find((r) => r.match.test(q))?.text ?? fallback;
}

function HealthChip({ v }: { v: number }) {
  const color = v < 40 ? "var(--neg)" : v < 55 ? "var(--warn)" : "var(--pos)";
  return (
    <span
      className="inline-health"
      style={{ color, background: "color-mix(in srgb, " + color + " 14%, transparent)" }}
    >
      ◇ {v.toFixed(1)}
    </span>
  );
}

function Evidence() {
  const [open, setOpen] = useState(false);
  return (
    <div className="evidence">
      <button className={`ev-toggle ${open ? "open" : ""}`} onClick={() => setOpen(!open)}>
        <IconChevron className="chev" />
        {open ? "hide" : "show"} 21-factor evidence · thread_22
      </button>
      {open && (
        <div className="factors">
          {factorGroups.map((g) => (
            <div key={g.group}>
              <div className="fgroup-name">{g.group}</div>
              <div className="frow">
                {g.factors.map((f) => (
                  <span key={f.k} className={`factor ${f.neg ? "neg" : ""}`}>
                    <span className="fk">{f.k}</span>
                    <span className="fv">{typeof f.v === "number" ? f.v : f.v}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Verify() {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  return (
    <div className="verify">
      <span className="verify-label">verify</span>
      <button className={`vbtn up ${vote === "up" ? "on" : ""}`} onClick={() => setVote("up")}>
        <IconUp /> accurate
      </button>
      <button className={`vbtn down ${vote === "down" ? "on" : ""}`} onClick={() => setVote("down")}>
        <IconDown /> off
      </button>
      {vote && <span className="vthanks">→ logged to gold · feeds calibration</span>}
    </div>
  );
}

function Bubble({ m }: { m: ChatMsg }) {
  // split text to inject health chip where a number like 47.4 appears once
  return (
    <div className={`msg ${m.role}`}>
      <div className={`avatar ${m.role}`}>{m.role === "agent" ? "P" : "Y"}</div>
      <div className="bubble">
        <span>{m.text}</span>
        {m.role === "agent" && m.health !== undefined && (
          <span style={{ marginLeft: 6 }}>
            <HealthChip v={m.health} />
          </span>
        )}
        {m.role === "agent" && m.hasEvidence && <Evidence />}
        {m.role === "agent" && m.hasEvidence && <Verify />}
      </div>
    </div>
  );
}

export default function Chat() {
  const [msgs, setMsgs] = useState<ChatMsg[]>(initialChat);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  function send(text: string) {
    const q = text.trim();
    if (!q) return;
    const uid = "u" + Date.now();
    setMsgs((m) => [...m, { id: uid, role: "user", text: q }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        {
          id: "a" + Date.now(),
          role: "agent",
          text: replyFor(q),
          hasEvidence: true,
        },
      ]);
    }, 480);
  }

  return (
    <section className="col main">
      <div className="main-head">
        <div className="main-title">
          Probe Agent
          <small>built-in · asks the engine, cites the evidence</small>
        </div>
        <div className="head-pill">
          <span className="blip" style={{
            width: 6, height: 6, borderRadius: "50%",
            background: "var(--signal)", boxShadow: "0 0 8px var(--signal)",
            display: "inline-block",
          }} />
          sensing Backpack
        </div>
      </div>

      <div className="chat">
        {msgs.map((m) => (
          <Bubble key={m.id} m={m} />
        ))}
        <div ref={endRef} />
      </div>

      <div className="composer">
        <div className="prompts">
          {suggestedPrompts.map((p) => (
            <button key={p} className="prompt-chip" onClick={() => send(p)}>
              {p}
            </button>
          ))}
        </div>
        <div className="input-wrap">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="Ask Probe about your community…"
          />
          <button className="send" onClick={() => send(input)} aria-label="send">
            <IconSend />
          </button>
        </div>
      </div>
    </section>
  );
}
