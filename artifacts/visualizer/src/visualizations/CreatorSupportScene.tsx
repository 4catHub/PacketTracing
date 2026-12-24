import { useEffect, useId, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Banknote,
  BellRing,
  Check,
  CircleX,
  Clock3,
  CreditCard,
  FileText,
  Heart,
  Mail,
  OctagonAlert,
  ReceiptText,
  Rows3,
  WalletCards,
} from "lucide-react";
import type { WorkflowActor } from "./workflow-visualization";
import type {
  SupportActor,
  SupportMode,
  SupportStep,
  SupportToken,
  SupportTransition,
} from "./creator-support-workflow";

type Point = readonly [number, number];
type Route = [from: SupportActor, to: SupportActor, ...geometry: Point[]];
type Layout = {
  size: Point;
  actors: Record<SupportActor, Point>;
  routes: Route[];
};

const wide: Layout = {
  size: [960, 403],
  actors: {
    supporter: [130, 102],
    platform: [455, 102],
    provider: [785, 102],
    ledger: [130, 299],
    creatorBank: [455, 299],
    network: [785, 299],
  },
  routes: [
    ["supporter", "platform", [171, 97], [229, 51], [318, 51], [388, 97]],
    ["supporter", "provider", [141, 59], [271, -4], [647, -4], [770, 57]],
    ["platform", "provider", [522, 97], [565, 56], [670, 56], [714, 97]],
    ["provider", "network", [830, 141], [915, 174], [914, 229], [830, 255]],
    ["platform", "ledger", [412, 143], [364, 220], [235, 208], [184, 277]],
    ["provider", "creatorBank", [737, 144], [697, 217], [601, 215], [519, 280]],
    [
      "supporter",
      "network",
      [100, 132],
      [39, 169],
      [44, 213],
      [129, 215],
      [428, 222],
      [651, 179],
      [725, 288],
    ],
  ],
};

const narrow: Layout = {
  size: [350, 578],
  actors: {
    supporter: [78, 73],
    platform: [254, 73],
    ledger: [78, 270],
    provider: [254, 270],
    creatorBank: [78, 476],
    network: [254, 476],
  },
  routes: [
    ["supporter", "platform", [119, 73], [135, 45], [169, 45], [187, 73]],
    [
      "supporter",
      "provider",
      [88, 30],
      [151, 6],
      [329, -12],
      [333, 48],
      [342, 114],
      [338, 200],
      [307, 239],
    ],
    ["platform", "provider", [290, 114], [328, 145], [329, 202], [302, 230]],
    ["provider", "network", [299, 310], [332, 341], [331, 410], [301, 435]],
    ["platform", "ledger", [207, 114], [159, 147], [161, 221], [131, 244]],
    ["provider", "creatorBank", [214, 310], [164, 355], [133, 388], [122, 443]],
    [
      "supporter",
      "network",
      [49, 108],
      [1, 153],
      [3, 335],
      [26, 369],
      [65, 409],
      [150, 372],
      [199, 446],
    ],
  ],
};

const symbols = {
  form: FileText,
  session: WalletCards,
  card: CreditCard,
  receipt: ReceiptText,
  webhook: Mail,
  row: Rows3,
  payout: FileText,
  money: Banknote,
  blocked: CircleX,
  error: OctagonAlert,
};
const tones = {
  request: "text-sky-700 dark:text-sky-300",
  event: "text-violet-700 dark:text-violet-300",
  money: "text-emerald-700 dark:text-emerald-300",
  failure: "text-rose-700 dark:text-rose-300",
};

function tone({ token, kind }: SupportTransition) {
  if (token === "money") return tones.money;
  if (token === "blocked" || token === "error") return tones.failure;
  return kind === "event" || kind === "state" ? tones.event : tones.request;
}

function curve(points: Point[]) {
  const [origin, ...controls] = points;
  return (
    `M ${origin.join(" ")} C ${controls.slice(0, 3).join(" ")}` +
    (controls.length === 6 ? ` C ${controls.slice(3).join(" ")}` : "")
  );
}

