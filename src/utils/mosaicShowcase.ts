type MosaicShowcaseCleanup = () => void;
type StageMetrics = { scale: number; y: number };

const globalState = globalThis as typeof globalThis & {
  __mosaicShowcaseCleanups?: WeakMap<Element, MosaicShowcaseCleanup>;
  __mosaicShowcasePending?: WeakSet<Element>;
  __mosaicShowcaseSwapBound?: boolean;
};

const cleanupMap = (globalState.__mosaicShowcaseCleanups ??= new WeakMap<Element, MosaicShowcaseCleanup>());
const pendingSet = (globalState.__mosaicShowcasePending ??= new WeakSet<Element>());

const offsetTopWithin = (el: HTMLElement, root: HTMLElement): number => {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
};

const getHeaderOffset = (): number => {
  const header = document.querySelector<HTMLElement>("header");
  return header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
};

const buildMosaicShowcase = async (root: HTMLElement): Promise<void> => {
  const runway = root.querySelector<HTMLElement>("[data-mosaic-runway]");
  const viewport = root.querySelector<HTMLElement>("[data-mosaic-viewport]");
  const text = root.querySelector<HTMLElement>("[data-mosaic-text]");
  const anchor = root.querySelector<HTMLElement>("[data-mosaic-anchor]");
  const slot = root.querySelector<HTMLElement>("[data-mosaic-slot]");
  const inner = root.querySelector<HTMLElement>("[data-mosaic-inner]");
  if (!runway || !viewport || !text || !anchor || !slot || !inner) return;
  const boards = Array.from(root.querySelectorAll<HTMLElement>("[data-mosaic-board]"));
  const columns = Array.from(root.querySelectorAll<HTMLElement>(".mosaic-col"));
  if (!boards.length) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  if (!root.isConnected) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    let headerOffset = getHeaderOffset();
    root.style.setProperty("--mosaic-top-offset", `${headerOffset}px`);
    root.dataset.mosaicMotion = "on";
    let cachedFrame = -1;
    let cached: StageMetrics = { scale: 1, y: 0 };
    const measure = (): StageMetrics => {
      const viewportH = viewport.clientHeight;
      const viewportW = viewport.clientWidth;
      const cellW = slot.offsetWidth;
      const cellH = slot.offsetHeight;
      const anchorBottom = offsetTopWithin(anchor, viewport) + anchor.offsetHeight;
      if (!viewportH || !cellW || !cellH) return { scale: 1, y: 0 };
      const gap = Math.max(24, viewportH * .05);
      const topEdge = anchorBottom + gap;
      const initialDrop = Math.min(72, Math.max(32, viewportH * .06));
      const scale = Math.max(Math.min(viewportW * .88, 1120) / cellW, 2.2);
      return { scale, y: topEdge + cellH * scale / 2 - viewportH / 2 + initialDrop };
    };
    const getMetrics = (): StageMetrics => {
      if (gsap.ticker.frame !== cachedFrame) { cachedFrame = gsap.ticker.frame; cached = measure(); }
      return cached;
    };
    const getColumnShift = (): number => Math.min(14, Math.max(8, slot.offsetHeight * .065));
    const directions = [1, -1, 0, -1, 1];

    gsap.set(boards, { autoAlpha: 0 });
    gsap.set(inner, { transformOrigin: "center center" });
    gsap.set(columns, { y: (index: number) => (directions[index] ?? 0) * getColumnShift() });
    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: runway,
        start: () => `top top+=${headerOffset}`,
        end: "bottom bottom",
        pin: viewport,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => { headerOffset = getHeaderOffset(); root.style.setProperty("--mosaic-top-offset", `${headerOffset}px`); }
      }
    });
    timeline
      .to(text, { y: -110, autoAlpha: 0, duration: .22, ease: "power1.out" }, 0)
      .fromTo(inner, { y: () => getMetrics().y, force3D: false }, { y: 0, duration: .3, ease: "power1.out", force3D: false }, 0)
      .fromTo(inner, { scale: () => getMetrics().scale, force3D: false }, { scale: 1, duration: .47, ease: "power2.inOut", force3D: false }, .38)
      .to(boards, { autoAlpha: 1, duration: .3, ease: "power1.inOut", stagger: { amount: .12, from: "center" } }, .44)
      .to(columns, { y: (index: number) => -(directions[index] ?? 0) * getColumnShift(), duration: .5, ease: "power1.inOut" }, .5)
      .to(root, { "--mosaic-overlay-opacity": 1, duration: .24, ease: "power1.inOut" }, .66);
    root.dataset.mosaicReady = "true";
    return () => {
      timeline.kill();
      gsap.set([text, inner, ...boards, ...columns], { clearProps: "transform,opacity,visibility" });
      delete root.dataset.mosaicReady;
      delete root.dataset.mosaicMotion;
      root.style.removeProperty("--mosaic-top-offset");
      root.style.removeProperty("--mosaic-overlay-opacity");
    };
  });
  cleanupMap.set(root, () => { mm.revert(); cleanupMap.delete(root); });
};

const bindSwapCleanup = (): void => {
  if (globalState.__mosaicShowcaseSwapBound) return;
  globalState.__mosaicShowcaseSwapBound = true;
  document.addEventListener("astro:before-swap", () => document.querySelectorAll("[data-mosaic-hero]").forEach((root) => cleanupMap.get(root)?.()));
};

export const initMosaicShowcase = (): void => {
  bindSwapCleanup();
  document.querySelectorAll<HTMLElement>("[data-mosaic-hero]").forEach((root) => {
    if (cleanupMap.has(root) || pendingSet.has(root)) return;
    pendingSet.add(root);
    void buildMosaicShowcase(root).finally(() => pendingSet.delete(root));
  });
};
