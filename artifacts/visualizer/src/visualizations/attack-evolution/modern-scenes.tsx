import {
  At, Capsule, CodeTile, Cursor, Flag, Label, Lines, Lock, Rail, Rack, ReceivingTray, Row, Sheet, Window,
  cue, glide, shift, type ArtFrame, type Point, type Tone,
} from "./art";

function PackageBox({ point, closed, tone = "neutral", scale = 1, object }: {
  point: Point; closed: number; tone?: Tone; scale?: number; object?: string;
}) {
  return (
    <At point={point} scale={scale} object={object}>
      <path d="m-34-10 34-15 34 15v33L0 38l-34-15Z" className="ae-frame" data-tone={tone} />
      <path d="M-34-10 0 5 34-10M0 5v33" className="ae-glyph" data-tone={tone} />
      <path d="M-35-10 0-26 35-10 0 5Z" className="ae-lid" data-tone={tone}
        transform={`translate(0 ${-18 * (1 - closed)}) rotate(${-12 * (1 - closed)})`} />
      <path d="m8 15 13-6" className="ae-glyph" data-tone={tone} />
    </At>
  );
}

export function SoftwareSupplyChain(frame: ArtFrame) {
  const { compact } = frame;
  const upstream: Point = compact ? [188, 60] : [166, 146];
  const build: Point = compact ? [188, 211] : [472, 161];
  const installs: Point[] = compact ? [[91, 337], [285, 337]] : [[782, 96], [782, 236]];
  const packageHeight = compact ? -4 : 0;
  const packageCenter = shift(build, 0, packageHeight);
  const target = (point: Point) => shift(point, 21, 12);
  const normal = cue(frame, 0, .33, .92);
  const insertion = cue(frame, 1, .06, .54);
  const conceal = cue(frame, 1, .30, .62);
  const close = cue(frame, 1, .61, .91);
  const spread = [cue(frame, 2, .06, .76), cue(frame, 2, .23, .96)];

  return (
    <>
      <Rail points={[upstream, packageCenter]} amount={insertion} tone="risk" dashed />
      {installs.map((point, index) => (
        <Rail key={index} points={[packageCenter, target(point)]}
          amount={frame.phase === 2 ? spread[index] : index === 0 ? normal : 0}
          tone={frame.phase === 2 ? "risk" : "normal"} />
      ))}
      <Window point={upstream} label="외부 구성요소" width={compact ? 151 : 178} height={82}>
        <Row point={[-17, -4]} width={80} />
        <Row point={[11, 18]} width={85} />
      </Window>
      {frame.phase === 0 && <CodeTile point={shift(upstream, 47, 24)} scale={.75} object="external-component" />}
      <At point={build}>
        <rect x="-73" y="-59" width="146" height="112" rx="10" className="ae-frame" />
        <path d="M-60 38h120" className="ae-line" />
        <Label point={[0, 69]} outside>공식 빌드</Label>
      </At>
      <PackageBox point={packageCenter} closed={frame.phase === 0 ? 1 : close}
        tone={frame.phase === 2 ? "risk" : "neutral"} />
      {frame.phase === 1 && (
        <CodeTile point={glide(shift(upstream, 47, 24), shift(packageCenter, 0, 5), insertion, 39)}
          opacity={1 - conceal} scale={1 - .66 * conceal} object="concealed-build-code" />
      )}
      {installs.map((point, index) => (
        <Window key={index} point={point} width={compact ? 147 : 174} height={84}
          label={index === 0 ? "설치 환경 A" : "설치 환경 B"}
          tone={spread[index] > .98 ? "risk" : index === 0 && normal > .75 ? "normal" : "neutral"}>
          <Lines x={-51} y={-4} widths={[43, 29, 38]} tone={index === 0 ? "normal" : "neutral"} />
          {frame.phase < 2 && index === 0 && normal === 1 && <PackageBox point={[21, 12]} closed={1} scale={.41} tone="normal" />}
          {spread[index] === 1 && <PackageBox point={[21, 12]} closed={1} scale={.41} tone="risk" />}
        </Window>
      ))}
      <Cursor point={glide(shift(installs[0], 47, 24), shift(installs[0], 32, 16), normal)} />
      {frame.phase === 0 && normal > 0 && normal < 1 && (
        <PackageBox point={glide(packageCenter, target(installs[0]), normal, 19)}
          closed={1} tone="normal" scale={1 - .59 * normal} object="normal-release" />
      )}
      {installs.map((point, index) => spread[index] > 0 && spread[index] < 1 && (
        <PackageBox key={index} point={glide(packageCenter, target(point), spread[index], index === 0 ? 28 : 12)}
          closed={1} tone="risk" scale={.91 - .5 * spread[index]} object="affected-release" />
      ))}
      <Flag point={compact ? [188, 137] : [471, 54]} label="코드가 배포물 안에 포함됨" width={202}
        tone="risk" opacity={close} />
    </>
  );
}