function Legend({
  actors,
  step,
}: {
  actors: WorkflowActor[];
  step?: SupportStep;
}) {
  const names = new Map(actors.map(({ id, label }) => [id, label]));
  return (
    <div className="flex min-h-[52px] flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-3 py-2.5">
      {step ? (
        step.transitions.map((transition, index) => {
          const Symbol = symbols[transition.token];
          return (
            <div
              key={transition.label}
              className="flex items-center gap-1.5 text-xs"
              data-action={transition.token}
            >
              {step.transitions.length > 1 && (
                <span className="text-muted-foreground">{index + 1}</span>
              )}
              <Symbol
                size={15}
                aria-hidden="true"
                className={tone(transition)}
              />
              <span className="font-semibold text-foreground">
                {transition.label}
              </span>
              <span className="sr-only">{names.get(transition.from)}</span>
              <ArrowRight
                size={12}
                aria-hidden="true"
                className="text-muted-foreground"
              />
              <span className="text-muted-foreground">
                {names.get(transition.to)}
              </span>
            </div>
          );
        })
      ) : (
        <p className="text-xs text-muted-foreground">
          재생하거나 단계를 선택해 결제, 후원 기록, 계좌 지급을 따라가세요.
        </p>
      )}
      {step?.stage === "후원 반영" && (
        <span
          className="flex items-center gap-1.5 text-xs font-semibold"
          data-action="broadcast"
        >
          <BellRing size={15} aria-hidden="true" className={tones.event} /> 방송
          알림 발행
        </span>
      )}
      {step?.stage === "잔액 반영" && (
        <span className="flex items-center gap-1.5 text-xs font-semibold">
          <Banknote size={15} aria-hidden="true" className={tones.money} /> 연결
          계정 잔액 반영
        </span>
      )}
    </div>
  );
}

function Reveal({
  children,
  play,
  at,
}: {
  children: ReactNode;
  play: boolean;
  at: number;
}) {
  return (
    <g opacity={play ? 0 : 1}>
      {play && (
        <>
          <animate
            attributeName="opacity"
            from="0"
            to="1"
            begin={`${at}s`}
            dur="0.24s"
            fill="freeze"
          />
          <animateTransform
            attributeName="transform"
            type="translate"
            from="0 -8"
            to="0 0"
            begin={`${at}s`}
            dur="0.24s"
            fill="freeze"
          />
        </>
      )}
      {children}
    </g>
  );
}

function BalanceSlots({
  mode,
  stage,
  play,
  currency,
}: {
  mode: SupportMode;
  stage?: string;
  play: boolean;
  currency: string;
}) {
  const settling = stage === "잔액 반영" || stage === "지급 요청";
  const offset = mode === "domestic" ? 0 : 32;
  return (
    <g className={settling ? tones.money : "text-muted-foreground"}>
      {mode !== "domestic" && (
        <>
          <path
            d="M -61 2 H -13 V 29 H -61 Q -66 29 -66 24 V 7 Q -66 2 -61 2 Z"
            className="fill-card"
            stroke="currentColor"
          />
          {settling && mode === "platform" && (
            <path
              d="M -11 13 H 7 M 2 8 L 7 13 L 2 18"
              fill="none"
              stroke="currentColor"
            />
          )}
          <text
            x="-39"
            y="24"
            textAnchor="middle"
            className="fill-foreground stroke-none text-[12px]"
          >
            플랫폼
          </text>
        </>
      )}
      <path
        d={
          mode === "domestic"
            ? "M -60 2 H 60 V 29 H -60 Z"
            : "M 10 2 H 61 Q 66 2 66 7 V 24 Q 66 29 61 29 H 10 Z"
        }
        className="fill-card"
        stroke="currentColor"
      />
      <text
        x={offset + (mode === "domestic" ? 0 : 5)}
        y="24"
        textAnchor="middle"
        className="fill-foreground stroke-none text-[12px]"
      >
        {mode === "domestic" ? "PG 정산 잔액" : "연결 계정"}
      </text>
      {settling && (
        <g data-balance-motion={mode}>
          <g transform={`translate(${offset + 6} 3)`}>
            <circle r="10" fill="currentColor" className="stroke-background" />
            <text
              y="4"
              textAnchor="middle"
              className="fill-background stroke-none text-[13px] font-bold"
            >
              {currency}
            </text>
          </g>
          {play && (
            <animateTransform
              attributeName="transform"
              type="translate"
              from={mode === "platform" ? "-78 0" : "0 -24"}
              to="0 0"
              begin="0.14s"
              dur="0.66s"
              fill="freeze"
            />
          )}
        </g>
      )}
    </g>
  );
}

