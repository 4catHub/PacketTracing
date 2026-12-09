type Resource = {
  kind: "server" | "memory" | "folder" | "file" | "browser" | "database" | "session" |
    "key" | "forms" | "api" | "cloud" | "object" | "network" | "package" | "build" |
    "model" | "mail" | "lock";
  label: string;
};

type Beat = {
  user: string;
  attacker: string;
  system: string;
  impact: string;
};

type Device = "crt" | "web" | "mobile" | "modern";

type Scene = {
  device?: Device;
  title: string;
  surface: string;
  interfaceName: string;
  resources: [Resource, Resource, Resource];
  beats: [Beat, Beat, Beat];
  defense: string;
};

type Era = {
  period: string;
  theme: string;
  device: Device;
  scenes: [Scene, ...Scene[]];
};

export const attackEras: [Era, Era, Era, Era] = [
  {
    period: "1990년대 후반 ~ 2000년대 초반",
    theme: "초기 웹과 서버",
    device: "crt",
    scenes: [
      {
        title: "버퍼 오버플로우",
        surface: "서버의 메모리 경계",
        interfaceName: "웹사이트",
        resources: [
          { kind: "server", label: "웹 서버" },
          { kind: "memory", label: "요청 버퍼" },
          { kind: "memory", label: "인접 메모리" },
        ],
        beats: [
          { user: "웹사이트에 접속한다.", attacker: "공개 웹 서버를 노린다.", system: "서버가 요청을 메모리 버퍼에 담는다.", impact: "페이지가 정상적으로 열린다." },
          { user: "다른 페이지를 읽는다.", attacker: "메모리 처리 결함을 악용한다.", system: "버퍼 용량을 넘긴 쓰기가 인접 메모리를 손상시킨다.", impact: "서버의 실행 상태가 불안정해진다." },
          { user: "페이지가 느려지거나 멈춘다.", attacker: "조건이 맞으면 서버에서 코드를 실행한다.", system: "프로세스가 중단되거나 의도하지 않은 흐름으로 실행된다.", impact: "서비스 중단 또는 서버 침해가 발생할 수 있다." },
        ],
        defense: "운영자는 서버 패치를 적용하고, 개발자는 메모리 안전한 구성요소와 경계 검사로 버퍼 쓰기를 제한한다.",
      },
      {
        title: "디렉터리 트래버설",
        surface: "파일의 공개 범위",
        interfaceName: "다운로드 센터",
        resources: [
          { kind: "browser", label: "다운로드" },
          { kind: "folder", label: "공개 폴더" },
          { kind: "file", label: "비공개 파일" },
        ],
        beats: [
          { user: "공개 자료를 내려받는다.", attacker: "파일을 제공하는 기능을 노린다.", system: "공개 폴더의 파일을 반환한다.", impact: "공개 자료만 제공된다." },
          { user: "같은 다운로드 기능을 이용한다.", attacker: "파일 경로 처리 결함을 악용한다.", system: "서버가 공개 폴더 밖의 파일 접근을 차단하지 못한다.", impact: "비공개 파일이 반환 범위에 들어간다." },
          { user: "평소와 같은 결과를 본다.", attacker: "공개 범위 밖의 데이터에 접근한다.", system: "서버 권한으로 읽은 비공개 파일이 응답에 포함된다.", impact: "설정이나 내부 문서가 유출될 수 있다." },
        ],
        defense: "파일 ID를 서버가 정한 경로에 매핑하고, 실제 경로가 허용 디렉터리 안인지 확인한다.",
      },
      {
        title: "웹셸과 파일 업로드",
        surface: "저장과 실행의 경계",
        interfaceName: "첨부파일 게시판",
        resources: [
          { kind: "file", label: "첨부파일" },
          { kind: "folder", label: "저장 위치" },
          { kind: "server", label: "서버 프로세스" },
        ],
        beats: [
          { user: "게시판에 첨부파일을 올린다.", attacker: "파일 업로드 기능을 노린다.", system: "웹 서버가 첨부파일을 저장한다.", impact: "첨부파일을 공유할 수 있다." },
          { user: "다른 게시물을 살펴본다.", attacker: "업로드 기능을 악용해 웹셸을 심는다.", system: "업로드한 파일이 실행 가능한 위치에 놓인다.", impact: "첨부파일이 서버 코드로 실행될 수 있다." },
          { user: "게시판은 정상처럼 보일 수 있다.", attacker: "웹셸을 통해 서버에 접근한다.", system: "웹 서버 권한으로 악성 코드가 실행된다.", impact: "서버 권한의 범위에서 파일 변경이나 정보 노출이 가능해진다." },
        ],
        defense: "허용된 형식만 받고, 업로드는 웹 루트 밖 또는 별도 저장소에 보관해 실행을 차단한다.",
      },
    ],
  },
  {
    period: "2000년대 중반 ~ 2010년대 초반",
    theme: "웹 2.0과 사용자 데이터",
    device: "web",
    scenes: [
      {
        title: "SQL 인젝션",
        surface: "검색어와 DB 명령의 경계",
        interfaceName: "쇼핑몰 검색",
        resources: [
          { kind: "forms", label: "검색 입력" },
          { kind: "database", label: "DB 쿼리" },
          { kind: "object", label: "회원 데이터" },
        ],
        beats: [
          { user: "쇼핑몰에서 상품을 검색한다.", attacker: "DB와 연결된 입력 기능을 노린다.", system: "검색어를 받아 상품 조회를 처리한다.", impact: "검색 조건에 맞는 상품이 표시된다." },
          { user: "상품 목록을 둘러본다.", attacker: "입력과 쿼리가 섞이는 결함을 악용한다.", system: "DB가 외부 입력의 일부를 쿼리 구조로 해석한다.", impact: "의도한 조회 범위가 달라진다." },
          { user: "검색 화면은 평소처럼 보일 수 있다.", attacker: "허용 범위를 벗어난 데이터에 접근한다.", system: "서비스 DB 계정이 가진 권한 안에서 쿼리가 실행된다.", impact: "비공개 데이터가 노출되거나 변경될 수 있다." },
        ],
        defense: "PreparedStatement처럼 매개변수 바인딩을 지원하는 API로 SQL과 값을 분리하고, 서비스 DB 계정의 권한을 좁힌다.",
      },
      {
        title: "XSS",
        surface: "게시물과 브라우저 스크립트의 경계",
        interfaceName: "커뮤니티",
        resources: [
          { kind: "file", label: "게시물" },
          { kind: "browser", label: "화면 렌더링" },
          { kind: "session", label: "사용자 세션" },
        ],
        beats: [
          { user: "로그인한 상태로 게시판에 들어간다.", attacker: "게시판에 악성 콘텐츠를 남긴다.", system: "게시판이 작성된 내용을 저장한다.", impact: "게시물이 조회 가능해진다." },
          { user: "해당 게시물을 읽는다.", attacker: "다른 사용자의 열람을 기다린다.", system: "브라우저가 게시물에 섞인 내용을 스크립트로 실행한다.", impact: "악성 동작이 서비스의 웹 출처에서 일어난다." },
          { user: "페이지가 평소처럼 보일 수 있다.", attacker: "사용자 세션의 권한을 악용한다.", system: "실행된 스크립트가 접근 가능한 페이지 데이터나 기능을 사용한다.", impact: "사용자 데이터가 노출되거나 계정 상태가 바뀔 수 있다." },
        ],
        defense: "출력 위치에 맞게 인코딩하고, HTML 허용 영역에는 정제 도구를 적용한다. CSP를 추가 방어로 사용한다.",
      },
      {
        title: "CSRF",
        surface: "로그인 상태와 사용자 의도의 경계",
        interfaceName: "웹 계정 설정",
        resources: [
          { kind: "browser", label: "외부 페이지" },
          { kind: "session", label: "세션 쿠키" },
          { kind: "forms", label: "설정 변경" },
        ],
        beats: [
          { user: "서비스에 로그인하고 다른 페이지로 이동한다.", attacker: "외부 페이지를 통제한다.", system: "서비스의 로그인 세션이 유지된다.", impact: "기존 계정 설정이 유지된다." },
          { user: "같은 브라우저로 외부 페이지를 연다.", attacker: "브라우저가 원치 않는 요청을 보내도록 유도한다.", system: "쿠키 정책이 허용하면 브라우저가 세션 쿠키를 요청에 붙인다.", impact: "서버에는 로그인 세션의 요청으로 들어온다." },
          { user: "계정 설정 변경을 승인하지 않았다.", attacker: "피해자의 로그인 상태를 악용한다.", system: "서버가 별도 요청 검증 없이 상태 변경을 처리한다.", impact: "사용자 의도와 무관하게 설정이 바뀔 수 있다." },
        ],
        defense: "상태 변경 요청에 프레임워크의 CSRF 보호를 활성화하고, 세션 쿠키의 SameSite 정책을 함께 검토한다.",
      },
      {
        title: "크리덴셜 스터핑",
        surface: "비밀번호 재사용과 로그인",
        interfaceName: "회원 로그인",
        resources: [
          { kind: "key", label: "유출 자격증명" },
          { kind: "forms", label: "로그인 검증" },
          { kind: "session", label: "계정 세션" },
        ],
        beats: [
          { user: "여러 사이트에서 같은 비밀번호를 쓴다.", attacker: "이미 유출된 자격증명을 확보한다.", system: "서비스가 비밀번호 로그인을 처리한다.", impact: "계정은 아직 정상 상태다." },
          { user: "평소처럼 서비스를 이용한다.", attacker: "유출된 자격증명을 다른 서비스에서 재사용한다.", system: "동일 자격증명이 통과하고 추가 인증 단계가 없다.", impact: "서비스가 공격자에게도 세션을 발급한다." },
          { user: "낯선 로그인이나 변경을 발견할 수 있다.", attacker: "접근한 계정을 악용한다.", system: "새 세션의 요청이 계정 권한으로 처리된다.", impact: "계정 탈취와 개인정보 노출이 발생할 수 있다." },
        ],
        defense: "사용자는 고유 비밀번호나 패스키를 사용한다. 운영자는 다중 인증, 유출 비밀번호 검사, 이상 로그인 탐지를 적용한다.",
      },
    ],
  },
  {
    period: "2010년대 중반 ~ 2010년대 후반",
    theme: "클라우드·모바일과 금전적 피해",
    device: "mobile",
    scenes: [
      {
        title: "랜섬웨어",
        device: "web",
        surface: "기기 간 연결과 업무 파일",
        interfaceName: "Windows 업무 PC",
        resources: [
          { kind: "network", label: "업무망" },
          { kind: "server", label: "미패치 기기" },
          { kind: "lock", label: "공유 파일" },
        ],
        beats: [
          { user: "공유 폴더에서 문서를 연다.", attacker: "랜섬웨어가 이미 일부 기기에 유입된 상황이다.", system: "업무용 기기들이 같은 네트워크에서 통신한다.", impact: "직원은 아직 문서를 열 수 있다." },
          { user: "다른 기기에서도 업무를 계속한다.", attacker: "워너크라이처럼 악성코드가 자동 확산한다.", system: "연결 가능한 미패치 기기에 감염이 이어진다.", impact: "일부 기기의 파일이 암호화되기 시작한다." },
          { user: "공유 문서를 열지 못한다.", attacker: "복구를 대가로 금전을 요구한다.", system: "감염으로 여러 기기와 업무 파일에 접근하기 어려워진다.", impact: "업무 중단과 복구 비용이 발생한다." },
        ],
        defense: "업데이트와 네트워크 분리로 확산을 줄이고, 운영망과 분리된 백업의 복원 가능 여부를 확인한다.",
      },
      {
        title: "SSRF",
        surface: "사용자 입력과 서버의 네트워크 권한",
        interfaceName: "링크 미리보기",
        resources: [
          { kind: "browser", label: "외부 링크" },
          { kind: "server", label: "미리보기 서버" },
          { kind: "cloud", label: "내부 서비스" },
        ],
        beats: [
          { user: "대화에 링크를 공유한다.", attacker: "서버가 외부 리소스를 불러오는 기능을 노린다.", system: "서버가 링크의 미리보기를 가져온다.", impact: "링크 제목과 미리보기가 표시된다." },
          { user: "다른 링크의 미리보기를 읽는다.", attacker: "서버의 요청 대상 검증 결함을 악용한다.", system: "서버가 접근 범위 안에 있는 내부 서비스로 요청을 보낸다.", impact: "외부 사용자 입력이 내부 통신에 영향을 준다." },
          { user: "같은 서비스를 이용하고 있다.", attacker: "서버의 네트워크 접근 범위를 악용한다.", system: "응답 전달이나 내부 기능 호출 여부는 서버 구성에 달려 있다.", impact: "내부 데이터가 노출되거나 내부 기능이 호출될 수 있다." },
        ],
        defense: "허용된 요청 대상을 검증하고, 송신 네트워크 정책으로 내부 서비스와 메타데이터 접근을 제한한다.",
      },
      {
        title: "안전하지 않은 역직렬화",
        surface: "외부 데이터와 애플리케이션 객체의 경계",
        interfaceName: "저장 설정 복원",
        resources: [
          { kind: "file", label: "저장 데이터" },
          { kind: "object", label: "객체 복원" },
          { kind: "server", label: "애플리케이션" },
        ],
        beats: [
          { user: "저장한 애플리케이션 설정을 불러온다.", attacker: "외부 데이터를 객체로 복원하는 기능을 노린다.", system: "서버가 정상 데이터를 애플리케이션 객체로 복원한다.", impact: "저장한 설정이 반영된다." },
          { user: "평소와 같은 방식으로 설정을 사용한다.", attacker: "신뢰하지 않는 객체 데이터의 처리를 악용한다.", system: "서버가 복원 가능한 객체 유형과 동작을 제한하지 않는다.", impact: "객체 복원 과정에서 의도하지 않은 동작이 발생한다." },
          { user: "설정이나 기능이 예상과 다르게 동작할 수 있다.", attacker: "객체 복원으로 유발된 동작을 악용한다.", system: "애플리케이션 프로세스의 권한 안에서 영향이 발생한다.", impact: "데이터 변조나 조건에 따라 서버 코드 실행으로 이어질 수 있다." },
        ],
        defense: "외부 데이터는 스키마가 명확한 데이터 형식으로 받고, 임의 객체 복원을 허용하지 않는다.",
      },
    ],
  },
  {
    period: "2020년대 ~ 현재",
    theme: "API·공급망·생성형 AI",
    device: "modern",
    scenes: [
      {
        title: "소프트웨어 공급망 공격",
        surface: "빌드부터 배포까지 이어지는 신뢰",
        interfaceName: "업데이트 관리자",
        resources: [
          { kind: "build", label: "빌드 환경" },
          { kind: "package", label: "공식 배포물" },
          { kind: "server", label: "설치 환경" },
        ],
        beats: [
          { user: "공식 업데이트를 확인한다.", attacker: "신뢰받는 소프트웨어의 배포 경로를 노린다.", system: "빌드와 배포를 거쳐 설치 파일을 제공한다.", impact: "공식 배포 경로가 신뢰를 받는다." },
          { user: "안내된 업데이트를 설치한다.", attacker: "빌드나 배포 과정에 악성 구성요소를 섞는다.", system: "변조된 코드가 정상 업데이트 경로로 전달된다.", impact: "여러 설치 환경이 같은 배포물에 노출된다." },
          { user: "업데이트 후 프로그램을 사용한다.", attacker: "변조된 구성요소로 시스템에 접근할 수 있다.", system: "설치된 코드가 프로그램의 권한으로 실행된다.", impact: "여러 조직에서 침해의 출발점이 생길 수 있다." },
        ],
        defense: "빌드 권한과 배포 권한을 최소화하고, 서명·빌드 출처를 검증하며, 배포본과 런타임에서 이상 징후를 감시한다.",
      },
      {
        title: "API 권한 우회 (BOLA/IDOR)",
        surface: "로그인과 객체 접근 권한의 경계",
        interfaceName: "모바일 주문 내역",
        resources: [
          { kind: "api", label: "주문 API" },
          { kind: "session", label: "객체 권한 검사" },
          { kind: "database", label: "주문 데이터" },
        ],
        beats: [
          { user: "내 주문 상세 화면을 연다.", attacker: "자신의 계정으로 서비스에 접속한다.", system: "API는 로그인한 요청을 받는다.", impact: "사용자에게 자신의 주문 내역이 표시된다." },
          { user: "배송 상태를 확인한다.", attacker: "객체 단위 인가 검사가 빠진 API를 악용한다.", system: "API는 로그인 상태만 확인하고 주문에 대한 접근 권한을 검증하지 않는다.", impact: "다른 사용자의 주문이 조회 범위에 들어간다." },
          { user: "본인의 주문 화면에는 이상이 없을 수 있다.", attacker: "권한 밖의 주문 데이터에 접근한다.", system: "API가 호출자에게 다른 계정의 주문을 반환한다.", impact: "주소나 구매 이력 등 개인정보가 노출될 수 있다." },
        ],
        defense: "서버에서 모든 조회·변경에 사용자와 객체의 권한을 확인하고, 다른 계정의 객체 접근이 거절되는지 테스트한다.",
      },
      {
        title: "클라우드 키 탈취",
        surface: "워크로드 자격증명과 IAM 권한",
        interfaceName: "클라우드 저장소",
        resources: [
          { kind: "key", label: "클라우드 키" },
          { kind: "session", label: "IAM 정책" },
          { kind: "cloud", label: "관리 자원" },
        ],
        beats: [
          { user: "클라우드에 문서를 저장한다.", attacker: "노출된 서비스 자격증명을 노린다.", system: "워크로드가 자격증명으로 클라우드 API를 호출한다.", impact: "정상 요청이 허용 범위에서 처리된다." },
          { user: "저장소를 평소처럼 사용한다.", attacker: "이미 노출된 키를 사용한다.", system: "클라우드가 키를 유효한 서비스 자격증명으로 인식한다.", impact: "키에 연결된 IAM 권한이 요청에 적용된다." },
          { user: "데이터 변경이나 낯선 접근을 발견할 수 있다.", attacker: "키에 부여된 권한을 악용한다.", system: "넓은 IAM 정책이 접근 가능한 자원의 범위를 키운다.", impact: "저장 데이터 노출이나 인프라 변경이 발생할 수 있다." },
        ],
        defense: "워크로드 역할에 단기 자격증명과 최소 권한을 적용한다. 키가 노출되면 폐기하고 감사 로그로 사용 범위를 조사한다.",
      },
      {
        title: "간접 프롬프트 인젝션",
        surface: "문서 내용과 AI 도구 권한의 경계",
        interfaceName: "AI 문서 요약",
        resources: [
          { kind: "file", label: "외부 문서" },
          { kind: "model", label: "AI 요약 모델" },
          { kind: "mail", label: "공유 도구" },
        ],
        beats: [
          { user: "AI에 외부 문서 요약을 맡긴다.", attacker: "AI가 처리할 외부 문서에 영향을 준다.", system: "모델이 사용자 요청과 문서 내용을 함께 읽는다.", impact: "사용자는 요약 결과를 기다린다." },
          { user: "외부로 데이터를 공유하라고 요청한 적이 없다.", attacker: "문서에 섞인 지시를 통해 모델의 판단에 영향을 준다.", system: "모델이 문서 속 내용을 작업 지시로 받아들인다.", impact: "요약 결과가 왜곡되거나 불필요한 도구 호출이 제안된다." },
          { user: "요약 결과를 확인한다.", attacker: "연결된 도구의 과도한 권한이 피해를 키울 수 있다.", system: "공유 도구에 권한이 있고 승인 절차가 없다면 외부 전송도 가능해진다.", impact: "도구 구성에 따라 잘못된 응답이나 정보 노출이 발생할 수 있다." },
        ],
        defense: "외부 문서를 신뢰하지 않는 데이터로 다루고, 도구에서 최소 권한·서버 측 인가·민감 작업 승인을 강제한다.",
      },
    ],
  },
];

export type AttackScene = Scene;
export type AttackDevice = Device;
export type AttackResourceKind = Resource["kind"];
