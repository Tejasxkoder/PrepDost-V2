import { DIFFICULTY_BARS } from "../content";
import { cssVars } from "../lib";

const CELLS = 112; // 16 weeks × 7 days

/** Deterministic pseudo-activity so the sample heatmap looks organic but never changes. */
const HEAT = Array.from({ length: CELLS }, (_, i) => {
  const v = Math.sin(i * 1.9) + Math.cos(i * 0.37) + Math.sin(i * 0.11) * 1.5;
  return v > 1.35 ? 0.95 : v > 0.65 ? 0.62 : v > -0.1 ? 0.32 : 0.08;
});

export function ActivityDemo() {
  return (
    <div className="demo">
      <div className="heat-wrap">
        <div className="heat-head">
          <span className="demo-label">ACTIVITY · SAMPLE DATA</span>
          <span className="legend" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="heat" role="img" aria-label="Sample activity heatmap over sixteen weeks">
          {HEAT.map((level, i) => (
            <i key={i} style={cssVars({ "--a": level, "--i": i })} />
          ))}
        </div>
        <div className="bars" aria-hidden="true">
          {DIFFICULTY_BARS.map((bar) => (
            <div className="bar-row" key={bar.label}>
              <span>{bar.label}</span>
              <div className={`bar ${bar.level}`}>
                <span style={{ width: `${bar.width}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
