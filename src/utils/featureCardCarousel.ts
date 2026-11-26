type Cleanup = () => void;

const carouselCleanups = new WeakMap<HTMLElement, Cleanup>();

const getScrollAmount = (track: HTMLElement) => {
  const card = track.querySelector<HTMLElement>("[data-feature-card]");
  const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;

  return card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
};

const setupFeatureCardCarousel = (root: HTMLElement) => {
  carouselCleanups.get(root)?.();

  const track = root.querySelector<HTMLElement>("[data-feature-card-track]");
  if (!track) return;

  const previous = root.querySelector<HTMLButtonElement>("[data-feature-card-previous]");
  const next = root.querySelector<HTMLButtonElement>("[data-feature-card-next]");
  const heading = root.parentElement?.querySelector<HTMLElement>("[data-feature-card-heading]");

  const updateControls = () => {
    const maximum = Math.max(track.scrollWidth - track.clientWidth - 2, 0);
    if (previous) previous.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= maximum;
  };

  const move = (direction: 1 | -1) => {
    track.scrollBy({ left: getScrollAmount(track) * direction, behavior: "smooth" });
  };

  const onPrevious = () => move(-1);
  const onNext = () => move(1);
  const onScroll = () => updateControls();
  const alignToHeading = () => {
    if (!heading) return;

    const offset = Math.round(heading.getBoundingClientRect().left);
    if (offset < 0) return;

    const padding = `${offset}px`;
    track.style.paddingLeft = padding;
    track.style.paddingRight = padding;
    track.style.scrollPaddingLeft = padding;
  };
  const onResize = () => {
    alignToHeading();
    updateControls();
  };

  previous?.addEventListener("click", onPrevious);
  next?.addEventListener("click", onNext);
  track.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  let dragging = false;
  let dragged = false;
  let startX = 0;
  let initialScrollLeft = 0;
  const onMouseDown = (event: MouseEvent) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    dragging = true;
    dragged = false;
    startX = event.pageX - track.offsetLeft;
    initialScrollLeft = track.scrollLeft;
    track.style.scrollSnapType = "none";
    track.style.cursor = "grabbing";
  };
  const stopDragging = () => {
    if (!dragging) return;
    dragging = false;
    track.style.scrollSnapType = "x mandatory";
    track.style.cursor = "";
    const amount = getScrollAmount(track);
    const target = Math.round(track.scrollLeft / amount) * amount;
    track.scrollTo({ left: target, behavior: "smooth" });
  };
  const onMouseMove = (event: MouseEvent) => {
    if (!dragging) return;
    event.preventDefault();
    const distance = event.pageX - track.offsetLeft - startX;
    if (Math.abs(distance) > 5) dragged = true;
    track.scrollLeft = initialScrollLeft - distance * 1.5;
  };

  track.addEventListener("mousedown", onMouseDown);
  track.addEventListener("mouseleave", stopDragging);
  track.addEventListener("mouseup", stopDragging);
  track.addEventListener("mousemove", onMouseMove);

  const modalCleanups: Cleanup[] = [];
  root.querySelectorAll<HTMLElement>("[data-feature-card-modal-target]").forEach((trigger) => {
    const modal = document.getElementById(trigger.dataset.featureCardModalTarget || "");
    if (!(modal instanceof HTMLDialogElement)) return;

    let previousBodyOverflow = "";
    let previousDocumentOverflow = "";
    const unlockPage = () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
    };
    const open = () => {
      if (dragged) {
        dragged = false;
        return;
      }
      previousBodyOverflow = document.body.style.overflow;
      previousDocumentOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      modal.showModal();
    };
    const close = () => modal.close();
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === modal) modal.close();
    };

    trigger.addEventListener("click", open);
    modal.querySelectorAll<HTMLElement>("[data-feature-card-modal-close]").forEach((closeButton) => {
      closeButton.addEventListener("click", close);
      modalCleanups.push(() => closeButton.removeEventListener("click", close));
    });
    modal.addEventListener("click", closeOnBackdrop);
    modal.addEventListener("close", unlockPage);
    modalCleanups.push(() => trigger.removeEventListener("click", open));
    modalCleanups.push(() => modal.removeEventListener("click", closeOnBackdrop));
    modalCleanups.push(() => modal.removeEventListener("close", unlockPage));
  });

  alignToHeading();
  updateControls();

  const cleanup = () => {
    previous?.removeEventListener("click", onPrevious);
    next?.removeEventListener("click", onNext);
    track.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    track.removeEventListener("mousedown", onMouseDown);
    track.removeEventListener("mouseleave", stopDragging);
    track.removeEventListener("mouseup", stopDragging);
    track.removeEventListener("mousemove", onMouseMove);
    modalCleanups.forEach((remove) => remove());
    carouselCleanups.delete(root);
  };

  carouselCleanups.set(root, cleanup);
};

export const initFeatureCardCarousels = () => {
  document.querySelectorAll<HTMLElement>("[data-feature-card-carousel]").forEach(setupFeatureCardCarousel);
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll<HTMLElement>("[data-feature-card-carousel]").forEach((root) => {
    carouselCleanups.get(root)?.();
  });
});