export function BrokenObjectAuthorization(frame: ArtFrame) {
  const { compact } = frame;
  const own: Point = compact ? [94, 83] : [747, 83];
  const other: Point = compact ? [283, 83] : [747, 239];
  const gate: Point = compact ? [188, 207] : [473, 161];
  const account: Point = compact ? [92, 342] : [151, 91];
  const inbox: Point = compact ? [283, 325] : [151, 237];
  const ownResult = shift(account, 0, 10);
  const wrongResult = shift(inbox, 0, 3);
  const validGate = shift(gate, compact ? -42 : 0, compact ? -25 : -64);
  const missingGate = shift(gate, compact ? 45 : 0, compact ? 22 : 64);
  const ownRead = cue(frame, 0, .09, .89);
  const open = cue(frame, 1, .28, .82);
  const spill = cue(frame, 2, .11, .88);

  return (
    <>
      <Rail points={[own, validGate, ownResult]} amount={ownRead} />
      <Rail points={[other, missingGate, wrongResult]} amount={spill} tone="risk" dashed />
      <At point={own}>
        <rect x="-59" y="-33" width="118" height="66" rx="8" className="ae-frame" data-tone="normal" />
        <Row point={[0, 0]} tone="normal" />
        <Label point={[0, 50]}>내 주문</Label>
      </At>
      <At point={other}>
        <rect x="-59" y="-33" width="118" height="66" rx="8" className="ae-frame" data-tone={open > .75 ? "risk" : "neutral"} />
        <Row point={[0, 0]} tone={open > .75 ? "risk" : "neutral"} />
        <Label point={[0, 50]}>다른 계정 주문</Label>
      </At>
      <At point={gate}>
        <rect x={compact ? -89 : -67} y={compact ? -52 : -111} width={compact ? 178 : 134}
          height={compact ? 97 : 221} rx="10" className="ae-frame" />
        <Label point={[0, compact ? -6 : -9]}>주문 API</Label>
        <Label point={[0, compact ? 61 : 12]} note tone={open > .6 ? "risk" : "neutral"}>
          {open > .6 ? "객체 인가 누락" : "객체 접근 검사"}
        </Label>
      </At>
      <Lock point={validGate} open={ownRead} tone="normal" />
      <Lock point={missingGate} open={open} tone={open > .33 ? "risk" : "neutral"} />
      <Window point={account} width={compact ? 151 : 172} height={80} label="사용자 화면" tone="normal">
        {ownRead === 1 && <Row point={[0, 10]} tone="normal" />}
      </Window>
      <Cursor point={glide(shift(account, 50, 27), shift(account, 23, 23), ownRead)} />
      <ReceivingTray point={inbox} label="권한 없는 요청자" tone={spill > 0 ? "risk" : "neutral"} width={121}>
        {spill === 1 && <Row point={[0, 3]} tone="risk" />}
      </ReceivingTray>
      {ownRead > 0 && ownRead < 1 && (
        <Row point={ownRead < .5 ? glide(own, validGate, ownRead * 2, 15) : glide(validGate, ownResult, ownRead * 2 - 1, 15)}
          tone="normal" object="owned-order" />
      )}
      {spill > 0 && spill < 1 && (
        <Row point={spill < .5 ? glide(other, missingGate, spill * 2, 17) : glide(missingGate, wrongResult, spill * 2 - 1, 19)}
          tone="risk" object="unowned-order" />
      )}
    </>
  );
}

