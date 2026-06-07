import { health, healthSeries, topics } from "@/lib/data";

const W = 300;
const H = 60;
const MIN = 15;
const MAX = 60;

function toXY(v: number, i: number, n: number) {
  const x = (i / (n - 1)) * W;
  const y = H - ((v - MIN) / (MAX - MIN)) * H;
  return [x, Math.max(2, Math.min(H - 2, y))] as const;
}

function toneColor(v: number) {
  if (v < 40) return "var(--neg)";
  if (v < 55) return "var(--warn)";
  return "var(--pos)";
}

export default function HealthCard() {
  const n = healthSeries.length;
  const pts = healthSeries.map((d, i) => toXY(d.v, i, n));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const head = pts[pts.length - 1];
  const crisisIdx = healthSeries.findIndex((d) => d.v === health.crisisLow.v);
  const crisis = crisisIdx >= 0 ? pts[crisisIdx] : null;

  return (
    <>
      <div className="card">
        <div className="card-head">
          <span className="card-title">Community Pulse</span>
          <span className="card-title" style={{ color: "var(--signal-dim)" }}>9 cycles</span>
        </div>

        <div className="score-row">
          <div className="score" style={{ color: toneColor(health.score) }}>
            {health.score.toFixed(1)}
          </div>
          <div className={`score-delta ${health.delta >= 0 ? "up" : "down"}`}>
            {health.delta >= 0 ? "▲" : "▼"} {Math.abs(health.delta).toFixed(1)}
          </div>
        </div>
        <div className="score-cap">health index · 0–100 · vs prev cycle {health.prev}</div>

        <div className="spark">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path className="trace" d={path} />
            {crisis && <circle className="crisis" cx={crisis[0]} cy={crisis[1]} r="3.2" />}
            <circle className="head-dot" cx={head[0]} cy={head[1]} r="4" />
          </svg>
        </div>
        <div className="score-cap" style={{ display: "flex", justifyContent: "space-between" }}>
          <span>05-08</span>
          <span style={{ color: "var(--neg)" }}>crisis {health.crisisLow.v} · {health.crisisLow.ts}</span>
          <span>now</span>
        </div>

        <div className="stat-grid">
          <div className="stat">
            <div className="v" style={{ color: "var(--neg)" }}>{health.p1}</div>
            <div className="l">P1 open</div>
          </div>
          <div className="stat">
            <div className="v">{health.threads}</div>
            <div className="l">threads</div>
          </div>
          <div className="stat">
            <div className="v" style={{ color: health.satisfied === 0 ? "var(--warn)" : "var(--ink)" }}>
              {health.satisfied}
            </div>
            <div className="l">satisfied</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">Topics · this cycle</span>
        </div>
        <div className="topics">
          {topics.map((t) => (
            <div className="topic" key={t.name}>
              <div className="tn">{t.name}</div>
              <div className="track">
                <div
                  className="fill"
                  style={{ width: `${t.health}%`, background: toneColor(t.health) }}
                />
              </div>
              <div className="tv" style={{ color: toneColor(t.health) }}>
                {t.health.toFixed(0)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
