import { useEffect, useRef, useState } from "react";
import CreatorSupportScene from "./CreatorSupportScene";
import WorkflowFocusedViz, {
  type WorkflowTopologyCanvasProps,
} from "./WorkflowFocusedViz";
import { supportSpecs, type SupportMode } from "./creator-support-workflow";

function SupportCanvas({
  spec,
  stepIndex,
  playing,
  selectFrame,
}: WorkflowTopologyCanvasProps) {
  const stageStrip = useRef<HTMLDivElement>(null);
  const mode =
    spec === supportSpecs.domestic
      ? "domestic"
      : spec === supportSpecs.direct
        ? "direct"
        : "platform";
  const steps = supportSpecs[mode].steps;
  const step = stepIndex === null ? undefined : steps[stepIndex];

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
      <div
        ref={stageStrip}
        className="relative flex gap-1.5 overflow-x-auto border-b border-border bg-card px-3 py-2"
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
      <CreatorSupportScene
        actors={spec.actors}
        mode={mode}
        step={step}
        playing={playing}
      />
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
