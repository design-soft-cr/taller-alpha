// @ts-nocheck
const activeRoots = new WeakMap();
const pendingLaptops = new WeakMap();

const prepareLaptop = (root) => {
  const template = root.querySelector("template[data-xr-laptop-template]");
  if (!template || pendingLaptops.has(root)) return;

  let observer;
  const insert = () => {
    observer?.disconnect();
    pendingLaptops.delete(root);
    if (root.isConnected && template.isConnected) {
      template.replaceWith(template.content.cloneNode(true));
    }
  };

  // Handle restored scroll positions and anchor navigation before the first paint.
  const bounds = root.getBoundingClientRect();
  if (!("IntersectionObserver" in window) || (bounds.top <= window.innerHeight + 2000 && bounds.bottom >= -2000)) {
    insert();
    return;
  }

  observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) insert();
  }, { rootMargin: "2000px 0px" });
  pendingLaptops.set(root, () => observer.disconnect());
  observer.observe(root);
};

const T0 = -16;
const T1 = 88;
const FLAT_FROM = 19.5;
const SMOOTH_MS = 110;
const SAMPLE_FRAMES = 90;
const SLOW_FRAME_MS = 40;
const COMPACT_QUERY = "(max-width: 743px)";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const supportsEngine = () =>
  !!(window.CSS && CSS.supports && "registerProperty" in CSS && CSS.supports("width", "calc(pow(2, 2) * 1px)") && CSS.supports("width", "calc(sin(1deg) * 1px)"));

const isLowEnd = () => {
  const nav = navigator;
  return !!((nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.connection && nav.connection.saveData));
};

