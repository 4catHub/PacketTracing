import {
  At, Boundary, Capsule, CodeTile, Cursor, Flag, Label, Lines, Lock, Rail, Rack, Row, Sheet, Window,
  cue, glide, shift, type ArtFrame, type Point,
} from "./art";

function OfficeComputer({ point, label, open, locked }: {
  point: Point; label: string; open: number; locked: number;
}) {
  return (
    <At point={point}>
      <rect x="-65" y="-49" width="130" height="92" rx="10" className="ae-frame"
        data-tone={locked > .35 ? "risk" : "neutral"} />
      <rect x="-54" y="-38" width="108" height="58" rx="5" className="ae-well" />
      <path d="M0 43v12m-21 0h42" className="ae-glyph" />
      <g opacity={1 - locked}>
        <Sheet point={[-23 + 8 * open, -10]} scale={.72 + .14 * open} tone="normal" />
        <Sheet point={[21, -10]} scale={.72} tone="normal" />
      </g>
      <g opacity={locked}>
        <Sheet point={[-15, -10]} scale={.85} tone="risk" locked />
        <Sheet point={[21, -10]} scale={.72} tone="risk" locked />
        <Lock point={[47, 31]} tone="risk" />
      </g>
      <Label point={[0, 75]} outside>{label}</Label>
    </At>
  );
}

export function Ransomware(frame: ArtFrame) {
  const { compact } = frame;
  const source: Point = compact ? [188, 86] : [154, 168];
  const hub: Point = compact ? [188, 223] : [467, 165];
  const staff: Point[] = compact ? [[91, 328], [287, 328]] : [[780, 84], [780, 246]];
  const open = cue(frame, 0, .13, .66);
  const toNetwork = cue(frame, 1, .07, .28);
  const received = [cue(frame, 1, .3, .56), cue(frame, 1, .34, .66)];
  const locked = [cue(frame, 1, .56, .9), cue(frame, 1, .66, .98)];
  const interrupted = cue(frame, 2, .12, .6);

  return (
    <>
      <Rail points={[source, hub]} amount={toNetwork} tone="risk" />
      {staff.map((point, index) => <Rail key={index} points={[hub, point]} amount={received[index]} tone="risk" />)}
      <OfficeComputer point={source} label="이미 감염된 PC" open={0} locked={1} />
      <At point={hub}>
        <rect x="-45" y="-22" width="90" height="44" rx="8" className="ae-frame"
          data-tone={toNetwork > .6 ? "risk" : "neutral"} />
        <path d="M-24 0h48M-19 0v9m19-9v9m19-9v9" className="ae-glyph" data-tone={toNetwork > .6 ? "risk" : "normal"} />
        <Label point={[0, 36]} note>업무망</Label>
      </At>
      {staff.map((point, index) => (
        <OfficeComputer key={index} point={point} label={index === 0 ? "직원 PC" : "공유 작업 PC"}
          open={open} locked={locked[index]} />
      ))}
      <Cursor point={glide(shift(staff[0], 45, -4), shift(staff[0], -4, -6), open)} opacity={1 - locked[0]} />
      {toNetwork > 0 && toNetwork < 1 && (
        <CodeTile point={glide(source, hub, toNetwork, 12)} object="spreading-infection" />
      )}
      {staff.map((point, index) => received[index] > 0 && received[index] < 1 && (
        <CodeTile key={index} point={glide(hub, point, received[index], index === 0 ? 16 : 0)}
          object="spreading-infection" />
      ))}
      <Flag point={compact ? [188, 184] : [468, 56]} label="공유 문서 열기 실패" width={163}
        tone="risk" opacity={interrupted} />
    </>
  );
}

