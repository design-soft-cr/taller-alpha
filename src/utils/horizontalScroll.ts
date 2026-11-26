type Cleanup = () => void;

const state = globalThis as typeof globalThis & {
  __horizontalScrollCleanups?: WeakMap<Element, Cleanup>;
  __horizontalScrollSwapBound?: boolean;
};

const cleanups = (state.__horizontalScrollCleanups ??= new WeakMap<Element, Cleanup>());

const DEFAULT_SCRUB = 1.2;
const DEFAULT_MIN_WIDTH = 768;

const numberFrom = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const createHorizontalScroll = async (root: HTMLElement): Promise<void> => {
  if (cleanups.has(root)) return;

  const stage = root.querySelector<HTMLElement>("[data-horizontal-scroll-stage]");
  const track = root.querySelector<HTMLElement>("[data-horizontal-scroll-track]");
  if (!stage || !track) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  if (!root.isConnected) return;

  gsap.registerPlugin(ScrollTrigger);

  const scrub = numberFrom(root.dataset.horizontalScrollScrub, DEFAULT_SCRUB);
  const minWidth = numberFrom(root.dataset.horizontalScrollMinWidth, DEFAULT_MIN_WIDTH);
  const mm = gsap.matchMedia();

  mm.add(`(min-width: ${minWidth}px) and (prefers-reduced-motion: no-preference)`, () => {
    const distance = (): number => Math.max(track.scrollWidth - window.innerWidth, 0);

    gsap.set(track, { x: 0 });

    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top 68%",
        end: () => `+=${Math.max(distance() * 0.5, window.innerHeight * 0.45)}`,
        scrub,
        invalidateOnRefresh: true
      }
    });
  });

  let disposed = false;

  const refresh = (): void => {
    if (!disposed) ScrollTrigger.refresh();
  };

  window.addEventListener("load", refresh);
  void document.fonts?.ready.then(refresh);

  cleanups.set(root, () => {
    disposed = true;
    window.removeEventListener("load", refresh);
    mm.revert();
    cleanups.delete(root);
  });
};

const bindCleanup = (): void => {
  if (state.__horizontalScrollSwapBound) return;
  state.__horizontalScrollSwapBound = true;

  document.addEventListener("astro:before-swap", () => {
    document.querySelectorAll("[data-horizontal-scroll]").forEach((root) => cleanups.get(root)?.());
  });
};

export const initHorizontalScroll = (): void => {
  bindCleanup();
  document.querySelectorAll<HTMLElement>("[data-horizontal-scroll]").forEach((root) => void createHorizontalScroll(root));
};
