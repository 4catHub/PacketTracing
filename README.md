# PacketTracing

<img src="artifacts/visualizer/public/logo.png" alt="PacketTracing 로고" width="80">

네트워크 요청이 어디로 이동하는지, 알고리즘이 데이터를 어떻게 바꾸는지, 서비스의 구성요소가 어떻게 연결되는지 브라우저에서 탐색하는 한국어 인터랙티브 학습 사이트입니다. 기술의 동작과 구조를 시각화와 해설로 풀어낸 개인 프로젝트입니다.

**[PackeTracing에서 주제 둘러보기](https://packetracing.4d4cat.com/)**

## 어떤 주제를 다루나요?

| 분야 | 살펴보는 내용 | 대표 페이지 |
| --- | --- | --- |
| 네트워크 | 요청과 데이터가 구성요소를 거치는 순서 | [MCP 연결과 도구 호출](https://packetracing.4d4cat.com/workflows/mcp-tool-call) |
| 공격기법 | 보안 취약점의 원인, 사고의 진행과 대응 | [랜섬웨어와 워너크라이](https://packetracing.4d4cat.com/attacks/ransomware) |
| 장애 | 정상 동작이 깨지는 지점과 증상, 진단 방법 | [Use After Free](https://packetracing.4d4cat.com/failures/use-after-free) |
| 알고리즘 | 연산 순서와 단계마다 달라지는 데이터 상태 | [버블 정렬](https://packetracing.4d4cat.com/algorithms/bubble-sort) |
| 아키텍처 | 서비스와 플랫폼의 구성요소, 역할, 연결 관계 | [Shopify 아키텍처](https://packetracing.4d4cat.com/architectures/shopify) |

## 어떤 방식으로 살펴보나요?

- **동작 흐름** — 단계별 시각화로 요청이 이동하는 경로와 데이터나 시스템 상태가 바뀌는 지점을 따라갑니다.
- **구성 구조** — 아키텍처 맵에서 구성요소를 눌러 역할과 연결 관계를 확인합니다.

시각화 아래에서 각 단계나 구성요소가 의미하는 바를 해설과 사례로 살펴볼 수 있습니다.

### 시각화 예시 · MCP 도구 호출

연결과 도구 탐색이 끝난 뒤, 모델이 도구를 제안하고 MCP 클라이언트가 실제로 호출하는 구간입니다.

```mermaid
sequenceDiagram
    participant Host as 호스트 앱
    participant Model as LLM
    participant Client as MCP 클라이언트
    participant Server as MCP 서버
    Host->>Model: 질문과 도구 정의 전달
    Model-->>Host: 도구와 인자 제안
    Host->>Client: 허용된 실행 요청을 전달
    Client->>Server: tools/call
    Server-->>Client: 도구 결과 반환
    Client-->>Host: 도구 결과 전달
    Host->>Model: 답변에 사용할 도구 결과 전달
    Model-->>Host: 최종 답변 반환
```
