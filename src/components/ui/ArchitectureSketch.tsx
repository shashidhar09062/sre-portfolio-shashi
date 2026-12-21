export default function ArchitectureSketch() {
  return (
    <svg
      viewBox="0 0 400 260"
      className="h-auto w-full"
      role="img"
      aria-label="Abstract isometric architecture sketch: three connected infrastructure layers — source, processing and output."
    >
      <defs>
        <linearGradient id="sketch-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#202428" />
          <stop offset="100%" stopColor="var(--panel-inset)" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="400" height="260" fill="url(#sketch-bg)" />
      {/* faint grid */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="260" stroke="#272D32" strokeWidth="1" />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 52} x2="400" y2={i * 52} stroke="#272D32" strokeWidth="1" />
      ))}

      {/* connectors */}
      <g fill="none" strokeLinecap="round">
        <path d="M96 78 L150 118 L206 150" stroke="#3D454A" strokeWidth="2" />
        <path d="M206 150 L262 184 L304 168" stroke="#3D454A" strokeWidth="2" />
        <path
          d="M96 78 L150 118 L206 150 L262 184 L304 168"
          stroke="#E97845"
          strokeWidth="2"
          strokeDasharray="5 9"
          className="animate-flow-dash"
        />
      </g>

      {/* node 1: source */}
      <g transform="translate(84, 66)">
        <polygon points="0,-24 50,0 0,24 -50,0" fill="#292E32" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="-50,0 0,24 0,42 -50,18" fill="#202428" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="50,0 0,24 0,42 50,18" fill="var(--panel-inset)" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="0,-44 34,-28 0,-12 -34,-28" fill="#DCD8CD" stroke="#9CA3A8" strokeWidth="1" />
        <polygon points="-34,-28 0,-12 0,4 -34,-12" fill="#B5BBC0" stroke="#9CA3A8" strokeWidth="1" />
        <polygon points="34,-28 0,-12 0,4 34,-12" fill="#9CA3A8" stroke="#9CA3A8" strokeWidth="1" />
        <circle cx="-42" cy="34" r="3.5" fill="#E97845" />
      </g>

      {/* node 2: process (accent) */}
      <g transform="translate(206, 128)">
        <polygon points="0,-28 58,0 0,28 -58,0" fill="#292E32" stroke="#E97845" strokeWidth="1.4" />
        <polygon points="-58,0 0,28 0,48 -58,20" fill="#202428" stroke="#E97845" strokeOpacity="0.5" strokeWidth="1.2" />
        <polygon points="58,0 0,28 0,48 58,20" fill="var(--panel-inset)" stroke="#E97845" strokeOpacity="0.5" strokeWidth="1.2" />
        <polygon points="0,-50 38,-32 0,-14 -38,-32" fill="#E97845" stroke="#E97845" strokeWidth="1" />
        <polygon points="-38,-32 0,-14 0,6 -38,-12" fill="#C9612F" stroke="#E97845" strokeWidth="1" />
        <polygon points="38,-32 0,-14 0,6 38,-12" fill="#A56B4D" stroke="#E97845" strokeWidth="1" />
      </g>

      {/* node 3: output */}
      <g transform="translate(322, 152)">
        <polygon points="0,-22 46,0 0,22 -46,0" fill="#292E32" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="-46,0 0,22 0,38 -46,16" fill="#202428" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="46,0 0,22 0,38 46,16" fill="var(--panel-inset)" stroke="#3D454A" strokeWidth="1.2" />
        <polygon points="0,-40 30,-25 0,-10 -30,-25" fill="#A56B4D" stroke="#3D454A" strokeWidth="1" />
        <polygon points="-30,-25 0,-10 0,4 -30,-11" fill="#8A5232" stroke="#3D454A" strokeWidth="1" />
        <polygon points="30,-25 0,-10 0,4 30,-11" fill="#6B4028" stroke="#3D454A" strokeWidth="1" />
      </g>

      {/* stage markers */}
      <g fontFamily="var(--font-jetbrains-mono), monospace" fontSize="9" letterSpacing="1.5" fill="#B5BBC0">
        <text x="30" y="38">01 SOURCE</text>
        <text x="158" y="56">02 PROCESS</text>
        <text x="300" y="222">03 OUTPUT</text>
      </g>
    </svg>
  );
}