function ActorShape({
  id,
  mode,
  stage,
  play,
  currency,
  recorded,
}: {
  id: SupportActor;
  mode: SupportMode;
  stage?: string;
  play: boolean;
  currency: string;
  recorded: boolean;
}) {
  const recording = stage === "후원 반영";
  const paid = stage === "계좌 지급";
  const failed = stage === "실패 분기";

  switch (id) {
    case "supporter":
      return (
        <>
          <circle cx="-17" cy="-27" r="15" className="fill-card" />
          <path
            d="M -43 28 V 14 C -43 -16 9 -16 9 14 V 28 Z"
            className="fill-card"
          />
          <rect
            x="4"
            y="-26"
            width="37"
            height="60"
            rx="7"
            className="fill-background"
          />
          <path d="M 13 25 H 32" fill="none" />
          <Heart x={12} y={-13} size={21} />
        </>
      );
    case "platform":
      return (
        <>
          <rect
            x="-66"
            y="-41"
            width="132"
            height="77"
            rx="8"
            className="fill-card"
          />
          <path
            d="M -66 -20 H 66 M -48 -30 H -44 M -36 -30 H -32 M -24 -30 H -20"
            fill="none"
          />
          <path
            d="M -54 -8 H -31 V 22 H -54 Z M -20 -6 H 39 M -20 6 H 24 M -20 18 H 13"
            fill="none"
          />
          {(recording || stage === "입금 확인" || stage === "결제 확인") && (
            <Reveal
              key={stage}
              play={play}
              at={recording ? 1.55 : stage === "입금 확인" ? 2.62 : 1.73}
            >
              <circle cx="49" cy="12" r="16" className="fill-card" />
              {recording ? (
                <BellRing x={39} y={2} size={20} />
              ) : (
                <Check x={39} y={2} size={20} />
              )}
            </Reveal>
          )}
        </>
      );
    case "provider":
      return (
        <>
          <path
            d="M -55 -43 H 55 L 72 -26 V 27 L 55 41 H -55 L -72 27 V -26 Z"
            className="fill-card"
          />
          <path d="M -68 -5 H 68 M -57 -28 H 54 M -54 -18 H 36" fill="none" />
          <circle cx="55" cy="-18" r="3" fill="currentColor" />
          {stage === "서버 승인" ? (
            <Reveal play={play} at={1.03}>
              <path
                d="M -58 3 H 58 V 30 H -58 Q -49 17 -58 3 Z"
                className="fill-background"
              />
              <Clock3 x={-47} y={9} size={15} />
              <text
                y="23"
                x="10"
                textAnchor="middle"
                className="fill-foreground stroke-none text-[13px] font-semibold"
              >
                가상계좌 발급
              </text>
            </Reveal>
          ) : (
            <BalanceSlots
              mode={mode}
              stage={stage}
              play={play}
              currency={currency}
            />
          )}
        </>
      );
    case "network":
      return (
        <>
          <path
            d="M -62 -19 L 0 -49 L 62 -19 Z M -58 31 H 58 V 42 H -58 Z"
            className="fill-card"
          />
          <path
            d="M -38 -12 V 23 M -13 -12 V 23 M 13 -12 V 23 M 38 -12 V 23"
            fill="none"
            strokeWidth="6"
          />
          <circle cy="-30" r="4" fill="currentColor" stroke="none" />
          {(stage === "입금 확인" || stage === "결제 확인") && (
            <Reveal
              key={stage}
              play={play}
              at={stage === "입금 확인" ? 0.94 : 0}
            >
              <circle cx="49" cy="18" r="13" className="fill-card" />
              <Check x={41} y={10} size={16} />
            </Reveal>
          )}
        </>
      );
    case "ledger":
      return (
        <>
          <path
            d="M -55 -27 H 55 V 29 C 55 49 -55 49 -55 29 Z"
            className="fill-card"
          />
          <ellipse cy="-27" rx="55" ry="15" className="fill-card" />
          <path
            d="M -55 -8 C -55 12 55 12 55 -8 M -55 10 C -55 30 55 30 55 10"
            fill="none"
          />
          {recorded && (
            <Reveal play={play && recording} at={0.95}>
              <rect
                x="16"
                y="12"
                width="46"
                height="24"
                rx="4"
                className="fill-card"
              />
              <Check x={21} y={15} size={17} />
              <path d="M 42 20 H 54 M 42 28 H 52" fill="none" />
            </Reveal>
          )}
        </>
      );
    case "creatorBank":
      return (
        <>
          <path
            d="M -62 -21 H 58 Q 64 -21 64 -15 V 27 Q 64 36 55 36 H -53 Q -64 36 -64 25 V -19 Q -64 -28 -56 -31 L 44 -45 Q 53 -46 54 -37 L 56 -22"
            className="fill-card"
          />
          <path
            d="M 34 -6 H 65 V 17 H 34 Q 22 17 22 5 Q 22 -6 34 -6 Z"
            className="fill-background"
          />
          <circle cx="35" cy="5" r="3" fill="currentColor" stroke="none" />
          <path d="M -50 24 H 3" fill="none" strokeDasharray="3 3" />
          {(paid || failed) && (
            <Reveal key={stage} play={play} at={0.95}>
              <g className={failed ? tones.failure : tones.money}>
                <circle cx="-25" cy="5" r="17" className="fill-card" />
                {failed ? (
                  <CircleX x={-36} y={-6} size={22} />
                ) : (
                  <Check x={-36} y={-6} size={22} />
                )}
              </g>
            </Reveal>
          )}
        </>
      );
  }
}