function KeyShape({ point, tone = "normal", scale = 1, opacity = 1, object }: {
  point: Point; tone?: Tone; scale?: number; opacity?: number; object?: string;
}) {
  return (
    <At point={point} scale={scale} opacity={opacity} object={object}>
      <path d="M-4 6a11 11 0 1 1 7-12h17l6 5-6 5-5-4-5 4H2a11 11 0 0 1-6 2Z"
        className="ae-token" data-tone={tone} />
      <circle cx="-10" cy="-3" r="2.6" className="ae-ink" data-tone={tone} />
    </At>
  );
}

export function CloudCredentialTheft(frame: ArtFrame) {
  const { compact } = frame;
  const identity: Point = compact ? [90, 106] : [160, 157];
  const gate: Point = compact ? [277, 132] : [470, 161];
  const cloud: Point[] = compact ? [[91, 319], [281, 319]] : [[787, 91], [787, 243]];
  const legitimate = shift(identity, -23, -13);
  const exposed = shift(identity, 23, 19);
  const normal = cue(frame, 0, .12, .7);
  const copiedKey = cue(frame, 1, .06, .66);
  const unlocked = cue(frame, 1, .59, .93);
  const access = [cue(frame, 2, .10, .81), cue(frame, 2, .22, .91)];

  return (
    <>
      <Rail points={[legitimate, gate]} amount={frame.phase === 0 ? normal : 0} />
      <Rail points={[exposed, gate]} amount={copiedKey} tone="risk" dashed />
      {cloud.map((point, index) => (
        <Rail key={index} points={[gate, point]} amount={frame.phase === 2 ? access[index] : index === 0 ? normal : 0}
          tone={frame.phase === 2 ? "risk" : "normal"} dashed={index === 1} />
      ))}
      <Window point={identity} label="서비스 자격증명" width={compact ? 138 : 172}>
        <KeyShape point={[-23, -13]} />
        <KeyShape point={[23, 19]} tone="risk" />
      </Window>
      <At point={gate}>
        <rect x="-62" y="-48" width="124" height="96" rx="9" className="ae-frame" data-tone={unlocked > .45 ? "risk" : "neutral"} />
        <Lock point={[0, -8]} open={frame.phase === 0 ? normal : unlocked} tone={unlocked > .45 ? "risk" : "normal"} />
        <Label point={[0, 26]}>IAM 정책</Label>
      </At>
      {cloud.map((point, index) => (
        <Rack key={index} point={point} label={index === 0 ? "클라우드 저장소" : "관리 리소스"} width={compact ? 126 : 163}
          tone={access[index] > .85 ? "risk" : index === 0 && normal >= .9 ? "normal" : "neutral"} />
      ))}
      {frame.phase === 0 && normal > 0 && (
        <KeyShape point={glide(legitimate, gate, normal, 27)} opacity={normal * (1 - normal)} object="workload-key" />
      )}
      {frame.phase === 1 && copiedKey > 0 && (
        <KeyShape point={glide(exposed, shift(gate, 0, -16), copiedKey, 25)} tone="risk" opacity={1 - unlocked}
          object="exposed-key" />
      )}
      {cloud.map((point, index) => access[index] > 0 && access[index] < 1 && (
        <Capsule key={index} point={glide(gate, point, access[index], index === 0 ? 24 : 12)}
          tone="risk" object="authorized-by-stolen-key" />
      ))}
      <Flag point={compact ? [188, 229] : [470, 257]} label="탈취된 키의 권한 적용" width={169} tone="risk" opacity={unlocked} />
    </>
  );
}

