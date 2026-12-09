import {
  At, Capsule, CodeTile, Cursor, Flag, Label, Lines, Lock, Rail, ReceivingTray, Row, Sheet, Window,
  cue, glide, shift, type ArtFrame, type Point,
} from "./art";

export function SqlInjection(frame: ArtFrame) {
  const { compact } = frame;
  const search: Point = compact ? [91, 88] : [132, 102];
  const query: Point = compact ? [281, 88] : [431, 138];
  const database: Point = compact ? [267, 276] : [765, 156];
  const tray: Point = compact ? [87, 279] : [434, 263];
  const queryWidth = compact ? 145 : 225;
  const userInput = cue(frame, 0, .05, .54);
  const appended = cue(frame, 1, .12, .66);
  const queryExpansion = cue(frame, 1, .42, .91);
  const result = cue(frame, 2, .12, .93);
  const slot = shift(query, 25, -2);
  const input = shift(search, 12, 8);
  const external = shift(query, compact ? -20 : -63, 94);
  const dataRow = (index: number) => shift(database, 0, 18 + index * 23);

  return (
    <>
      <Rail points={[input, slot]} amount={userInput} />
      <Rail points={[slot, shift(database, 0, -50)]} tone={appended > .5 ? "risk" : "normal"}
        amount={Math.max(userInput, queryExpansion)} />
      <Rail points={[dataRow(2), tray]} amount={result} tone="risk" dashed />
      <Window point={search} width={compact ? 141 : 161} label="상품 검색">
        <rect x="-52" y="-11" width="105" height="22" rx="4" className="ae-well" />
        <Lines x={-43} y={0} widths={[36]} tone="normal" />
        <g opacity={userInput}>
          <Lines x={-51} y={24} widths={[79, 54]} gap={9} />
        </g>
      </Window>
      <Cursor point={glide(shift(search, 58, 27), shift(search, 38, 2), userInput)} />
      <At point={query}>
        <rect x={-queryWidth / 2} y="-34" width={queryWidth} height="77" rx="9" className="ae-frame" />
        <Label point={[0, -48]}>쿼리 구조</Label>
        <rect x={-queryWidth / 2 + 11} y="-16" width={queryWidth - 22} height="29" rx="4" className="ae-well" />
        <Lines x={-queryWidth / 2 + 21} y={-3} widths={[compact ? 44 : 78]} />
        <path d="M0-15v28" className="ae-line" />
        <Label point={[0, 28]} tone={appended > .6 ? "risk" : "neutral"} note>
          {appended > .6 ? "입력이 명령에 섞임" : "명령과 검색값"}
        </Label>
      </At>
      <Capsule point={glide(input, slot, userInput, compact ? 29 : 47)} opacity={userInput * (1 - appended)}
        object="search-value" />
      {frame.phase === 1 && (
        <CodeTile point={glide(external, slot, appended, 22)} scale={1 - .24 * appended} object="query-input" />
      )}
      {frame.phase === 2 && <CodeTile point={slot} scale={.76} />}
      <At point={database}>
        <rect x="-61" y="-74" width="122" height="166" rx="10" className="ae-frame" />
        <Label point={[0, -54]}>DB 조회 결과</Label>
        <Row point={[0, -27]} tone="normal" />
        <Row point={[0, -4]} tone="normal" />
        <path d="M-48 8h96" className="ae-line" strokeDasharray="4 4" />
        {[0, 1, 2].map((index) => (
          <Row key={index} point={[0, 23 + 23 * index]} tone={queryExpansion > .3 ? "risk" : "neutral"}
            opacity={.32 + .68 * queryExpansion} />
        ))}
      </At>
      {queryExpansion < .9 && <Lock point={shift(database, 40, 74)} />}
      <ReceivingTray point={tray} label="외부 수신함" tone={result > 0 ? "risk" : "neutral"} width={124}>
        {[0, 1, 2].map((index) => {
          const land = cue(frame, 2, .08 + index * .13, .48 + index * .17);
          return land === 1 && <Row key={index} point={[0, -index * 11]} tone="risk" width={90} />;
        })}
      </ReceivingTray>
      {[0, 1, 2].map((index) => {
        const land = cue(frame, 2, .08 + index * .13, .48 + index * .17);
        return land > 0 && land < 1 && (
          <Row key={index} point={glide(shift(dataRow(index), 0, 5), shift(tray, 0, -index * 11), land, 40 + index * 12)}
            tone="risk" object="exposed-row" />
        );
      })}
    </>
  );
}

