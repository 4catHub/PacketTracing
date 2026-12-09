import {
  At, CodeTile, Cursor, Flag, Label, Lines, Rail, Rack, ReceivingTray, Sheet, Window,
  cue, glide, shift, type ArtFrame, type Point,
} from "./art";

export function BufferOverflow(frame: ArtFrame) {
  const { compact } = frame;
  const browser: Point = compact ? [188, 78] : [134, 143];
  const attacker: Point = compact ? [188, 172] : [134, 264];
  const board: Point = compact ? [188, 300] : [612, 171];
  const width = compact ? 334 : 558;
  const height = compact ? 176 : 214;
  const gap = compact ? 43 : 66;
  const cellWidth = compact ? 34 : 51;
  const cell = (index: number) => shift(board, (index - 3) * gap, 4);
  const boundary = cell(3.5);
  const page = cue(frame, 0, .1, .45);
  const skim = cue(frame, 1, .05, .61);
  const failure = cue(frame, 2, .13, .52);
  const normalRoute = shift(browser, compact ? 0 : 72, compact ? 50 : 4);
  const riskRoute = shift(attacker, compact ? 0 : 70, compact ? 14 : 0);

  return (
    <>
      <Rail points={[normalRoute, shift(board, -3 * gap, compact ? -60 : -36), cell(0)]}
        amount={frame.phase === 0 ? page : 0} />
      <Window point={browser} label="사용자 브라우저" width={compact ? 165 : 172} tone={failure > .6 ? "risk" : "neutral"}>
        <rect x="-66" y="-15" width="130" height="46" rx="4" className="ae-well" />
        <g opacity={page * (1 - failure)}>
          <Lines x={-52} y={-4 + 7 * skim} widths={[48, 74, 61]} tone="normal" />
        </g>
        {failure > .3 && <Label point={[0, 10]} tone="risk" note>응답 중단</Label>}
      </Window>
      <Cursor point={glide(shift(browser, 52, 42), shift(browser, 25, 20 + 10 * skim), page)} opacity={1 - failure} />
      <Flag point={attacker} label="경계 초과 입력" width={138} tone="risk" />
      <g transform={`translate(${board.join(" ")})`}>
        <rect x={-width / 2} y={-height / 2} width={width} height={height} rx="13" className="ae-frame" />
        <rect x={-width / 2 + 11} y={-height / 2 + 11} width={width - 22} height={height - 22} rx="8" className="ae-well" />
        <Label point={[0, -height / 2 + 33]}>웹 서버 메모리</Label>
      </g>
      <path d={`M${boundary[0]} ${board[1] - 32}v100`} className="ae-running-rail" data-tone="risk" strokeDasharray="4 5" />
      <Label point={shift(board, -1.5 * gap, 55)} note>요청 버퍼</Label>
      <Label point={shift(board, 2 * gap, 55)} note>인접 메모리</Label>
      {Array.from({ length: 7 }, (_, index) => {
        const position = cell(index);
        const fill = index < 4 ? cue(frame, 0, .32 + .07 * index, .49 + .07 * index) : 0;
        const write = cue(frame, 1, .10 + .085 * index, .34 + .085 * index);
        const input = frame.phase === 0 ? fill : write;
        const tone = frame.phase === 0 ? "normal" : "risk";
        const origin = frame.phase === 0 ? normalRoute : riskRoute;
        const existing = frame.phase > 0 && index < 4 ? 1 - write : 0;
        return (
          <g key={index}>
            <At point={position}>
              <rect x={-cellWidth / 2} y="-18" width={cellWidth} height="36" rx="5"
                className="ae-memory-cell" data-tone={input === 1 ? tone : "neutral"} />
              <path d="M-7 0h14" className="ae-lines" />
              {existing > 0 && (
                <rect x={-cellWidth / 2 + 4} y="-14" width={cellWidth - 8} height="28" rx="3"
                  className="ae-block" data-tone="normal" opacity={existing} />
              )}
            </At>
            {input > 0 && (
              <At point={glide(origin, position, input, compact ? 14 : 35)}
                scale={.48 + .52 * input} object="memory-write">
                <rect x={-cellWidth / 2 + 4} y="-14" width={cellWidth - 8} height="28" rx="3" className="ae-block" data-tone={tone} />
                <Lines x={-8} y={0} widths={[16]} tone={tone} />
              </At>
            )}
          </g>
        );
      })}
      {failure > 0 && (
        <Flag point={shift(board, 0, height / 2 - 11)} label="프로세스 실행 중단" width={164}
          tone="risk" opacity={failure} />
      )}
    </>
  );
}

function Folder({ point, label, privateFile = false, open }: {
  point: Point; label: string; privateFile?: boolean; open: number;
}) {
  const tone = privateFile ? "risk" : "normal";
  return (
    <At point={point}>
      <path d="M-62 35V-29q0-5 5-5h40l11 12h63q5 0 5 5v52Z" className="ae-frame" />
      <Sheet point={[9, -8]} tone={tone} scale={.86} />
      <g transform={`translate(0 ${12 * open}) skewX(${-14 * open})`}>
        <path d="M-62 34-52-9H64L54 34Z" className="ae-lid" data-tone={privateFile && open > 0 ? "risk" : "neutral"} />
      </g>
      <Label point={[0, 64]} outside>{label}</Label>
    </At>
  );
}

