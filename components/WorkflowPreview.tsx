import {
  ChatCircleIcon,
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  GitBranchIcon,
  GlobeIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "./Icons";

function OverviewChart() {
  const line =
    "M22 95 C44 83 52 74 72 82 S104 101 130 92 S162 54 181 62 S212 98 236 78 S265 36 287 52 S311 85 335 48 S361 18 374 12";
  return (
    <svg
      className="analytics-chart"
      viewBox="0 0 386 145"
      role="img"
      aria-label="Illustrative automation activity rises over the sample period"
    >
      <defs>
        <linearGradient id="activity-fill" x2="0" y2="1">
          <stop stopColor="#8cb5ff" stopOpacity=".34" />
          <stop offset="1" stopColor="#8cb5ff" stopOpacity=".03" />
        </linearGradient>
      </defs>
      {[16, 53, 90, 127].map((y, i) => (
        <g key={y}>
          <line x1="22" x2="374" y1={y} y2={y} />
          <text x="1" y={y + 3}>
            {[75, 50, 25, 0][i]}
          </text>
        </g>
      ))}
      {[22, 72, 130, 181, 236, 287, 335, 374].map((x) => (
        <line key={x} x1={x} x2={x} y1="12" y2="127" />
      ))}
      <path d={line + " V127 H22Z"} fill="url(#activity-fill)" />
      <path d={line} fill="none" stroke="#467fff" strokeWidth="2.4" />
      {[
        [22, 95],
        [72, 82],
        [130, 92],
        [181, 62],
        [236, 78],
        [287, 52],
        [335, 48],
        [374, 12],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="#467fff" />
      ))}
    </svg>
  );
}
export default function WorkflowPreview() {
  return (
    <figure
      className="analytics-scene"
      aria-label="Business dashboard with illustrative sample data"
    >
      <div className="orbit" aria-hidden="true" />
      <div className="analytics-window">
        <div className="analytics-rail" aria-hidden="true">
          <img src="/icon.svg" alt="" width="28" height="28" />
          {[
            GlobeIcon,
            CopyIcon,
            ShieldCheckIcon,
            ChatCircleIcon,
            EnvelopeSimpleIcon,
          ].map((Icon, i) => (
            <Icon key={i} size={17} />
          ))}
        </div>
        <div className="analytics-body">
          <div className="analytics-toolbar">
            <span aria-hidden="true">⌕　Search…</span>
            <small>Demo data</small>
            <i className="avatar" aria-hidden="true" />
          </div>
          <div className="analytics-panels">
            <div>
              <h2>Business Overview</h2>
              <OverviewChart />
            </div>
            <div className="analytics-stat">
              <small>Total Automation</small>
              <strong>2.8k</strong>
              <span>↑ 24%</span>
              <div className="bars" aria-hidden="true">
                {[8, 12, 20, 30, 46, 68, 58, 95].map((h) => (
                  <i key={h} style={{ height: h + "%" }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="assistant-float">
        <b>
          <SparkleIcon /> AI Assistant
        </b>
        <p>
          Your workflow is running smoothly! <CheckIcon size={18} />
        </p>
      </div>
      <div className="workflow-float">
        <b>
          Automated Workflows <i aria-hidden="true" />
        </b>
        <ol>
          {[
            [EnvelopeSimpleIcon, "New enquiry received"],
            [GitBranchIcon, "Categorise request"],
            [CheckIcon, "Send notification"],
          ].map(([Item, label]) => {
            const Icon = Item as typeof CheckIcon;
            return (
              <li key={String(label)}>
                <span>
                  <Icon size={16} />
                </span>
                {String(label)}
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
