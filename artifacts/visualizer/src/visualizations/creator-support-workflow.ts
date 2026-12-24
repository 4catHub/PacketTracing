import type {
  WorkflowActor,
  WorkflowTransition,
  WorkflowVisualizationSpec,
  WorkflowVisualizationStep,
  WorkflowWaterfallSpan,
} from "./workflow-visualization";

export type SupportMode = "domestic" | "direct" | "platform";
export type SupportActor =
  | "supporter"
  | "platform"
  | "provider"
  | "network"
  | "ledger"
  | "creatorBank";
export type SupportToken =
  | "form"
  | "session"
  | "card"
  | "receipt"
  | "webhook"
  | "row"
  | "payout"
  | "money"
  | "blocked"
  | "error";

export type SupportTransition = WorkflowTransition & {
  from: SupportActor;
  to: SupportActor;
  token: SupportToken;
};

export type SupportStep = Omit<WorkflowVisualizationStep, "transitions"> & {
  transitions: SupportTransition[];
  stage: string;
  state: [payment: string, support: string, payout: string];
};

type SupportSpec = Omit<WorkflowVisualizationSpec, "steps"> & {
  steps: SupportStep[];
};

const actors: (WorkflowActor & { id: SupportActor })[] = [
  {
    id: "supporter",
    label: "후원자",
    detail: "결제수단 선택",
    accent: "blue",
    x: 10,
    y: 32,
  },
  {
    id: "platform",
    label: "후원 플랫폼",
    detail: "후원 화면 · 서버",
    accent: "violet",
    x: 35,
    y: 32,
  },
  {
    id: "provider",
    label: "결제 서비스",
    detail: "결제 · 잔액 · 지급",
    accent: "cyan",
    x: 65,
    y: 32,
  },
  {
    id: "network",
    label: "카드사 · 은행",
    detail: "승인 · 입금",
    accent: "blue",
    x: 90,
    y: 32,
  },
  {
    id: "ledger",
    label: "후원 원장",
    detail: "거래 · 정산 기록",
    accent: "amber",
    x: 35,
    y: 80,
  },
  {
    id: "creatorBank",
    label: "크리에이터 계좌",
    detail: "은행 입금",
    accent: "emerald",
    x: 65,
    y: 80,
  },
];

const trace = (
  actorId: SupportActor,
  label: string,
  start: number,
  end: number,
  kind: WorkflowWaterfallSpan["kind"] = "work",
  tone: WorkflowWaterfallSpan["tone"] = "primary",
): WorkflowWaterfallSpan => ({ actorId, label, start, end, kind, tone });

function step(
  stage: string,
  title: string,
  summary: string,
  state: SupportStep["state"],
  transitions: SupportTransition[],
  spans: WorkflowWaterfallSpan[],
): SupportStep {
  return {
    stage,
    title,
    summary,
    state,
    transitions,
    spans,
    activeActorIds: Array.from(
      new Set([
        ...transitions.flatMap(({ from, to }) => [from, to]),
        ...spans.flatMap(({ actorId }) => (actorId ? [actorId] : [])),
      ]),
    ),
  };
}

const prepare = step(
  "요청 생성",
  "후원 대상과 금액 고정",
  "플랫폼 서버가 크리에이터·금액·통화를 저장합니다. 이후 승인과 알림은 이 후원 요청에 연결합니다.",
  ["결제 전", "요청 생성", "지급 전"],
  [{ from: "supporter", to: "platform", label: "후원 요청", token: "form" }],
  [
    trace("supporter", "크리에이터와 금액 선택", 0, 0.4),
    trace("platform", "후원 요청 식별자 저장", 0.4, 1),
  ],
);

const record = step(
  "후원 반영",
  "원장 저장 후 방송 알림",
  "서버가 확인한 거래 ID와 금액을 후원 원장에 기록하고 같은 트랜잭션에 알림 발행 기록을 저장합니다. 웹훅이 재전송되어도 한 건으로 반영합니다.",
  ["결제 확정", "알림 발행", "지급 전"],
  [
    {
      from: "platform",
      to: "ledger",
      label: "후원 확정 기록",
      token: "row",
      kind: "state",
    },
  ],
  [
    trace("platform", "확정 상태와 금액 검증", 0, 0.3),
    trace("ledger", "후원·알림 기록 저장", 0.3, 0.8),
    trace("platform", "방송 알림 전달", 0.8, 1, "network"),
  ],
);

const payout = step(
  "계좌 지급",
  "크리에이터 은행 계좌에 지급",
  "지급 서비스가 크리에이터의 은행 계좌로 송금합니다. 플랫폼은 최종 결과를 조회하거나 지급 이벤트로 받아 정산 원장과 대조합니다.",
  ["결제 확정", "후원 반영", "지급 완료"],
  [
    {
      from: "provider",
      to: "creatorBank",
      label: "은행 계좌 입금",
      token: "money",
    },
  ],
  [
    trace("provider", "지급 지시와 처리", 0, 0.45, "network"),
    trace("creatorBank", "크리에이터 계좌 입금", 0.45, 0.8, "work", "success"),
    trace("platform", "최종 결과 대사", 0.8, 1),
  ],
);

