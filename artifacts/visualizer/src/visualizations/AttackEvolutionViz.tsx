import { memo, useEffect, useId, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import { Activity, Crosshair, Pause, Play, Server, ShieldCheck, UserRound } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { attackEras, type AttackScene, type AttackSceneId } from "./attack-evolution-scenes";
import type { ArtFrame, Phase } from "./attack-evolution/art";
import { BufferOverflow, DirectoryTraversal, WebShell } from "./attack-evolution/early-scenes";
import { CredentialStuffing, CrossSiteRequestForgery, CrossSiteScripting, SqlInjection } from "./attack-evolution/web-scenes";
import { Ransomware, ServerSideRequestForgery, UnsafeDeserialization } from "./attack-evolution/cloud-scenes";
import {
  BrokenObjectAuthorization, CloudCredentialTheft, IndirectPromptInjection, SoftwareSupplyChain,
} from "./attack-evolution/modern-scenes";
import "./attack-evolution.css";

const phases = [
  { id: 0, label: "일상 동작" },
  { id: 1, label: "경계 침해" },
  { id: 2, label: "피해 결과" },
] as const;
const nextPhase: Record<Phase, Phase> = { 0: 1, 1: 2, 2: 0 };
const phaseDuration = 4500;

const artwork: Record<AttackSceneId, ComponentType<ArtFrame>> = {
  "buffer-overflow": BufferOverflow,
  "directory-traversal": DirectoryTraversal,
  "web-shell": WebShell,
  "sql-injection": SqlInjection,
  xss: CrossSiteScripting,
  csrf: CrossSiteRequestForgery,
  "credential-stuffing": CredentialStuffing,
  ransomware: Ransomware,
  ssrf: ServerSideRequestForgery,
  "unsafe-deserialization": UnsafeDeserialization,
  "supply-chain": SoftwareSupplyChain,
  bola: BrokenObjectAuthorization,
  "cloud-credential-theft": CloudCredentialTheft,
  "prompt-injection": IndirectPromptInjection,
};

const roles = [
  { id: "user", label: "사용자", Icon: UserRound },
  { id: "attacker", label: "공격자", Icon: Crosshair },
  { id: "system", label: "시스템", Icon: Server },
  { id: "impact", label: "결과", Icon: Activity },
] as const;

type PlaybackFrame = { phase: Phase; elapsed: number };
type PlaybackMode = "loop" | "once" | "paused";

function usePlayback() {
  const [mode, setMode] = useState<PlaybackMode>("loop");
  const [frame, setFrame] = useState<PlaybackFrame>({ phase: 0, elapsed: 0 });
  const clock = useRef(frame);
  const resumeMode = useRef<Exclude<PlaybackMode, "paused">>("loop");

  useEffect(() => {
    if (mode === "paused") return;
    let animationId: number;
    let previous: number | undefined;

    function advance(now: number) {
      const { phase, elapsed } = clock.current;
      const delta = previous === undefined ? 0 : Math.min(now - previous, 100);
      previous = now;
      const time = elapsed + delta;
      if (time >= phaseDuration && mode === "once") {
        clock.current = { phase, elapsed: phaseDuration };
        setFrame(clock.current);
        setMode("paused");
        return;
      }
      clock.current = time >= phaseDuration
        ? { phase: nextPhase[phase], elapsed: time - phaseDuration }
        : { phase, elapsed: time };
      setFrame(clock.current);
      animationId = window.requestAnimationFrame(advance);
    }

    animationId = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(animationId);
  }, [mode]);

  function start(phase: Phase, nextMode: PlaybackMode) {
    clock.current = { phase, elapsed: 0 };
    setFrame(clock.current);
    setMode(nextMode);
  }

  function toggle() {
    if (mode !== "paused") {
      resumeMode.current = mode;
      setMode("paused");
    } else if (clock.current.elapsed >= phaseDuration) {
      start(clock.current.phase, "loop");
    } else {
      setMode(resumeMode.current);
    }
  }

  return { frame, mode, start, toggle };
}

const MotionStage = memo(function MotionStage({ id, phase, progress }: {
  id: AttackSceneId;
  phase: Phase;
  progress: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const dots = useId();
  const Illustration = artwork[id];

  useLayoutEffect(() => {
    const node = container.current;
    if (!node) return;
    const update = (width: number) => setCompact(width < 620);
    update(node.clientWidth);
    const observer = new ResizeObserver(([entry]) => update(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const [width, height] = compact ? [376, 438] : [960, 350];

  return (
    <div className="attack-evolution__stage" ref={container} data-scene={id} data-beat={phase}>
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="attack-evolution__art"
        data-compact={compact} aria-hidden="true">
        <defs>
          <pattern id={dots} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="ae-pixel" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#${dots})`} />
        <Illustration phase={phase} progress={progress} compact={compact} />
      </svg>
    </div>
  );
});

const SceneTrace = memo(function SceneTrace({ scene, phase }: { scene: AttackScene; phase: Phase }) {
  return (
    <dl className="attack-evolution__trace" aria-label="장면 참여자별 상태">
      {roles.map(({ id, label, Icon }) => (
        <div key={id} data-role={id}>
          <dt><Icon aria-hidden="true" />{label}</dt>
          <dd>
            {scene.beats.map((beat, index) => (
              <p key={index} aria-hidden={index !== phase}>{beat[id]}</p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
});

export default function AttackEvolutionViz() {
  const [selection, setSelection] = useState({ era: 0, scene: 0 });
  const { frame, mode, start, toggle } = usePlayback();
  const reducedMotion = useReducedMotion();
  const era = attackEras[selection.era];
  const scene = era.scenes[selection.scene];
  const playing = mode !== "paused";
  const progress = reducedMotion ? 1 : frame.elapsed / phaseDuration;

  function choose(eraIndex: number, sceneIndex: number) {
    if (eraIndex === selection.era && sceneIndex === selection.scene) return;
    setSelection({ era: eraIndex, scene: sceneIndex });
    start(0, mode === "loop" ? "loop" : "once");
  }

  return (
    <section className="attack-evolution not-prose" aria-labelledby="attack-evolution-heading">
      <div className="attack-evolution__header">
        <h2 id="attack-evolution-heading">시대별 공격 장면</h2>
        <button type="button" className="attack-evolution__play" onClick={toggle}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "일시정지" : "재생"}
        </button>
      </div>

      <div className="attack-evolution__eras" role="group" aria-label="시대 선택">
        {attackEras.map(({ period, theme }, index) => (
          <button key={period} type="button" aria-pressed={selection.era === index} onClick={() => choose(index, 0)}>
            <span>{period}</span>
            <strong>{theme}</strong>
          </button>
        ))}
      </div>

      <div className="attack-evolution__techniques" role="group" aria-label="공격 기법 선택">
        {era.scenes.map(({ title, id }, index) => (
          <button key={id} type="button" aria-pressed={selection.scene === index} onClick={() => choose(selection.era, index)}>
            {title}
          </button>
        ))}
      </div>

      <div className="attack-evolution__player" data-playing={playing}>
        <div className="attack-evolution__toolbar">
          <div>
            <h3>{scene.title}</h3>
            <p>{scene.surface}</p>
          </div>
          <div className="attack-evolution__phases" role="group" aria-label="장면 진행 단계">
            {phases.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={frame.phase === id} onClick={() => start(id, "once")}>
                <span>{label}</span>
                <i aria-hidden="true"><b style={{ transform: `scaleX(${frame.phase === id ? progress : Number(frame.phase > id)})` }} /></i>
              </button>
            ))}
          </div>
        </div>
        <MotionStage id={scene.id} phase={frame.phase} progress={progress} />
        <SceneTrace scene={scene} phase={frame.phase} />
        <div className="attack-evolution__defense">
          <ShieldCheck aria-hidden="true" />
          <p><strong>어디서 끊을까?</strong> {scene.defense}</p>
        </div>
      </div>
    </section>
  );
}
