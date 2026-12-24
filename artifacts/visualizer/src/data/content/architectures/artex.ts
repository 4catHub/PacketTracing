import type { ContentItem } from "../content-types";

const koreanFinanceReport = {
  title: "CrowdStrike · 국내 금융기관 대상 ARTEX 악용 조사",
  url: "https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/",
};

const connectWiseReport = {
  title: "Microsoft Threat Intelligence · ConnectWise Cloud Backup 공급망 사건",
  url: "https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/",
};

export const artexReferences = [
  {
    title: "BaaRai/ARTEX · 이중 그래프와 실행 엔진 (2026-12-24 확인 리비전)",
    url: "https://github.com/BaaRai/ARTEX/blob/68bb4260047a254107ac48aa652176ebcefa32a9/README.md#how-it-works",
  },
  koreanFinanceReport,
  connectWiseReport,
  {
    title: "FBI FLASH · ARTEX 악용 관측 및 완화 권고 (2026-11-13)",
    url: "https://www.ic3.gov/csa/2026/261113.pdf",
  },
  {
    title: "Google Threat Intelligence Group · 에이전트 프레임워크 악용 조사",
    url: "https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks",
  },
] as const;

export const artexArchitectureContent: ContentItem = {
  slug: "artex",
  category: "architecture",
  title: "ARTEX의 멀티 에이전트 아키텍처",
  subtitle: "플래너와 워커가 두 그래프로 상태를 공유하는 구조와 국내외 악용 관측 사례",
  tags: ["ARTEX", "AI Agent", "Planner–Worker", "이중 그래프", "위협 인텔리전스"],
  description: [
    "ARTEX는 운영자가 정한 보안 점검 목표를 작업으로 나누고, 여러 에이전트의 실행 결과를 기록하는 자체 호스팅 프레임워크입니다. Go로 작성된 서버와 Next.js 웹 콘솔이 작업을 관리하며, 추론은 외부 LLM에 요청합니다. 구조도는 2026년 12월 24일 확인한 BaaRai/ARTEX 공개 저장소의 커뮤니티 후속판을 기준으로 그렸습니다. 국내외 사건 조사는 Autumn-27 원본 계열의 당시 활동을 다루며, 조사 자료마다 확인된 도구와 활동 범위가 다릅니다.",
    "## 의사결정과 실행을 나누는 플래너·워커",
    "콘솔에서 작업의 목표와 범위를 관리합니다. 플래너는 탐색 그래프에 쌓인 작업 상태를 읽고 추가로 확인할 작업을 배정합니다. 워커는 할당된 작업을 실행하고 관찰 결과를 기록합니다. 그래프가 갱신되면 이벤트를 통해 플래너가 판단을 다시 수행할 수 있습니다. LLM은 판단에 필요한 추론을 제공하며, 대상과의 실제 상호작용은 실행 영역에서 발생합니다.",
    "이 구조에서는 여러 작업의 관찰이 공유 상태에 쌓이고, 앞선 결과에 따라 후속 판단이 달라집니다. Google 위협 인텔리전스 그룹은 실제 악용 조사에서 짧은 시간에 활동이 몰리고 오류와 재시도가 반복되는 양상을 확인했습니다. 이런 활동 패턴은 조사 단서로 활용할 수 있으며, 도구를 특정하려면 계정·호스트·네트워크의 별도 증거가 필요합니다.",
    "## 같은 자산을 가리키는 두 그래프",
    "| 구성 | 담는 정보 | 답하는 질문 |\n| --- | --- | --- |\n| 탐색 그래프 | 작업별 목표·관찰 사실·발견 사항과 그 관계 | 이 작업에서 무엇을 확인했고 어떤 결과가 나왔나? |\n| 자산 그래프 | 작업 간에 공유되는 도메인·서비스 등 자산과 그 관계 | 이 관찰이 가리키는 자산은 무엇인가? |\n| 앵커 | 탐색 그래프의 기록에서 자산을 가리키는 참조 | 같은 자산에 어떤 작업과 관찰이 연결되었나? |\n| 실행 증거 | 관찰을 뒷받침하는 요청·응답 및 실행 기록 | 발견 사항을 원본 기록으로 확인할 수 있나? |",
    "예를 들어 두 작업이 같은 서비스에 대한 관찰을 남기면, 각 관찰은 별도의 작업 이력에 남으면서 공통 자산을 가리킬 수 있습니다. 후속 조사자는 기록에 연결된 증거를 확인해 모델의 판단과 실제 관찰을 대조할 수 있습니다.",
    "## 기관 대상 캠페인에서 확인된 활동",
    "국내 금융권에서는 2026년 9월 말부터 10월 초까지 여러 기관을 겨냥한 캠페인이 관측됐습니다. CrowdStrike가 조사한 공격자 인프라에는 ARTEX 설정과 Claude Code 세션 기록이 함께 있었고, 일부 기관에서는 데이터 유출이 보고됐습니다. FBI는 관련 캠페인에서 약 6만 7천 명의 개인정보가 유출됐다고 요약했습니다. 공개 자료에는 기관별 유출 집계와 전체 최초 접근 경로가 모두 공개되어 있지 않습니다.",
    "ConnectWise Cloud Backup 사건에서는 제3자 연동 앱에 부여된 신뢰가 고객 환경으로 영향 범위를 넓혔습니다. Microsoft에 따르면 Storm-0940은 ARTEX를 사용해 2,250곳이 넘는 고객 테넌트에 로그인을 시도했습니다. 일부 환경에서 로그인 이후 Microsoft Graph 활동과 디렉터리 변경이 확인됐습니다. 시도, 로그인 성공, 후속 활동, 데이터 유출은 각각 다른 증거로 판단해야 합니다.",
    "## 기관이 함께 볼 로그",
    "| 관측 지점 | 우선 확인할 신호 | 같이 볼 기록 |\n| --- | --- | --- |\n| 외부 앱·포털 | 평소보다 짧은 구간에 집중된 요청과 오류 | 웹 접근 로그, WAF, 인증 기록, 승인된 점검 시간과 출발지 |\n| 앱 ID·권한 | 제3자 앱의 이례적 로그인과 권한 변경 | Entra 서비스 주체 로그인, 디렉터리 감사, Microsoft Graph 활동 |\n| 데이터·네트워크 | 계정의 평소 권한이나 사용 패턴과 다른 조회·반출 | 데이터 감사, 프록시·방화벽 로그, 승인된 전송 작업 |",
    "조사할 때는 같은 계정이나 앱 ID에서 발생한 이벤트를 시간순으로 묶어 로그인 이후에 무엇이 달라졌는지 확인합니다. 승인된 자동화와 겹치는 활동도 구분할 수 있도록 운영팀의 작업 내역과 대조합니다. 침해가 확인된 연동 앱은 접근을 차단하고, 기존 권한과 자격 증명에서 발생한 후속 변경까지 검토합니다.",
  ].join("\n\n"),
  keyTakeaways: [
    "플래너는 그래프에서 상태를 읽고 워커는 관찰을 기록합니다. 그래프 변경이 후속 판단을 촉발합니다.",
    "탐색 그래프는 작업별 관찰과 판단을, 자산 그래프는 작업 간 공유 대상을 보관합니다. 앵커가 두 기록을 잇습니다.",
    "사건의 영향은 인증 기록, 권한 변경, 데이터 접근 증거를 각각 확인해 산정합니다.",
  ],
  examples: [
    "승인된 보안 평가에서는 대상 범위와 작업 식별자를 남기고, 발견 사항에서 관찰 기록과 자산을 함께 확인합니다.",
    "금융 서비스에서 비정상적인 요청이 탐지되면 포털·인증·데이터 감사 로그를 상관 분석해 실제 고객 정보 접근이 있었는지 확인합니다.",
    "클라우드 연동 앱을 점검할 때는 현재 운영 중인 연동과 과거에 승인한 앱의 접근 권한을 함께 검토합니다.",
  ],
  adoptionCasesKind: "observed-abuse",
  adoptionCases: [
    {
      region: "국내 · 2026년 9~10월",
      organization: "국내 금융기관 대상 캠페인",
      useCase: "CrowdStrike가 공격자 측 자료에서 ARTEX와 Claude Code의 사용 정황을 확인한 사례입니다. 조사 당시 전체 피해 기관 수는 확정되지 않았습니다.",
      sourceTitle: koreanFinanceReport.title,
      sourceUrl: koreanFinanceReport.url,
      verifiedAt: "2026-12-24",
    },
    {
      region: "해외 · 2026년 10월",
      organization: "ConnectWise Cloud Backup 고객 환경",
      useCase: "Microsoft가 ARTEX를 이용한 2,250곳 초과 테넌트의 로그인 시도를 조사했습니다. 일부 환경에서 인증 이후 디렉터리 활동이 확인됐습니다.",
      sourceTitle: connectWiseReport.title,
      sourceUrl: connectWiseReport.url,
      verifiedAt: "2026-12-24",
    },
  ],
  related: [
    { category: "workflow", slug: "event-driven-vs-polling", relation: "상태 변경 이벤트가 후속 작업을 깨우는 방식" },
    { category: "workflow", slug: "mcp-tool-call", relation: "모델과 도구 실행의 책임 경계" },
    { category: "workflow", slug: "api-gateway", relation: "외부 API 접근 제어와 요청 관측" },
  ],
};