function status(id: SupportActor, step: SupportStep, mode: SupportMode) {
  const { stage, state } = step;
  if (id === "provider" && stage === "잔액 반영") {
    return mode === "direct" ? "연결 계정에 수납" : "연결 계정으로 이전";
  }
  if (id === "provider") return stage === "지급 요청" ? state[2] : state[0];
  if (id === "creatorBank") return state[2];
  if (id === "ledger") return state[1];
  if (id === "supporter" && stage === "입금 확인") return "가상계좌로 이체";
  if (id === "platform" && stage === "요청 생성") return "후원 요청 저장";
  if (id === "platform" && stage === "후원 반영") return "방송 알림 발행";
  if (id === "platform" && (stage === "입금 확인" || stage === "결제 확인"))
    return "결제 상태 검증";
  if (id === "platform" && stage === "실패 분기") return "지급 결과 확인";
  if (id === "network")
    return step.transitions.some(
      ({ to }) => to === "network" && stage === "입금 확인",
    )
      ? "가상계좌 입금"
      : "승인 · 입금";
  return undefined;
}

export default function CreatorSupportScene({
  actors,
  mode,
  step,
  playing,
}: {
  actors: WorkflowActor[];
  mode: SupportMode;
  step?: SupportStep;
  playing: boolean;
}) {
  const query = "(max-width: 700px)";
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  const reducedMotion = useReducedMotion();
  const play = playing && !reducedMotion;
  const arrow = useId();
  const layout = compact ? narrow : wide;
  const currency = mode === "domestic" ? "₩" : "$";

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return (
    <>
      <svg
        key={`${mode}-${step?.stage}-${compact}-${play}`}
        viewBox={`0 0 ${layout.size.join(" ")}`}
        role="img"
        className="block w-full"
        aria-label={step?.title ?? "후원 결제와 정산 전체 구성도"}
      >
        <defs>
          <marker
            id={arrow}
            viewBox="0 0 10 10"
            markerWidth="9"
            markerHeight="9"
            markerUnits="userSpaceOnUse"
            refX="9"
            refY="5"
            orient="auto"
          >
            <path
              d="M 1 1 L 8 5 L 1 9"
              fill="none"
              stroke="context-stroke"
              strokeWidth="1.7"
            />
          </marker>
        </defs>
        {!step &&
          layout.routes.map(([from, to, ...points]) => (
            <path
              key={from + to}
              d={curve(points)}
              fill="none"
              className="stroke-muted-foreground/35"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              markerEnd={`url(#${arrow})`}
            />
          ))}
        {step?.transitions.map((transition, index) => {
          const route = layout.routes.find(
            ([from, to]) =>
              (from === transition.from && to === transition.to) ||
              (to === transition.from && from === transition.to),
          );
          if (!route) return null;
          const [from, , ...points] = route;
          const d = curve(from === transition.from ? points : points.reverse());
          const Symbol = symbols[transition.token];
          const money = transition.token === "money";
          const failed = transition.token === "blocked";
          const begin =
            step.stage === "잔액 반영" || step.stage === "지급 요청"
              ? 0.95
              : 0.11 + index * 0.87;
          return (
            <g
              key={`${step.stage}-${transition.label}`}
              className={tone(transition)}
              data-support-route={transition.token}
            >
              {money && (
                <path
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="13"
                />
              )}
              <path
                d={d}
                fill="none"
                stroke="currentColor"
                strokeWidth={money ? 2.5 : 1.8}
                strokeDasharray={
                  failed || transition.kind === "event" ? "5 5" : undefined
                }
                markerEnd={`url(#${arrow})`}
              />
              {play && (
                <g opacity="0">
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.12;0.88;1"
                    dur="0.84s"
                    begin={`${begin}s`}
                    fill="freeze"
                  />
                  <animateMotion
                    path={d}
                    begin={`${begin}s`}
                    dur="0.84s"
                    fill="freeze"
                  />
                  {money ? (
                    <>
                      <circle
                        r="13"
                        fill="currentColor"
                        className="stroke-background"
                        strokeWidth="2"
                      />
                      <text
                        y="5"
                        textAnchor="middle"
                        className="fill-background text-[16px] font-bold"
                      >
                        {currency}
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x="-15"
                        y="-13"
                        width="30"
                        height="26"
                        rx="7"
                        className="fill-card"
                        stroke="currentColor"
                      />
                      <Symbol x={-9} y={-9} size={18} />
                    </>
                  )}
                </g>
              )}
            </g>
          );
        })}
        {actors.map(({ id, label, detail }) => {
          const actor = id as SupportActor;
          const active = !!step?.activeActorIds.includes(id);
          const recorded =
            step?.state[1] === "후원 반영" || step?.stage === "후원 반영";
          return (
            <g
              key={id}
              data-support-actor={id}
              data-active={active}
              transform={`translate(${layout.actors[actor].join(" ")})`}
            >
              <g
                stroke="currentColor"
                strokeWidth={active ? 2 : 1.5}
                strokeLinejoin="round"
                strokeLinecap="round"
                className={
                  active
                    ? actor === "creatorBank" && step?.stage === "실패 분기"
                      ? tones.failure
                      : "text-primary"
                    : "text-muted-foreground"
                }
              >
                <ActorShape
                  id={actor}
                  mode={mode}
                  stage={step?.stage}
                  recorded={recorded}
                  play={play}
                  currency={currency}
                />
              </g>
              <text
                y="67"
                textAnchor="middle"
                className="fill-foreground text-[19px] font-bold"
              >
                {label}
              </text>
              <text
                y="88"
                textAnchor="middle"
                className={
                  active
                    ? "fill-foreground text-[15px] font-semibold"
                    : "fill-muted-foreground text-[15px]"
                }
              >
                {step && (active || (id === "ledger" && recorded))
                  ? (status(actor, step, mode) ?? detail)
                  : detail}
              </text>
            </g>
          );
        })}
      </svg>
      <Legend actors={actors} step={step} />
    </>
  );
}
