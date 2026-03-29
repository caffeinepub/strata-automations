const NODE_COORDS: [number, number][] = [
  [380, 120],
  [100, 130],
  [390, 260],
  [90, 270],
  [240, 60],
  [240, 360],
  [420, 90],
  [440, 130],
  [60, 100],
  [50, 145],
];

const ORBIT_ANGLES = [70, 130, 190, 250, 310];

export default function CircuitSVG() {
  return (
    <svg
      viewBox="0 0 480 420"
      width="100%"
      height="100%"
      style={{ maxWidth: 520, overflow: "visible" }}
      aria-hidden="true"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-strong" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="240" cy="200" r="60" fill="rgba(0,163,255,0.04)" />
      <circle cx="240" cy="200" r="40" fill="rgba(0,163,255,0.07)" />
      <ellipse
        cx="240"
        cy="200"
        rx="150"
        ry="80"
        fill="none"
        stroke="rgba(0,163,255,0.12)"
        strokeWidth="1"
      />
      <ellipse
        cx="240"
        cy="200"
        rx="110"
        ry="58"
        fill="none"
        stroke="rgba(0,163,255,0.1)"
        strokeWidth="1"
      />

      {/* Main circuit paths */}
      {(
        [
          ["M 240 200 L 380 120", "3s", "normal"],
          ["M 240 200 L 100 130", "3.5s", "reverse"],
          ["M 240 200 L 390 260", "4s", "normal"],
          ["M 240 200 L 90 270", "2.8s", "reverse"],
          ["M 240 200 L 240 60", "3.2s", "normal"],
          ["M 240 200 L 240 360", "3.8s", "reverse"],
        ] as [string, string, string][]
      ).map(([d, dur, dir]) => (
        <path
          key={d}
          d={d}
          stroke="#00A3FF"
          strokeWidth="1.2"
          fill="none"
          strokeDasharray="6 4"
          style={{ animation: `dashFlow ${dur} linear infinite ${dir}` }}
        />
      ))}

      {/* Branch paths */}
      <path
        d="M 380 120 L 420 90"
        stroke="rgba(0,163,255,0.4)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />
      <path
        d="M 380 120 L 440 130"
        stroke="rgba(0,163,255,0.4)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />
      <path
        d="M 100 130 L 60 100"
        stroke="rgba(0,163,255,0.4)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />
      <path
        d="M 100 130 L 50 145"
        stroke="rgba(0,163,255,0.4)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="4 4"
      />

      {/* Outer node circles */}
      {NODE_COORDS.map(([cx, cy], i) => (
        <g key={`node-${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r={i < 6 ? 8 : 4}
            fill="rgba(0,163,255,0.15)"
            stroke="#00A3FF"
            strokeWidth={i < 6 ? 1.5 : 1}
            filter="url(#glow)"
            style={{
              animation: `nodePulse ${2 + (i % 3) * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
          {i < 6 && (
            <circle cx={cx} cy={cy} r={3} fill="#00A3FF" filter="url(#glow)" />
          )}
        </g>
      ))}

      {/* Central AI brain node */}
      <circle
        cx="240"
        cy="200"
        r="28"
        fill="rgba(0,163,255,0.1)"
        stroke="#00A3FF"
        strokeWidth="2"
        filter="url(#glow-strong)"
        style={{ animation: "nodePulse 2s ease-in-out infinite" }}
      />
      <circle
        cx="240"
        cy="200"
        r="14"
        fill="rgba(0,163,255,0.3)"
        stroke="#5FD3FF"
        strokeWidth="1.5"
        filter="url(#glow-strong)"
      />
      <circle
        cx="240"
        cy="200"
        r="5"
        fill="#00A3FF"
        filter="url(#glow-strong)"
      />

      {/* Small orbit dots */}
      {ORBIT_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = 240 + 105 * Math.cos(rad);
        const y = 200 + 55 * Math.sin(rad);
        return (
          <circle
            key={`orbit-${angle}`}
            cx={x}
            cy={y}
            r={3}
            fill="rgba(95,211,255,0.6)"
            filter="url(#glow)"
            style={{
              animation: "nodePulse 3s ease-in-out infinite",
              animationDelay: `${angle * 0.005}s`,
            }}
          />
        );
      })}

      <text
        x="240"
        y="240"
        textAnchor="middle"
        fill="rgba(0,163,255,0.5)"
        fontSize="9"
        fontFamily="Inter, sans-serif"
        letterSpacing="2"
      >
        AI NERVOUS SYSTEM
      </text>
    </svg>
  );
}
