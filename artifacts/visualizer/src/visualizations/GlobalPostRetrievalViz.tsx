import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Database, Globe2, Network, Pause, Play, Server, Waypoints } from "lucide-react";
import {
  formatLatency, phaseTime, retrievalMilestones, retrievalPhaseCosts, retrievalPhaseOrder,
  type CacheMode, type RetrievalPhase,
} from "@/data/content/workflows/global-post-retrieval-timing";
import "./global-post-retrieval.css";

type Actor = "browser" | "edge" | "balancer" | "api" | "db";
type Point = readonly [number, number];

const actors = {
  browser: { label: "브라우저", Icon: Globe2 },
  edge: { label: "CDN 엣지", Icon: Server },
  balancer: { label: "로드 밸런서", Icon: Waypoints },
  api: { label: "게시글 API", Icon: Network },
  db: { label: "PostgreSQL", Icon: Database },
};

const phases = {
  request: {
    label: "GET 전송", actors: ["browser", "edge"],
    description: "브라우저가 이미 열린 연결로 가까운 엣지에 GET /posts/123을 보냅니다.",
  },
  cache: {
    label: "캐시 확인", actors: ["edge"],
    description: { miss: "엣지에 /posts/123 사본이 없어 원본으로 요청을 전달합니다.", hit: "엣지가 /posts/123의 신선한 JSON 사본을 찾았습니다." },
  },
  origin: {
    label: "원본 라우팅", actors: ["edge", "balancer", "api"],
    description: "요청이 태평양을 건너 한국 리전에 도착합니다. 로드 밸런서가 API 인스턴스 A를 선택합니다.",
  },
  database: {
    label: "인덱스 조회", actors: ["api", "db"],
    description: "DB가 B-tree에서 ID 123을 찾고, 버퍼에 있는 테이블 페이지에서 해당 행을 읽습니다.",
  },
  response: {
    label: "JSON 반환", actors: ["api", "balancer", "edge"],
    description: "API가 조회한 제목·본문·이미지 URL을 JSON으로 묶습니다. 응답이 로드 밸런서를 거쳐 엣지로 돌아옵니다.",
  },
  delivery: {
    label: "게시글 표시", actors: ["edge", "browser"],
    description: { miss: "엣지가 캐시 가능한 JSON 사본을 저장하고 브라우저가 응답을 받아 본문을 그립니다.", hit: "엣지가 저장된 JSON을 보냅니다. 브라우저가 JSON을 받아 본문을 그립니다." },
  },
  image: {
    label: "이미지 표시", actors: ["browser", "edge"],
    description: "브라우저가 JSON의 /img/123.webp를 별도로 요청합니다. 예시의 이미지는 엣지에 있어 바로 반환됩니다.",
  },
} as const satisfies Record<RetrievalPhase, {
  label: string;
  actors: readonly Actor[];
  description: string | Record<CacheMode, string>;
}>;

type Phase = RetrievalPhase;
const phaseDuration = 4300;

const layouts = {
  wide: {
    width: 892, height: 212,
    local: [10, 10, 335, 192], origin: [384, 10, 498, 192],
    points: { browser: [94, 116], edge: [262, 116], balancer: [460, 116], api: [635, 116], db: [798, 116] },
  },
  compact: {
    width: 336, height: 477,
    local: [7, 7, 322, 173], origin: [7, 226, 322, 244],
    points: { browser: [82, 89], edge: [254, 128], balancer: [254, 303], api: [82, 303], db: [82, 414] },
  },
} as const;

function usePlayback() {
  const [mode, setMode] = useState<CacheMode>("miss");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [snapshot, setSnapshot] = useState(false);
  const timing = useRef({ mode, index, remaining: phaseDuration });
  const sequence: readonly Phase[] = retrievalPhaseOrder[mode];

  useEffect(() => {
    if (timing.current.index !== index || timing.current.mode !== mode) {
      timing.current = { mode, index, remaining: phaseDuration };
    }
    if (!playing) return;
    const clock = timing.current;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % sequence.length);
    }, clock.remaining);

    return () => {
      window.clearTimeout(timer);
      clock.remaining = Math.max(0, clock.remaining - (performance.now() - start));
    };
  }, [index, mode, playing, sequence.length]);

  function selectMode(nextMode: CacheMode) {
    if (mode === nextMode) return;
    setMode(nextMode);
    setIndex(0);
  }

  function selectPhase(nextIndex: number) {
    setPlaying(false);
    setSnapshot(true);
    setIndex(nextIndex);
  }

  function toggle() {
    if (snapshot) timing.current.remaining = phaseDuration;
    setSnapshot(false);
    setPlaying(!playing);
  }

  return { mode, index, playing, snapshot, sequence, selectMode, selectPhase, toggle };
}