export function IndirectPromptInjection(frame: ArtFrame) {
  const { compact } = frame;
  const user: Point = compact ? [90, 89] : [147, 104];
  const doc: Point = compact ? [282, 114] : [432, 245];
  const model: Point = compact ? [89, 273] : [470, 106];
  const tool: Point = compact ? [282, 263] : [760, 137];
  const external: Point = compact ? [280, 370] : [805, 262];
  const instruction = shift(doc, compact ? -60 : -105, compact ? -57 : -13);
  const cleanInput = cue(frame, 0, .1, .69);
  const embedded = cue(frame, 0, .12, .71);
  const reading = cue(frame, 1, .04, .5);
  const influence = cue(frame, 1, .46, .95);
  const call = cue(frame, 2, .04, .48);
  const share = cue(frame, 2, .51, .96);

  return (
    <>
      <Rail points={[user, model]} amount={cleanInput} />
      <Rail points={[doc, model]} amount={reading} />
      <Rail points={[model, tool]} amount={call} tone="risk" dashed />
      <Rail points={[tool, external]} amount={share} tone="risk" />
      <Window point={user} label="사용자 요약 요청" width={compact ? 137 : 174} height={88} tone="normal">
        <Lines x={-49} y={-5} widths={[52, 82, 38]} tone="normal" />
      </Window>
      <Cursor point={glide(shift(user, 51, 19), shift(user, 28, 19), cleanInput)} />
      <Sheet point={doc} scale={1.44} />
      <Label point={shift(doc, 0, 47)} outside>외부 문서</Label>
      <At point={model}>
        <rect x="-62" y="-44" width="124" height="88" rx="12" className="ae-frame" data-tone={influence > .4 ? "risk" : "neutral"} />
        <Row point={[0, -18]} tone="normal" width={81} opacity={cleanInput} />
        <Row point={[0, 8]} tone={influence > .4 ? "risk" : "neutral"} width={81} opacity={.3 + .7 * influence} />
        <Label point={[0, 63]}>AI 요약 모델</Label>
      </At>
      <Window point={tool} label="외부 공유 도구" width={compact ? 139 : 171} height={86}
        tone={call > .8 ? "risk" : "neutral"}>
        <path d="M-28-8h56v35h-56Zm0 0L0 10 28-8" className="ae-glyph" data-tone={call > .8 ? "risk" : "neutral"} />
      </Window>
      <ReceivingTray point={external} label="외부 수신함" width={compact ? 99 : 114} tone={share > 0 ? "risk" : "neutral"}>
        {share === 1 && <Sheet point={[0, -7]} scale={.76} tone="risk" />}
      </ReceivingTray>
      {cleanInput > 0 && cleanInput < 1 && (
        <Row point={glide(shift(user, 0, 14), shift(model, 0, -18), cleanInput, 18)}
          tone="normal" width={67} object="summary-request" />
      )}
      {frame.phase === 0 && (
        <Row point={glide(instruction, doc, embedded, 11)} tone="risk" opacity={1 - embedded}
          scale={1 - .54 * embedded} width={62} object="embedded-instruction" />
      )}
      {frame.phase === 1 && reading > 0 && reading < 1 && (
        <Sheet point={glide(doc, model, reading, 11)} tone="normal" object="loaded-document" />
      )}
      {influence > 0 && influence < 1 && (
        <Row point={glide(shift(model, -33, -9), shift(model, 0, 8), influence, 15)}
          tone="risk" width={64 + 17 * influence} object="document-instruction" />
      )}
      {call > 0 && call < 1 && (
        <Capsule point={glide(shift(model, 0, 8), tool, call, 22)} tone="risk" object="tool-call" />
      )}
      {share > 0 && share < 1 && (
        <Sheet point={glide(tool, shift(external, 0, -7), share, 17)} tone="risk" scale={.8} object="shared-document" />
      )}
      <Flag point={compact ? [280, 193] : [760, 62]} label="외부 공유 승인 없음" width={162} tone="risk" opacity={call} />
    </>
  );
}
