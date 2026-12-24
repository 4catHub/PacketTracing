import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowDownUp, ArrowLeftRight, ArrowRight, ArrowUpRight,
  Bot, BrainCircuit, Check, ClipboardList, Database, Globe2, Layers3, Monitor, MoveDiagonal, Network,
} from "lucide-react";
import "./artex-architecture.css";

const components = {
  console: {
    name: "웹 콘솔", caption: "목표·범위와 작업 상태", icon: Monitor, tone: "control", cell: [1, 1],
    role: ["운영자가 목표와 범위를 지정하는 Next.js 화면", "작업 상태와 발견 사항 조회"],
    check: ["관리 화면의 접근 권한과 작업 변경 이력 확인"],
  },
  model: {
    name: "LLM API", caption: "외부 · 모델 추론", icon: BrainCircuit, tone: "external", cell: [1, 3],
    role: ["에이전트에 모델 추론 제공", "프레임워크가 외부 모델 API와 요청·응답 교환"],
    check: ["모델 제공자에게 전달하는 데이터 범위와 민감정보 처리 확인"],
  },
  planner: {
    name: "플래너", caption: "상태 판단 · 작업 배정", icon: Layers3, tone: "control", cell: [3, 1],
    role: ["Go 서버에서 목표와 탐색 그래프를 바탕으로 작업 판단", "그래프 상태가 바뀌면 갱신된 관찰을 바탕으로 재평가"],
    check: ["목표와 실행 범위에 대한 변경을 추적할 수 있는지 확인"],
  },
  exploration: {
    name: "탐색 그래프", caption: "작업별 · 관찰과 판단", icon: Network, tone: "data", cell: [3, 3],
    role: ["목표·관찰 사실·발견 사항을 작업별 관계로 기록", "각 결과가 어떤 작업에서 나왔는지 추적"],
    check: ["확정된 관찰과 모델의 판단을 근거와 대조"],
  },
  worker: {
    name: "실행 워커", caption: "할당 작업 · 결과 기록", icon: Bot, tone: "control", cell: [5, 1],
    role: ["할당받은 작업을 실행하고 관찰을 다시 기록", "대상 시스템과 실제 트래픽을 주고받는 실행 영역"],
    check: ["승인된 점검 범위와 대상 시스템에서 관측한 활동 비교"],
  },
  assets: {
    name: "자산 그래프", caption: "작업 간 공유 · 대상", icon: Database, tone: "data", cell: [5, 3],
    role: ["도메인·서비스 등 관찰한 자산의 식별 정보와 관계 관리", "여러 작업의 기록이 앵커를 통해 같은 자산을 참조"],
    check: ["동일 자산이 중복 기록되는지와 각 관찰의 대상 확인"],
  },
  target: {
    name: "대상 시스템", caption: "외부 · 기관 서비스", icon: Globe2, tone: "external", cell: [7, 1],
    role: ["요청을 처리하는 외부 앱·API·클라우드 서비스", "대상 기관에서 관찰 가능한 인증·접근·데이터 활동 발생"],
    check: ["요청량, 권한 변경, 데이터 접근을 독립된 로그로 대조"],
  },
  evidence: {
    name: "실행 증거", caption: "요청·응답과 활동 기록", icon: ClipboardList, tone: "data", cell: [7, 3],
    role: ["관찰을 뒷받침하는 실행 기록·요청·응답 보관", "발견 사항에 연결해 근거 확인 지원"],
    check: ["기록의 조회 권한, 민감정보 제거, 보존 기간 확인"],
  },
} as const;

type ComponentId = keyof typeof components;
type Direction = keyof typeof directions;
type Link = {
  from: ComponentId;
  to: ComponentId;
  label: string;
  direction: Direction;
  cell: readonly [row: number, column: number];
};

const directions = {
  down: { path: "M50 0V100", icon: ArrowDown, reciprocal: false },
  vertical: { path: "M50 0V100", icon: ArrowDownUp, reciprocal: true },
  right: { path: "M0 50H100", icon: ArrowRight, reciprocal: false },
  horizontal: { path: "M0 50H100", icon: ArrowLeftRight, reciprocal: true },
  diagonal: { path: "M0 100 100 0", icon: MoveDiagonal, reciprocal: true },
  upRight: { path: "M0 100 100 0", icon: ArrowUpRight, reciprocal: false },
  downRight: { path: "M0 0 100 100", icon: ArrowDownRight, reciprocal: false },
};