function BrowserPreview({ phase }: { phase: Phase }) {
  const showPost = phase === "delivery" || phase === "image";
  return (
    <g>
      <rect className="gpr__object" x="-40" y="2" width="80" height="33" rx="4" />
      {showPost ? (
        <>
          <g className={phase === "delivery" ? "gpr__appear" : undefined} style={{ "--delay": "860ms" } as CSSProperties}>
            <path className="gpr__ink" d="M-32 11h25m-25 7h31m-31 7h21" />
          </g>
          <rect className="gpr__empty" x="6" y="8" width="27" height="20" rx="2" />
          {phase === "image" && (
            <g className="gpr__appear gpr__success" style={{ "--delay": "2040ms" } as CSSProperties}>
              <rect x="6" y="8" width="27" height="20" rx="2" />
              <path d="m9 25 7-8 5 5 5-7 5 10" fill="none" />
            </g>
          )}
        </>
      ) : <text x="0" y="23" textAnchor="middle" className="gpr__code">/posts/123</text>}
    </g>
  );
}

function EdgeCache({ mode, phase }: { mode: CacheMode; phase: Phase }) {
  const filled = mode === "hit" || phase === "delivery" || phase === "image";
  return (
    <g>
      <rect className={filled ? "gpr__object" : "gpr__empty"} x="-52" y="2" width="104" height="16" rx="3" />
      <rect className="gpr__object" x="-52" y="21" width="104" height="16" rx="3" />
      <text className="gpr__code" x="-45" y="13">JSON</text>
      <text className="gpr__code" x="-45" y="32">WEBP</text>
      <text className="gpr__code" x="44" y="13" textAnchor="end">{
        mode === "miss" && phase === "delivery" ? "복사본" : filled ? "#123" : "비어 있음"
      }</text>
      <text className="gpr__code" x="44" y="32" textAnchor="end">#123</text>
      {phase === "cache" && (
        <>
          <path className="gpr__scan" d="M-49 4v12" />
          <rect className={mode === "hit" ? "gpr__success gpr__highlight" : "gpr__warning gpr__highlight"}
            x="-52" y="2" width="104" height="16" rx="3" />
          <g className="gpr__appear" style={{ "--delay": "900ms" } as CSSProperties}>
            <text className={mode === "hit" ? "gpr__success-text" : "gpr__warning-text"}
              x="0" y="60" textAnchor="middle">{mode.toUpperCase()}</text>
          </g>
        </>
      )}
      {mode === "miss" && phase === "delivery" && (
        <g className="gpr__insert">
          <rect className="gpr__success" x="-52" y="2" width="104" height="16" rx="3" />
          <text className="gpr__code" x="0" y="13" textAnchor="middle">JSON 저장</text>
        </g>
      )}
    </g>
  );
}

function BalancerSwitch({ phase }: { phase: Phase }) {
  return (
    <g>
      <path className="gpr__wire" d="M-41 19h25l11-8H9m-25 8 11 8H9" />
      <circle className="gpr__object" cx="-16" cy="19" r="3" />
      <rect className="gpr__object" x="9" y="2" width="32" height="16" rx="3" />
      <rect className="gpr__object" x="9" y="20" width="32" height="16" rx="3" />
      {phase === "origin" && (
        <path className="gpr__switch" d="M-41 19h25l11-8H9" pathLength="1" />
      )}
      <text className="gpr__code" x="25" y="13" textAnchor="middle">A</text>
      <text className="gpr__code" x="25" y="31" textAnchor="middle">B</text>
    </g>
  );
}

