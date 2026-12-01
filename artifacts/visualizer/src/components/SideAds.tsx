import { useEffect, useRef, useState } from "react";

// Keep each issued AdFit unit and its dimensions together. Do not resize a creative
// or change its data-ad-width/height without issuing a matching unit in AdFit.
const LEFT = { unit: "DAN-g6ysldkVAtOYOfQG", width: 160, height: 600 };
const RIGHT = { unit: "DAN-QS6WfoH1X2Z1XRhm", width: 160, height: 600 };
const SCRIPT = "https://t1.kakaocdn.net/kas/static/ba.min.js";
const GAP = 24;
const EDGE = 16;
const railWidth = Math.max(LEFT.width, RIGHT.width);
const railHeight = Math.max(LEFT.height, RIGHT.height);
// 64rem matches the central max-w-5xl shell. Reserve both rails, gaps and edges.
const mediaQuery = `(min-width: calc(64rem + ${2 * (railWidth + GAP + EDGE)}px)) and (min-height: ${railHeight + 112}px)`;

function SideAdPair() {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftHost = left.current;
    const rightHost = right.current;
    if (!leftHost || !rightHost) return;

    // Let AdFit own the children of these dedicated hosts, not React.
    for (const [host, ad] of [[leftHost, LEFT], [rightHost, RIGHT]] as const) {
      const ins = document.createElement("ins");
      ins.className = "kakao_ad_area";
      ins.style.display = "none";
      ins.dataset.adUnit = ad.unit;
      ins.dataset.adWidth = String(ad.width);
      ins.dataset.adHeight = String(ad.height);
      host.appendChild(ins);
    }

    // Load once for both slots after they exist. The pair stays mounted across
    // eligible client-side routes, so navigation does not reload or refresh ads.
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      leftHost.replaceChildren();
      rightHost.replaceChildren();
    };
  }, []);

  const offset = `calc(50% + 32rem + ${GAP}px)`;

  return (
    <>
      <aside
        aria-label="좌측 광고"
        className="pointer-events-none absolute inset-y-8"
        style={{ right: offset, width: LEFT.width }}
      >
        <div ref={left} className="pointer-events-auto sticky top-24" />
      </aside>
      <aside
        aria-label="우측 광고"
        className="pointer-events-none absolute inset-y-8"
        style={{ left: offset, width: RIGHT.width }}
      >
        <div ref={right} className="pointer-events-auto sticky top-24" />
      </aside>
    </>
  );
}

export default function SideAds({ enabled }: { enabled: boolean }) {
  // Start with no ads during SSG and hydration, and never request hidden slots
  // on devices that do not have enough room for the issued ad sizes.
  const [fits, setFits] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(mediaQuery);
    const sync = () => setFits(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return enabled && fits ? <SideAdPair /> : null;
}
