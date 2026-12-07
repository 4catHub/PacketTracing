import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Braces, Cpu, Database, FileCode, GitMerge, Layers, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

type Id = "python" | "java" | "rust" | "domain" | "boundary" | "engine" | "data";
type Entry = { label: string; subtitle: string; icon: LucideIcon; tone: string; role: string[]; links: string[]; interface: string[]; checks: string[] };
const entries: Record<Id, Entry> = {
  python: { label: "Python", subtitle: "CPython · 동적 타입", icon: Braces, tone: "blue", role: ["바이트코드 실행·동적 객체", "참조 카운팅과 순환 참조 GC"], links: ["도메인·AI 연구 코드 유지", "CPU 병목만 네이티브 모듈로 분리"], interface: ["PyO3 · Python 확장 모듈", "asyncio · 네이티브 라이브러리"], checks: ["GIL 빌드와 free-threaded 빌드 구분", "이미 네이티브 코드인 연산 확인"] },
  java: { label: "Java", subtitle: "HotSpot JVM · 정적 타입", icon: Layers, tone: "green", role: ["바이트코드·JIT 최적화", "GC로 객체 수명 관리"], links: ["Spring 업무 규칙·DB 트랜잭션 유지", "독립 연산 서비스 호출 가능"], interface: ["JNI · FFM · HTTP/gRPC", "가상 스레드 · JIT/AOT"], checks: ["워밍업 전후 구분", "GC 튜닝·네이티브 이미지 비교"] },
  rust: { label: "Rust", subtitle: "네이티브 코드 · 정적 타입", icon: ShieldCheck, tone: "orange", role: ["컴파일 시 소유권·빌림 검사", "Drop으로 소유 자원 정리"], links: ["핵심 처리 엔진 구현", "기존 서비스와 명시적 계약 유지"], interface: ["Cargo · Tokio · Serde", "소유권 이동·참조 전달"], checks: ["clone·Arc·락·할당 비용", "unsafe 경계와 컴파일·운영 비용"] },
  domain: { label: "기존 도메인 유지", subtitle: "업무 규칙 · 연구 · CRUD", icon: FileCode, tone: "green", role: ["주문·결제·회원·권한·정산", "Python AI 연구 및 모델 연동"], links: ["원본 DB와 트랜잭션 유지", "병목 엔진에 계산 요청"], interface: ["기존 API·트랜잭션 계약", "이벤트·파일 참조"], checks: ["DB·외부 I/O 병목 먼저 제거", "업무 규칙 변경 비용과 팀 역량"] },
  boundary: { label: "전환 경계", subtitle: "FFI / RPC / Queue", icon: GitMerge, tone: "neutral", role: ["기존 언어와 Rust의 책임 분리", "요청·결과 계약 정의"], links: ["Python/Java → 처리 엔진", "계산 결과 → 기존 도메인"], interface: ["PyO3·JNI/FFM: 동일 프로세스", "HTTP/gRPC: 별도 서비스", "Queue: 비동기 워커"], checks: ["복사·직렬화·왕복 비용", "멱등성·타임아웃·롤백"] },
  engine: { label: "Rust 처리 엔진", subtitle: "전환 후보 · 측정 후 선택", icon: Cpu, tone: "orange", role: ["파싱·압축·색인·파일 검사", "프록시·스트리밍·대량 워커"], links: ["경계에서 묶음 입력 수신", "처리 결과를 도메인에 반환하거나 저장"], interface: ["바이트 버퍼·레코드·이벤트", "독립 배포 또는 네이티브 모듈"], checks: ["CPU/요청·RSS·처리량·p99", "동작 일치·장애 격리·비용"] },
  data: { label: "기존 DB / 외부 시스템", subtitle: "공통 저장소 · I/O 대기", icon: Database, tone: "neutral", role: ["원본 상태와 영속 데이터 관리", "외부 API 응답"], links: ["도메인이 업무 상태 읽기·쓰기", "엔진은 필요한 결과만 계약으로 전달"], interface: ["SQL · HTTP · 객체 저장소", "기존 데이터 스키마"], checks: ["쿼리·인덱스·락·네트워크 지연", "Rust로 바꿔도 외부 대기는 유지"] },
};

const tones: Record<string, string> = {
  blue: "text-sky-700 dark:text-sky-400 bg-sky-500/10",
  green: "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10",
  orange: "text-orange-700 dark:text-orange-400 bg-orange-500/10",
  neutral: "text-muted-foreground bg-muted",
};
const ids: Id[] = ["python", "java", "rust", "domain", "boundary", "engine", "data"];

