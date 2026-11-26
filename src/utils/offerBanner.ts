type OfferBannerCleanup = () => void;

const globalState = globalThis as typeof globalThis & {
  __offerBannerCleanups?: WeakMap<Element, OfferBannerCleanup>;
};

const cleanupMap = globalState.__offerBannerCleanups ??= new WeakMap();

const monthNames = [
  "ENERO",
  "FEBRERO",
  "MARZO",
  "ABRIL",
  "MAYO",
  "JUNIO",
  "JULIO",
  "AGOSTO",
  "SEPTIEMBRE",
  "OCTUBRE",
  "NOVIEMBRE",
  "DICIEMBRE"
];

const formatUnit = (value: number): string => String(value).padStart(2, "0");

export const initOfferBanners = (): void => {
  document.querySelectorAll<HTMLElement>("[data-offer-banner]").forEach((root) => {
    if (cleanupMap.has(root)) return;

    const monthEl = root.querySelector<HTMLElement>("[data-offer-month]");
    const daysEl = root.querySelector<HTMLElement>("[data-offer-days]");
    const hoursEl = root.querySelector<HTMLElement>("[data-offer-hours]");
    const minutesEl = root.querySelector<HTMLElement>("[data-offer-minutes]");
    const secondsEl = root.querySelector<HTMLElement>("[data-offer-seconds]");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const updateCountdown = () => {
      const now = new Date();
      const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const distance = Math.max(0, endDate.getTime() - now.getTime());

      if (monthEl) {
        monthEl.textContent = `OFERTA ${monthNames[now.getMonth()]}`;
      }

      daysEl.textContent = formatUnit(Math.floor(distance / 86400000));
      hoursEl.textContent = formatUnit(Math.floor((distance % 86400000) / 3600000));
      minutesEl.textContent = formatUnit(Math.floor((distance % 3600000) / 60000));
      secondsEl.textContent = formatUnit(Math.floor((distance % 60000) / 1000));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);

    cleanupMap.set(root, () => {
      window.clearInterval(intervalId);
      cleanupMap.delete(root);
    });
  });
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-offer-banner]").forEach((root) => {
    cleanupMap.get(root)?.();
  });
});
