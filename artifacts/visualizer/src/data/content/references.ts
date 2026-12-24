import { artexReferences } from "./architectures/artex";
import type { ContentItem } from "./content-types";

export interface ContentReference {
  title: string;
  url: string;
}

// Curated background reading, not a claim that each visualization reproduces the linked implementation.
export const CONTENT_REFERENCES: Record<string, readonly ContentReference[]> = {
  "architecture:artex": artexReferences,
  "architecture:rust-migration": [
    {
      "title": "OpenAI · Scaling online storage (2026-09-11)",
      "url": "https://openai.com/index/scaling-storage-one-billion-users-part-one/"
    },
    {
      "title": "Anthropic · Migrating our Messages API to Rust (2026-11-25)",
      "url": "https://www.anthropic.com/research/migrating-api-to-rust"
    },
    {
      "title": "OTTO Tech · Rewriting OTTO in Rust (2026-08-18)",
      "url": "https://www.otto.de/jobs/en/blogs/techblog/rust-migration-lambdas-microservices/"
    },
    {
      "title": "GitGuardian · How We Migrated the Heart of Our Platform to Rust (2026-06-01)",
      "url": "https://blog.gitguardian.com/how-we-migrated-the-heart-of-our-platform-to-rust/"
    },
    {
      "title": "The Rust Book · Ownership",
      "url": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
    },
    {
      "title": "Rustonomicon · Data races",
      "url": "https://doc.rust-lang.org/nomicon/races.html"
    },
    {
      "title": "Python 3.14 · Garbage collector",
      "url": "https://docs.python.org/3.14/library/gc.html"
    },
    {
      "title": "Python 3.14 · Free threading",
      "url": "https://docs.python.org/3.14/howto/free-threading-python.html"
    },
    {
      "title": "Oracle · HotSpot GC tuning",
      "url": "https://docs.oracle.com/en/java/javase/25/gctuning/introduction-garbage-collection-tuning.html"
    },
    {
      "title": "Oracle · Java virtual threads",
      "url": "https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html"
    },
    {
      "title": "Oracle · JDK 25 changes and AOT profiling",
      "url": "https://docs.oracle.com/en/java/javase/25/migrate/significant-changes-jdk-25.html"
    },
    {
      "title": "PyO3 · Python bindings for Rust",
      "url": "https://pyo3.rs/"
    }
  ],
  "architecture:sms-alimtalk-delivery": [
    { title: "NHN Cloud · KakaoTalk Bizmessage 개요", url: "https://docs.nhncloud.com/ko/Notification/KakaoTalk%20Bizmessage/ko/Overview/" },
    { title: "NHN Cloud · 알림톡 기능과 템플릿", url: "https://docs.nhncloud.com/ko/Notification/KakaoTalk%20Bizmessage/ko/alimtalk-overview/" },
    { title: "NHN Cloud · 알림톡 발송 API v2.3", url: "https://docs.nhncloud.com/ko/Notification/KakaoTalk%20Bizmessage/ko/alimtalk-api-guide/" },
    { title: "NHN Cloud · 카카오 비즈메시지 Webhook 이벤트", url: "https://docs.nhncloud.com/ko/Notification/KakaoTalk%20Bizmessage/ko/webhook-api-guide/" },
    { title: "NHN Cloud · Notification Hub 메시지 API", url: "https://docs.nhncloud.com/ko/Notification/Notification%20Hub/ko/api-guide-v1x0/message/" },
    { title: "NHN Cloud · SMS 발신번호 및 전달 정책", url: "https://docs.nhncloud.com/ko/Notification/Notification%20Hub/ko/service-policy-and-precondition/sms/" },
    { title: "NHN Cloud · 알림톡 콘솔 대체발송 관리", url: "https://docs.nhncloud.com/ko/Notification/KakaoTalk%20Bizmessage/ko/alimtalk-console-guide/" },
    { title: "SOLAPI · 문자·알림톡 메시지 API", url: "https://solapi.com/developers/api/messages" },
    { title: "SOLAPI · 알림톡 SMS 대체발송 설정과 조건", url: "https://solapi.com/developers/api/messages-disablesms" },
    { title: "AWS · Transactional Outbox 설계 패턴", url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" },
    { title: "NHN Cloud · NHN Notification 도입 고객사 2023-06-12", url: "https://company.nhncloud.com/press/43?row=19&total=28" },
  ],
  "failure:use-after-free": [
    { title: "MITRE · CWE-416 정의, 영향과 완화", url: "https://cwe.mitre.org/data/definitions/416.html" },
    { title: "Clang · AddressSanitizer 탐지 범위와 보고서", url: "https://clang.llvm.org/docs/AddressSanitizer.html" },
    { title: "C++ Core Guidelines · R.20 소유권을 스마트 포인터로 표현", url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rr-owner" },
  ],
  "attack:java-security-nov2026": [
    {
      title: "Oracle · 2026년 11월 CSPU 위험도 표·적용 조건",
      url: "https://www.oracle.com/security-alerts/cspunov2026.html",
    },
    {
      title: "Oracle · CVE별 공개 설명",
      url: "https://www.oracle.com/security-alerts/cspunov2026verbose.html",
    },
    {
      title: "Calif · Java4Shell 발견 연구진 분석",
      url: "https://calif.io/java4shell/",
    },
    {
      title: "Red Hat · Base64 영향 환경과 임시 완화",
      url: "https://access.redhat.com/security/vulnerabilities/RHSB-2026-018",
    },
    {
      title: "Ubuntu · libxml2 원인과 백포트",
      url: "https://ubuntu.com/security/CVE-2026-86144",
    },
    {
      title: "Oracle · 수정 JDK 보안 기준표",
      url: "https://www.oracle.com/java/technologies/javase/27all-relnotes.html",
    },
    {
      title: "libxml2 · NVD 연결 패치·회귀 시험",
      url: "https://github.com/GNOME/libxml2/commit/b63cd517afecb76582dd9488c55e54ceaf50de61",
    },
    {
      title: "Oracle · JGSS 역할과 Kerberos 배경",
      url: "https://docs.oracle.com/en/java/javase/25/security/java-generic-security-services-java-gss-api1.html",
    },
    {
      title: "Oracle · JSSE의 TLS 채널·암호화·무결성",
      url: "https://docs.oracle.com/en/java/javase/25/security/java-secure-socket-extension-jsse-reference-guide.html",
    },
    ...["86144", "114938", "114939", "114940", "114941", "114942"].map(
      (id) => ({
        title: `NVD · CVE-2026-${id} · 본문·평가·영향 제품`,
        url: `https://nvd.nist.gov/vuln/detail/cve-2026-${id}`,
      }),
    ),
  ],
  "workflow:pdf-conversion": [
    { title: "Adobe SDK · 글꼴 임베딩·서브셋·라이선스", url: "https://developer.adobe.com/acrobat-pdfl-sdk/guides/pdfcreation/pdf-create-usingsettings" },
    { title: "Adobe · 삭제와 숨은 정보 제거", url: "https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/sanitize.html" },
    { title: "RFC 8118 · PDF 개요와 보안", url: "https://www.rfc-editor.org/rfc/rfc8118" },
    { title: "PDF Association · 기본 구조와 표준", url: "https://pdfa.org/download-area/cheat-sheets/Basics.pdf" },
    { title: "PDF Association · 내부 객체와 첨부파일", url: "https://pdfa.org/files-inside-pdf/" },
    { title: "Adobe · 스캔 PDF의 OCR", url: "https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html" },
    { title: "Adobe · 접근성과 태그", url: "https://helpx.adobe.com/acrobat/using/accessibility-features-pdfs.html" },
    { title: "Adobe · 암호와 보안 옵션", url: "https://helpx.adobe.com/acrobat/desktop/protect-documents/protect-with-passwords/security-options.html" },
    { title: "Adobe · 인증서 기반 디지털 서명", url: "https://helpx.adobe.com/acrobat/desktop/e-sign-documents/learn-about-signatures/digital-sign-overview.html" },
    { title: "Adobe · 디지털 서명 검증", url: "https://helpx.adobe.com/acrobat/using/validating-digital-signatures.html" },
    { title: "PDF Association · PDF/A FAQ", url: "https://pdfa.org/pdfa-faq/" },
  ],
  "algorithm:huffman-coding": [
    { title: "Princeton · Huffman 코딩", url: "https://algs4.cs.princeton.edu/55compression/" },
    { title: "RFC 1951 · DEFLATE", url: "https://www.rfc-editor.org/rfc/rfc1951.html" },
    { title: "RFC 1952 · gzip", url: "https://www.rfc-editor.org/rfc/rfc1952.html" },
    { title: "W3C · PNG", url: "https://www.w3.org/TR/png-3/" },
    { title: "ITU-T · JPEG T.81", url: "https://www.w3.org/Graphics/JPEG/itu-t81.pdf" },
  ],
  "algorithm:bloom-filter": [
    { title: "Redis · Bloom filter의 원리와 메모리·오탐률", url: "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/" },
    { title: "Redis · BF.RESERVE와 확장·용량 설정", url: "https://redis.io/docs/latest/commands/bf.reserve/" },
    { title: "Redis · BF.EXISTS 응답의 의미", url: "https://redis.io/docs/latest/commands/bf.exists/" },
    { title: "Redis · BF.ADD의 추가 결과와 중복 판정 한계", url: "https://redis.io/docs/latest/commands/bf.add/" },
    { title: "Redis · BF.INFO 운영 정보", url: "https://redis.io/docs/latest/commands/bf.info/" },
    { title: "Redis 8.0 · 블룸 필터 자료형 통합", url: "https://redis.io/docs/latest/operate/oss_and_stack/stack-with-enterprise/release-notes/redisce/redisos-8.0-release-notes/" },
  ],
  "workflow:search-indexing": [
    { title: "Google Search의 수집·색인·결과 제공", url: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
    { title: "Google noindex와 robots.txt", url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing" },
    { title: "Elastic 전문 검색과 역색인", url: "https://www.elastic.co/docs/solutions/search/full-text/how-full-text-works" },
    { title: "Elastic 검색 가능 시점과 refresh", url: "https://www.elastic.co/docs/manage-data/data-store/near-real-time-search" },
  ],
  "workflow:card-payment": [
    { title: "삼성증권 · 결제 산업과 국내 주요 PG (2025-06-04)", url: "https://www.samsungpop.com/common.do?cmd=down&contentType=application%2Fpdf&fileName=2020%2F2025060417020577K_02_04.pdf&inlineYn=Y&saveKey=research.pdf" },
    { title: "토스페이먼츠 · 인증과 서버 승인 흐름", url: "https://docs.tosspayments.com/guides/v2/get-started/payment-flow" },
    { title: "토스페이먼츠 · 멱등키와 API 인증", url: "https://docs.tosspayments.com/reference/using-api/authorization" },
    { title: "토스페이먼츠 · 웹훅 이벤트와 검증", url: "https://docs.tosspayments.com/reference/using-api/webhook-events" },
    { title: "토스페이먼츠 · 거래 조회와 정산 대사", url: "https://docs.tosspayments.com/reference" },
    { title: "KG이니시스 · 표준결제와 망취소 조건", url: "https://manual.inicis.com/pay/stdpay_pc.html" },
    { title: "AWS · Transactional Outbox 설계", url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" },
    { title: "OWASP · 거래 인가 보안", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html" },
    { title: "PCI SSC · 승인 후 CVC·CVV 저장 금지", url: "https://www.pcisecuritystandards.org/faqs/1280/" },
    { title: "PCI SSC · 결제 페이지 스크립트 통제", url: "https://www.pcisecuritystandards.org/faqs/1581/" },
    { title: "NHN KCP · 공식 기업소개", url: "https://www.kcp.co.kr/companyIntroduction/" },
    { title: "NHN KCP · 회사소개서 (2022년 12월 점유율 기준)", url: "https://kcp.co.kr/down/NHNKCP_COMPANY_INTRO.pdf" },
    { title: "NICE PAY · 결제 서비스 안내", url: "https://www.nicepay.co.kr/apply/guide/fee.do" },
    { title: "KIS정보통신 · 카드 VAN 서비스", url: "https://www.kisvan.co.kr/sub01_02_01.jsp" },
    { title: "KSNET · VAN 서비스 약관", url: "https://www.ksnet.co.kr/Useguide/van%EC%84%9C%EB%B9%84%EC%8A%A4%EC%9D%B4%EC%9A%A9%EC%95%BD%EA%B4%80" },
    { title: "NAVER · 2025년 4분기 결제액 발표", url: "https://navercorp.com/media/pressReleasesDetail?seq=34325" },
    { title: "카카오페이 · 2025년 연간 실적 (전체 거래액과 결제 구분)", url: "https://www.kakaopay.com/news/pr_detail?id=704&page=1" },
    { title: "삼성 · 삼성월렛 결제 안내", url: "https://www.samsung.com/sec/apps/samsung-wallet/serviceguide-payment/" },
    { title: "한국은행 · 2025년중 전자지급서비스 이용현황 (2026-03-20)", url: "https://www.bok.or.kr/portal/bbs/B0000502/view.do?depth=201265&menuNo=201265&nttId=10097038&oldMenuNo=201150&programType=newsData&relate=Y" },
  ],
  "architecture:instagram": [
    { title: "GraphQLConf · Instagram 서버와 연합 GraphQL 스키마 (2026)", url: "https://graphql.org/conf/2026/schedule/db3a6a6b83a936623e0ac45938bbb7ef/" },
    { title: "Engineering at Meta · Instagram 추천 시스템과 랭킹 단계 (2025)", url: "https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/" },
    { title: "Engineering at Meta · Instagram Explore 후보 조회와 재정렬 (2023)", url: "https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/" },
    { title: "Engineering at Meta · 릴스의 AV1 및 적응형 재생 (2023)", url: "https://engineering.fb.com/2023/02/21/video-engineering/av1-codec-facebook-instagram-reels/" },
    { title: "Engineering at Meta · 영상 업로드·변환·재생의 세 단계 (2025)", url: "https://engineering.fb.com/2025/11/17/ios/enhancing-hdr-on-instagram-for-ios-with-dolby-vision/" },
    { title: "Instagram Engineering · 초기 인프라와 피드 fan-out (2011)", url: "https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad" },
    { title: "Instagram Engineering · 멀티 데이터센터와 지역별 캐시 (2015)", url: "https://medium.com/instagram-engineering/instagration-pt-2-scaling-our-infrastructure-to-multiple-data-centers-5745cbad7834" },
    { title: "FTC 공개 기록 · Instagram의 TAO 이전", url: "https://search.ftc.gov/system/files/ftc_gov/pdf/FTCReplytoMetaResponse-CounterstatementofMaterialFacts.pdf" },
    { title: "Instagram Engineering · Cassandra의 활용과 읽기 지연 개선 (2018)", url: "https://medium.com/instagram-engineering/open-sourcing-a-10x-reduction-in-apache-cassandra-tail-latency-d64f86b43589" },
    { title: "Instagram Engineering · 검색 인프라의 Unicorn 이전 (2015)", url: "https://medium.com/instagram-engineering/search-architecture-eeb34a936d3a" },
    { title: "Engineering at Meta · 데스크톱 웹 DM의 REST와 MQTT (2022)", url: "https://engineering.fb.com/2022/07/26/web/launching-instagram-messaging-on-desktop/" },
    { title: "Engineering at Meta · Instagram 알림 랭킹 (2025)", url: "https://engineering.fb.com/2025/09/02/ml-applications/a-new-ranking-framework-for-better-notification-quality-on-instagram/" },
    { title: "Engineering at Meta · FOQS와 Scribe를 사용하는 비동기 처리 (2023)", url: "https://engineering.fb.com/2023/01/31/production-engineering/meta-asynchronous-computing/" },
    { title: "Engineering at Meta · Twine 클러스터 관리 (2019)", url: "https://engineering.fb.com/2019/06/06/data-center-engineering/twine/" },
  ],
  "architecture:shopify": [
    { title: "Shopify · Storefront GraphQL API", url: "https://shopify.dev/docs/api/storefront/latest" },
    { title: "Shopify · Cart와 Checkout 연결", url: "https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage" },
    { title: "Shopify · 앱 API와 확장 지점", url: "https://shopify.dev/docs/apps/build/apis" },
    { title: "Shopify · Product Create (Admin GraphQL)", url: "https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreate" },
    { title: "Shopify · Variant Bulk Create", url: "https://shopify.dev/docs/api/admin-graphql/latest/mutations/productVariantsBulkCreate" },
    { title: "Shopify · Inventory Item", url: "https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem" },
    { title: "Shopify · 위치별 InventoryLevel", url: "https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryLevel" },
    { title: "Shopify · FulfillmentOrder와 출고 위치", url: "https://shopify.dev/docs/api/admin-graphql/latest/objects/FulfillmentOrder" },
    { title: "Shopify · Checkout Extensions", url: "https://shopify.dev/docs/apps/build/checkout/technologies" },
    { title: "Shopify · Webhooks", url: "https://shopify.dev/docs/apps/build/webhooks" },
    { title: "Shopify · 웹훅 검증 및 중복 처리", url: "https://shopify.dev/docs/apps/build/webhooks/verify-deliveries" },
    { title: "1mm · 한국 브랜드 cepolab 일본몰 구축", url: "https://www.1mm.tokyo.jp/en/shopify/development/work-cases/cepolab" },
    { title: "Disrupt · Biodance 글로벌 Shopify 구축", url: "https://www.disrupt.co.kr/case-studies/biodance" },
    { title: "Shopify · Allbirds 운영 사례", url: "https://www.shopify.com/case-studies/allbirds" },
    { title: "Shopify · Shopify Plus 도입 브랜드", url: "https://www.shopify.com/enterprise/blog/brands-using-shopify-plus" },
  ],
  "workflow:web-infrastructure-evolution": [
    { title: "YouTube · 전용 영상 트랜스코딩 VCU (2021-04-21)", url: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/" },
    { title: "Google · Global Cache와 엣지 네트워크 (게시일 미표기)", url: "https://peering.google.com/static/js/site/modules/pages/infrastructure.html" },
    { title: "CNCF · YouTube에서 시작한 Vitess (2018-02-05)", url: "https://www.cncf.io/blog/2018/02/05/cncf-host-vitess/" },
    { title: "Instagram · Redis와 사진 샤드 조회 (2011-11-01)", url: "https://medium.com/instagram-engineering/storing-hundreds-of-millions-of-simple-key-value-pairs-in-redis-1091ae80f74c" },
    { title: "Instagram · PostgreSQL 확장 (2013-01-17)", url: "https://medium.com/instagram-engineering/handling-growth-with-postgres-5-tips-from-instagram-d5d7e7ffdfcb" },
    { title: "Meta · Instagram 영상 인코딩 (2022-11-04)", url: "https://engineering.fb.com/2022/11/04/video-engineering/instagram-video-processing-encoding-reduction/" },
    { title: "Meta · Instagram Explore 추천 (2023-08-09)", url: "https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/" },
    { title: "Netflix · Open Connect (2021)", url: "https://openconnect.netflix.com/Open-Connect-Briefing-Paper.pdf" },
    { title: "Netflix · 멀티 리전 클라우드 이전 (2016-02-12)", url: "https://about.netflix.com/en/news/completing-the-netflix-cloud-migration" },
    { title: "Netflix TechBlog · 타임아웃과 의존성 격리 (2012-02-29)", url: "https://netflixtechblog.com/fault-tolerance-in-a-high-volume-distributed-system-91ab4faae74a" },
    { title: "Netflix TechBlog · Chaos Kong과 리전 우회 (2015-09-25)", url: "https://netflixtechblog.com/chaos-engineering-upgraded-878d341f15fa" },
    { title: "Azure Architecture Center · Cache-Aside", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside" },
    { title: "Azure Architecture Center · Queue-Based Load Leveling", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling" },
    { title: "Azure Architecture Center · CQRS", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs" },
    { title: "PostgreSQL · Hot Standby와 복제 시점", url: "https://www.postgresql.org/docs/current/hot-standby.html" },
    { title: "Kubernetes · Deployment와 Rolling Update", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
    { title: "NIST SP 800-207 · Zero Trust Architecture", url: "https://csrc.nist.gov/pubs/sp/800/207/final" },
  ],
  "workflow:discord-voice-chat": [
    { title: "Discord Voice API · Voice Gateway, RTP와 UDP", url: "https://docs.discord.com/developers/topics/voice-connections" },
    { title: "Discord 엔지니어링 · 음성 세션과 SFU 운영", url: "https://discord.com/blog/behind-the-scenes-of-the-3-25-26-voice-outage" },
    { title: "Discord 엔지니어링 · WebRTC와 SFU", url: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc" },
    { title: "Discord · DAVE 프로토콜 명세", url: "https://github.com/discord/dave-protocol/blob/main/protocol.md" },
    { title: "Discord · 일반 음성 통화의 DAVE 적용 범위", url: "https://support.discord.com/hc/en-us/articles/38749827197591-A-V-E2EE-Enforcement-for-Non-Stage-Voice-Calls" },
    { title: "RFC 7587 · RTP의 Opus 페이로드", url: "https://www.rfc-editor.org/rfc/rfc7587.html" },
    { title: "WebRTC NetEq · 지터 버퍼와 손실 은폐", url: "https://webrtc.googlesource.com/src/+/refs/heads/main/modules/audio_coding/neteq/g3doc/index.md" },
    { title: "MDN · 디지털 오디오와 샘플링", url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Audio_concepts" },
  ],
  "workflow:neural-machine-translation": [
    { title: "Vaswani et al. · Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
    { title: "TensorFlow · Transformer 번역 모델 학습과 추론", url: "https://www.tensorflow.org/text/tutorials/transformer" },
    { title: "Sennrich et al. · 서브워드 기반 신경망 번역", url: "https://aclanthology.org/P16-1162/" },
    { title: "Google Research · GNMT와 Beam Search", url: "https://research.google/pubs/googles-neural-machine-translation-system-bridging-the-gap-between-human-and-machine-translation/" },
    { title: "Brown et al. · Language Models are Few-Shot Learners", url: "https://arxiv.org/abs/2005.14165" },
  ],
  "workflow:decision-model": [
    { title: "TypeSafe 공식 문서 · Jev와 질문 유형", url: "https://docs.typesafe.ai/introduction" },
    { title: "TypeSafe 공식 발표 · System One 모델과 Jev", url: "https://typesafe.ai/blog/introducing-system-one-models-and-jev" },
    { title: "TypeSafe 공식 문서 · 확률과 Confidence", url: "https://docs.typesafe.ai/confidence" },
    { title: "OpenAI 공식 문서 · Decisions API", url: "https://developers.openai.com/api/docs/guides/decisions" },
    { title: "OpenAI 공식 발표 · Decisions API 정식 제공", url: "https://openai.com/index/decisions-api/" },
    { title: "OpenAI 공식 문서 · Structured Outputs", url: "https://developers.openai.com/api/docs/guides/structured-outputs" },
    { title: "Hugging Face 커뮤니티 · Decisions API 프리뷰 해설", url: "https://huggingface.co/blog/sora-2/what-is-decisions-api-openais-fast-decision-layer" },
  ],
  "workflow:captcha": [{ title: "Google reCAPTCHA 서버 검증", url: "https://developers.google.com/recaptcha/docs/verify" }],
  "workflow:mcp-tool-call": [{ title: "Model Context Protocol 공식 명세", url: "https://modelcontextprotocol.io/specification" }],
  "workflow:framework-rendering": [{ title: "React 렌더링과 커밋 과정", url: "https://react.dev/learn/render-and-commit" }],
  "workflow:google-dns": [{ title: "Google Public DNS 소개", url: "https://developers.google.com/speed/public-dns/docs/intro" }],
  "workflow:rest-vs-grpc": [{ title: "gRPC 소개", url: "https://grpc.io/docs/what-is-grpc/introduction/" }],
  "workflow:cicd": [{ title: "GitHub Actions 문서", url: "https://docs.github.com/en/actions" }],
  "workflow:docker-before-after": [{ title: "Dockerfile HEALTHCHECK 명세", url: "https://docs.docker.com/reference/dockerfile/#healthcheck" }],
  "workflow:k8s-before-after": [{ title: "Kubernetes Deployment 문서", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" }],
  "workflow:oauth-flow": [
    { title: "OpenID Connect Core 1.0 · Authorization Code Flow", url: "https://openid.net/specs/openid-connect-core-1_0.html#CodeFlowAuth" },
    { title: "PKCE · RFC 7636", url: "https://www.rfc-editor.org/rfc/rfc7636#section-4" },
    { title: "OAuth 2.0 보안 권고 · RFC 9700", url: "https://www.rfc-editor.org/rfc/rfc9700#section-2.1" },
  ],
  "workflow:jwt-vs-session": [{ title: "JSON Web Token RFC 7519", url: "https://www.rfc-editor.org/rfc/rfc7519" }],
  "workflow:realtime-protocols": [{ title: "MDN Server-sent events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events" }],
  "workflow:websocket-chat-security": [
    { title: "WebSocket 프로토콜 · RFC 6455", url: "https://www.rfc-editor.org/rfc/rfc6455.html" },
    { title: "OWASP WebSocket 보안 가이드", url: "https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html" },
    { title: "OWASP XSS 방어 가이드", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
  ],
  "workflow:https-handshake": [{ title: "TLS 1.3 RFC 8446", url: "https://www.rfc-editor.org/rfc/rfc8446" }],
  "workflow:api-gateway": [{ title: "HTTP 429 RFC 6585", url: "https://www.rfc-editor.org/rfc/rfc6585#section-4" }],
  "workflow:message-queue-event-driven": [{ title: "RabbitMQ 공식 튜토리얼", url: "https://www.rabbitmq.com/tutorials" }],
  "workflow:event-driven-vs-polling": [{ title: "Microsoft 이벤트 기반 아키텍처", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven" }],
  "workflow:monolith-vs-msa": [{ title: "Microsoft 마이크로서비스 아키텍처", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices" }],
  "workflow:cap-theorem": [{ title: "CAP 정리 개요", url: "https://en.wikipedia.org/wiki/CAP_theorem" }],
  "workflow:global-post-retrieval": [
    { title: "RFC 9111 · HTTP 캐싱, 신선도와 재검증", url: "https://www.rfc-editor.org/rfc/rfc9111.html" },
    { title: "Cloudflare · CDN 캐시 응답 상태", url: "https://developers.cloudflare.com/cache/concepts/cache-responses/" },
    { title: "Microsoft Azure · 리전 간 네트워크 RTT 통계", url: "https://learn.microsoft.com/en-us/azure/networking/azure-network-latency?tabs=AsiaPacific" },
    { title: "Carnegie Mellon 15-445 · 메모리·스토리지 접근 시간 비교", url: "https://15445.courses.cs.cmu.edu/fall2023/slides/03-storage1.pdf#page=13" },
    { title: "PostgreSQL · EXPLAIN과 BUFFERS 읽기", url: "https://www.postgresql.org/docs/current/using-explain.html" },
    { title: "web.dev · TTFB의 측정 범위", url: "https://web.dev/articles/ttfb" },
    { title: "W3C · Server Timing", url: "https://www.w3.org/TR/server-timing/" },
  ],
  "workflow:db-indexing": [{ title: "PostgreSQL 인덱스 개요", url: "https://www.postgresql.org/docs/current/indexes.html" }],
  "workflow:proxy-vs-reverse-proxy": [{ title: "MDN 프록시 서버와 터널링", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling" }],
  "workflow:virtual-threads": [{ title: "Oracle Java 가상 스레드", url: "https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html" }],
  "workflow:messenger-file-transfer": [{ title: "Amazon S3 멀티파트 업로드", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html" }],
  "workflow:react-architecture": [{ title: "React 렌더링과 커밋 과정", url: "https://react.dev/learn/render-and-commit" }],
  "workflow:load-balancing-consistent-hashing": [{ title: "Consistent hashing 개념", url: "https://en.wikipedia.org/wiki/Consistent_hashing" }],
  "workflow:cdn-cache-invalidation": [{ title: "HTTP 캐싱 MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching" }],
  "workflow:android-local-first-finance": [{ title: "Android Offline-first 데이터 아키텍처", url: "https://developer.android.com/topic/architecture/data-layer/offline-first" }],
  "workflow:db-replication-sharding": [{ title: "PostgreSQL 고가용성과 복제", url: "https://www.postgresql.org/docs/current/high-availability.html" }],
  "workflow:distributed-transactions-2pc-saga": [{ title: "Microsoft Saga 패턴", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/saga" }],
  "algorithm:sieve-of-eratosthenes": [{ title: "CP-Algorithms 에라토스테네스의 체", url: "https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html" }],
  "algorithm:bubble-sort": [{ title: "Princeton Algorithms 기초 정렬", url: "https://algs4.cs.princeton.edu/21elementary/" }],
  "algorithm:selection-sort": [{ title: "Princeton Algorithms 선택 정렬", url: "https://algs4.cs.princeton.edu/21elementary/" }],
  "algorithm:insertion-sort": [{ title: "Princeton Algorithms 삽입 정렬", url: "https://algs4.cs.princeton.edu/21elementary/" }],
  "algorithm:merge-sort": [{ title: "Princeton Algorithms 병합 정렬", url: "https://algs4.cs.princeton.edu/22mergesort/" }],
  "algorithm:quick-sort": [{ title: "Princeton Algorithms 퀵 정렬", url: "https://algs4.cs.princeton.edu/23quicksort/" }],
  "algorithm:heap-sort": [{ title: "Princeton Algorithms 우선순위 큐와 힙", url: "https://algs4.cs.princeton.edu/24pq/" }],
  "algorithm:counting-sort": [{ title: "계수 정렬 개요", url: "https://en.wikipedia.org/wiki/Counting_sort" }],
  "algorithm:radix-sort": [{ title: "Princeton Algorithms 문자열 정렬과 기수 정렬", url: "https://algs4.cs.princeton.edu/51radix/" }],
  "algorithm:dfs-vs-bfs": [{ title: "Princeton Algorithms 그래프 탐색", url: "https://algs4.cs.princeton.edu/41graph/" }],
  "algorithm:dijkstra": [{ title: "CP-Algorithms 다익스트라", url: "https://cp-algorithms.com/graph/dijkstra.html" }],
  "algorithm:knapsack": [{ title: "CP-Algorithms 0/1 Knapsack", url: "https://cp-algorithms.com/dynamic_programming/knapsack.html" }],
  "algorithm:b-plus-tree": [{ title: "PostgreSQL B-Tree 인덱스", url: "https://www.postgresql.org/docs/current/btree.html" }],
  "algorithm:cache-replacement": [{ title: "OSTEP 운영체제 교재", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" }],
  "algorithm:scheduling": [{ title: "OSTEP CPU 스케줄링 교재", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" }],
  "algorithm:trie": [{ title: "Princeton Algorithms Tries", url: "https://algs4.cs.princeton.edu/52trie/" }],
  "algorithm:binary-search-lower-upper-bound": [{ title: "CP-Algorithms 이진 탐색", url: "https://cp-algorithms.com/num_methods/binary_search.html" }],
  "algorithm:prefix-sum-segment-tree": [
    { title: "USACO Guide 누적합", url: "https://usaco.guide/silver/prefix-sums" },
    { title: "CP-Algorithms 세그먼트 트리", url: "https://cp-algorithms.com/data_structures/segment_tree.html" },
  ],
  "attack:attack-evolution": [
    { title: "CERT/CC · 2000년 IIS Directory Traversal", url: "https://kb.cert.org/vuls/id/111677" },
    { title: "CAIDA · 2001년 Code Red 관측", url: "https://www.caida.org/archive/code-red/" },
    { title: "OWASP · 웹 애플리케이션 위험 목록의 연도별 변화", url: "https://owasp.github.io/www-chapter-seoul/assets/files/2025%20Dec%20%ED%99%8D%EC%84%B1%EC%A7%84%20-%20OWASP%20Top%20Ten%202025%20-%20%EB%B0%94%EB%80%8C%EC%A7%80%20%EC%95%8A%EC%9D%80%20%EA%B2%83%EA%B3%BC%20%EB%B0%94%EB%80%90%20%EA%B2%83.pdf" },
    { title: "OWASP · Credential Stuffing 방어", url: "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html" },
    { title: "영국 감사원 · WannaCry와 NHS 피해", url: "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/" },
    { title: "CISA · SolarWinds Orion 침해 대응 보고서", url: "https://www.cisa.gov/sites/default/files/publications/AR21-133A_Remediating_Networks_Affected_by_the_SolarWinds_and_Active_Directory_M365_Compromise%20%281%29.pdf" },
    { title: "OWASP API Security · Broken Object-Level Authorization", url: "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/" },
    { title: "AWS · IAM 보안 모범 사례", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    { title: "OWASP GenAI · Prompt Injection", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
    { title: "OWASP GenAI · AI 도구의 과도한 권한", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
    { title: "영국 NCSC · 2026년 12월 AI와 사이버 위협 평가", url: "https://www.ncsc.gov.uk/blogs/major-step-change-in-ais-offensive-cyber-capability-demands-response" },
  ],
  "attack:ransomware": [
    { title: "Microsoft Security · WannaCry의 확산과 킬 스위치 분석", url: "https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/" },
    { title: "Microsoft · Windows SMB 보안 업데이트 MS17-010", url: "https://learn.microsoft.com/en-us/security-updates/SecurityBulletins/2017/ms17-010" },
    { title: "영국 감사원 · WannaCry와 NHS 피해 조사", url: "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/" },
    { title: "CISA · StopRansomware 예방 및 대응 가이드", url: "https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf" },
    { title: "영국 NCSC · 랜섬웨어 대응과 백업 검증", url: "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks" },
    { title: "Europol · WannaCry 복구 선택지와 WanaKiwi의 한계", url: "https://www.europol.europa.eu/wannacry-ransomware" },
  ],
  "attack:log4shell": [{ title: "Apache Log4j 보안 공지", url: "https://logging.apache.org/security.html" }],
  "attack:nikke-supply-chain-attack": [
    { title: "NIKKE 공식 공지 · PC 런처 보안 사고 및 후속 조치", url: "https://game.naver.com/lounge/nikke/board/detail/8412545" },
    { title: "NIKKE 공식 공지 · PC 런처 수동 점검 안내", url: "https://game.naver.com/lounge/nikke/board/detail/8412547" },
    { title: "MotherSphere · 런처 변조와 K2F 기술 분석", url: "https://github.com/MotherSphere/NIKKE-Launcher-Check/blob/main/docs/incident.md" },
    { title: "SpringZali · 공개 단말 포렌식 보고서", url: "https://github.com/SpringZali/nikke-launcher-triage/blob/main/community/INCIDENT_FORENSIC_REPORT_PUBLIC.md" },
    { title: "MITRE ATT&CK · 소프트웨어 공급망 공격 T1195.002", url: "https://attack.mitre.org/techniques/T1195/002/" },
    { title: "NIST SSDF · 소프트웨어 개발과 릴리스 보안", url: "https://csrc.nist.gov/pubs/sp/800/218/final" },
  ],
  "attack:php2shell": [{ title: "PHP 공식 보안 발표", url: "https://www.php.net/archive/2026.php" }],
  "attack:redis-security-2026": [{ title: "Redis 공식 2026 보안 권고", url: "https://redis.io/blog/security-advisory-cve202623479-cve202625243-cve-2026-25588-cve202625589-cve-2026-23631/" }],
  "attack:cve-2026-43499": [
    { title: "Linux CNA · CVE-2026-43499", url: "https://www.cve.org/CVERecord?id=CVE-2026-43499" },
    { title: "리눅스 커널 팀 · 후속 회귀 CVE-2026-53163", url: "https://lists.openwall.net/linux-cve-announce/2026/06/25/20" },
    { title: "KrCERT/CC · Linux 보안 업데이트 권고", url: "https://www.krcert.or.kr/kr/bbs/view.do?bbsId=B0000133&menuNo=205020&nttId=72268" },
  ],
};

export function getContentReferences(item: Pick<ContentItem, "category" | "slug">): readonly ContentReference[] {
  return CONTENT_REFERENCES[`${item.category}:${item.slug}`] ?? [];
}