function RuntimeDiagram({ id }: { id: "python" | "java" | "rust" }) {
  const stages = id === "python" ? ["Python 코드", "CPython VM", "CPU · 객체"] : id === "java" ? ["Bytecode", "JVM / JIT", "CPU · Heap"] : ["Rust 코드", "AOT 컴파일", "CPU · Native"];
  const memory = id === "python" ? ["참조 수", "순환 GC"] : id === "java" ? ["Heap", "GC"] : ["Owner → Borrow", "Drop"];
  return (
    <span className="mt-3 block space-y-2 text-xs font-medium">
      {stages.map((stage, index) => (
        <span key={stage} className="flex flex-col items-center gap-1">
          {index > 0 && <ArrowDown size={12} className="text-muted-foreground" />}
          <span className={`w-full rounded border border-border px-1 py-1.5 text-center ${index === 1 ? tones[entries[id].tone] : "bg-card"}`}>{stage}</span>
        </span>
      ))}
      <span className="flex flex-wrap items-center justify-center gap-1 rounded-md border border-dashed border-border bg-card px-1 py-2">
        <span className="grid size-5 grid-cols-2 gap-px rounded border border-current p-0.5 text-muted-foreground">{[0,1,2,3].map(n => <i key={n} className="rounded-[1px] bg-current opacity-40" />)}</span>
        <span>{memory[0]}</span><ArrowRight size={11} /><span>{memory[1]}</span>
      </span>
    </span>
  );
}

