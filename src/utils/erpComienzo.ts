// @ts-nocheck
import { createAgentesPanel } from "./agentesPanel";

const activeRoots = new WeakMap();

const CANVAS_W = 1480;
const CANVAS_H = 860;
const SCREEN_AR = CANVAS_W / CANVAS_H;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const setupErp = (root) => {
  if (activeRoots.has(root)) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = root.querySelector(".erp-scene");
  const title = root.querySelector<HTMLElement>(".erp-title");
  const shock = root.querySelector<HTMLElement>(".erp-shock");
  const constel = root.querySelector(".erp-constel");
  const dash = root.querySelector(".erp-dash");
  const canvas = root.querySelector("[data-agm]");
  const panel = createAgentesPanel(canvas);

  const E = { flow: false, top: 0, dist: 1, vh: 0, titleHeight: 0, titleStart: 0, titleEnd: 82, titleScale: 0.3, hubCenter: [0, 0] };
  let loaded = false;
  let inView = false;
  let lastQ = -1;
  let target = 0;
  let current = 0;
  let frameId = 0;
  let measureId = 0;
  let flowObserver = null;
  let lastW = innerWidth;
  let lastH = innerHeight;

  const load = () => {
    if (loaded) return;
    panel.restart();
    loaded = true;
  };

  const reset = () => {
    if (!loaded) return;
    loaded = false;
  };

  const fit = () => {
    if (E.flow) {
      canvas.style.transform = "";
      return;
    }
    const w = dash.clientWidth;
    const h = dash.clientHeight;
    if (!w || !h) return;
    const k = Math.min(w / CANVAS_W, h / CANVAS_H);
    const x = (w - CANVAS_W * k) / 2;
    const y = (h - CANVAS_H * k) / 2;
    canvas.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px) scale(" + k.toFixed(5) + ")";
  };

  const offsetIn = (element, parent) => {
    let x = 0;
    let y = 0;
    let currentElement = element;
    while (currentElement && currentElement !== parent) {
      x += currentElement.offsetLeft;
      y += currentElement.offsetTop;
      currentElement = currentElement.offsetParent;
    }
    return { x, y };
  };

  const measure = () => {
    E.flow = innerWidth <= 900 || reduced;
    root.classList.toggle("erp-flow-mode", E.flow);
    E.vh = scene.clientHeight || innerHeight;
    E.top = root.getBoundingClientRect().top + scrollY;
    E.dist = Math.max(1, root.offsetHeight - E.vh);
    dash.style.width = "";
    dash.style.height = "";
    constel.style.top = "";
    constel.style.bottom = "";

    if (E.flow) {
      title.style.transform = "";
      title.style.opacity = "";
      dash.style.transform = "";
      dash.style.opacity = "";
      fit();
      return;
    }

    const constelTop = innerHeight < 800 ? 64 : 76;
    const constelBottom = innerHeight < 800 ? 44 : 64;
    constel.style.top = `${constelTop}px`;
    constel.style.bottom = `${constelBottom}px`;
    const mh = constel.clientHeight;
    const mw = constel.clientWidth;
    const k = Math.min(mw / CANVAS_W, mh / CANVAS_H);
    dash.style.width = Math.round(CANVAS_W * k) + "px";
    dash.style.height = Math.round(CANVAS_H * k) + "px";

    E.titleHeight = title.offsetHeight;
    E.titleStart = Math.max(90, E.vh / 2 - E.titleHeight / 2 - 10);
    E.titleEnd = 82;
    E.titleScale = Math.min(0.42, Math.max(0.22, (constelTop - 82 - 40) / E.titleHeight));

    const hubOffset = offsetIn(dash, constel);
    E.hubCenter = [hubOffset.x + dash.offsetWidth / 2, hubOffset.y + dash.offsetHeight / 2];
    const constelRect = constel.getBoundingClientRect();
    const sceneRect = scene.getBoundingClientRect();
    shock.style.left = `${constelRect.left - sceneRect.left + E.hubCenter[0]}px`;
    shock.style.top = `${constel.offsetTop + E.hubCenter[1]}px`;

    fit();
    lastQ = -1;
  };

  const render = (q) => {
    if (E.flow) return;
    if (!loaded && q >= 0.34) load();
    else if (loaded && q < 0.04) reset();
    if (Math.abs(q - lastQ) < 0.0004) return;
    lastQ = q;

    const titleProgress = seg(q, 0.08, 0.3);
    const titleY = lerp(E.titleStart, E.titleEnd, titleProgress);
    const titleScale = lerp(1, E.titleScale, titleProgress);
    title.style.transform = `translate3d(0,${titleY.toFixed(1)}px,0) scale(${titleScale.toFixed(4)})`;
    title.style.opacity = (1 - seg(q, 0.28, 0.42)).toFixed(3);

    const reveal = seg(q, 0.34, 0.46);
    dash.style.opacity = reveal.toFixed(3);
    dash.style.transform = "scale(" + lerp(0.7, 1, reveal).toFixed(4) + ")";

    const shockProgress = seg(q, 0.26, 0.46);
    shock.style.opacity = (shockProgress > 0 && shockProgress < 1 ? (1 - shockProgress) * 0.9 : 0).toFixed(3);
    shock.style.transform = `scale(${lerp(0.3, 4.2, shockProgress).toFixed(3)})`;
  };

  const frame = () => {
    frameId = 0;
    if (!root.isConnected) {
      cleanup();
      return;
    }
    target = clamp((scrollY - E.top) / E.dist, 0, 1);
    const k = reduced ? 1 : window.__lenis ? 0.5 : 0.16;
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.00005) current = target;
    render(current);
    if (inView || current !== target) frameId = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (!frameId) frameId = requestAnimationFrame(frame);
  };

  const queueMeasure = () => {
    if (measureId) return;
    measureId = requestAnimationFrame(() => {
      measureId = 0;
      measure();
      wake();
    });
  };

  const onResize = () => {
    const w = innerWidth;
    const h = innerHeight;
    if (w === lastW && Math.abs(h - lastH) < 120) return;
    lastW = w;
    lastH = h;
    queueMeasure();
  };

  const viewObserver = new IntersectionObserver((entries) => {
    inView = entries[entries.length - 1].isIntersecting;
    root.classList.toggle("is-in-view", inView);
    if (inView) {
      wake();
      if (E.flow && !loaded && !flowObserver) {
        flowObserver = new IntersectionObserver((list) => {
          if (list.some((x) => x.isIntersecting)) {
            flowObserver.disconnect();
            flowObserver = null;
            load();
          }
        }, { threshold: 0.25 });
        flowObserver.observe(dash);
      }
    }
  });

  const demoObserver = new IntersectionObserver((entries) => {
    root.classList.toggle("is-demo-in-view", entries[entries.length - 1].isIntersecting);
  });

  const cleanup = () => {
    cancelAnimationFrame(frameId);
    cancelAnimationFrame(measureId);
    window.removeEventListener("resize", onResize);
    viewObserver.disconnect();
    demoObserver.disconnect();
    flowObserver?.disconnect();
    panel.destroy();
    activeRoots.delete(root);
  };

  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("load", queueMeasure, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
  viewObserver.observe(root);
  demoObserver.observe(canvas.querySelector(".stage") || dash);
  measure();
  wake();
  activeRoots.set(root, cleanup);
};

let swapBound = false;

export const initErpComienzo = () => {
  document.querySelectorAll("[data-erp-comienzo]").forEach(setupErp);
  if (!swapBound) {
    swapBound = true;
    document.addEventListener("astro:before-swap", () => {
      document.querySelectorAll("[data-erp-comienzo]").forEach((root) => activeRoots.get(root)?.());
    });
  }
};