export function CrossSiteScripting(frame: ArtFrame) {
  const { compact } = frame;
  const flag: Point = compact ? [90, 60] : [159, 230];
  const post: Point = compact ? [97, 134] : [370, 131];
  const browser: Point = compact ? [188, 303] : [723, 150];
  const tray: Point = compact ? [288, 118] : [824, 255];
  const reader = shift(browser, -34, 20);
  const session = shift(browser, compact ? 60 : 79, 22);
  const stored = cue(frame, 0, .15, .7);
  const read = cue(frame, 1, .04, .48);
  const script = cue(frame, 1, .48, .91);
  const escaped = cue(frame, 2, .18, .86);
  const browserWidth = compact ? 220 : 244;

  return (
    <>
      <Rail points={[post, reader]} amount={read} />
      <Rail points={[session, tray]} amount={escaped} tone="risk" dashed />
      <Flag point={flag} label="게시물에 섞인 코드" width={151} tone="risk" />
      <At point={post}>
        <rect x="-49" y="-31" width="98" height="79" rx="8" className="ae-frame" />
        <Sheet point={[0, 7]} scale={1.09} />
        <Label point={[0, 67]}>저장된 게시물</Label>
      </At>
      <Window point={browser} label="사용자 브라우저 · 서비스 출처" width={browserWidth} height={123}
        tone={script > .52 ? "risk" : "normal"}>
        <rect x={-browserWidth / 2 + 17} y="-25" width={browserWidth - 34} height="64" rx="5" className="ae-well" />
        <Lines x={-browserWidth / 2 + 28} y={-12} widths={[43, 65, 52]} />
        <Lock point={[compact ? 60 : 79, 22]} open={escaped} tone={escaped > .3 ? "risk" : "normal"} />
      </Window>
      <Cursor point={glide(shift(browser, -85, 49), shift(browser, -60, 22), read)} />
      {frame.phase === 0 && (
        <CodeTile point={glide(shift(flag, 14, -22), shift(post, 0, 7), stored, 24)}
          opacity={1 - stored} scale={1 - .6 * stored} object="stored-script" />
      )}
      {read > 0 && (
        <Sheet point={glide(shift(post, 0, 6), reader, read, 20)}
          tone="normal" scale={1 - .13 * read} object="loaded-post" />
      )}
      <CodeTile point={glide(reader, shift(browser, 27, -5), script, 14)} opacity={script}
        scale={.55 + .45 * script} object="browser-script" />
      <ReceivingTray point={tray} label="외부 수신함" tone={escaped > 0 ? "risk" : "neutral"}>
        {escaped === 1 && <Row point={[0, 3]} width={67} tone="risk" />}
      </ReceivingTray>
      {escaped > 0 && escaped < 1 && (
        <Row point={glide(session, shift(tray, 0, 4), escaped, 19)} width={67} tone="risk" object="browser-data" />
      )}
    </>
  );
}

export function CrossSiteRequestForgery(frame: ArtFrame) {
  const { compact } = frame;
  const browser: Point = compact ? [188, 103] : [310, 150];
  const requestSource: Point = compact ? [96, 218] : [122, 252];
  const service: Point = compact ? [236, 322] : [735, 158];
  const cookieDock = shift(browser, 58, -13);
  const attach = shift(browser, compact ? 126 : 103, compact ? 59 : 34);
  const apply = shift(service, -48, 13);
  const accountOpened = cue(frame, 0, .14, .63);
  const form = cue(frame, 1, .12, .51);
  const cookie = cue(frame, 1, .38, .68);
  const request = cue(frame, 2, .04, .53);
  const changed = cue(frame, 2, .54, .92);
  const statusX = -17 + 34 * changed;

  return (
    <>
      <Rail points={[requestSource, attach, apply]} tone="risk" amount={(form + request) / 2} dashed />
      <Window point={browser} label="사용자 브라우저" width={compact ? 235 : 276} height={120} tone="normal">
        <rect x={compact ? -101 : -122} y="-27" width="103" height="47" rx="5" className="ae-well" />
        <rect x="8" y="-27" width="96" height="47" rx="5" className="ae-well" />
        <Label point={[compact ? -49 : -69, 22]} note>외부 페이지</Label>
        <Label point={[57, 22]} note>로그인 세션</Label>
        <g opacity={accountOpened}><Lines x={compact ? -87 : -107} y={-11} widths={[54, 64, 42]} /></g>
      </Window>
      <Cursor point={glide(shift(browser, 58, 40), shift(browser, -50, 40), form)} />
      <Flag point={shift(requestSource, 0, 28)} label="외부 페이지 요청" width={140} tone="risk" />
      <Window point={service} label="계정 설정" width={compact ? 203 : 224} height={104}
        tone={changed > .5 ? "risk" : "neutral"}>
        <rect x="-32" y="-8" width="64" height="31" rx="16" className="ae-token"
          data-tone={changed > .5 ? "risk" : "neutral"} />
        <circle cx={statusX} cy="7" r="10" className="ae-ink" data-tone={changed > .5 ? "risk" : "neutral"}
          data-object="account-setting" />
        <Label point={[0, 40]} note tone={changed > .5 ? "risk" : "neutral"}>
          {changed > .5 ? "설정이 변경됨" : "기존 설정 유지"}
        </Label>
      </Window>
      {request === 0 && (
        <Capsule point={glide(cookieDock, shift(attach, 0, -17), cookie, 15)}
          opacity={accountOpened} scale={.84 - .14 * cookie} object="attached-session-cookie" />
      )}
      {form > 0 && (
        <At point={request > 0 ? glide(attach, apply, request, compact ? 5 : 49) : glide(requestSource, attach, form, 22)}
          opacity={1 - changed} object="forged-request">
          <Row point={[0, 0]} tone="risk" width={64} />
          {request > 0 && <Capsule point={[0, -17]} scale={.7} />}
        </At>
      )}
    </>
  );
}