function ApiPayload({ phase }: { phase: Phase }) {
  return (
    <g>
      {phase === "response" ? (
        <>
          <g className="gpr__field" style={{ "--offset": "47px", "--delay": "0ms" } as CSSProperties}>
            <rect className="gpr__object" x="-50" y="7" width="43" height="23" rx="3" />
            <text className="gpr__code" x="-28" y="22" textAnchor="middle">본문</text>
          </g>
          <g className="gpr__field" style={{ "--offset": "18px", "--delay": "160ms" } as CSSProperties}>
            <rect className="gpr__object" x="-3" y="7" width="40" height="23" rx="3" />
            <text className="gpr__code" x="17" y="22" textAnchor="middle">URL</text>
          </g>
          <g className="gpr__appear" style={{ "--delay": "700ms" } as CSSProperties}>
            <rect className="gpr__success" x="-45" y="7" width="90" height="23" rx="4" />
            <text className="gpr__code" x="0" y="22" textAnchor="middle">{"{ JSON }"}</text>
          </g>
        </>
      ) : (
        <>
          <rect className="gpr__object" x="-45" y="7" width="90" height="23" rx="4" />
          <text className="gpr__code" x="0" y="22" textAnchor="middle">API A</text>
        </>
      )}
    </g>
  );
}

function IndexLookup({ active }: { active: boolean }) {
  return (
    <g>
      <path className="gpr__wire" d="M-21 8v5l-17 6m17-6 17 6M-38 35v5h75v-1" />
      <rect className="gpr__object" x="-33" y="-2" width="24" height="12" rx="2" />
      <text className="gpr__code" x="-21" y="7" textAnchor="middle">150</text>
      <rect className="gpr__object" x="-53" y="19" width="30" height="16" rx="3" />
      <rect className="gpr__object" x="-19" y="19" width="30" height="16" rx="3" />
      <rect className="gpr__object" x="22" y="12" width="31" height="27" rx="3" />
      {active && (
        <>
          <path className="gpr__index" d="M-21 10v3l-17 6" pathLength="1" />
          <rect className="gpr__success gpr__appear" x="-53" y="19" width="30" height="16" rx="3"
            style={{ "--delay": "1350ms" } as CSSProperties} />
          <path className="gpr__index gpr__index--buffer" d="M-38 35v5h75v-1" pathLength="1" />
          <rect className="gpr__success gpr__appear" x="22" y="12" width="31" height="27" rx="3"
            style={{ "--delay": "1770ms" } as CSSProperties} />
        </>
      )}
      <text className="gpr__code" x="-38" y="30" textAnchor="middle">123</text>
      <text className="gpr__code" x="-4" y="30" textAnchor="middle">181</text>
      <text className="gpr__code" x="37" y="23" textAnchor="middle">버퍼</text>
      <text className="gpr__code" x="37" y="34" textAnchor="middle">행</text>
    </g>
  );
}

type LinkId = "near" | "ocean" | "route" | "sql" | "asset";
type Transfer = { link: LinkId; reverse?: boolean; label: string; delay: number; duration: number; kind?: "image" | "response" };

function getTransfers(phase: Phase, mode: CacheMode): Transfer[] {
  switch (phase) {
    case "request": return [{ link: "near", label: "GET", delay: 80, duration: 850 }];
    case "origin": return [
      { link: "ocean", label: "GET", delay: 80, duration: 1150 },
      { link: "route", label: "GET", delay: 1820, duration: 680 },
    ];
    case "database": return [
      { link: "sql", label: "SQL", delay: 80, duration: 900 },
      { link: "sql", reverse: true, label: "행", delay: 1950, duration: 875, kind: "response" },
    ];
    case "response": return [
      { link: "route", reverse: true, label: "JSON", delay: 850, duration: 700, kind: "response" },
      { link: "ocean", reverse: true, label: "JSON", delay: 1550, duration: 1180, kind: "response" },
    ];
    case "delivery": return [{ link: "near", reverse: true, label: "JSON", delay: mode === "miss" ? 120 : 60, duration: 650, kind: "response" }];
    case "image": return [
      { link: "asset", label: "GET", delay: 80, duration: 750, kind: "image" },
      { link: "asset", reverse: true, label: "WEBP", delay: 1060, duration: 890, kind: "image" },
    ];
    case "cache": return [];
  }
}

function track(points: readonly Point[], reverse = false) {
  const ordered = reverse ? [...points].reverse() : points;
  return ordered.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ");
}