const payoutFailure = step(
  "실패 분기",
  "지급 실패 시 지급 건만 복구",
  "계좌 오류 등으로 지급에 실패한 경우입니다. 후원은 확정 상태를 유지합니다. 먼저 기존 지급 결과를 확인하고, 계좌를 확인한 뒤 필요한 지급 건만 다시 처리합니다.",
  ["결제 확정", "후원 반영", "계좌 오류 · 지급 실패"],
  [
    {
      from: "provider",
      to: "creatorBank",
      label: "계좌 지급 차단",
      token: "blocked",
    },
    {
      from: "provider",
      to: "platform",
      label: "지급 실패 통지",
      token: "error",
      kind: "event",
    },
  ],
  [
    trace("creatorBank", "계좌 지급 거절", 0, 0.3, "network", "danger"),
    trace("provider", "실패 결과 통지", 0.3, 0.64, "network", "danger"),
    trace("platform", "실패 확인·재처리 대기", 0.64, 1, "wait", "warning"),
  ],
);

const domesticSteps = [
  prepare,
  step(
    "결제창 연결",
    "PG 위젯에서 가상계좌 선택",
    "후원자는 계약된 카드, 간편결제, 계좌이체, 가상계좌 중 하나를 고릅니다. 이 예시는 후원자가 나중에 입금하는 가상계좌 경로입니다.",
    ["결제수단 선택", "확정 대기", "지급 전"],
    [
      {
        from: "supporter",
        to: "provider",
        label: "PG 위젯 열기",
        token: "session",
      },
    ],
    [
      trace("supporter", "가상계좌 방식 선택", 0, 0.4),
      trace("provider", "브라우저에 거래 키 전달", 0.4, 1, "network"),
    ],
  ),
  step(
    "서버 승인",
    "승인 API로 가상계좌 발급",
    "플랫폼이 브라우저에서 받은 주문번호와 금액을 저장값과 대조하고 거래 키로 승인합니다. 가상계좌는 발급 후 입금 대기, 카드 결제는 승인 성공 시 결제 확정입니다.",
    ["가상계좌 입금 대기", "확정 대기", "지급 전"],
    [
      {
        from: "platform",
        to: "provider",
        label: "승인 API 호출",
        token: "form",
      },
    ],
    [
      trace("platform", "주문과 금액 대조", 0, 0.3),
      trace("provider", "승인 및 가상계좌 발급", 0.3, 0.65, "network"),
      trace("provider", "입금 대기", 0.65, 1, "wait", "warning"),
    ],
  ),
  step(
    "입금 확인",
    "입금 웹훅으로 결제 확정",
    "후원자가 발급된 계좌에 입금하면 은행이 PG에 결과를 전달합니다. 플랫폼은 PG의 입금 웹훅을 검증하고 거래 상태가 DONE인지 확인합니다.",
    ["입금 완료", "기록 준비", "지급 전"],
    [
      {
        from: "supporter",
        to: "network",
        label: "가상계좌 입금",
        token: "money",
      },
      {
        from: "network",
        to: "provider",
        label: "은행 입금 확인서",
        token: "receipt",
        kind: "event",
      },
      {
        from: "provider",
        to: "platform",
        label: "입금 웹훅",
        token: "webhook",
        kind: "event",
      },
    ],
    [
      trace("supporter", "가상계좌로 이체", 0, 0.18, "network"),
      trace("network", "입금 확인", 0.18, 0.3),
      trace("provider", "입금 웹훅 전송", 0.3, 0.65, "network"),
      trace("platform", "입금 완료 상태 확인", 0.65, 1),
    ],
  ),
  record,
  step(
    "지급 요청",
    "지급 가능 잔액을 확인하고 요청",
    "PG 계약 주기가 지나면 대금이 플랫폼의 지급 가능 정산 잔액에 반영됩니다. 플랫폼이 수수료와 환불액을 대사하고 등록된 크리에이터에 대한 지급을 별도 요청합니다.",
    ["결제 확정", "후원 반영", "PG 지급 요청"],
    [
      {
        from: "platform",
        to: "provider",
        label: "KRW 지급 요청",
        token: "payout",
      },
    ],
    [
      trace("provider", "계약 주기까지 대기", 0, 0.42, "wait"),
      trace("platform", "잔액 확인·수익자별 계산", 0.42, 0.75),
      trace("provider", "지급 요청 접수", 0.75, 1, "network"),
    ],
  ),
  payout,
  payoutFailure,
];