export default function RustMigrationViz() {
  const [active, setActive] = useState<Id>("rust");
  const selected = entries[active];
  const inspector = "rust-migration-inspector";
  const node = (id: Id, mode: "map" | "explorer" = "map", children?: ReactNode) => {
    const item = entries[id];
    const Icon = item.icon;
    return (
      <button key={id} type="button" aria-pressed={active === id} aria-controls={inspector} onClick={() => setActive(id)}
        className={`min-w-0 w-full rounded-lg border bg-background p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-3 ${active === id ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/60"}`}>
        <span className="flex flex-wrap items-center gap-1.5">
          <span className={`grid size-7 shrink-0 place-items-center rounded-md ${tones[item.tone]}`}><Icon size={16} aria-hidden="true" /></span>
          <span className="min-w-0 break-words text-xs font-bold sm:text-sm">{item.label}</span>
        </span>
        <span className="mt-1 block break-words text-[10px] leading-relaxed text-muted-foreground sm:text-xs">{item.subtitle}</span>
        {mode === "map" && children}
      </button>
    );
  };
  const edge = (from: Id[], to: Id[], label: string, direction: "down" | "right" = "down") => {
    const highlighted = [...from, ...to].includes(active);
    const Arrow = direction === "down" ? ArrowDown : ArrowRight;
    return (
      <div aria-label={from.map(id => entries[id].label).join(" / ") + " → " + to.map(id => entries[id].label).join(" / ") + ": " + label}
        className={`flex min-w-0 items-center justify-center gap-1 px-1 py-1 text-center text-[10px] font-medium sm:text-xs ${direction === "down" ? "flex-col" : "flex-col sm:flex-row"} ${highlighted ? "text-primary font-semibold" : "text-muted-foreground"}`}>
        <Arrow size={15} strokeWidth={highlighted ? 2.6 : 1.5} aria-hidden="true" className={direction === "right" ? "rotate-90 sm:rotate-0" : undefined} /><span>{label}</span>
      </div>
    );
  };
  return (
    <div className="space-y-5 text-foreground">
      <figure className="space-y-3 rounded-xl border border-border bg-card p-3 sm:p-5" aria-labelledby="rust-map-title">
        <figcaption>
          <p className="text-[11px] font-semibold tracking-widest text-muted-foreground">ARCHITECTURE MAP</p>
          <h2 id="rust-map-title" className="mt-1 text-base font-bold">실행 모델과 부분 전환 구조</h2>
          <p className="mt-1 text-xs text-muted-foreground">교육용 구조 · 실행·메모리 관리 비교 및 기존 서비스와 Rust의 책임 분리</p>
        </figcaption>
        <div className="rounded-lg border border-border bg-background p-2 sm:p-3">
          <h3 className="mb-2 text-xs font-semibold">언어별 실행과 메모리 관리</h3>
          <div className="grid grid-cols-1 items-stretch gap-2 sm:grid-cols-3 sm:gap-3">
            {node("python", "map", <RuntimeDiagram id="python" />)}
            {node("java", "map", <RuntimeDiagram id="java" />)}
            {node("rust", "map", <RuntimeDiagram id="rust" />)}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-2">
            {edge(["python", "java"], ["domain"], "Python·Java → 기존 서비스 구현")}
            {edge(["rust"], ["engine"], "Rust → 네이티브 엔진 구현")}
          </div>
          <div className="grid items-start gap-1.5 rounded-lg border border-border bg-card p-2 sm:grid-cols-[minmax(0,1fr)_minmax(40px,0.32fr)_minmax(0,0.85fr)_minmax(40px,0.32fr)_minmax(0,1fr)] sm:gap-2 sm:p-3">
            <div className="min-w-0">
              <p className="mb-2 flex items-center gap-1 text-xs font-semibold"><Workflow size={13} /> 기존 언어</p>
              {node("domain", "map", <span className="mt-2 grid grid-cols-2 gap-1">{["주문·회원", "결제·정산", "AI 연구", "CRUD"].map(t => <span key={t} className="rounded border border-border bg-card px-1 py-1 text-center text-[10px]">{t}</span>)}</span>)}
              {edge(["domain"], ["data"], "원본 조회·트랜잭션 / 응답")}
              {node("data")}
            </div>
            <div className="sm:pt-16">{edge(["domain"], ["boundary"], "계산 위임", "right")}</div>
            <div className="min-w-0 sm:pt-6">
              {node("boundary", "map", <span className="mt-2 flex flex-wrap gap-1">{["FFI", "RPC", "Queue"].map(t => <span key={t} className="rounded border border-border px-1.5 py-1 text-[10px]">{t}</span>)}</span>)}
              <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">복사·직렬화·통신 비용</p>
            </div>
            <div className="sm:pt-16">{edge(["boundary"], ["engine"], "묶음 입력", "right")}</div>
            <div className="min-w-0">
              <p className="mb-2 flex items-center gap-1 text-xs font-semibold"><Cpu size={13} /> Rust 영역</p>
              {node("engine", "map", <span className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-1">{["파싱·압축", "검색·검사", "스트리밍", "대량 워커"].map(t => <span key={t} className="rounded border border-orange-500/30 bg-orange-500/5 px-1 py-1 text-center text-[10px]">{t}</span>)}</span>)}
              <p className="mt-2 text-[10px] text-muted-foreground">병목이 확인된 기능만 선택</p>
            </div>
            <div className={`rounded border border-dashed border-border px-2 py-2 text-center text-xs sm:col-span-5 ${["domain", "boundary", "engine"].includes(active) ? "font-semibold text-primary" : "text-muted-foreground"}`}>Rust 엔진 → 전환 경계 → 기존 도메인 · 결과 반환 / 이벤트 후속 처리</div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Rust 도입으로 DB·외부 API 대기가 자동으로 줄어들지는 않음</p>
        </div>
      </figure>
      <section className="space-y-3" aria-labelledby="rust-explorer-title">
        <div><p className="text-[11px] font-semibold tracking-widest text-muted-foreground">ARCHITECTURE EXPLORER</p><h2 id="rust-explorer-title" className="mt-1 text-base font-bold">핵심 구성과 전환 판단</h2></div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{ids.map(id => node(id, "explorer"))}</div>
      </section>
      <section id={inspector} aria-labelledby="rust-inspector-title" className="space-y-3 rounded-xl border border-border bg-background p-3 sm:p-5">
        <div><p className="text-[11px] font-semibold tracking-widest text-muted-foreground">COMPONENT INSPECTOR</p><h2 id="rust-inspector-title" className="mt-1 text-base font-bold">구성 상세</h2></div>
        <div aria-live="polite" aria-atomic="true" className="space-y-3">
          <h3 className="flex items-center gap-2 font-bold"><selected.icon size={19} className={tones[selected.tone].split(" bg-")[0]} aria-hidden="true" />{selected.label}</h3>
          <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {([["역할", selected.role], ["연결 관계", selected.links], ["데이터·인터페이스", selected.interface], ["전환 시 확인", selected.checks]] as const).map(([term, points]) => (
              <div key={term} className="min-w-0 rounded-lg border border-border bg-card p-3">
                <dt className="text-xs font-semibold">{term}</dt><dd className="mt-2 text-xs leading-relaxed text-muted-foreground"><ul className="space-y-1">{points.map(point => <li key={point} className="flex gap-1.5"><span aria-hidden="true">-</span><span>{point}</span></li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
