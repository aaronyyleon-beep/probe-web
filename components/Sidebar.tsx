import { project } from "@/lib/data";
import { IconChat, IconBell, IconSliders } from "./icons";

export default function Sidebar() {
  return (
    <aside className="col side">
      <div className="brand">
        <div className="brand-mark">
          <span className="ring" />
          <span className="pulse-ring" />
          <span className="dot" />
        </div>
        <div>
          <div className="brand-name">Probe</div>
          <div className="brand-sub">nervous · sensing</div>
        </div>
      </div>

      <div className="proj">
        <div className="proj-row">
          <div className="proj-name">{project.name}</div>
          <div className="proj-platform">{project.platform}</div>
        </div>
        <div className="proj-meta">
          <div>members<br /><span>{project.members}</span></div>
          <div>cadence<br /><span>{project.cadence}</span></div>
        </div>
      </div>

      <nav className="nav">
        <div className="nav-label">Workspace</div>
        <div className="nav-item active">
          <IconChat className="glyph" />
          Chat
        </div>
        <div className="nav-item">
          <IconBell className="glyph" />
          Alerts
          <span className="count">3</span>
        </div>
        <div className="nav-item">
          <IconSliders className="glyph" />
          Setup
        </div>
      </nav>

      <div className="side-foot">
        <div className="live"><span className="blip" />probe live</div>
        <div style={{ marginTop: 6 }}>last cycle</div>
        <div>{project.lastCycle}</div>
      </div>
    </aside>
  );
}