export function DirectoryTraversal(frame: ArtFrame) {
  const { compact } = frame;
  const publicFolder: Point = compact ? [89, 117] : [349, 143];
  const privateFolder: Point = compact ? [289, 117] : [614, 143];
  const downloads: Point = compact ? [89, 308] : [118, 148];
  const collector: Point = compact ? [287, 308] : [839, 215];
  const safe = cue(frame, 0, .16, .81);
  const openPrivate = cue(frame, 1, .17, .72);
  const leak = cue(frame, 2, .05, .82);

  return (
    <>
      <Rail points={[publicFolder, downloads]} amount={safe} />
      <Rail points={[privateFolder, collector]} tone="risk" amount={leak} dashed />
      <BoundaryLabel compact={compact} marked={openPrivate > .5} />
      <Folder point={publicFolder} label="공개 폴더" open={safe} />
      <Folder point={privateFolder} label="비공개 폴더" privateFile open={openPrivate} />
      <ReceivingTray point={downloads} label="사용자 다운로드" tone="normal">
        {safe === 1 && <Sheet point={[-9, -6]} tone="normal" />}
      </ReceivingTray>
      <ReceivingTray point={collector} label="외부 수신함" tone={leak > 0 ? "risk" : "neutral"}>
        {leak === 1 && <Sheet point={[6, -6]} tone="risk" />}
      </ReceivingTray>
      {safe < 1 && (
        <Sheet point={glide(shift(publicFolder, 3, -21), shift(downloads, -9, -6), safe, compact ? 8 : 72)}
          tone="normal" object="public-download" opacity={safe} />
      )}
      {openPrivate > 0 && leak < 1 && (
        <Sheet point={glide(shift(privateFolder, 6, -18 - 35 * openPrivate), shift(collector, 6, -6), leak, compact ? 12 : 33)}
          tone="risk" object="private-file" />
      )}
      <Flag point={compact ? [188, 231] : [622, 270]} label="공개 범위 밖 파일" width={147}
        tone="risk" opacity={openPrivate} />
    </>
  );
}

function BoundaryLabel({ compact, marked }: { compact: boolean; marked: boolean }) {
  return (
    <g>
      <path d={compact ? "M188 55v150" : "M485 49v224"}
        className={marked ? "ae-running-rail" : "ae-rail"} data-tone="risk" strokeDasharray="5 6" />
      <Label point={compact ? [188, 36] : [485, 33]} note tone={marked ? "risk" : "neutral"}>파일 공개 경계</Label>
    </g>
  );
}

export function WebShell(frame: ArtFrame) {
  const { compact } = frame;
  const board: Point = compact ? [93, 94] : [134, 114];
  const inbox: Point = compact ? [276, 93] : [376, 114];
  const attacker: Point = compact ? [86, 207] : [136, 260];
  const attachment: Point = compact ? [182, 246] : [373, 242];
  const server: Point = compact ? [263, 330] : [760, 172];
  const landing = shift(server, -21, -27);
  const process = shift(server, -13, 14);
  const upload = cue(frame, 0, .14, .78);
  const slideIn = cue(frame, 1, .06, .41);
  const conceal = cue(frame, 1, .24, .49);
  const relay = cue(frame, 1, .51, .96);
  const execution = cue(frame, 2, .16, .79);

  return (
    <>
      <Rail points={[board, inbox]} amount={upload} />
      <Rail points={[attachment, landing]} tone="risk" amount={relay} dashed />
      <Window point={board} label="첨부파일 게시판" width={compact ? 133 : 173}>
        <Lines x={compact ? -49 : -66} y={-7} widths={[73, 45, 61]} gap={12} tone="normal" />
      </Window>
      <Cursor point={glide(shift(board, 46, 36), shift(board, 28, 6), upload)} />
      <ReceivingTray point={inbox} label="업로드 보관함" tone="normal">
        {upload === 1 && <Sheet point={[7, 1]} scale={.85} tone="normal" />}
      </ReceivingTray>
      {upload < 1 && (
        <Sheet point={glide(shift(board, 26, 16), shift(inbox, 7, 1), upload, 37)}
          opacity={upload} tone="normal" object="user-attachment" />
      )}
      <Flag point={attacker} label="외부 코드" width={112} tone="risk" />
      <Rack point={server} label="서버 프로세스" width={compact ? 124 : 200} tone={execution > .6 ? "risk" : "neutral"} />
      <Sheet point={glide(attachment, landing, relay, compact ? 14 : 24)} tone={relay > .85 ? "risk" : "neutral"}
        scale={1 - .22 * relay} object="uploaded-file" />
      {frame.phase === 1 && (
        <CodeTile point={glide(shift(attacker, 25, -25), attachment, slideIn, 29)}
          opacity={1 - conceal} scale={1 - .62 * conceal} object="hidden-upload-code" />
      )}
      {execution > 0 && (
        <CodeTile point={glide(landing, process, execution, 11)}
          opacity={execution} object="server-execution" />
      )}
      <Flag point={compact ? [95, 333] : [760, 281]} label="서버에서 실행" width={140} tone="risk" opacity={execution} />
    </>
  );
}
