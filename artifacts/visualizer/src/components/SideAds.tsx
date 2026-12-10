import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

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

type AdPositionProps = {
  mainRef: RefObject<HTMLElement | null>;
  location: string;
};

function SideAdPair({ mainRef, location }: AdPositionProps) {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<number>();

  // Measure the real content start rather than assuming a fixed header height.
  // Reposition existing slots on route changes without remounting the SDK.
  useLayoutEffect(() => {
    const main = mainRef.current;
    const anchor = main?.querySelector<HTMLElement>("[data-side-ad-anchor]");
    if (!main || !anchor) {
      setTop(undefined);
      return;
    }

    const sync = () => {
      setTop(Math.max(0, anchor.getBoundingClientRect().top - main.getBoundingClientRect().top));
    };
    sync();

    // Observe preceding sections as well as the layout: wrapped titles, font
    // loading and responsive filters can move the anchor without resizing it.
    const observer = new ResizeObserver(sync);
    observer.observe(main);
    observer.observe(anchor);
    for (let sibling = anchor.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
      observer.observe(sibling);
    }
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [mainRef, location]);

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
        className="pointer-events-none absolute bottom-8"
        style={{ top: top ?? "2rem", right: offset, width: LEFT.width }}
      >
        <div ref={left} className="pointer-events-auto sticky top-24" />
      </aside>
      <aside
        aria-label="우측 광고"
        className="pointer-events-none absolute bottom-8"
        style={{ top: top ?? "2rem", left: offset, width: RIGHT.width }}
      >
        <div ref={right} className="pointer-events-auto sticky top-24" />
      </aside>
    </>
  );
}


// Mobile placement uses its own issued unit. The full-width wrapper cancels
// the main's 16px horizontal padding so a 320px viewport can fit the creative.
const MOBILE = { unit: "DAN-muHcOdE24hMdfdtC", width: 320, height: 100 };
const mobileQuery = "(min-width: 320px) and (width < 768px)";

function MobileAd() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;

    const ins = document.createElement("ins");
    ins.className = "kakao_ad_area";
    ins.style.display = "none";
    ins.dataset.adUnit = MOBILE.unit;
    ins.dataset.adWidth = String(MOBILE.width);
    ins.dataset.adHeight = String(MOBILE.height);

    const script = document.createElement("script");
    script.src = SCRIPT;
    script.type = "text/javascript";
    script.async = true;
    container.append(ins, script);

    return () => container.replaceChildren();
  }, []);

  return (
    <aside aria-label="상단 광고" className="-mx-4 mb-6 flex justify-center">
      <div ref={host} style={{ width: MOBILE.width, minHeight: MOBILE.height }} />
    </aside>
  );
}

export default function SideAds({ enabled, mainRef, location }: AdPositionProps & { enabled: boolean }) {
  // Start with no ads during SSG and hydration, and never request hidden slots
  // on devices that do not have enough room for the issued ad sizes.
  const [placement, setPlacement] = useState<"none" | "side" | "mobile">("none");
  useEffect(() => {
    const desktop = window.matchMedia(mediaQuery);
    const mobile = window.matchMedia(mobileQuery);
    const sync = () => setPlacement(desktop.matches ? "side" : mobile.matches ? "mobile" : "none");
    sync();
    desktop.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
    };
  }, []);

  if (!enabled) return null;
  if (placement === "side") return <SideAdPair mainRef={mainRef} location={location} />;
  if (placement === "mobile") return <MobileAd />;
  return null;
}
