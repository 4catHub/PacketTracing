import type { ReactNode } from "react";

export type Point = readonly [number, number];
export type Phase = 0 | 1 | 2;
export type ArtFrame = { phase: Phase; progress: number; compact: boolean };
export type Tone = "neutral" | "normal" | "risk";

function limit(value: number) {
  return Math.max(0, Math.min(value, 1));
}

export function cue({ phase, progress }: ArtFrame, at: Phase, start: number, end: number) {
  if (phase !== at) return Number(phase > at);
  const t = limit((progress - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function shift([x, y]: Point, dx: number, dy: number): Point {
  return [x + dx, y + dy];
}

export function glide(from: Point, to: Point, t: number, lift = 0): Point {
  return [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * lift,
  ];
}

export function At({ point: [x, y], children, scale = 1, opacity = 1, object }: {
  point: Point;
  children: ReactNode;
  scale?: number;
  opacity?: number;
  object?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity} data-object={object}>
      {children}
    </g>
  );
}

export function Label({ point: [x, y], children, tone = "neutral", note = false, outside = false }: {
  point: Point;
  children: ReactNode;
  tone?: Tone;
  note?: boolean;
  outside?: boolean;
}) {
  return (
    <text x={x} y={y} className={note ? "ae-note" : "ae-label"} data-tone={tone} data-outside={outside}
      textAnchor="middle" dominantBaseline="central">
      {children}
    </text>
  );
}

export function Rail({ points, amount = 0, tone = "normal", dashed = false }: {
  points: readonly Point[];
  amount?: number;
  tone?: Tone;
  dashed?: boolean;
}) {
  const d = `M${points.map((point) => point.join(" ")).join(" L")}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} className="ae-rail" strokeDasharray={dashed ? "4 6" : undefined} />
      {amount > 0 && (
        <path d={d} pathLength={1} className="ae-running-rail" data-tone={tone}
          strokeDasharray="1 1" strokeDashoffset={1 - amount} />
      )}
    </g>
  );
}

export function Boundary({ point, width, height, label, tone = "neutral" }: {
  point: Point;
  width: number;
  height: number;
  label: string;
  tone?: Tone;
}) {
  return (
    <At point={point}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx="12"
        className="ae-boundary" data-tone={tone} />
      <Label point={[0, -height / 2 + 18]} tone={tone} note>{label}</Label>
    </At>
  );
}

export function Flag({ point, label, width, tone = "neutral", opacity = 1 }: {
  point: Point;
  label: string;
  width: number;
  tone?: Tone;
  opacity?: number;
}) {
  return (
    <At point={point} opacity={opacity}>
      <rect x={-width / 2} y="-13" width={width} height="26" rx="13" className="ae-flag" data-tone={tone} />
      <Label point={[0, 0]} tone={tone} note>{label}</Label>
    </At>
  );
}

export function Window({ point, label, width = 152, height = 100, tone = "neutral", children }: {
  point: Point;
  label: string;
  width?: number;
  height?: number;
  tone?: Tone;
  children: ReactNode;
}) {
  const top = -height / 2;
  return (
    <At point={point}>
      <rect x={-width / 2} y={top} width={width} height={height} rx="9" className="ae-frame" data-tone={tone} />
      <path d={`M${-width / 2} ${top + 22}h${width}`} className="ae-line" />
      {[0, 1, 2].map((index) => (
        <circle key={index} cx={-width / 2 + 12 + 7 * index} cy={top + 11} r="1.8" className="ae-dot" />
      ))}
      {children}
      <Label point={[0, height / 2 + 17]} outside>{label}</Label>
    </At>
  );
}

export function Lines({ x, y, widths, gap = 9, tone = "neutral" }: {
  x: number;
  y: number;
  widths: readonly number[];
  gap?: number;
  tone?: Tone;
}) {
  return (
    <g className="ae-lines" data-tone={tone}>
      {widths.map((width, index) => (
        <path key={index} d={`M${x} ${y + gap * index}h${width}`} />
      ))}
    </g>
  );
}

export function Cursor({ point, opacity = 1 }: { point: Point; opacity?: number }) {
  return (
    <At point={point} opacity={opacity} object="user-cursor">
      <path d="M0 0l5 19 3-7 7-3Z" className="ae-ink" data-tone="normal" />
    </At>
  );
}

export function Sheet({ point, tone = "neutral", scale = 1, opacity = 1, object, locked = false }: {
  point: Point;
  tone?: Tone;
  scale?: number;
  opacity?: number;
  object?: string;
  locked?: boolean;
}) {
  return (
    <At point={point} scale={scale} opacity={opacity} object={object}>
      <path d="M-16-21H7l9 9v32h-32Z" className="ae-frame" data-tone={tone} />
      <path d="M7-21v9h9" className="ae-line" />
      {locked ? <Lock point={[0, 5]} tone="risk" /> : <Lines x={-9} y={-4} widths={[17, 13, 17]} gap={6} tone={tone} />}
    </At>
  );
}

export function CodeTile({ point, tone = "risk", scale = 1, opacity = 1, object = "code-tile" }: {
  point: Point;
  tone?: Tone;
  scale?: number;
  opacity?: number;
  object?: string;
}) {
  return (
    <At point={point} scale={scale} opacity={opacity} object={object}>
      <rect x="-18" y="-13" width="36" height="26" rx="5" className="ae-token" data-tone={tone} />
      <path d="m-6-4-5 4 5 4m12-8 5 4-5 4M2-6-2 6" className="ae-glyph" data-tone={tone} />
    </At>
  );
}

export function Capsule({ point, tone = "normal", scale = 1, opacity = 1, object }: {
  point: Point;
  tone?: Tone;
  scale?: number;
  opacity?: number;
  object?: string;
}) {
  return (
    <At point={point} scale={scale} opacity={opacity} object={object}>
      <rect x="-22" y="-9" width="44" height="18" rx="9" className="ae-token" data-tone={tone} />
      <path d="M-13 0h6M-2 0h13" className="ae-glyph" data-tone={tone} />
    </At>
  );
}

export function Row({ point, tone = "neutral", scale = 1, opacity = 1, width = 84, object }: {
  point: Point;
  tone?: Tone;
  scale?: number;
  opacity?: number;
  width?: number;
  object?: string;
}) {
  return (
    <At point={point} scale={scale} opacity={opacity} object={object}>
      <rect x={-width / 2} y="-9" width={width} height="18" rx="4" className="ae-token" data-tone={tone} />
      <circle cx={-width / 2 + 10} cy="0" r="2.4" className="ae-ink" data-tone={tone} />
      <Lines x={-width / 2 + 19} y={0} widths={[width * .47]} tone={tone} />
    </At>
  );
}

export function ReceivingTray({ point, label, tone = "neutral", width = 104, children }: {
  point: Point;
  label: string;
  tone?: Tone;
  width?: number;
  children?: ReactNode;
}) {
  return (
    <At point={point}>
      <path d={`M${-width / 2} 14l9-23h${width - 18}l9 23v27h${-width}Z`} className="ae-frame" data-tone={tone} />
      {children}
      <path d={`M${-width / 2} 14h${width / 2 - 14}l5 7h18l5-7h${width / 2 - 14}v27h${-width}Z`}
        className="ae-lid" data-tone={tone} />
      <Label point={[0, 58]} tone={tone} outside>{label}</Label>
    </At>
  );
}

export function Lock({ point, open = 0, tone = "neutral" }: { point: Point; open?: number; tone?: Tone }) {
  return (
    <At point={point}>
      <path d="M-6 0v-6a6 6 0 0 1 12 0v6" className="ae-glyph" data-tone={tone}
        transform={`translate(${9 * open} ${-3 * open}) rotate(${24 * open})`} />
      <rect x="-9" y="-2" width="18" height="14" rx="3" className="ae-token" data-tone={tone} />
      <circle cy="4" r="1.7" className="ae-ink" data-tone={tone} />
    </At>
  );
}

export function Rack({ point, label, tone = "neutral", width = 138, children }: {
  point: Point;
  label: string;
  tone?: Tone;
  width?: number;
  children?: ReactNode;
}) {
  return (
    <At point={point}>
      <rect x={-width / 2} y="-49" width={width} height="98" rx="10" className="ae-frame" data-tone={tone} />
      {[-28, 0, 28].map((y) => (
        <g key={y}>
          <rect x={-width / 2 + 12} y={y - 9} width={width - 24} height="18" rx="3" className="ae-well" />
          <Lines x={-width / 2 + 19} y={y} widths={[22]} />
          <circle cx={width / 2 - 23} cy={y} r="2.6" className="ae-ink" data-tone={tone} />
        </g>
      ))}
      {children}
      <Label point={[0, 68]} tone={tone} outside>{label}</Label>
    </At>
  );
}
