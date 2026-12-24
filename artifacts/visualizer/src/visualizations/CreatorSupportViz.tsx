import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Banknote,
  Database,
  HeartHandshake,
  Landmark,
  PanelsTopLeft,
  WalletCards,
} from "lucide-react";
import WorkflowFocusedViz, {
  type WorkflowTopologyCanvasProps,
} from "./WorkflowFocusedViz";
import {
  supportSpecs,
  type SupportActor,
  type SupportMode,
  type SupportTransition,
} from "./creator-support-workflow";

type Point = readonly [number, number];
type Route = {
  from: SupportActor;
  to: SupportActor;
  points: Point[];
  label: Point;
};
type Layout = {
  size: Point;
  actors: Record<SupportActor, Point>;
  routes: Route[];
};

const wide: Layout = {
  size: [1000, 386],
  actors: {
    supporter: [105, 142],
    platform: [355, 142],
    provider: [645, 142],
    network: [895, 142],
    ledger: [355, 318],
    creatorBank: [645, 318],
  },
  routes: [
    {
      from: "supporter",
      to: "platform",
      points: [
        [187, 142],
        [273, 142],
      ],
      label: [230, 80],
    },
    {
      from: "supporter",
      to: "provider",
      points: [
        [105, 99],
        [105, 54],
        [645, 54],
        [645, 99],
      ],
      label: [375, 35],
    },
    {
      from: "platform",
      to: "provider",
      points: [
        [437, 142],
        [563, 142],
      ],
      label: [500, 80],
    },
    {
      from: "provider",
      to: "network",
      points: [
        [727, 142],
        [813, 142],
      ],
      label: [770, 80],
    },
    {
      from: "platform",
      to: "ledger",
      points: [
        [355, 185],
        [355, 275],
      ],
      label: [355, 223],
    },
    {
      from: "provider",
      to: "creatorBank",
      points: [
        [645, 185],
        [645, 275],
      ],
      label: [645, 223],
    },
  ],
};

const narrow: Layout = {
  size: [460, 550],
  actors: {
    supporter: [104, 126],
    platform: [326, 126],
    provider: [326, 308],
    network: [104, 308],
    ledger: [104, 490],
    creatorBank: [326, 490],
  },
  routes: [
    {
      from: "supporter",
      to: "platform",
      points: [
        [186, 126],
        [244, 126],
      ],
      label: [215, 66],
    },
    {
      from: "supporter",
      to: "provider",
      points: [
        [104, 83],
        [104, 51],
        [435, 51],
        [435, 308],
        [408, 308],
      ],
      label: [276, 32],
    },
    {
      from: "platform",
      to: "provider",
      points: [
        [326, 169],
        [326, 265],
      ],
      label: [326, 209],
    },
    {
      from: "provider",
      to: "network",
      points: [
        [244, 308],
        [186, 308],
      ],
      label: [215, 245],
    },
    {
      from: "platform",
      to: "ledger",
      points: [
        [268, 169],
        [268, 200],
        [216, 200],
        [216, 490],
        [186, 490],
      ],
      label: [165, 399],
    },
    {
      from: "provider",
      to: "creatorBank",
      points: [
        [326, 351],
        [326, 447],
      ],
      label: [326, 391],
    },
  ],
};

const icons = {
  supporter: HeartHandshake,
  platform: PanelsTopLeft,
  provider: WalletCards,
  network: Landmark,
  ledger: Database,
  creatorBank: Banknote,
};
const routeTone = {
  call: { line: "text-blue-600 dark:text-blue-400", stroke: "" },
  event: { line: "text-violet-600 dark:text-violet-400", stroke: "5 4" },
  money: { line: "text-emerald-600 dark:text-emerald-400", stroke: "" },
};