function getLinks(points: Record<Actor, Point>, compact: boolean): Record<LinkId, readonly Point[]> {
  const { browser: [bx, by], edge: [ex, ey], balancer: [lx, ly], api: [ax, ay], db: [dx, dy] } = points;
  return {
    near: [[bx + 61, by - 9], [bx + 73, by - 9], [ex - 73, ey - 9], [ex - 61, ey - 9]],
    asset: [[bx + 61, by + 25], [bx + 73, by + 25], [ex - 73, ey + 25], [ex - 61, ey + 25]],
    ocean: compact
      ? [[ex, ey + 44], [lx, ly - 44]]
      : [[ex + 61, ey - 9], [lx - 61, ly - 9]],
    route: compact ? [[lx - 61, ly], [ax + 61, ay]] : [[lx + 61, ly], [ax - 61, ay]],
    sql: compact
      ? [[ax, ay + 44], [dx, dy - 44]]
      : [[ax + 61, ay], [dx - 61, dy]],
  };
}

function Packet({ transfer, points }: { transfer: Transfer; points: readonly Point[] }) {
  const { reverse, label, delay, duration, kind = "request" } = transfer;
  const photo = label === "WEBP";
  const path = track(points, reverse);
  const style = { "--path": `path("${path}")`, "--delay": `${delay}ms`, "--duration": `${duration}ms` } as CSSProperties;
  return (
    <g className="gpr__packet" data-kind={kind} style={style}>
      {photo
        ? <><rect x="-12" y="-9" width="24" height="18" rx="3" /><path d="m-8 5 4-6 4 4 4-5 4 7z" /></>
        : <><rect x="-22" y="-9" width="44" height="18" rx="4" /><text y="4" textAnchor="middle">{label}</text></>}
    </g>
  );
}

