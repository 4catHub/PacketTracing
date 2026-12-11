// All durations are integer microseconds for the illustrative, sequential request model.
const edgeLeg = 10_000;
const cacheLookup = 100;
const oceanLeg = 65_000;
const postFirstByte = { label: "엣지 → 브라우저 첫 바이트", us: edgeLeg };

export const retrievalPhaseCosts = {
  request: [{ label: "브라우저 → 엣지 GET 편도", us: edgeLeg }],
  cache: [{ label: "엣지 캐시 키·신선도 확인", us: cacheLookup }],
  origin: [
    { label: "엣지 → 한국 원본 편도", us: oceanLeg },
    { label: "로드 밸런서 → API 전달", us: 500 },
  ],
  database: [{ label: "API의 SQL 전송 → 조회 결과 수신", us: 2_000 }],
  response: [
    { label: "API JSON 직렬화", us: 400 },
    { label: "한국 원본 → 엣지 편도", us: oceanLeg },
  ],
  delivery: [postFirstByte, { label: "나머지 JSON 수신·파싱·본문 표시", us: 4_000 }],
  image: [
    { label: "엣지 왕복·이미지 캐시 조회", us: edgeLeg * 2 + cacheLookup },
    { label: "이미지 바이트 수신", us: 8_000 },
    { label: "이미지 디코딩·표시", us: 3_000 },
  ],
} as const;

export type RetrievalPhase = keyof typeof retrievalPhaseCosts;
export type CacheMode = "hit" | "miss";

export const retrievalPhaseOrder = {
  miss: ["request", "cache", "origin", "database", "response", "delivery", "image"],
  hit: ["request", "cache", "delivery", "image"],
} as const satisfies Record<CacheMode, readonly RetrievalPhase[]>;

export function phaseTime(phase: RetrievalPhase) {
  return retrievalPhaseCosts[phase].reduce((total, cost) => total + cost.us, 0);
}

export function retrievalMilestones(mode: CacheMode) {
  const sequence: readonly RetrievalPhase[] = retrievalPhaseOrder[mode];
  const beforeDelivery = sequence.slice(0, sequence.indexOf("delivery"))
    .reduce((total, phase) => total + phaseTime(phase), 0);
  const textVisible = beforeDelivery + phaseTime("delivery");
  return {
    firstByte: beforeDelivery + postFirstByte.us,
    textVisible,
    imageVisible: textVisible + phaseTime("image"),
  };
}

const msFormatter = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 });

export function formatLatency(us: number, round = false) {
  if (us < 1_000) return `${us} µs`;
  const ms = us / 1_000;
  return `${msFormatter.format(round ? Math.round(ms) : ms)} ms`;
}