export function CredentialStuffing(frame: ArtFrame) {
  const { compact } = frame;
  const leaked: Point = compact ? [87, 111] : [150, 154];
  const signIn: Point = compact ? [279, 114] : [475, 163];
  const user: Point = compact ? [97, 309] : [793, 94];
  const inbox: Point = compact ? [286, 300] : [783, 240];
  const check = shift(signIn, 0, 5);
  const knownUser = cue(frame, 0, .08, .69);
  const accepted = cue(frame, 1, .76, .98);
  const stolenSession = cue(frame, 2, .08, .85);
  const rejected = [cue(frame, 1, .24, .39), cue(frame, 1, .56, .68)];

  return (
    <>
      <Rail points={[leaked, check, inbox]} amount={stolenSession} tone="risk" dashed />
      <Rail points={[check, user]} amount={knownUser} />
      <At point={leaked}>
        <rect x="-61" y="-59" width="122" height="118" rx="9" className="ae-frame" />
        {[0, 1, 2].map((index) => <Capsule key={index} point={[0, -32 + index * 31]} tone="risk" />)}
        <Label point={[0, 75]}>유출 자격증명</Label>
      </At>
      <Window point={signIn} label="로그인 검사" width={compact ? 142 : 173} tone={accepted > .5 ? "risk" : "neutral"}>
        <rect x="-40" y="-14" width="80" height="18" rx="4" className="ae-well" />
        <rect x="-40" y="12" width="80" height="18" rx="4" className="ae-well" />
        <Lines x={-29} y={-5} widths={[43, 31]} gap={26} />
      </Window>
      <Window point={user} label="정상 사용자 세션" width={compact ? 146 : 168} height={87} tone="normal">
        <Lines x={-55} y={-4} widths={[51, 66, 44]} tone="normal" />
        <Capsule point={[33, 14]} opacity={knownUser} scale={.69} />
      </Window>
      <ReceivingTray point={inbox} label="공격자 세션" tone={stolenSession > 0 ? "risk" : "neutral"}>
        {stolenSession === 1 && <Capsule point={[0, 3]} tone="risk" />}
      </ReceivingTray>
      {[0, 1, 2].map((index) => {
        const token = cue(frame, 1, .01 + .29 * index, .27 + .29 * index);
        const bounce = rejected[index] ?? 0;
        return frame.phase === 1 && token > 0 && (
          <Capsule key={index}
            point={shift(glide(shift(leaked, 0, -32 + index * 31), check, token, 24), -32 * bounce, 22 * bounce)}
            opacity={1 - bounce} scale={1 - .33 * bounce} tone="risk" object="login-attempt" />
        );
      })}
      {rejected.some((value) => value > 0 && value < 1) && (
        <Flag point={shift(signIn, 0, 45)} label="불일치" width={75} tone="risk" />
      )}
      {accepted > 0 && <Flag point={shift(signIn, 0, -68)} label="일치 · 세션 발급" width={140} tone="risk" opacity={accepted} />}
      {frame.phase === 2 && stolenSession < 1 && (
        <Capsule point={glide(check, shift(inbox, 0, 3), stolenSession, 36)} tone="risk" object="issued-session" />
      )}
    </>
  );
}