const links: readonly Link[] = [
  { from: "console", to: "planner", label: "목표·범위", direction: "down", cell: [2, 1] },
  { from: "planner", to: "model", label: "모델 추론", direction: "diagonal", cell: [2, 2] },
  { from: "planner", to: "exploration", label: "상태·판단", direction: "horizontal", cell: [3, 2] },
  { from: "planner", to: "worker", label: "작업 배정", direction: "down", cell: [4, 1] },
  { from: "worker", to: "exploration", label: "기록 갱신", direction: "upRight", cell: [4, 2] },
  { from: "exploration", to: "assets", label: "자산 앵커", direction: "down", cell: [4, 3] },
  { from: "worker", to: "assets", label: "자산 관찰", direction: "right", cell: [5, 2] },
  { from: "worker", to: "target", label: "요청·응답", direction: "vertical", cell: [6, 1] },
  { from: "worker", to: "evidence", label: "증거 기록", direction: "downRight", cell: [6, 2] },
];

const componentIds = Object.keys(components) as ComponentId[];
const explorerIds: ComponentId[] = ["planner", "worker", "exploration", "assets", "evidence"];
const inspectorId = "artex-component-inspector";

function connectionName({ from, to, label, direction }: Link) {
  const arrow = directions[direction].reciprocal ? "↔" : "→";
  return `${components[from].name} ${arrow} ${components[to].name} · ${label}`;
}

export default function ArtexArchitectureViz() {
  const [active, setActive] = useState<ComponentId>("planner");
  const selected = components[active];
  const activeLinks = links.filter(({ from, to }) => from === active || to === active);
  const neighbors = new Set(activeLinks.flatMap(({ from, to }) => [from, to]));

  function componentButton(id: ComponentId, mode: "map" | "explorer") {
    const { name, caption, icon: Icon, tone, cell } = components[id];
    const selected = id === active;
    return (
      <button
        key={id}
        type="button"
        className="artex-node"
        data-mode={mode}
        data-tone={tone}
        data-neighbor={mode === "map" && neighbors.has(id)}
        style={mode === "map" ? { gridArea: `${cell[0]} / ${cell[1]}` } : undefined}
        aria-pressed={selected}
        aria-controls={inspectorId}
        onClick={() => setActive(id)}
      >
        <span className="artex-node-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{name}</span>
          {mode === "map" && <span className="block text-xs leading-snug text-muted-foreground">{caption}</span>}
        </span>
        {selected && <Check className="artex-selected-mark" size={13} aria-hidden="true" />}
      </button>
    );
  }

  return (
    <div className="grid gap-6" data-testid="artex-architecture">
      <figure className="space-y-3" aria-labelledby="artex-map-title">
        <figcaption className="space-y-1">
          <h2 id="artex-map-title" className="text-lg font-bold">ARTEX 구조도</h2>
          <p className="break-keep text-sm leading-relaxed text-muted-foreground">
            구성요소를 선택하면 연결과 역할이 강조됩니다. 테두리가 점선인 요소는 ARTEX 외부 시스템입니다.
          </p>
        </figcaption>
        <div className="artex-map-frame">
          <div className="artex-map" data-testid="artex-architecture-map">
            {componentIds.map((id) => componentButton(id, "map"))}
            {links.map((link) => {
              const { from, to, label, direction, cell } = link;
              const { icon: Icon, path } = directions[direction];
              return (
                <div
                  key={`${from}-${to}`}
                  className="artex-link"
                  style={{ gridArea: `${cell[0]} / ${cell[1]}` }}
                  role="img"
                  aria-label={connectionName(link)}
                  data-connected={from === active || to === active}
                >
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d={path} vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="artex-link-label" aria-hidden="true"><Icon size={11} />{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </figure>

      <section className="space-y-3" aria-labelledby="artex-explorer-title">
        <h2 id="artex-explorer-title" className="text-lg font-bold">핵심 구성요소</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {explorerIds.map((id) => componentButton(id, "explorer"))}
        </div>
      </section>

      <section id={inspectorId} className="rounded-xl border border-border bg-card p-4 sm:p-5" aria-labelledby="artex-inspector-title">
        <h2 id="artex-inspector-title" className="text-base font-bold">{selected.name}</h2>
        <p role="status" className="sr-only">{selected.name} 선택됨</p>
        <div className="mt-3 grid gap-x-5 gap-y-4 md:grid-cols-3">
          {[
            { name: "역할", values: selected.role },
            { name: "연결", values: activeLinks.map(connectionName) },
            { name: "확인할 점", values: selected.check },
          ].map(({ name, values }) => (
            <div key={name}>
              <h3 className="text-sm font-semibold">{name}</h3>
              <ul role="list" className="mt-1 space-y-1 text-sm leading-relaxed text-muted-foreground">
                {values.map((value) => (
                  <li key={value} className="flex gap-2 break-keep">
                    <span aria-hidden="true">-</span><span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
