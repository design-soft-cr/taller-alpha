type SliderCleanup = () => void;

const globalState = globalThis as typeof globalThis & {
  __manualSliderCleanups?: WeakMap<Element, SliderCleanup>;
  __manualSliderObserved?: WeakSet<Element>;
  __manualSliderObserver?: IntersectionObserver;
};

const cleanupMap = globalState.__manualSliderCleanups ??= new WeakMap();
const observedSet = globalState.__manualSliderObserved ??= new WeakSet();

// Shared behaviour for every horizontal manual slider. A section can opt out with
// data-manual-slider-loop="false", but no section needs to duplicate loop markup.
const manualSliderDefaults = Object.freeze({
  align: "center" as const,
  loop: true
});

const bindManualSlider = (root: HTMLElement): void => {
  if (cleanupMap.has(root)) return;

  const track = root.querySelector<HTMLElement>("[data-manual-slider-track]");
  if (!track) return;

  const loop = root.dataset.manualSliderLoop !== "false" && manualSliderDefaults.loop;
  const sourceSlides = Array.from(track.querySelectorAll<HTMLElement>("[data-manual-slider-slide]"))
    .filter((slide) => !slide.dataset.manualSliderClone);

  if (loop && sourceSlides.length > 1 && !track.dataset.manualSliderLoopPrepared) {
    sourceSlides.forEach((slide, index) => {
      slide.dataset.index = String(index);
      slide.dataset.manualSliderLoopGroup = "1";
    });

    const createClone = (slide: HTMLElement, loopGroup: "0" | "2") => {
      const clone = slide.cloneNode(true) as HTMLElement;
      clone.dataset.manualSliderClone = "true";
      clone.dataset.manualSliderLoopGroup = loopGroup;
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
      clone
        .querySelectorAll<HTMLElement>("a[href], button, input, select, textarea, [tabindex], [contenteditable]")
        .forEach((element) => element.setAttribute("tabindex", "-1"));
      return clone;
    };

    track.prepend(...sourceSlides.map((slide) => createClone(slide, "0")));
    track.append(...sourceSlides.map((slide) => createClone(slide, "2")));
    track.dataset.manualSliderLoopPrepared = "true";
  }

  const slides = Array.from(track.querySelectorAll<HTMLElement>("[data-manual-slider-slide]"));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-manual-slider-dot]"));
  const align = root.dataset.manualSliderAlign === "start" ? "start" : manualSliderDefaults.align;
  const middleStart = loop ? Math.floor(slides.length / 3) : 0;

  if (slides.length === 0) return;

  const controller = new AbortController();
  const { signal } = controller;
  let scrollTimer: ReturnType<typeof setTimeout> | undefined;
  let loopFrame = 0;
  let jumping = false;

  const realIndexFor = (slide: HTMLElement | undefined) => Number(slide?.dataset.index) || 0;

  const scrollToElement = (target: HTMLElement | undefined, behavior: ScrollBehavior = "smooth") => {
    if (!target) return;

    const left =
      align === "start"
        ? target.offsetLeft
        : target.offsetLeft - track.clientWidth / 2 + target.clientWidth / 2;
    const maxLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollTo({ left: Math.min(Math.max(left, 0), maxLeft), behavior });
  };

  const scrollToSlide = (index: number, behavior: ScrollBehavior = "smooth") => {
    const target = loop ? slides[middleStart + index] : slides[index];
    scrollToElement(target, behavior);
  };

  const updateDots = () => {
    let closest = 0;
    let minDistance = Infinity;
    const referencePoint = align === "start" ? track.scrollLeft : track.scrollLeft + track.clientWidth / 2;
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);

    if (!loop && align === "start" && maxScrollLeft - track.scrollLeft <= 4) {
      closest = slides.length - 1;
    } else {
      slides.forEach((slide, index) => {
        const slidePoint = align === "start" ? slide.offsetLeft : slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(referencePoint - slidePoint);
        if (distance < minDistance) {
          minDistance = distance;
          closest = loop ? realIndexFor(slide) : index;
        }
      });
    }

    dots.forEach((dot, index) => {
      const active = index === closest;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      scrollToSlide(index);
    }, { signal });
  });

  track.addEventListener("scroll", () => {
    if (jumping) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      updateDots();

      if (!loop) return;

      const referencePoint = align === "start" ? track.scrollLeft : track.scrollLeft + track.clientWidth / 2;
      const closestSlide = slides.reduce<HTMLElement | undefined>((closest, slide) => {
        if (!closest) return slide;
        const slidePoint = align === "start" ? slide.offsetLeft : slide.offsetLeft + slide.clientWidth / 2;
        const closestPoint = align === "start" ? closest.offsetLeft : closest.offsetLeft + closest.clientWidth / 2;
        return Math.abs(referencePoint - slidePoint) < Math.abs(referencePoint - closestPoint) ? slide : closest;
      }, undefined);

      if (closestSlide?.dataset.manualSliderLoopGroup === "1") return;

      const target = slides[middleStart + realIndexFor(closestSlide)];
      let previousLeft = track.scrollLeft;
      let stableFrames = 0;

      const normalizeLoop = () => {
        if (Math.abs(track.scrollLeft - previousLeft) < 0.5) stableFrames += 1;
        else stableFrames = 0;
        previousLeft = track.scrollLeft;

        if (stableFrames < 5) {
          loopFrame = requestAnimationFrame(normalizeLoop);
          return;
        }

        jumping = true;
        track.style.scrollBehavior = "auto";
        track.style.scrollSnapType = "none";
        scrollToElement(target, "auto");
        requestAnimationFrame(() => {
          track.style.scrollBehavior = "smooth";
          track.style.scrollSnapType = "x mandatory";
          jumping = false;
        });
      };

      cancelAnimationFrame(loopFrame);
      loopFrame = requestAnimationFrame(normalizeLoop);
    }, 60);
  }, { passive: true, signal });

  if (loop) {
    track.style.scrollBehavior = "auto";
    track.style.scrollSnapType = "none";
    scrollToSlide(0, "auto");
    requestAnimationFrame(() => {
      track.style.scrollBehavior = "smooth";
      track.style.scrollSnapType = "x mandatory";
    });
  } else {
    scrollToSlide(0, "auto");
  }
  updateDots();

  cleanupMap.set(root, () => {
    clearTimeout(scrollTimer);
    cancelAnimationFrame(loopFrame);
    controller.abort();
    cleanupMap.delete(root);
  });
};

const getSliderObserver = (): IntersectionObserver | undefined => {
  if (typeof IntersectionObserver === "undefined") return undefined;

  globalState.__manualSliderObserver ??= new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        bindManualSlider(entry.target as HTMLElement);
      });
    },
    { rootMargin: "700px 0px" }
  );

  return globalState.__manualSliderObserver;
};

export const initManualScrollSliders = (): void => {
  const observer = getSliderObserver();

  document.querySelectorAll<HTMLElement>("[data-manual-slider]").forEach((root) => {
    if (cleanupMap.has(root) || observedSet.has(root)) return;

    if (!observer) {
      bindManualSlider(root);
      return;
    }

    observedSet.add(root);
    observer.observe(root);
  });
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-manual-slider]").forEach((root) => {
    cleanupMap.get(root)?.();
    globalState.__manualSliderObserver?.unobserve(root);
  });
});
