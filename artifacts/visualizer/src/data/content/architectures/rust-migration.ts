import type { ContentItem } from "../content-types";

export const rustMigrationContent: ContentItem = {
  slug: "rust-migration",
  category: "architecture",
  title: "AI 시대의 Rust 전환: 무엇을 바꾸고 무엇을 유지할까?",
  subtitle: "Python·Java와 Rust의 실행·메모리 모델부터 성능 병목, 부분 전환 구조, 2026년 실제 사례까지",
  tags: [
    "Rust",
    "Python",
    "Java",
    "Ownership",
    "Migration",
    "Performance",
    "AI Coding"
  ],
  description: [
    "AI 코딩 도구의 발전은 기존 코드를 다른 언어로 옮기는 비용을 낮추고 있습니다. 그렇다고 모든 서비스를 Rust로 바꿀 이유가 생긴 것은 아닙니다. 2026년 공개된 사례의 핵심은 자원 소모가 큰 실행 경로를 찾아 전환하고 기존 시스템과 같은 동작을 검증하는 데 있습니다. 위 구조도는 특정 기업의 내부 구성도가 아닌 Python·Java 서비스에 Rust를 도입하는 일반화된 설계 모델입니다.",
    "## 실행 모델: 무엇이 달라지는가?",
    "| 비교 | Python (CPython) | Java (HotSpot JVM) | Rust |\n| --- | --- | --- | --- |\n| 실행 | 바이트코드 인터프리터 중심, 네이티브 확장 가능 | 바이트코드·JIT 최적화, AOT 선택 가능 | 사전 네이티브 컴파일 중심 |\n| 타입 | 동적 타입, 타입 힌트 선택 | 정적 타입 | 정적 타입·소유권·라이프타임 |\n| 메모리 | 참조 카운팅 + 순환 참조 GC | 추적 기반 GC | 소유권과 Drop, 필요 시 Rc·Arc |\n| 동시성 | asyncio, 프로세스, 스레드·free-threaded 빌드 | 스레드·가상 스레드, 비동기 I/O | OS 스레드·async 런타임, Send/Sync |\n| 강점 | 빠른 실험, AI·데이터 생태계 | 업무 프레임워크, 성숙한 운영 도구, JIT | 자원 제어, 데이터 배치, GC 없는 실행 |\n| 비용 | 순수 Python 연산·객체 비용 | JVM 초기화·힙·GC 비용 | 컴파일 시간, 소유권 설계, 생태계·운영 역량 |",
    "Rust도 고급 언어입니다. Python이나 Java보다 저수준 자원 제어가 가능하다는 뜻이지, 기계어를 직접 작성한다는 뜻은 아닙니다. Java와 Python도 일반적인 관리 코드에서는 메모리 안전성을 제공합니다. Rust의 차이는 추적 GC에 의존하지 않고 컴파일러가 소유권과 참조의 제약을 검사한다는 점입니다.",
    "### 메모리 관리와 실행 비용",
    "CPython은 일반적으로 객체의 참조 수를 갱신하고 순환 참조를 별도 수집합니다. 동적 타입의 연산과 객체 표현도 비용을 추가할 수 있습니다. 다만 NumPy 같은 네이티브 확장에 대부분의 계산을 위임하면 Python 자체의 비중은 작아집니다. 일반 GIL 빌드의 CPU 중심 Python 코드에는 병렬 실행 제약이 있지만, free-threaded 빌드 및 멀티프로세싱이라는 대안도 있습니다.",
    "HotSpot은 실행 중 자주 사용되는 코드를 기계어로 최적화할 수 있고 G1·ZGC 등의 GC를 선택할 수 있습니다. 오래 실행되는 JVM 서비스는 워밍업 뒤 높은 처리량을 달성할 수 있습니다. 가상 스레드는 많은 I/O 동시 요청을 다루는 대안이며, 네이티브 이미지와 AOT도 시작 시간 문제를 완화할 수 있습니다.",
    "Rust는 값의 소유권 이동과 빌림을 검사하고, 일반적인 소유 값은 유효 범위가 끝날 때 Drop을 수행합니다. 이는 실행 중 메모리 해제 비용 자체를 없애지는 않습니다. 데이터 복사를 피하는 빌림, 연속 메모리 배치, 적은 객체 할당을 활용하면 유리하지만 Arc 참조 카운팅, 락 경합, 불필요한 clone, 할당자 비용은 여전히 존재합니다. 안전한 Rust는 데이터 경쟁과 많은 메모리 오류를 차단하지만 교착 상태, 논리적 경쟁, 메모리 누수, unsafe 경계의 오류까지 제거하지는 않습니다.",
    "## 어떤 기능을 옮기고 무엇을 남기는가?",
    "| 기능 | 전환 우선순위 | 기대 효과와 확인할 지표 |\n| --- | --- | --- |\n| 파싱·직렬화·압축·색인 | 높음 | CPU/레코드, 처리량, 할당량 |\n| 프록시·스트리밍·WebSocket | 높음(병목 확인 후) | 연결당 RSS, CPU/요청, p99, 연결 수 |\n| 파일 검사·검색 엔진·ETL | 높음(순수 연산 병목) | MB/s, CPU 시간, peak RSS |\n| 짧게 실행되는 Lambda·CLI·워커 | 조건부 높음 | cold/warm start, 실행 비용, 패키지 크기 |\n| 데이터 접근 API·캐시 프록시 | 조건부 | 직렬화 비중, DB 호출 수, p95/p99 |\n| 주문·결제·회원·정산·CRUD | 일반적으로 낮음 | 업무 변경 비용, 트랜잭션, DB 대기 비중 |\n| AI 연구·모델 학습·실험 | 일반적으로 낮음 | PyTorch·CUDA 사용 비중, 연구 속도 |\n| 웹 UI·백오피스 | 일반적으로 낮음 | 브라우저 및 프레임워크 생태계, 유지보수 |",
    "우선순위는 기술적으로 구현할 수 있는지의 순위가 아니라 비용 대비 효과를 판단하는 기준입니다. 예를 들어 Java 배치의 병목이 DB 잠금이라면 SQL과 트랜잭션부터 조치하고, Python 이미지 처리에서 연산이 이미 최적화된 C 라이브러리 안에서 수행된다면 Rust 재작성보다 복사와 호출 횟수 최적화가 효과적일 수 있습니다.",
    "## 부분 전환의 아키텍처",
    "- **동일 프로세스 라이브러리(FFI)** : Python은 PyO3, Java는 JNI 또는 Foreign Function & Memory API를 활용할 수 있습니다. 입력을 충분히 크게 묶어 네이티브 코어에 전달하고 객체 변환, 복사, 호출 횟수와 메모리 소유권을 측정합니다. 네이티브 오류가 호스트에 영향을 줄 수 있습니다.",
    "- **별도 서비스(RPC)** : HTTP/gRPC 계약을 통해 파싱, 스트리밍, 검색 등 하나의 책임을 분리합니다. 독립적인 확장과 배포가 가능하지만 네트워크 왕복, 직렬화, 타임아웃, 재시도와 장애 대응이 추가됩니다.",
    "- **이벤트 기반 워커** : 메시지 큐에서 파일 변환이나 로그 집계 작업을 받아 결과를 저장합니다. 도메인 서비스의 트랜잭션과 배치 연산을 분리하되 중복 전달, 재처리, 멱등성, 실패 큐를 설계합니다.",
    "Java/Spring의 업무 규칙과 Python의 연구·모델 오케스트레이션은 필요에 따라 그대로 유지합니다. 중요한 것은 언어를 섞는 것 자체가 아니라 호출 경계를 충분히 굵게 정해 계산 비용 절감이 경계의 비용을 상쇄하도록 하는 것입니다.",
    "## 지표로 판단하는 전환 효과",
    "가상의 API 응답시간이 애플리케이션 10ms, DB 80ms, 외부 API 110ms로 총 200ms라고 가정합니다. 앱 연산만 10배 빨라져도 전체는 191ms로 줄어들 뿐입니다. 새로운 RPC 비용이 9ms라면 응답시간의 이점은 사라집니다. 반대로 연산이 80%인 작업에서 연산을 5배 개선하면 경계 비용이 없을 때 전체는 기존의 36%가 됩니다. 이는 암달의 법칙을 적용한 교육용 계산이며 실제 벤치마크가 아닙니다.",
    "전환 전후에는 동일한 트래픽 분포, 동시성, 하드웨어, 데이터 크기, 오류율, 워밍업 상태에서 요청당 CPU 시간, RSS 및 메모리/연결, 처리량, p50·p95·p99, cold start, 인스턴스 비용을 측정합니다. 응답 지연과 CPU 절감은 다른 지표이며 CPU가 감소해도 최소 인스턴스 수나 과금 단위에 따라 비용이 비례해서 줄지는 않습니다.",
    "## 2026년 공개 사례: 성능과 전환 비용",
    "| 발표 | 전환 범위 | 공개 성과 |\n| --- | --- | --- |\n| OpenAI · 9월 11일 | Habitat 온라인 데이터 접근 서비스(Python → Rust) | CPU 효율 6배, 메모리 효율 15배; 발표 당시 운영 요청 95% 처리 |\n| Anthropic · 11월 25일 | Messages API(Python → Rust) | 요청당 CPU 약 70% 감소, 첫 토큰까지 시간 중앙값 약 20% 감소 |\n| GitGuardian · 6월 1일 | 비밀정보 탐지 엔진 → Rust | 탐지 엔진 속도 3배 이상 |\n| OTTO · 8월 18일 | Lambda·마이크로서비스의 점진적 이전 | Java/Kotlin cold start 요구 대응; 공통 비교 수치 제시하지 않음 |",
    "OpenAI는 2026년 2분기 엔지니어 2명과 Codex·GPT-5.5를 활용해 Habitat 서비스 재작성을 진행했다고 밝혔습니다. 이는 ChatGPT 전체나 데이터베이스 자체를 Rust로 바꾼 사례가 아닙니다. GitGuardian도 전체 플랫폼이 아닌 핵심 탐지 엔진을 옮겼습니다. 각 수치는 기업의 자체 측정이며 서로 다른 워크로드·기준이라 언어별 속도 순위로 해석할 수 없습니다.",
    "Anthropic은 먼저 모델 출력 파서를 Rust로 옮겨 CPU 사용을 약 8~10% 줄였지만 토큰마다 Python과 Rust의 경계를 세 번 넘는 비용 때문에 복잡성 대비 이득이 부족했습니다. 이후 Messages API의 주요 실행 경로 전체를 재구성했습니다. 4월 테스트 통과율은 약 98%였지만 실제 트래픽에서 일치한 입력은 약 25%에 불과했습니다. 따라서 단위 테스트 성공과 운영 동작 일치는 별개입니다.",
    "## AI 시대의 전환 절차와 검증",
    "AI는 코드 생성과 컴파일 오류 수정, 테스트 변환을 돕지만 요구사항 자체를 보증하지 않습니다. 기존 애플리케이션을 비교 기준으로 계약 테스트를 작성하고, 정상 응답 외에도 에러 코드, 권한, 타임아웃, 스트리밍 순서, 재시도, 금액 반올림과 부작용을 확인해야 합니다. Shadow Traffic에서는 쓰기·결제·메일 발송 등 실제 부작용이 중복 실행되지 않도록 격리합니다.",
    "실제 트래픽을 대표하는 벤치마크 → 제한된 컴포넌트 전환 → 동작 비교 → 카나리 및 관측 → 롤백 가능 상태에서 확대 순으로 진행합니다. 기존 언어 최적화와 비교하고 장기 운영 인력, 빌드 및 보안 업데이트, 이중 시스템 유지 비용까지 포함해 투자 회수 기간을 판단합니다. 전환 효과가 작거나 복잡성이 커지면 기존 시스템을 유지하는 것도 올바른 결론입니다.",
  ].join("\n\n"),
  keyTakeaways: [
    "Rust는 GC 없이 소유권 규칙을 검사하지만 기존 관리형 언어도 메모리 안전성과 성숙한 최적화 생태계를 제공합니다.",
    "연산·할당·연결 관리가 병목인 컴포넌트를 우선 검토하고 업무 규칙이나 외부 I/O 중심 서비스는 유지할 수 있습니다.",
    "FFI·RPC·큐의 경계 비용과 운영 동작 일치 검증을 포함해 전환의 경제성을 판단해야 합니다."
  ],
  examples: [
    "Python 서비스가 대량 로그를 한 번에 Rust 파서로 넘기고 결과만 받습니다. 레코드마다 FFI를 호출하는 방식과 비교합니다.",
    "Spring 주문 서비스가 작업 이벤트를 발행하면 Rust 워커가 이미지 변환을 수행합니다. 주문 트랜잭션은 기존 서비스에서 유지합니다.",
    "API의 DB 대기가 전체 95%라면 Rust 재작성보다 쿼리와 캐시를 우선 검토합니다."
  ],
  adoptionCases: [
    {
      region: "해외 · 글로벌",
      organization: "OpenAI · Habitat",
      useCase: "2026-09-11 발표. 데이터 접근 서비스의 Python 구현을 Rust로 전환. CPU 효율 6배, 메모리 효율 15배; 당시 Rust가 운영 요청 95%를 처리.",
      sourceTitle: "OpenAI · Scaling online storage (2026-09-11)",
      sourceUrl: "https://openai.com/index/scaling-storage-one-billion-users-part-one/",
      verifiedAt: "2026-12-07"
    },
    {
      region: "해외 · 글로벌",
      organization: "Anthropic · Messages API",
      useCase: "2026-11-25 발표. 파서 부분 이전에서 API 실행 경로 전환으로 확장. 요청당 CPU 약 70% 감소, 첫 토큰까지 시간 중앙값 약 20% 감소.",
      sourceTitle: "Anthropic · Migrating our Messages API to Rust (2026-11-25)",
      sourceUrl: "https://www.anthropic.com/research/migrating-api-to-rust",
      verifiedAt: "2026-12-07"
    },
    {
      region: "해외 · 독일",
      organization: "OTTO",
      useCase: "2026-08-18 발표. Java/Kotlin의 cold start 요구 문제 등을 배경으로 팀의 AWS Lambda와 마이크로서비스를 점진적으로 이전.",
      sourceTitle: "OTTO Tech · Rewriting OTTO in Rust (2026-08-18)",
      sourceUrl: "https://www.otto.de/jobs/en/blogs/techblog/rust-migration-lambdas-microservices/",
      verifiedAt: "2026-12-07"
    },
    {
      region: "해외 · 글로벌",
      organization: "GitGuardian",
      useCase: "2026-06-01 발표. 비밀정보 탐지 엔진의 Rust 재작성으로 엔진 속도 3배 이상 개선.",
      sourceTitle: "GitGuardian · How We Migrated the Heart of Our Platform to Rust (2026-06-01)",
      sourceUrl: "https://blog.gitguardian.com/how-we-migrated-the-heart-of-our-platform-to-rust/",
      verifiedAt: "2026-12-07"
    }
  ],
  related: [
    {
      category: "workflow",
      slug: "virtual-threads",
      relation: "Java 가상 스레드와 I/O 동시성"
    },
    {
      category: "workflow",
      slug: "rest-vs-grpc",
      relation: "서비스 경계의 RPC 방식"
    },
    {
      category: "workflow",
      slug: "message-queue-event-driven",
      relation: "워커와 이벤트 전달"
    },
    {
      category: "workflow",
      slug: "web-infrastructure-evolution",
      relation: "병목에 따른 구조 진화"
    }
  ]
};