function RetrievalMap({ phase, mode, playing, snapshot }: { phase: Phase; mode: CacheMode; playing: boolean; snapshot: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const arrow = useId();
  const layout = compact ? layouts.compact : layouts.wide;
  const coordinates = getLinks(layout.points, compact);
  const transfers = getTransfers(phase, mode);
  const activeActors: readonly Actor[] = phases[phase].actors;

  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;
    const update = (width: number) => setCompact(width < 650);
    update(element.clientWidth);
    const observer = new ResizeObserver(([entry]) => update(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gpr__canvas" ref={container} data-playing={playing} data-snapshot={snapshot}>
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} width={layout.width} height={layout.height} aria-hidden="true">
        <defs>
          <marker id={arrow} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M1 1l6 3-6 3" fill="none" stroke="var(--gpr-route)" strokeWidth="1.2" />
          </marker>
        </defs>
        {([["미국 서부", layout.local], ["한국 리전 · 원본", layout.origin]] as const).map(([label, [x, y, width, height]]) => (
          <g key={label}>
            <rect className="gpr__region" x={x} y={y} width={width} height={height} rx="12" />
            <text className="gpr__region-label" x={x + 14} y={y + 23}>{label}</text>
          </g>
        ))}
        {Object.entries(coordinates).map(([id, points]) => (
          <path key={id} className="gpr__baseline" d={track(points)} data-ocean={id === "ocean"} />
        ))}
        {transfers.map(({ link, reverse }, index) => (
          <path key={index} className="gpr__active-line" d={track(coordinates[link], reverse)}
            opacity={transfers.some((transfer, other) => other !== index && transfer.link === link) ? 0.58 : 1}
            markerEnd={`url(#${arrow})`} />
        ))}
        <text className="gpr__connection" x={compact ? 240 : 365} y={compact ? 207 : 81}
          textAnchor={compact ? "end" : "middle"}>태평양 횡단</text>
        <text className="gpr__connection" x={compact ? 82 : 178} y={compact ? 159 : 178}
          textAnchor="middle">별도 이미지 요청</text>
        <text className="gpr__connection" x={compact ? 93 : 717} y={compact ? 363 : 179}
          textAnchor={compact ? "start" : "middle"}>DB 연결</text>
        <g key={phase}>
          {(Object.keys(actors) as Actor[]).map((id) => {
            const { label, Icon } = actors[id];
            const [x, y] = layout.points[id];
            return (
              <g key={id} transform={`translate(${x} ${y})`} className="gpr__actor" data-active={activeActors.includes(id)}>
                <rect className="gpr__node" x="-60" y="-43" width="120" height="86" rx={id === "db" ? 16 : 9} />
                <Icon x={-50} y={-31} width={17} height={17} strokeWidth={1.6} className="gpr__icon" />
                <text className="gpr__actor-label" x="-28" y="-18">{label}</text>
                {id === "browser" && <BrowserPreview phase={phase} />}
                {id === "edge" && <EdgeCache mode={mode} phase={phase} />}
                {id === "balancer" && <BalancerSwitch phase={phase} />}
                {id === "api" && <ApiPayload phase={phase} />}
                {id === "db" && <IndexLookup active={phase === "database"} />}
              </g>
            );
          })}
          {transfers.map((transfer, index) => <Packet key={index} transfer={transfer} points={coordinates[transfer.link]} />)}
        </g>
      </svg>
    </div>
  );
}

function LatencyComparison({ mode }: { mode: CacheMode }) {
  return (
    <div className="gpr__comparison">
      <table>
        <caption>요청 시작 기준 누적 시간 · 예시</caption>
        <thead>
          <tr>
            <th scope="col">경로</th>
            <th scope="col">API 첫 바이트</th>
            <th scope="col">본문 표시</th>
            <th scope="col">이미지 표시</th>
          </tr>
        </thead>
        <tbody>
          {(["hit", "miss"] as const).map((path) => {
            const { firstByte, textVisible, imageVisible } = retrievalMilestones(path);
            return (
              <tr key={path} data-selected={mode === path}>
                <th scope="row">{path.toUpperCase()}</th>
                <td>{formatLatency(firstByte, true)}</td>
                <td>{formatLatency(textVisible, true)}</td>
                <td>{formatLatency(imageVisible, true)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>연결 재사용 · DB 버퍼 적중 · 이미지 엣지 HIT를 가정합니다. 모션 재생 속도는 시연용입니다.</p>
    </div>
  );
}

export default function GlobalPostRetrievalViz() {
  const { mode, index, playing, snapshot, sequence, selectMode, selectPhase, toggle } = usePlayback();
  const phase = sequence[index];
  const { description, label } = phases[phase];

  return (
    <section className="gpr not-prose" aria-label="글로벌 게시글 조회 시각화">
      <div className="gpr__toolbar">
        <h2>게시글 조회에 걸리는 시간</h2>
        <button type="button" className="gpr__button gpr__play" onClick={toggle}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "일시정지" : "재생"}
        </button>
      </div>
      <div className="gpr__modes" role="group" aria-label="게시글의 엣지 캐시 상태">
        <button className="gpr__button" type="button" onClick={() => selectMode("miss")} aria-pressed={mode === "miss"}>
          <strong>MISS</strong> 한국 원본 조회
        </button>
        <button className="gpr__button" type="button" onClick={() => selectMode("hit")} aria-pressed={mode === "hit"}>
          <strong>HIT</strong> 엣지 사본 사용
        </button>
      </div>
      <LatencyComparison mode={mode} />
      <div className="gpr__stage">
        <div className="gpr__caption" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <div className="gpr__phase-heading">
            <strong>{label}</strong>
            <span className="gpr__phase-time">{formatLatency(phaseTime(phase))}</span>
          </div>
          <div>
            <p>{typeof description === "string" ? description : description[mode]}</p>
            <ul className="gpr__costs" aria-label="단계별 시간의 구성">
              {retrievalPhaseCosts[phase].map((cost) => (
                <li key={cost.label}>
                  <span>{cost.label}</span> <strong>{formatLatency(cost.us)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <RetrievalMap key={mode} phase={phase} mode={mode} playing={playing} snapshot={snapshot} />
      </div>
      <div className="gpr__trace" role="group" aria-label="요청 실행 순서"
        style={{ "--columns": sequence.length } as CSSProperties}>
        {sequence.map((id, step) => (
          <button className="gpr__button" key={id} type="button" onClick={() => selectPhase(step)}
            aria-current={step === index ? "step" : undefined}>
            <span className="gpr__step">{step + 1}</span>
            <strong>{phases[id].label}</strong>
            <span className="gpr__trace-time">{formatLatency(phaseTime(id))}</span>
            <span className="gpr__owners">{phases[id].actors.map((actor) => actors[actor].label).join(" · ")}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
