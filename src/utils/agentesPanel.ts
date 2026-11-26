const createAgentesPanel = (root: HTMLElement) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>(".tab")];
  const tabList = root.querySelector<HTMLElement>(".tabs");
  const scenes = [...root.querySelectorAll<HTMLElement>(".scene")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeTab = 0;
  let transitionTimer = 0;

  const revealActiveTab = (tab: HTMLButtonElement) => {
    if (!tabList || innerWidth > 900) return;
    const listRect = tabList.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const targetLeft = tabList.scrollLeft + tabRect.left - listRect.left - (listRect.width - tabRect.width) / 2;
    tabList.scrollTo({ left: targetLeft, behavior: reducedMotion.matches ? "auto" : "smooth" });
  };

  const updateTabs = (index: number, reveal: boolean) => {
    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;
      tab.classList.toggle("on", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && reveal) revealActiveTab(tab);
    });
  };

  const activateScene = (index: number) => {
    scenes.forEach((scene) => scene.classList.remove("on", "is-leaving"));
    void root.offsetWidth;
    scenes[index]?.classList.add("on");
  };

  const setTab = (index: number, immediate = false, reveal = true) => {
    const nextTab = (index + tabs.length) % tabs.length;
    window.clearTimeout(transitionTimer);
    updateTabs(nextTab, reveal);
    if (immediate || nextTab === activeTab || reducedMotion.matches) {
      activeTab = nextTab;
      activateScene(activeTab);
      return;
    }
    const outgoingScene = scenes[activeTab];
    outgoingScene?.classList.remove("on");
    outgoingScene?.classList.add("is-leaving");
    transitionTimer = window.setTimeout(() => {
      activeTab = nextTab;
      activateScene(activeTab);
    }, 240);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => setTab(index));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const nextTab = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      setTab(nextTab);
      tabs[nextTab]?.focus({ preventScroll: true });
    });
    tab.querySelector<HTMLElement>(".pg i")?.addEventListener("animationiteration", () => {
      if (tab.classList.contains("on")) setTab(activeTab + 1);
    });
  });

  setTab(0, true, false);

  return {
    restart: () => setTab(0, true),
    destroy: () => {
      window.clearTimeout(transitionTimer);
    },
  };
};

export { createAgentesPanel };
