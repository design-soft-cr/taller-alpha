const updateCheckoutUrl = (baseHref: string, period: string): string => {
  const url = new URL(baseHref, window.location.origin);
  url.searchParams.set("period", period);
  return `${url.pathname}${url.search}${url.hash}`;
};

const isCustomPlan = (element: HTMLElement | HTMLInputElement): boolean =>
  element.dataset.customPlan === "true";

const setToggleIndicator = (root: HTMLElement, activeOption: HTMLButtonElement): void => {
  const indicator = root.querySelector<HTMLElement>("[data-billing-indicator]");
  if (!indicator) return;

  indicator.style.width = `${activeOption.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeOption.offsetLeft}px)`;
};

const updatePlanCards = (root: HTMLElement, period: string): void => {
  root.querySelectorAll<HTMLElement>("[data-plan-card]").forEach((card) => {
    const priceEl = card.querySelector<HTMLElement>("[data-plan-price]");
    const periodEl = card.querySelector<HTMLElement>("[data-plan-price-period]");
    const cta = card.querySelector<HTMLAnchorElement>("[data-plan-cta]");

    const price = period === "anual" ? card.dataset.annualPrice : card.dataset.monthlyPrice;
    const pricePeriod = period === "anual" ? card.dataset.annualPeriod : card.dataset.monthlyPeriod;

    if (priceEl && price) priceEl.textContent = price;
    if (periodEl && pricePeriod) periodEl.textContent = pricePeriod;

    if (cta?.dataset.checkoutBase && !isCustomPlan(card)) {
      cta.href = updateCheckoutUrl(cta.dataset.checkoutBase, period);
    }
  });
};

const syncMobileSubmit = (root: HTMLElement, period: string): void => {
  const selected = root.querySelector<HTMLInputElement>("[data-mobile-plan-option]:checked");
  const submit = root.querySelector<HTMLAnchorElement>("[data-mobile-plan-submit]");
  if (!selected || !submit || !selected.dataset.checkoutBase) return;

  if (isCustomPlan(selected)) {
    submit.href = selected.dataset.checkoutBase;
    submit.target = "_blank";
    submit.rel = "noopener noreferrer nofollow";
    submit.removeAttribute("data-astro-prefetch");
    submit.classList.add("pricing-mobile-submit-sales");
  } else {
    submit.href = updateCheckoutUrl(selected.dataset.checkoutBase, period);
    submit.removeAttribute("target");
    submit.removeAttribute("rel");
    submit.setAttribute("data-astro-prefetch", "");
    submit.classList.remove("pricing-mobile-submit-sales");
  }

  submit.textContent = selected.dataset.planLabel ?? "Elegir plan";
  submit.dataset.analyticsEvent = isCustomPlan(selected) ? "click_whatsapp" : "click_plan_cta";
  submit.dataset.analyticsPlan = selected.value;
  submit.dataset.analyticsLabel = selected.dataset.planLabel ?? "Elegir plan";
};

const setupMobilePlanRows = (root: HTMLElement, period: string): void => {
  const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-mobile-plan-row]"));

  rows.forEach((row) => {
    if (row.dataset.pricingMobileReady === "true") return;
    row.dataset.pricingMobileReady = "true";

    const radio = row.querySelector<HTMLInputElement>("[data-mobile-plan-option]");
    const toggle = row.querySelector<HTMLButtonElement>("[data-mobile-plan-toggle]");

    const setOpenState = (isOpen: boolean) => {
      row.classList.toggle("is-open", isOpen);
      toggle?.setAttribute("aria-expanded", isOpen ? "true" : "false");
    };

    setOpenState(false);

    radio?.addEventListener("change", () => {
      syncMobileSubmit(root, root.dataset.billingPeriod ?? period);
    });

    toggle?.addEventListener("click", () => {
      const nextState = !row.classList.contains("is-open");
      setOpenState(nextState);
    });
  });
};

const setupPricingRoot = (root: HTMLElement): void => {
  if (root.dataset.pricingReady === "true") return;
  root.dataset.pricingReady = "true";

  const options = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-billing-option]"));
  if (!options.length) return;

  const applyPeriod = (period: string) => {
    root.dataset.billingPeriod = period;

    options.forEach((option) => {
      const isActive = option.dataset.billingOption === period;
      option.setAttribute("aria-pressed", isActive ? "true" : "false");
      option.classList.toggle("pricing-toggle-active", isActive && period === "mensual");
      option.classList.toggle("pricing-toggle-annual-active", isActive && period === "anual");
      option.classList.toggle("text-white", isActive);
      option.classList.toggle("text-slate-200", !isActive);
    });

    const activeOption = options.find((option) => option.dataset.billingOption === period);
    if (activeOption) setToggleIndicator(root, activeOption);

    updatePlanCards(root, period);
    syncMobileSubmit(root, period);
  };

  setupMobilePlanRows(root, root.dataset.billingPeriod ?? "mensual");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const period = option.dataset.billingOption ?? "mensual";
      applyPeriod(period);
    });
  });

  window.addEventListener("resize", () => {
    const active = options.find((option) => option.getAttribute("aria-pressed") === "true");
    if (active) setToggleIndicator(root, active);
  });

  applyPeriod(root.dataset.billingPeriod ?? "mensual");
};

export const initPricingToggle = (): void => {
  document.querySelectorAll<HTMLElement>("[data-pricing-plans]").forEach(setupPricingRoot);
};
