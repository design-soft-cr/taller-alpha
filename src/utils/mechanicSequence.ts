type Cleanup = () => void;
type Vector = { x: number; y: number };

const state = globalThis as typeof globalThis & {
  __mechanicSequenceCleanups?: WeakMap<Element, Cleanup>;
  __mechanicSequenceSwapBound?: boolean;
};

const cleanups = (state.__mechanicSequenceCleanups ??= new WeakMap<Element, Cleanup>());

const START = { yPercent: 32, scale: .95 };
const RISE = { yPercent: -26, scale: 1.15 };
const HOLD = { yPercent: -28, scale: 1.18 };

const ACCOMPANY_Y = -30;
const CONVERGE = { ratio: .3, scale: 1.05 };
const ABSORB_SCALE = .2;

const headerOffset = (): number => {
  const header = document.querySelector<HTMLElement>("header");
  return header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
};

const createSequence = async (root: HTMLElement): Promise<void> => {
  if (cleanups.has(root)) return;

  const runway = root.querySelector<HTMLElement>("[data-mechanic-runway]");
  const viewport = root.querySelector<HTMLElement>("[data-mechanic-viewport]");
  const copy = root.querySelector<HTMLElement>("[data-mechanic-copy]");
  const stage = root.querySelector<HTMLElement>("[data-mechanic-stage]");
  const visual = root.querySelector<HTMLElement>("[data-mechanic-visual]");
  const focus = root.querySelector<HTMLElement>("[data-mechanic-focus]");
  const base = root.querySelector<HTMLElement>("[data-mechanic-base]");
  const color = root.querySelector<HTMLElement>("[data-mechanic-color]");
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-mechanic-card]"));

  if (!runway || !viewport || !copy || !stage || !visual || !focus || !base || !color) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  if (!root.isConnected) return;

  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    let offset = headerOffset();
    root.style.setProperty("--mechanic-nav-offset", `${offset}px`);

    const restPose = () => {
      gsap.set(visual, { xPercent: -50, yPercent: START.yPercent, x: 0, y: 0, scale: START.scale });
    };

    restPose();
    gsap.set(copy, { xPercent: -50, x: 0, y: 0, autoAlpha: 1 });
    gsap.set(base, { opacity: 1 });
    gsap.set(color, { opacity: 0, visibility: "hidden" });
    gsap.set(cards, { opacity: 1, scale: 1, x: 0, y: 0 });

    const toFocus = new Map<HTMLElement, Vector>();

    const measure = () => {
      gsap.set(visual, { xPercent: -50, yPercent: HOLD.yPercent, x: 0, y: 0, scale: HOLD.scale });

      const stageRect = stage.getBoundingClientRect();
      const focusRect = focus.getBoundingClientRect();
      const fx = focusRect.left + focusRect.width / 2 - stageRect.left;
      const fy = focusRect.top + focusRect.height / 2 - stageRect.top;

      restPose();

      cards.forEach((card) => {
        toFocus.set(card, {
          x: fx - (card.offsetLeft + card.offsetWidth / 2),
          y: fy - (card.offsetTop + card.offsetHeight / 2)
        });
      });
    };

    const vector = (card: HTMLElement): Vector => toFocus.get(card) ?? { x: 0, y: 0 };

    measure();

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: runway,
        start: () => `top top+=${offset}`,
        end: "bottom bottom",
        pin: viewport,
        pinSpacing: true,
        // Un scrub corto mantiene la transición sincronizada incluso con
        // desplazamientos rápidos, sin dejar el playhead varios segundos atrás.
        scrub: 0.4,
        fastScrollEnd: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          offset = headerOffset();
          root.style.setProperty("--mechanic-nav-offset", `${offset}px`);
          measure();
        }
      }
    });

    masterTl.to(copy, {
      y: -90,
      autoAlpha: 0,
      duration: .25,
      ease: "power2.inOut"
    }, 0);

    masterTl.to(visual, {
      yPercent: RISE.yPercent,
      scale: RISE.scale,
      duration: .32,
      ease: "power2.out"
    }, 0);

    masterTl.to(cards, {
      y: ACCOMPANY_Y,
      duration: .3,
      ease: "sine.out"
    }, 0);

    masterTl.to(visual, {
      yPercent: HOLD.yPercent,
      scale: HOLD.scale,
      duration: .3,
      ease: "sine.inOut"
    }, .32);

    cards.forEach((card) => {
      masterTl.to(card, {
        x: () => vector(card).x * CONVERGE.ratio,
        y: () => ACCOMPANY_Y + vector(card).y * CONVERGE.ratio,
        scale: CONVERGE.scale,
        duration: .35,
        ease: "power1.inOut"
      }, .3);
    });

    masterTl.set(color, { visibility: "visible" }, .6);

    masterTl.to(color, {
      opacity: 1,
      duration: .25,
      ease: "power2.inOut"
    }, .62);

    masterTl.to(base, {
      opacity: 0,
      duration: .22,
      ease: "power2.inOut"
    }, .62);

    cards.forEach((card, index) => {
      masterTl.to(card, {
        x: () => vector(card).x,
        y: () => vector(card).y,
        scale: ABSORB_SCALE,
        opacity: 0,
        duration: .35,
        ease: "power2.in"
      }, .65 + index * .03);
    });

    return () => root.style.removeProperty("--mechanic-nav-offset");
  });

  const onResize = () => ScrollTrigger.refresh();
  window.addEventListener("resize", onResize);

  cleanups.set(root, () => {
    window.removeEventListener("resize", onResize);
    mm.revert();
    cleanups.delete(root);
  });
};

const bindCleanup = (): void => {
  if (state.__mechanicSequenceSwapBound) return;
  state.__mechanicSequenceSwapBound = true;

  document.addEventListener("astro:before-swap", () => {
    document.querySelectorAll("[data-mechanic-sequence]").forEach((root) => cleanups.get(root)?.());
  });
};

export const initMechanicSequence = (): void => {
  bindCleanup();
  document.querySelectorAll<HTMLElement>("[data-mechanic-sequence]").forEach((root) => void createSequence(root));
};