function pathData(points: Point[]) {
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

function Transfer({
  route,
  transition,
  marker,
  playing,
  currency,
  index,
  total,
}: {
  route: Route;
  transition: SupportTransition;
  marker: string;
  playing: boolean;
  currency: string;
  index: number;
  total: number;
}) {
  const d = pathData(
    transition.from === route.from ? route.points : [...route.points].reverse(),
  );
  const tone = transition.money
    ? "money"
    : transition.kind === "event" || transition.kind === "state"
      ? "event"
      : "call";
  const keyTimes = Array.from({ length: total + 1 }, (_, i) => i / total).join(
    ";",
  );
  const keyPoints = Array.from({ length: total + 1 }, (_, i) =>
    i <= index ? 0 : 1,
  ).join(";");
  const visibility = Array.from({ length: total + 1 }, (_, i) =>
    i === index ? 1 : 0,
  ).join(";");
  const duration = `${total * 1.55}s`;
  return (
    <g
      data-support-route={`${transition.from}-${transition.to}`}
      className={routeTone[tone].line}
    >
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeDasharray={routeTone[tone].stroke}
        markerEnd={`url(#${marker})`}
      />
      <g transform={`translate(${route.label.join(" ")})`}>
        <rect
          x={-81}
          y={-12}
          width={162}
          height={24}
          rx={6}
          className="fill-card"
          stroke="currentColor"
        />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-foreground text-[15px] font-semibold"
        >
          {transition.label}
        </text>
      </g>
      {playing && (
        <g>
          <animateMotion
            dur={duration}
            repeatCount="indefinite"
            path={d}
            calcMode="linear"
            keyTimes={keyTimes}
            keyPoints={keyPoints}
          />
          {total > 1 && (
            <animate
              attributeName="opacity"
              calcMode="discrete"
              values={visibility}
              keyTimes={keyTimes}
              dur={duration}
              repeatCount="indefinite"
            />
          )}
          {transition.money ? (
            <>
              <circle
                r={9}
                fill="currentColor"
                className="stroke-card"
                strokeWidth={1.5}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-white dark:fill-slate-950 text-xs font-bold"
              >
                {currency}
              </text>
            </>
          ) : (
            <rect
              x={-6}
              y={-5}
              width={12}
              height={10}
              rx={2}
              fill="currentColor"
              className="stroke-card"
              strokeWidth={1.5}
            />
          )}
        </g>
      )}
    </g>
  );
}

function ProviderBalances({
  direct,
  settling,
  playing,
  marker,
}: {
  direct: boolean;
  settling: boolean;
  playing: boolean;
  marker: string;
}) {
  return (
    <g
      className="text-emerald-600 dark:text-emerald-400"
      data-balances={direct ? "direct" : "destination"}
    >
      <rect
        x={-72}
        y={9}
        width={60}
        height={23}
        rx={4}
        className="fill-muted"
        stroke={settling && !direct ? "currentColor" : "none"}
      />
      <rect
        x={12}
        y={9}
        width={60}
        height={23}
        rx={4}
        className="fill-muted"
        stroke={settling ? "currentColor" : "none"}
      />
      <text
        x={-42}
        y={24}
        textAnchor="middle"
        className="fill-foreground text-[12px]"
      >
        플랫폼
      </text>
      <text
        x={42}
        y={24}
        textAnchor="middle"
        className="fill-foreground text-[12px]"
      >
        연결 계정
      </text>
      {settling && !direct && (
        <>
          <path
            d="M -11 20 H 10"
            stroke="currentColor"
            strokeWidth={2}
            markerEnd={`url(#${marker})`}
          />
          {playing && (
            <circle r={3} fill="currentColor">
              <animateMotion
                dur="1.25s"
                repeatCount="indefinite"
                path="M -11 20 H 10"
              />
            </circle>
          )}
        </>
      )}
    </g>
  );
}

function SupportCanvas({
  spec,
  stepIndex,
  playing,
  selectFrame,
}: WorkflowTopologyCanvasProps) {
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 640px)").matches,
  );
  const reducedMotion = useReducedMotion();
  const marker = `support-arrow-${useId().replace(/:/g, "")}`;
  const stageStrip = useRef<HTMLDivElement>(null);
  const mode =
    spec === supportSpecs.domestic
      ? "domestic"
      : spec === supportSpecs.direct
        ? "direct"
        : "platform";
  const steps = supportSpecs[mode].steps;
  const step = stepIndex === null ? undefined : steps[stepIndex];
  const layout = compact ? narrow : wide;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const update = () => setCompact(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const list = stageStrip.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="step"]');
    if (list && current) {
      list.scrollTo({
        left: current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2,
      });
    }
  }, [stepIndex]);

  return (
    <div className="bg-background">
      <svg
        viewBox={`0 0 ${layout.size.join(" ")}`}
        className="block w-full"
        role="img"
        aria-label={step?.title ?? "후원 결제와 정산 전체 구성도"}
      >
        <defs>
          <marker
            id={marker}
            viewBox="0 0 10 10"
            markerWidth={8}
            markerHeight={8}
            markerUnits="userSpaceOnUse"
            refX={9}
            refY={5}
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 Z" fill="context-stroke" />
          </marker>
        </defs>
        {layout.routes.map((route) => (
          <path
            key={route.from + route.to}
            d={pathData(route.points)}
            fill="none"
            className="stroke-muted-foreground/40"
            strokeDasharray="4 5"
            strokeWidth={1.5}
          />
        ))}
        {spec.actors.map((actor) => {
          const id = actor.id as SupportActor;
          const Icon = icons[id];
          const active = step?.activeActorIds.includes(id);
          return (
            <g
              key={id}
              data-support-actor={id}
              data-active={!!active}
              transform={`translate(${layout.actors[id].join(" ")})`}
            >
              <rect
                x={-82}
                y={-43}
                width={164}
                height={86}
                rx={11}
                className={
                  active
                    ? "fill-card stroke-primary"
                    : "fill-card stroke-border"
                }
                strokeWidth={active ? 2.5 : 1.5}
              />
              {active && (
                <path
                  d="M -80 -23 V 23"
                  className="stroke-primary"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              )}
              <Icon
                x={-69}
                y={-25}
                size={22}
                className={active ? "text-primary" : "text-muted-foreground"}
              />
              <text
                x={-40}
                y={-8}
                className="fill-foreground text-[16px] font-bold"
              >
                {actor.label}
              </text>
              {id === "provider" && mode !== "domestic" ? (
                <ProviderBalances
                  direct={mode === "direct"}
                  settling={step?.stage === "잔액 반영"}
                  playing={playing && !reducedMotion}
                  marker={marker}
                />
              ) : (
                <text
                  x={-68}
                  y={23}
                  className="fill-muted-foreground text-[14px]"
                >
                  {actor.detail}
                </text>
              )}
            </g>
          );
        })}
        {step?.transitions.map((transition, index) => {
          const route = layout.routes.find(
            ({ from, to }) =>
              (from === transition.from && to === transition.to) ||
              (from === transition.to && to === transition.from),
          );
          return (
            route && (
              <Transfer
                key={`${stepIndex}-${transition.from}-${transition.to}`}
                route={route}
                transition={transition}
                marker={marker}
                playing={playing && !reducedMotion}
                currency={mode === "domestic" ? "₩" : "$"}
                index={index}
                total={step.transitions.length}
              />
            )
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 border-y border-border px-3 py-2 text-[11px] text-muted-foreground">
        <span className="text-blue-700 dark:text-blue-300">→ 결제 API</span>
        <span className="text-violet-700 dark:text-violet-300">
          ⇢ 이벤트·기록
        </span>
        <span className="text-emerald-700 dark:text-emerald-300">
          → 자금 이동
        </span>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-border border-b border-border bg-card">
        {["결제", "후원", "지급"].map((label, i) => (
          <div key={label} className="min-w-0 px-2 py-2 sm:px-3">
            <dt className="text-[11px] text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-xs font-semibold">
              {step?.state[i] ?? "—"}
            </dd>
          </div>
        ))}
      </dl>
      <div
        ref={stageStrip}
        className="relative flex gap-1.5 overflow-x-auto bg-card px-3 py-2"
        role="group"
        aria-label="후원 단계 선택"
      >
        {[{ stage: "전체" }, ...steps].map(({ stage }, i) => {
          const index = i === 0 ? null : i - 1;
          const selected = stepIndex === index;
          return (
            <button
              key={stage}
              type="button"
              aria-current={selected ? "step" : undefined}
              onClick={() => selectFrame(index)}
              className={`shrink-0 rounded-md border px-2 py-1.5 text-xs ${selected ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
            >
              {stage}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const modeOptions: { id: SupportMode; label: string }[] = [
  { id: "domestic", label: "국내 PG 지급대행" },
  { id: "direct", label: "해외 직접 수납" },
  { id: "platform", label: "해외 플랫폼 수납" },
];

function FeeComparison({ domestic }: { domestic: boolean }) {
  const fees = domestic
    ? [
        {
          method: "신용·체크카드",
          terms: "3.4% + VAT",
          calculate: (amount: number) => amount * 0.034 * 1.1,
        },
        { method: "가상계좌", terms: "400원 + VAT", calculate: () => 440 },
        {
          method: "계좌이체",
          terms: "2% · 최저 200원 + VAT",
          calculate: (amount: number) => Math.max(amount * 0.02, 200) * 1.1,
        },
      ]
    : [
        {
          method: "미국 국내 카드",
          terms: "2.9% + $0.30",
          calculate: (amount: number) => amount * 0.029 + 30,
        },
        {
          method: "국제 카드",
          terms: "4.4% + $0.30",
          calculate: (amount: number) => amount * 0.044 + 30,
        },
        {
          method: "국제 카드 + 환전",
          terms: "5.4% + $0.30",
          calculate: (amount: number) => amount * 0.054 + 30,
        },
      ];
  const amounts = domestic ? [1000, 10000] : [100, 1000];
  const money = (amount: number) =>
    domestic
      ? `${amount.toLocaleString("ko-KR")}원`
      : `$${(amount / 100).toFixed(2)}`;

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-bold">후원 금액에 따른 결제 처리비</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {domestic
            ? "토스페이먼츠 일반 공개 요금 · VAT 포함 계산"
            : "Stripe 미국 공개 카드 요금 예시"}{" "}
          · 플랫폼·지급 비용 별도
        </p>
      </div>
      <table className="w-full table-fixed text-left text-xs">
        <thead className="border-b border-border text-muted-foreground">
          <tr>
            <th scope="col" className="w-[42%] px-3 py-2 font-medium">
              결제수단
            </th>
            {amounts.map((amount) => (
              <th
                scope="col"
                key={amount}
                className="px-2 py-2 text-right font-medium sm:px-4"
              >
                {money(amount)} 후원
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {fees.map(({ method, terms, calculate }) => (
            <tr key={method}>
              <th scope="row" className="px-3 py-2 font-semibold">
                {method}
                <span className="mt-0.5 block text-[11px] font-normal text-muted-foreground">
                  {terms}
                </span>
              </th>
              {amounts.map((amount) => {
                const fee = Math.round(calculate(amount));
                const rate = new Intl.NumberFormat("ko-KR", {
                  style: "percent",
                  maximumFractionDigits: 1,
                }).format(fee / amount);
                return (
                  <td
                    key={amount}
                    className="px-2 py-2 text-right tabular-nums sm:px-4"
                  >
                    <strong>{money(fee)}</strong>
                    <span className="mt-0.5 block text-muted-foreground">
                      {rate}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function CreatorSupportViz() {
  const [mode, setMode] = useState<SupportMode>("domestic");

  return (
    <div className="space-y-3">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="후원 수납 방식"
      >
        {modeOptions.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold ${mode === id ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <WorkflowFocusedViz
        key={mode}
        spec={supportSpecs[mode]}
        TopologyCanvas={SupportCanvas}
      />
      <FeeComparison domestic={mode === "domestic"} />
    </div>
  );
}