export function ServerSideRequestForgery(frame: ArtFrame) {
  const { compact } = frame;
  const app: Point = compact ? [94, 83] : [147, 190];
  const external: Point = compact ? [283, 83] : [763, 93];
  const preview: Point = compact ? [101, 279] : [454, 190];
  const internal: Point = compact ? [280, 289] : [766, 249];
  const request = cue(frame, 0, .01, .34);
  const fetch = cue(frame, 0, .37, .78);
  const routeSwitched = cue(frame, 1, .18, .86);
  const response = cue(frame, 2, .11, .82);
  const appPort = shift(app, compact ? 67 : 69, compact ? 28 : 0);
  const portal = shift(preview, compact ? 49 : 24, compact ? -21 : -9);
  const exterior = shift(external, compact ? -69 : -50, compact ? 18 : 14);

  return (
    <>
      <Rail points={[appPort, portal, exterior]} amount={(request + fetch) / 2} />
      <Boundary point={shift(internal, 0, -2)} width={compact ? 157 : 221} height={162} label="서비스 내부망"
        tone={routeSwitched > .55 ? "risk" : "neutral"} />
      <Rail points={[portal, internal]} amount={routeSwitched} tone="risk" dashed />
      <Window point={app} label="사용자 채팅" width={compact ? 139 : 170} tone="normal">
        <Row point={[-13, -7]} width={69} tone="normal" />
        <Row point={[14, 21]} width={72} tone="normal" opacity={fetch} />
      </Window>
      <Cursor point={glide(shift(app, 42, 22), shift(app, 18, -4), request)} />
      <Window point={external} label="외부 웹페이지" width={compact ? 144 : 180} height={84}>
        <Lines x={-45} y={-2} widths={[43, 78, 61]} />
      </Window>
      <Rack point={preview} label="미리보기 서버" width={compact ? 129 : 177}
        tone={routeSwitched > .45 ? "risk" : "neutral"} />
      <Rack point={internal} label="내부 서비스" width={compact ? 109 : 141}
        tone={routeSwitched > .72 ? "risk" : "neutral"} />
      {frame.phase === 0 && (
        <Capsule point={fetch > 0 ? glide(portal, exterior, fetch, 10) : glide(appPort, portal, request, 14)}
          opacity={request * (1 - fetch)} object="normal-preview-request" />
      )}
      {frame.phase === 1 && (
        <Capsule point={glide(portal, internal, routeSwitched, 19)} tone="risk" opacity={routeSwitched}
          object="server-network-request" />
      )}
      {response > 0 && (
        <Row point={glide(internal, shift(preview, 0, 12), response, 17)} tone="risk" width={67}
          object="internal-response" />
      )}
      <Flag point={compact ? [93, 191] : [453, 57]} label="서버가 내부로 요청" width={150}
        tone="risk" opacity={routeSwitched} />
    </>
  );
}

export function UnsafeDeserialization(frame: ArtFrame) {
  const { compact } = frame;
  const data: Point = compact ? [87, 106] : [139, 152];
  const restore: Point = compact ? [277, 132] : [472, 156];
  const runtime: Point = compact ? [188, 316] : [783, 156];
  const piece = shift(data, 19, 37);
  const cube = shift(restore, 0, 4);
  const assembled = cue(frame, 0, .16, .88);
  const override = cue(frame, 1, .12, .56);
  const rebuild = cue(frame, 1, .55, .91);
  const sideEffect = cue(frame, 2, .13, .85);

  return (
    <>
      <Rail points={[data, restore]} amount={assembled} />
      <Rail points={[restore, runtime]} amount={sideEffect} tone="risk" dashed />
      <At point={data}>
        <path d="M-53 57v-107h79l27 25v82Z" className="ae-frame" />
        <path d="M26-50v25h27" className="ae-line" />
        <Row point={[0, -17]} width={69} tone="normal" />
        <Row point={[0, 7]} width={69} tone="normal" />
        <Row point={[0, 31]} width={69} tone={override > 0 ? "risk" : "normal"} />
        <Label point={[0, 76]}>저장 데이터</Label>
      </At>
      <At point={restore}>
        <path d="M-58 18v-66h116v66 M-69 49h138" className="ae-boundary" />
        <Label point={[0, 68]}>객체 복원</Label>
      </At>
      {[0, 1, 2].map((index) => {
        const t = cue(frame, 0, .12 + index * .08, .49 + index * .09);
        return t > 0 && t < 1 && (
          <Row key={index} point={glide(shift(data, 0, -17 + index * 24), cube, t, 23 + index * 6)}
            scale={1 - .5 * t} tone="normal" object="object-part" />
        );
      })}
      {assembled > 0 && (
        <At point={cube} scale={.42 + .58 * assembled + .15 * Math.sin(rebuild * Math.PI)} opacity={assembled}>
          <path d="m0-38 34 18L0-2-34-20Z" className="ae-cube-face" data-tone="normal" />
          <path d="m-34-20 34 18v37l-34-18Z" className="ae-cube-face" data-tone="normal" />
          <path d="M0-2l34-18v37L0 35Z" className="ae-cube-face" data-tone={rebuild > .33 ? "risk" : "normal"} />
        </At>
      )}
      {frame.phase === 1 && (
        <CodeTile point={glide(piece, shift(cube, 17, 9), override, 16)} opacity={1 - rebuild}
          scale={1 - .4 * override} object="untrusted-object-part" />
      )}
      <Rack point={runtime} label="애플리케이션" width={compact ? 155 : 184} tone={sideEffect > .75 ? "risk" : "neutral"} />
      {sideEffect > 0 && (
        <CodeTile point={glide(shift(cube, 17, 9), shift(runtime, -8, 3), sideEffect, 18)} tone="risk"
          object="unexpected-operation" />
      )}
      <Flag point={compact ? [94, 238] : [780, 257]} label="의도 밖 동작" width={113} tone="risk" opacity={sideEffect} />
    </>
  );
}
