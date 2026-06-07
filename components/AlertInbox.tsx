"use client";

import { useState } from "react";
import { alerts as seed, Alert } from "@/lib/data";

function AlertRow({ a }: { a: Alert }) {
  const [acked, setAcked] = useState(a.status === "ack");
  return (
    <div className={`alert ${a.severity}`}>
      <div className="alert-top">
        <span className={`sev ${a.severity}`}>{a.severity}</span>
        <span className="alert-time">{a.time}</span>
      </div>
      <div className="alert-title">{a.title}</div>
      <div className="alert-rule">{a.rule}</div>
      <ul className="alert-ev">
        {a.evidence.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
      <div className="alert-action">
        <span className="act-text">→ {a.action}</span>
        <button
          className={`ack-btn ${acked ? "done" : ""}`}
          onClick={() => setAcked(true)}
        >
          {acked ? "acked" : "ack"}
        </button>
      </div>
    </div>
  );
}

export default function AlertInbox() {
  const open = seed.filter((a) => a.status === "open").length;
  return (
    <div className="card" style={{ background: "var(--bg-2)", padding: 0, border: "none" }}>
      <div className="card-head" style={{ padding: "0 2px" }}>
        <span className="card-title">Alert Inbox</span>
        <span className="card-title" style={{ color: "var(--neg)" }}>{open} open</span>
      </div>
      {seed.map((a) => (
        <AlertRow key={a.id} a={a} />
      ))}
    </div>
  );
}