function stripeSteps(direct: boolean): SupportStep[] {
  return [
    prepare,
    step(
      "결제창 연결",
      direct
        ? "크리에이터 계정에서 Checkout 생성"
        : "플랫폼 계정에서 Checkout 생성",
      direct
        ? "플랫폼 서버가 크리에이터의 연결 계정에서 Checkout Session을 만듭니다. 같은 결제창을 열어도 결제는 연결 계정에 생성됩니다."
        : "플랫폼 서버가 자기 계정에서 Checkout Session을 만들고 이전할 크리에이터 계정을 지정합니다. 결제는 플랫폼 계정에 생성됩니다.",
      ["Checkout 생성", "확정 대기", "지급 전"],
      [
        {
          from: "platform",
          to: "provider",
          label: direct ? "연결 계정 Session" : "플랫폼 Session",
          token: "session",
        },
      ],
      [
        trace("platform", "결제 계정 지정", 0, 0.35),
        trace("provider", "Checkout Session 생성", 0.35, 1, "network"),
      ],
    ),
    step(
      "결제 처리",
      "Stripe 결제창에서 카드 결제",
      "후원자는 Checkout에서 지원 결제수단을 선택합니다. 이 예시에서는 Stripe가 카드 네트워크로 승인을 요청합니다.",
      ["승인 처리", "확정 대기", "지급 전"],
      [
        {
          from: "supporter",
          to: "provider",
          label: "Checkout 결제",
          token: "card",
        },
        {
          from: "provider",
          to: "network",
          label: "카드 승인 요청",
          token: "card",
        },
      ],
      [
        trace("supporter", "카드 결제 제출", 0, 0.3),
        trace("provider", "승인 요청 전달", 0.3, 0.6, "network"),
        trace("network", "카드 승인 판단", 0.6, 1),
      ],
    ),
    step(
      "결제 확인",
      "웹훅과 결제 상태를 대조",
      "카드는 승인 결과와 Checkout 결제 상태를 확인합니다. ACH처럼 지연되는 수단은 Checkout이 끝나도 결제 완료 이벤트까지 기다립니다.",
      ["결제 확정", "기록 준비", "지급 전"],
      [
        {
          from: "network",
          to: "provider",
          label: "카드 승인 결과",
          token: "receipt",
          kind: "response",
        },
        {
          from: "provider",
          to: "platform",
          label: "결제 웹훅",
          token: "webhook",
          kind: "event",
        },
      ],
      [
        trace("network", "승인 결과 반환", 0, 0.25, "network"),
        trace("provider", "결제 이벤트 전달", 0.25, 0.62, "network"),
        trace("platform", "결제 계정과 상태 확인", 0.62, 1),
      ],
    ),
    record,
    step(
      "잔액 반영",
      direct
        ? "크리에이터 잔액에서 지급 가능액 확인"
        : "플랫폼 수납 후 크리에이터 잔액으로 이전",
      direct
        ? "결제가 크리에이터의 Stripe 잔액에 반영됩니다. 결제의 지급 가능 시점과 출금 주기는 연결 계정의 조건을 따릅니다."
        : "Destination 방식은 플랫폼에 결제를 생성하고 지정 금액을 연결 계정의 Stripe 잔액으로 자동 이전합니다. 계좌 지급은 별도 일정에 따릅니다.",
      ["결제 확정", "후원 반영", "연결 계정 잔액"],
      [
        {
          from: "provider",
          to: "platform",
          label: "수납·잔액 대사",
          token: "receipt",
          kind: "event",
        },
      ],
      [
        trace(
          "provider",
          direct ? "연결 계정에 수납" : "플랫폼 계정에 수납",
          0,
          0.3,
        ),
        trace(
          "provider",
          direct ? "지급 가능 시점 대기" : "연결 계정으로 자동 이전",
          0.3,
          0.7,
          direct ? "wait" : "work",
        ),
        trace("platform", "계정·거래 기록 대사", 0.7, 1),
      ],
    ),
    payout,
    payoutFailure,
  ];
}

export const supportSpecs: Record<SupportMode, SupportSpec> = {
  domestic: spec(
    "국내 PG 지급대행 · 토스페이먼츠",
    "플랫폼이 후원 화면과 정산 원장을 운영합니다. PG가 결제를 처리하고, 플랫폼의 별도 지급 요청을 받아 크리에이터에게 송금합니다.",
    domesticSteps,
    "토스페이먼츠",
  ),
  direct: spec(
    "해외 직접 수납 · Stripe Connect Direct",
    "크리에이터의 연결 계정으로 수납합니다. 플랫폼은 후원을 기록하고, 은행으로의 지급은 연결 계정의 일정에 따라 이뤄집니다.",
    stripeSteps(true),
    "Stripe",
  ),
  platform: spec(
    "해외 플랫폼 수납 · Stripe Connect Destination",
    "플랫폼 계정에서 결제를 만들고 지정 금액을 크리에이터의 연결 계정 잔액으로 이전합니다. 이후 Stripe가 은행 계좌에 지급합니다.",
    stripeSteps(false),
    "Stripe",
  ),
};

function spec(
  title: string,
  overviewSummary: string,
  steps: SupportStep[],
  provider: string,
): SupportSpec {
  return {
    title,
    overviewSummary,
    steps,
    actors: actors.map((actor) =>
      actor.id === "provider" ? { ...actor, label: provider } : actor,
    ),
    motionTone: "friendly",
    autoplayMs: 5200,
    overviewMs: 3200,
    waterfallLabel: "현재 단계의 실행 순서",
  };
}
