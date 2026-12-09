import { useEffect, useState } from "react";
import {
  Activity, ArrowRight, Boxes, Braces, CircleAlert, Cloud, CodeXml, Cpu, Crosshair,
  Database, FileText, Folder, FormInput, Globe2, KeyRound, LockKeyhole, Mail,
  Monitor, Network, Package, Pause, Play, ScanLine, Server, ShieldCheck, Smartphone,
  Sparkles, UserRound, type LucideIcon,
} from "lucide-react";
import {
  attackEras, type AttackDevice, type AttackResourceKind, type AttackScene,
} from "./attack-evolution-scenes";
import "./attack-evolution.css";

const phases = ["일상 동작", "경계 침해", "피해 결과"];
const phaseDuration = 4500;

const resourceIcons: Record<AttackResourceKind, LucideIcon> = {
  server: Server,
  memory: Cpu,
  folder: Folder,
  file: FileText,
  browser: Globe2,
  database: Database,
  session: UserRound,
  key: KeyRound,
  forms: FormInput,
  api: Braces,
  cloud: Cloud,
  object: Boxes,
  network: Network,
  package: Package,
  build: CodeXml,
  model: Sparkles,
  mail: Mail,
  lock: LockKeyhole,
};

function SceneCaption({ text, beat }: { text: string[]; beat: number }) {
  return (
    <div className="attack-evolution__captions">
      {text.map((caption, index) => (
        <p key={index} className="attack-evolution__caption" aria-hidden={index !== beat}>
          {caption}
        </p>
      ))}
    </div>
  );
}

function SceneStage({ scene, device, beat, playing }: {
  scene: AttackScene;
  device: AttackDevice;
  beat: number;
  playing: boolean;
}) {
  const Client = device === "mobile" ? Smartphone : Monitor;
  const Signal = [ScanLine, ArrowRight, Crosshair][beat];
  const Impact = beat === 2 ? resourceIcons[scene.resources[2].kind] : Activity;

  return (
    <div className="attack-evolution__stage" data-beat={beat} data-playing={playing}>
      <article className="attack-evolution__panel attack-evolution__user">
        <h4><UserRound aria-hidden="true" />사용자</h4>
        <div className="attack-evolution__device" data-device={device} aria-hidden="true">
          <div className="attack-evolution__device-top"><i /><i /><i /></div>
          <div className="attack-evolution__device-screen">
            <Client className="attack-evolution__motion" />
            <span>{scene.interfaceName}</span>
          </div>
        </div>
        <SceneCaption text={scene.beats.map((frame) => frame.user)} beat={beat} />
        <span className="attack-evolution__wire" aria-hidden="true"><i /></span>
      </article>

      <article className="attack-evolution__panel attack-evolution__attacker">
        <h4><Crosshair aria-hidden="true" />공격자</h4>
        <div className="attack-evolution__signal" aria-hidden="true">
          <span className="attack-evolution__signal-line" />
          <Signal className="attack-evolution__motion" />
          <span className="attack-evolution__signal-line" />
        </div>
        <SceneCaption text={scene.beats.map((frame) => frame.attacker)} beat={beat} />
        <span className="attack-evolution__wire" aria-hidden="true"><i /></span>
      </article>

      <article className="attack-evolution__panel attack-evolution__system">
        <h4><Server aria-hidden="true" />시스템</h4>
        <div className="attack-evolution__surface">{scene.surface}</div>
        <ol className="attack-evolution__resources" aria-label="관련 시스템 구성요소">
          {scene.resources.map(({ kind, label }, index) => {
            const Icon = resourceIcons[kind];
            return (
              <li key={label} data-active={index === beat} aria-current={index === beat ? "true" : undefined}>
                <span className="attack-evolution__resource-icon"><Icon aria-hidden="true" /></span>
                <span>{label}</span>
              </li>
            );
          })}
        </ol>
        <SceneCaption text={scene.beats.map((frame) => frame.system)} beat={beat} />
        <span className="attack-evolution__wire" aria-hidden="true"><i /></span>
      </article>

      <article className="attack-evolution__panel attack-evolution__impact">
        <h4><Activity aria-hidden="true" />결과</h4>
        <div className="attack-evolution__impact-display" aria-hidden="true">
          <span>
            <Impact />
            {beat === 2 && <CircleAlert className="attack-evolution__impact-alert" />}
          </span>
        </div>
        <SceneCaption text={scene.beats.map((frame) => frame.impact)} beat={beat} />
      </article>
    </div>
  );
}

export default function AttackEvolutionViz() {
  const [eraIndex, setEraIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(true);
  const era = attackEras[eraIndex];
  const scene = era.scenes[sceneIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setBeat((current) => (current + 1) % phases.length);
    }, phaseDuration);
    return () => window.clearTimeout(timer);
  }, [eraIndex, sceneIndex, beat, playing]);

  return (
    <section className="attack-evolution not-prose" aria-labelledby="attack-evolution-heading">
      <div className="attack-evolution__header">
        <h2 id="attack-evolution-heading">시대별 공격 장면</h2>
        <button type="button" className="attack-evolution__play" onClick={() => setPlaying((current) => !current)}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "일시정지" : "재생"}
        </button>
      </div>

      <div className="attack-evolution__eras" role="group" aria-label="시대 선택">
        {attackEras.map(({ period, theme }, index) => (
          <button key={period} type="button" aria-pressed={eraIndex === index} onClick={() => {
            if (eraIndex === index) return;
            setEraIndex(index);
            setSceneIndex(0);
            setBeat(0);
          }}>
            <span>{period}</span>
            <strong>{theme}</strong>
          </button>
        ))}
      </div>

      <div className="attack-evolution__techniques" role="group" aria-label="공격 기법 선택">
        {era.scenes.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={sceneIndex === index} onClick={() => {
            if (sceneIndex === index) return;
            setSceneIndex(index);
            setBeat(0);
          }}>
            {title}
          </button>
        ))}
      </div>

      <div className="attack-evolution__player">
        <div className="attack-evolution__toolbar">
          <h3>{scene.title}</h3>
          <div className="attack-evolution__phases" role="group" aria-label="장면 진행 단계">
            {phases.map((label, index) => (
              <button key={label} type="button" aria-pressed={beat === index} onClick={() => {
                setPlaying(false);
                setBeat(index);
              }}>
                <span aria-hidden="true">{index + 1}</span>{label}
              </button>
            ))}
          </div>
        </div>

        <SceneStage key={scene.title + beat} scene={scene} device={scene.device ?? era.device} beat={beat} playing={playing} />

        <div className="attack-evolution__defense">
          <ShieldCheck aria-hidden="true" />
          <p><strong>어디서 끊을까?</strong> {scene.defense}</p>
        </div>
      </div>
    </section>
  );
}
