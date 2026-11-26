document.addEventListener("DOMContentLoaded", function () {
  function initializeModernNavbar() {
    const header = document.getElementById("alpha-header");
    const hamburgerBtn = document.getElementById("alpha-hamburger-btn");
    const mobileMenu = document.getElementById("alpha-mobile-menu");
    const mobileNavLinks = mobileMenu.querySelectorAll(".page-scroll");
    const desktopNavLinks = document.querySelectorAll(
      ".alpha-main-menu .page-scroll"
    );
    const submenuToggles = document.querySelectorAll(".has-submenu-mobile > a");
    const bodyEl = document.body;
    let scrollPosition = 0;

    const closeMenu = () => {
      bodyEl.classList.remove("alpha-no-scroll");
      bodyEl.style.removeProperty("top");
      window.scrollTo(0, scrollPosition);
      hamburgerBtn.classList.remove("open");
      mobileMenu.classList.remove("open");
    };

    const openMenu = () => {
      scrollPosition = window.pageYOffset;
      bodyEl.style.top = `-${scrollPosition}px`;
      bodyEl.classList.add("alpha-no-scroll");
      hamburgerBtn.classList.add("open");
      mobileMenu.classList.add("open");
    };

    hamburgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (hamburgerBtn.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    submenuToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        toggle.parentElement.classList.toggle("open");
      });
    });

    const allNavLinks = [
      ...desktopNavLinks,
      ...mobileNavLinks,
      document.querySelector(".alpha-logo-link"),
    ];
    allNavLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId.startsWith("#")) {
          e.preventDefault();

          if (targetId === "#home") {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          } else {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
              const headerOffset = header.offsetHeight;
              const elementPosition = targetElement.getBoundingClientRect().top;
              const offsetPosition =
                elementPosition + window.pageYOffset - headerOffset;

              window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
              });
            }
          }
        }
      });
    });

    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }
  function initializeMultiStepForm() {
    const nextButtons = document.querySelectorAll(".btn-next");
    const prevButtons = document.querySelectorAll(".btn-prev");
    const stepperItems = document.querySelectorAll(".stepper-item");
    const formSteps = document.querySelectorAll(".form-step");
    let infoIntervalId = null;

    const stepInfoData = {
      1: {
        icon: "fas fa-cogs",
        messages: [
          "Gestiona tu taller con nuestro tablero Kanban y agenda de citas.",
          "Agiliza la recepción vehicular y crea cotizaciones profesionales.",
          "Controla trabajos de enderezado y pintura, desde insumos al tiempo.",
          "Administra tu inventario y véndelo con tu propia tienda en línea.",
          "Usa un punto de venta ágil y obtén reportes de rendimiento por mecánico.",
        ],
      },
      2: {
        icon: "fas fa-sliders-h",
        messages: [
          "Adaptado a las normativas fiscales de tu país.",
          "Maneja múltiples monedas y tipos de cambio sin esfuerzo.",
          "Cálculo de impuestos automático en cada factura.",
          "Interfaz personalizable a tu idioma y región.",
          "Envía recordatorios y estados de reparación por WhatsApp automáticamente.",
        ],
      },
      3: {
        icon: "fas fa-users-cog",
        messages: [
          "Define roles y permisos para cada empleado de tu taller.",
          "Tus datos están seguros con nuestros protocolos de encriptación.",
          "Obtén reportes detallados para tomar decisiones informadas.",
          "Accede a la información clave de tu taller desde cualquier lugar.",
          "Recibe soporte técnico especializado para resolver tus dudas.",
        ],
      },
    };

    function updateDynamicStepInfo(stepNumber) {
      clearInterval(infoIntervalId);

      const infoContainer = document.querySelector(
        `#step-${stepNumber} .step-info`
      );
      if (!infoContainer) return;

      const stepData = stepInfoData[stepNumber];
      if (!stepData || stepData.messages.length === 0) {
        infoContainer.innerHTML = "";
        return;
      }

      infoContainer.innerHTML = `<i class="${stepData.icon}"></i><span class="step-info-text"></span>`;
      const textSpan = infoContainer.querySelector(".step-info-text");

      let currentIndex = 0;

      const changeInfo = () => {
        textSpan.classList.add("fade-out");
        setTimeout(() => {
          textSpan.textContent = stepData.messages[currentIndex];
          currentIndex = (currentIndex + 1) % stepData.messages.length;
          textSpan.classList.remove("fade-out");
        }, 400);
      };

      changeInfo();
      infoIntervalId = setInterval(changeInfo, 5000);
    }

    function addCustomValidationStyles() {
      if (!document.getElementById("chosen-validation-style")) {
        const style = document.createElement("style");
        style.id = "chosen-validation-style";
        style.innerHTML = `.chosen-container-single .chosen-single.invalid-field { border: 1px solid red !important; }`;
        document.head.appendChild(style);
      }
    }

    function navigateToStep(stepNumber) {
      formSteps.forEach((step) => (step.style.display = "none"));
      const targetStep = document.getElementById(`step-${stepNumber}`);
      if (targetStep) {
        targetStep.style.display = "block";
      }
      stepperItems.forEach((item, index) => {
        const currentStepNumber = index + 1;
        item.classList.remove("active", "completed", "navigable");
        if (currentStepNumber < stepNumber) {
          item.classList.add("completed", "navigable");
        } else if (currentStepNumber === stepNumber) {
          item.classList.add("active");
        }
      });
      updateDynamicStepInfo(stepNumber);
    }

    function validateCurrentStep(currentStep) {
      // Este proyecto usa validación custom (JS) con mensajes inline.
      // Step 1 (Negocio): bloquea avance usando validate_company_info().
      const stepId = currentStep && currentStep.id;
      if (stepId === "step-1" && typeof window.validate_company_info === "function") {
        return window.validate_company_info();
      }

      // Fallback: si algún día se reintroduce required, valida sin mostrar popups nativos.
      let isValid = true;
      const inputs = currentStep.querySelectorAll("input[required], select[required]");
      currentStep
        .querySelectorAll(".invalid-field")
        .forEach((el) => el.classList.remove("invalid-field"));

      for (const input of inputs) {
        if (!input.checkValidity()) {
          isValid = false;
          if (input.tagName === "SELECT") {
            const chosenContainer = document.getElementById(input.id + "_chosen");
            if (chosenContainer) {
              chosenContainer
                .querySelector(".chosen-single")
                .classList.add("invalid-field");
            }
          } else {
            input.classList.add("invalid-field");
          }
          break;
        }
      }

      return isValid;
    }

    function setupEventListeners() {
      nextButtons.forEach((button) => {
        button.addEventListener("click", () => {
          const currentStep = button.closest(".form-step");
          if (!currentStep) return;
          if (validateCurrentStep(currentStep)) {
            const targetStepId = button.id.replace("activate-step-", "");
            if (targetStepId === "4") {
              console.log(
                "Validación del paso final correcta. Listo para enviar."
              );
            } else {
              const targetStepNumber = parseInt(targetStepId, 10);
              if (!isNaN(targetStepNumber)) {
                navigateToStep(targetStepNumber);
              }
            }
          }
        });
      });
      prevButtons.forEach((button) => {
        button.addEventListener("click", () => {
          const targetStepNumber = parseInt(button.dataset.target, 10);
          if (!isNaN(targetStepNumber)) {
            navigateToStep(targetStepNumber);
          }
        });
      });
      stepperItems.forEach((item) => {
        item.addEventListener("click", () => {
          if (item.classList.contains("navigable")) {
            const stepNumber = parseInt(item.dataset.step, 10);
            navigateToStep(stepNumber);
          }
        });
      });
    }

    addCustomValidationStyles();
    setupEventListeners();
    navigateToStep(1);
  }

  function initializeDynamicText() {
    const dynamicText = document.getElementById("dynamic-workshop-type");
    if (!dynamicText) return;

    const workshopTypes = [
      "Taller Automotriz",
      "Taller de Motos",
      "Taller de Enderezado y Pintura",
      "Concesionario",
      "Lavacar",
    ];
    let currentIndex = 0;

    setInterval(() => {
      dynamicText.classList.add("fade");
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % workshopTypes.length;
        dynamicText.textContent = workshopTypes[currentIndex];
        dynamicText.classList.remove("fade");
      }, 400);
    }, 3000);
  }

  function initializeTooltips() {
    const helpIcons = document.querySelectorAll(".help-icon");
    if (helpIcons.length === 0) return;

    let tooltipEl = document.querySelector(".custom-tooltip");
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.classList.add("custom-tooltip");
      document.body.appendChild(tooltipEl);
    }

    const showTooltip = (e) => {
      const icon = e.currentTarget;
      const tooltipText = icon.getAttribute("data-tooltip-text");
      if (!tooltipText) return;

      tooltipEl.textContent = tooltipText;

      const iconRect = icon.getBoundingClientRect();
      const tooltipRect = tooltipEl.getBoundingClientRect();

      let top = iconRect.top - tooltipEl.offsetHeight - 10;
      let left = iconRect.left + iconRect.width / 2 - tooltipEl.offsetWidth / 2;

      if (left < 10) {
        left = 10;
      }
      if (left + tooltipEl.offsetWidth > window.innerWidth - 10) {
        left = window.innerWidth - tooltipEl.offsetWidth - 10;
      }
      if (top < 10) {
        top = iconRect.bottom + 10;
      }

      tooltipEl.style.left = `${left}px`;
      tooltipEl.style.top = `${top}px`;
      tooltipEl.classList.add("visible");
    };

    const hideTooltip = () => {
      tooltipEl.classList.remove("visible");
    };

    helpIcons.forEach((icon) => {
      icon.addEventListener("mouseenter", showTooltip);
      icon.addEventListener("mouseleave", hideTooltip);
    });
  }

  function initializeFaqSection() {
    if (typeof particlesJS !== "undefined" && document.getElementById("particles-faq")) {
      particlesJS("particles-faq", {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: "#007AFF" },
          shape: { type: "circle" },
          opacity: { value: 0.5, random: false, anim: { enable: false } },
          size: { value: 3, random: true, anim: { enable: false } },
          line_linked: {
            enable: true,
            distance: 150,
            color: "#007AFF",
            opacity: 0.4,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: {
              distance: 140,
              line_linked: { opacity: 1 },
            },
          },
        },
        retina_detect: true,
      });
    }

    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      if (!question) return;

      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((otherItem) => otherItem.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
        }
      });
    });

    const videoThumbnails = document.querySelectorAll(".video-thumbnail");
    const videoModal = document.getElementById("video-modal");
    const videoModalIframe = document.getElementById("video-modal-iframe");
    const videoModalClose = document.getElementById("video-modal-close");

    if (!videoModal || !videoModalIframe || !videoModalClose) return;

    videoThumbnails.forEach((thumbnail) => {
      thumbnail.addEventListener("click", () => {
        const videoId = thumbnail.getAttribute("data-video-id");
        if (!videoId) return;

        videoModalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        videoModal.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      videoModal.classList.remove("active");
      videoModalIframe.src = "";
      document.body.style.overflow = "";
    };

    videoModalClose.addEventListener("click", closeModal);
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && videoModal.classList.contains("active")) {
        closeModal();
      }
    });
  }

  function initializeFooterFunctionality() {
    const backToTopButton = document.getElementById("alpha-back-to-top");

    if (backToTopButton) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
          backToTopButton.classList.add("visible");
        } else {
          backToTopButton.classList.remove("visible");
        }
      });

      backToTopButton.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }
  }

  function initializeLogosSection() {
    const logosSection = document.querySelector(".ta-logos-section");
    if (!logosSection) return;

    if (!("IntersectionObserver" in window)) {
      logosSection.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            logosSection.classList.add("is-visible");
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(logosSection);
  }

  initializeModernNavbar();
  initializeDynamicText();
  initializeTooltips();
  initializeMultiStepForm();
  initializeLogosSection();
  initializeFaqSection();
  initializeFooterFunctionality();
});