const setup = (root) => {
  if (activeRoots.has(root)) return;

  const track = root.querySelector("#xrTrack");
  const scene = root.querySelector("#xrScene");
  const pin = root.querySelector(".xr-pin");
  const title = root.querySelector(".xr-intro-title");
  const sub = root.querySelector(".xr-intro-sub");
  const spacer = root.querySelector(".xr-spacer");
  if (!track || !scene || !pin || !title || !sub || !spacer) return;

  if (!supportsEngine()) {
    root.setAttribute("data-static", "");
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compact = window.matchMedia(COMPACT_QUERY);
  const pills = Array.from(root.querySelectorAll(".xp"));
  const starts = pills.map((pill) => parseFloat(pill.getAttribute("data-from")));
  const geo = { top: 0, height: 1, dist: 1, vh: 1, intro: 1, start: 0, first: T0 };

  let flat = false;
  let lite = false;
  let lastStep = -2;
  let markQueued = false;
  let tickId = 0;
  let inView = true;
  let current = 0;
  let lastTime = 0;
  let lastWritten = NaN;
  let frames = 0;
  let frameSum = 0;

  const setLite = () => {
    if (lite) return;
    lite = true;
    root.setAttribute("data-lite", "");
  };

  const placeIntro = () => {
    const scale = 0.5;
    const top = compact.matches ? 0 : pin.offsetTop;
    root.style.setProperty("--xsc", String(scale));
    root.style.setProperty("--xdyt", `${top - title.offsetTop}px`);
    root.style.setProperty("--xdys", `${top + title.offsetHeight * scale + 8 - sub.offsetTop}px`);
  };

  const measure = () => {
    geo.top = track.getBoundingClientRect().top + window.scrollY;
    geo.height = track.offsetHeight;
    geo.vh = window.innerHeight || 1;
    const hold = compact.matches ? scene.offsetHeight * 0.2 : 0;
    geo.start = geo.top + hold;
    geo.first = compact.matches ? FLAT_FROM : T0;
    geo.dist = Math.max(1, geo.height - scene.offsetHeight - hold);
    geo.intro = compact.matches ? Math.max(1, spacer.offsetHeight) : geo.vh;
    placeIntro();
  };

  const progress = () => geo.first + clamp((window.scrollY - geo.start) / geo.dist, 0, 1) * (T1 - geo.first);

  const syncFlat = (t) => {
    const next = t >= FLAT_FROM;
    if (next === flat) return;
    flat = next;
    scene.classList.toggle("flat", next);
  };

  const writeEdges = () => {
    const y = window.scrollY;
    root.style.setProperty("--xen", clamp((geo.intro - (geo.top - y)) / geo.intro, 0, 1).toFixed(4));
    root.style.setProperty("--xex", clamp((geo.vh - (geo.top + geo.height - y)) / geo.vh, 0, 1).toFixed(4));
  };

  const sampleFrame = (dt) => {
    if (lite || dt > 200) return;
    frames += 1;
    frameSum += dt;
    if (frames < SAMPLE_FRAMES) return;
    if (frameSum / frames > SLOW_FRAME_MS) setLite();
    frames = 0;
    frameSum = 0;
  };

  const tick = (now) => {
    tickId = 0;
    if (!root.isConnected) return;
    const dt = lastTime ? Math.min(64, now - lastTime) : 16;
    if (lastTime) sampleFrame(now - lastTime);
    lastTime = now;
    const target = progress();
    current += (target - current) * (reduce ? 1 : 1 - Math.exp(-dt / SMOOTH_MS));
    if (Math.abs(target - current) < 0.004) current = target;
    if (current !== lastWritten) {
      lastWritten = current;
      scene.style.setProperty("--xt", current.toFixed(3));
      syncFlat(current);
    }
    writeEdges();
    if (current !== target) tickId = requestAnimationFrame(tick);
    else {
      lastTime = 0;
      frames = 0;
      frameSum = 0;
    }
  };

  const wake = () => {
    if (!tickId) tickId = requestAnimationFrame(tick);
  };

  const snap = () => {
    current = progress();
    lastWritten = NaN;
    wake();
  };

  const mark = () => {
    markQueued = false;
    const t = progress();
    let step = -1;
    for (let i = 0; i < starts.length; i++) if (t >= starts[i]) step = i;
    if (step === lastStep) return;
    lastStep = step;
    pills.forEach((pill, i) => {
      if (i === step) pill.setAttribute("aria-current", "step");
      else pill.removeAttribute("aria-current");
    });
  };

  const onScroll = () => {
    if (inView) wake();
    if (markQueued) return;
    markQueued = true;
    requestAnimationFrame(mark);
  };

  const onResize = () => {
    measure();
    snap();
    mark();
  };

  const onShow = () => {
    measure();
    snap();
  };

  const goTo = (t) => {
    const y = geo.start + clamp((t - geo.first) / (T1 - geo.first), 0, 1) * geo.dist;
    if (window.__lenis && typeof window.__lenis.scrollTo === "function") window.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  const pillHandlers = pills.map((pill) => {
    const handler = () => goTo(parseFloat(pill.getAttribute("data-go")));
    pill.addEventListener("click", handler);
    return [pill, handler];
  });

  const viewObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    inView = entries[entries.length - 1].isIntersecting;
    if (inView) onShow();
  }, { rootMargin: "300px 0px" }) : null;

  const sizeObserver = new ResizeObserver(onResize);

  if (isLowEnd()) setLite();

  measure();
  current = progress();
  viewObserver?.observe(root);
  sizeObserver.observe(document.body);
  sizeObserver.observe(track);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", onShow);
  window.addEventListener("orientationchange", onResize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
  wake();
  mark();
  requestAnimationFrame(mark);

  activeRoots.set(root, () => {
    cancelAnimationFrame(tickId);
    viewObserver?.disconnect();
    sizeObserver.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pageshow", onShow);
    window.removeEventListener("orientationchange", onResize);
    pillHandlers.forEach(([pill, handler]) => pill.removeEventListener("click", handler));
    activeRoots.delete(root);
  });
};

let swapBound = false;

export const initRecepcionXml = () => {
  document.querySelectorAll("[data-recepcion-xml]").forEach((root) => {
    prepareLaptop(root);
    setup(root);
  });
  if (swapBound) return;
  swapBound = true;
  document.addEventListener("astro:before-swap", () => {
    document.querySelectorAll("[data-recepcion-xml]").forEach((root) => {
      pendingLaptops.get(root)?.();
      pendingLaptops.delete(root);
      activeRoots.get(root)?.();
    });
  });
};
