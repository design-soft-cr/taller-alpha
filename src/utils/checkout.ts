import intlTelInput from "intl-tel-input";
import { trackEvent, trackGoogleAdsPurchaseConversion } from "./analytics";

type BillingPeriod = "mensual" | "anual";
type CheckoutPlanId = "basico" | "pro" | "premium" | "oferta-basico" | "oferta-pro" | "oferta-premium" | "empresarial";

type CheckoutPlan = {
  id: CheckoutPlanId;
  name: string;
  description: string;
  platform: string;
  users: string;
  monthlyPrice?: number;
  annualPrice?: number;
  monthlyPayPalPlanId?: string;
  annualPayPalPlanId?: string;
  whatsappUrl?: string;
};

type PhoneInputInstance = ReturnType<typeof intlTelInput>;

type PayPalSubscriptionData = {
  subscriptionID?: string;
};

type PayPalActions = {
  subscription: {
    create: (options: { plan_id: string }) => Promise<string>;
  };
};

type PayPalNamespace = {
  Buttons: (options: {
    style: Record<string, string>;
    createSubscription: (_data: unknown, actions: PayPalActions) => Promise<string>;
    onApprove: (data: PayPalSubscriptionData) => Promise<void>;
    onError: (error: unknown) => void;
  }) => {
    render: (selector: string) => Promise<void>;
  };
};

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

const salesWhatsappNumber = "50664387319";
const salesWhatsappUrl = `https://wa.me/${salesWhatsappNumber}`;
const enterpriseWhatsappUrl = `${salesWhatsappUrl}?text=${encodeURIComponent(
  "Hola, quiero más información sobre el plan Enterprise de Taller Alpha."
)}`;

const planConfigs: Record<CheckoutPlanId, CheckoutPlan> = {
  basico: {
    id: "basico",
    name: "Plan Básico",
    description: "Gestiona todo el trabajo de tu taller desde una sola plataforma.",
    platform: "App móvil + sistema web",
    users: "1 usuario",
    monthlyPrice: 50,
    annualPrice: 500,
    monthlyPayPalPlanId: "P-9H137325C7393743BMRR2UOQ",
    annualPayPalPlanId: "P-12J87966WW211444EMRYO46I"
  },
  pro: {
    id: "pro",
    name: "Plan PRO",
    description: "Colabora entre equipos, agiliza órdenes y mejora el control operativo.",
    platform: "App móvil + sistema web",
    users: "5 usuarios",
    monthlyPrice: 70,
    annualPrice: 700,
    monthlyPayPalPlanId: "P-4WH49108VH499573SMR34R3Y",
    annualPayPalPlanId: "P-9G520689E57810531MSQEFKA"
  },
  premium: {
    id: "premium",
    name: "Plan Premium",
    description: "Escala procesos complejos con más automatización, reportes y control.",
    platform: "App móvil + sistema web",
    users: "Usuarios ilimitados",
    monthlyPrice: 99,
    annualPrice: 990,
    monthlyPayPalPlanId: "P-6GS74474UC400723CMT5CYCY",
    annualPayPalPlanId: "P-6SX72757AB5149040MYCKZQQ"
  },
  "oferta-basico": {
    id: "oferta-basico",
    name: "Oferta Plan Básico",
    description: "Activa Taller Alpha con precio promocional para ordenar la operación de tu taller.",
    platform: "App móvil + sistema web",
    users: "1 usuario",
    monthlyPrice: 47.5,
    annualPrice: 425,
    monthlyPayPalPlanId: "P-7J772582MW551683JNEPTGMQ",
    annualPayPalPlanId: "P-6BM973136H8317455M6265XY"
  },
  "oferta-pro": {
    id: "oferta-pro",
    name: "Oferta Plan PRO",
    description: "Activa Taller Alpha con precio promocional para equipos que necesitan más control operativo.",
    platform: "App móvil + sistema web",
    users: "5 usuarios",
    monthlyPrice: 63,
    annualPrice: 560,
    monthlyPayPalPlanId: "P-2P655398AE5007532NEPTIHI",
    annualPayPalPlanId: "P-9HH061758D562230ENEPTC7Q"
  },
  "oferta-premium": {
    id: "oferta-premium",
    name: "Oferta Plan Premium",
    description: "Activa Taller Alpha con precio promocional para talleres que buscan automatización avanzada.",
    platform: "App móvil + sistema web",
    users: "Usuarios ilimitados",
    monthlyPrice: 79.2,
    annualPrice: 693,
    monthlyPayPalPlanId: "P-3FM90146VK0485847NEPTJOQ",
    annualPayPalPlanId: "P-4UP67439SF072212BNEPTM3Y"
  },
  empresarial: {
    id: "empresarial",
    name: "Plan Enterprise",
    description: "Recibe una propuesta a la medida para operaciones con requerimientos avanzados.",
    platform: "App móvil + sistema web",
    users: "Usuarios ilimitados",
    whatsappUrl: enterpriseWhatsappUrl
  }
};

const planAliases: Record<string, CheckoutPlanId> = {
  basic: "basico",
  "offer-basic": "oferta-basico",
  "offer-pro": "oferta-pro",
  "offer-premium": "oferta-premium",
  "promo-basico": "oferta-basico",
  "promo-pro": "oferta-pro",
  "promo-premium": "oferta-premium",
  enterprise: "empresarial"
};

const englishPlanDisplay: Record<CheckoutPlanId, Pick<CheckoutPlan, "name" | "description" | "platform" | "users">> = {
  basico: { name: "Basic Plan", description: "Manage all of your shop's work from one platform.", platform: "Mobile app + web platform", users: "1 user" },
  pro: { name: "PRO Plan", description: "Collaborate across teams, streamline repair orders, and improve operational control.", platform: "Mobile app + web platform", users: "5 users" },
  premium: { name: "Premium Plan", description: "Scale complex processes with more automation, reporting, and control.", platform: "Mobile app + web platform", users: "Unlimited users" },
  "oferta-basico": { name: "Basic Plan Offer", description: "Activate Taller Alpha at a promotional price to organize your shop operations.", platform: "Mobile app + web platform", users: "1 user" },
  "oferta-pro": { name: "PRO Plan Offer", description: "Activate Taller Alpha at a promotional price for teams that need more operational control.", platform: "Mobile app + web platform", users: "5 users" },
  "oferta-premium": { name: "Premium Plan Offer", description: "Activate Taller Alpha at a promotional price for shops looking for advanced automation.", platform: "Mobile app + web platform", users: "Unlimited users" },
  empresarial: { name: "Enterprise Plan", description: "Receive a tailored proposal for operations with advanced requirements.", platform: "Mobile app + web platform", users: "Unlimited users" }
};

const mailApi = import.meta.env.PUBLIC_MAIL_API || "";
const genericMailApi = import.meta.env.PUBLIC_GENERIC_MAIL_API || "";
const presaleTokenApiUrl =
  "https://www.posfacturar.com/designsoft_app/public/license/generate_presale_user_token";
const paypalClientId = import.meta.env.PUBLIC_PAYPAL_CLIENT_ID || "";
const registerUrl = import.meta.env.PUBLIC_REGISTER_URL || "https://talleralpha.com/register/";
const paypalScriptId = "taller-alpha-paypal-sdk";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: FormDataEntryValue | string | null): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const getWhatsappLinkHtml = (phone: string): string => {
  const sanitizedPhone = phone.replace(/[^+\d\s()-]/g, "").trim();
  const waPhone = sanitizedPhone.replace(/\D/g, "");

  if (!waPhone) {
    return escapeHtml(phone || "No proporcionado");
  }

  return `<a href="https://wa.me/${waPhone}" target="_blank" rel="noopener noreferrer">${escapeHtml(sanitizedPhone)}</a>`;
};

const normalizePlanId = (value: string | null): CheckoutPlanId => {
  if (!value) return "basico";
  const normalized = planAliases[value] ?? value;
  return normalized in planConfigs ? (normalized as CheckoutPlanId) : "basico";
};

const normalizePeriod = (value: string | null): BillingPeriod =>
  value === "anual" || value === "annual" ? "anual" : "mensual";

const getPlanPrice = (plan: CheckoutPlan, period: BillingPeriod): number | undefined =>
  period === "anual" ? plan.annualPrice : plan.monthlyPrice;

const getPayPalPlanId = (plan: CheckoutPlan, period: BillingPeriod): string | undefined =>
  period === "anual" ? plan.annualPayPalPlanId : plan.monthlyPayPalPlanId;

const formatPrice = (value?: number): string => {
  if (typeof value !== "number") return "Cotizar";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

const getPeriodLabel = (period: BillingPeriod): string => (period === "anual" ? "Anual" : "Mensual");

const getPlanDescription = (plan: CheckoutPlan, period: BillingPeriod): string =>
  `${plan.name} ${getPeriodLabel(period)}`;

const getTokenPaymentType = (planDescription: string, periodLabel: string): string => {
  const source = `${planDescription} ${periodLabel}`.toLowerCase();
  return source.includes("anual") || source.includes("annual") ? "1" : "2";
};

const generatePresaleToken = async ({
  fullName,
  planPrice,
  planDescription,
  periodLabel
}: {
  fullName: string;
  planPrice: string;
  planDescription: string;
  periodLabel: string;
}): Promise<string> => {
  const cleanPrice = planPrice.replace(/[^0-9.]/g, "");
  const url = new URL(presaleTokenApiUrl);

  url.searchParams.set("user_id", "50");
  url.searchParams.set("due_token", "24");
  url.searchParams.set("presale_name", fullName);
  url.searchParams.set("coin", "2");
  url.searchParams.set("payment_type", getTokenPaymentType(planDescription, periodLabel));
  url.searchParams.set("total_payment", cleanPrice);
  url.searchParams.set("payment_type_system", "2");

  try {
    const response = await fetch(url.toString(), { method: "GET" });
    if (!response.ok) return "";

    const payload = await response.json();
    return String(payload?.token || "").trim().slice(0, 120);
  } catch {
    return "";
  }
};

const postToApi = async (apiUrl: string, data: Record<string, string>): Promise<void> => {
  if (!apiUrl) return;

  try {
    await fetch(apiUrl, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(data)
    });
  } catch {}
};

const withTimeout = <T>(promise: Promise<T>, timeoutMs = 18000): Promise<T> =>
  new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Tiempo de espera agotado.")), timeoutMs);

    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });

const loadPayPal = (): Promise<void> =>
  new Promise((resolve, reject) => {
    if (window.paypal) {
      resolve();
      return;
    }

    if (!paypalClientId) {
      reject(new Error("Falta configurar el client ID de PayPal."));
      return;
    }

    const existingScript = document.getElementById(paypalScriptId) as HTMLScriptElement | null;
    if (existingScript) {
      if (existingScript.dataset.loaded === "true") {
        resolve();
        return;
      }

      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("No se pudo cargar PayPal.")), {
        once: true
      });
      return;
    }

    const script = document.createElement("script");
    script.id = paypalScriptId;
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&vault=true&intent=subscription`;
    script.setAttribute("data-sdk-integration-source", "button-factory");
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener("error", () => reject(new Error("No se pudo cargar PayPal.")), { once: true });
    document.head.appendChild(script);
  });

const setFieldState = (
  field: HTMLInputElement | HTMLTextAreaElement,
  valid: boolean,
  message = "Campo obligatorio"
): void => {
  const error = field.closest("[data-field]")?.querySelector<HTMLElement>("[data-field-error]");

  field.classList.toggle("checkout-input-invalid", !valid);

  if (!error) return;
  error.textContent = valid ? "" : message;
  error.classList.toggle("hidden", valid);
};

const setFormDisabled = (form: HTMLFormElement, disabled: boolean): void => {
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach((field) => {
    if (field.name === "_honey" || field.type === "hidden") return;
    if (field.type === "button") {
      field.disabled = disabled;
      return;
    }

    field.readOnly = disabled;
  });
};

const initPhoneField = (input: HTMLInputElement): PhoneInputInstance => {
  const existing = input.dataset.phoneInitialized;
  if (existing === "true" && (input as HTMLInputElement & { _iti?: PhoneInputInstance })._iti) {
    return (input as HTMLInputElement & { _iti: PhoneInputInstance })._iti;
  }

  const preferFullscreenCountrySelector =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;

  const instance = intlTelInput(input, {
    initialCountry: "cr",
    separateDialCode: true,
    customPlaceholder: () => "",
    countrySelectorMode: preferFullscreenCountrySelector ? "FULLSCREEN" : "AUTO",
    dropdownParent: document.body,
    loadUtils: () => import("intl-tel-input/utils")
  });

  (input as HTMLInputElement & { _iti?: PhoneInputInstance })._iti = instance;
  input.dataset.phoneInitialized = "true";

  input.addEventListener("keydown", (event) => {
    if (
      ["Backspace", "Tab", "Enter", "ArrowLeft", "ArrowRight", "Delete", "Home", "End"].includes(event.key) ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  });

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 16);
  });

  return instance;
};

export const initCheckout = (): void => {
  const root = document.querySelector<HTMLElement>("[data-checkout-root]");
  const form = document.querySelector<HTMLFormElement>("[data-checkout-form]");

  if (!root || !form || form.dataset.checkoutBound === "true") return;
  form.dataset.checkoutBound = "true";

  const isEnglish = root.dataset.checkoutLocale === "en";
  const copy = isEnglish
    ? {
        monthly: "Monthly", annual: "Annual", verified: "WhatsApp verified", verify: "Verify WhatsApp", required: "This field is required", invalidEmail: "Enter a valid email", invalidPhone: "Enter a valid phone number", codeReceived: "Check WhatsApp and enter the code you received.", resendIn: "Resend in", resendCode: "Resend code", sendingCode: "Sending code...", phoneChanged: "The number changed. Request a new code.", enterCode: "Enter the six-digit code.", attemptsLeft: "Attempts remaining", verifyBeforePayment: "Verify your WhatsApp before continuing to payment.", contactSales: "Contact Sales", backToDetails: "Back to your details", continueToPayment: "Continue to Payment", loadingPayment: "Loading secure payment...", confirmingPayment: "Confirming payment...", paymentUnavailable: "PayPal is unavailable.", verificationExpired: "Your verification expired. Verify your WhatsApp again.", subscriptionIdMissing: "PayPal did not return a subscription ID.", paypalError: "There was an error with PayPal. Try again or contact us on WhatsApp.", paypalLoadError: "We could not complete the PayPal setup. Please try again.", paymentLoadError: "Secure payment could not be loaded right now.", paymentAlternative: "PayPal could not be loaded right now. You can use bank transfer or contact us on WhatsApp.", invalidResponse: "The server did not return a valid response.", unableToConfirm: "We could not confirm your WhatsApp", unableToSend: "We could not send the code.", waitBeforeRequest: "Please wait before requesting another code.", unableToValidate: "We could not validate the code.", unableToConfirmSession: "We could not confirm the session."
      }
    : {
        monthly: "Mensual", annual: "Anual", verified: "WhatsApp verificado", verify: "Verificar WhatsApp", required: "Campo obligatorio", invalidEmail: "Correo inválido", invalidPhone: "Ingresa un número válido", codeReceived: "Revisa tu WhatsApp e ingresa el código recibido.", resendIn: "Reenviar en", resendCode: "Reenviar código", sendingCode: "Enviando código...", phoneChanged: "El número cambió. Solicita un código nuevo.", enterCode: "Ingresa los seis dígitos del código.", attemptsLeft: "Intentos restantes", verifyBeforePayment: "Verifica tu WhatsApp antes de continuar al pago.", contactSales: "Contactar a Ventas", backToDetails: "Volver a tus datos", continueToPayment: "Continuar al pago", loadingPayment: "Cargando pago seguro...", confirmingPayment: "Confirmando pago...", paymentUnavailable: "PayPal no está disponible.", verificationExpired: "Tu verificación venció. Verifica nuevamente tu WhatsApp.", subscriptionIdMissing: "PayPal no devolvió el identificador de la suscripción.", paypalError: "Ocurrió un error con PayPal. Podés intentarlo de nuevo o escribirnos por WhatsApp.", paypalLoadError: "No se pudo completar la carga de PayPal. Intentá nuevamente.", paymentLoadError: "No fue posible cargar el pago seguro en este momento.", paymentAlternative: "No se pudo cargar PayPal en este momento. Podés usar transferencia o escribirnos por WhatsApp.", invalidResponse: "El servidor no devolvió una respuesta válida.", unableToConfirm: "No pudimos confirmar tu WhatsApp", unableToSend: "No se pudo enviar el código.", waitBeforeRequest: "Espera antes de solicitar otro código.", unableToValidate: "No pudimos validar el código.", unableToConfirmSession: "No pudimos confirmar la sesión."
      };

  const params = new URLSearchParams(window.location.search);
  const activePlan = planConfigs[normalizePlanId(params.get("plan"))];
  const displayPlan = isEnglish ? englishPlanDisplay[activePlan.id] : activePlan;
  const activePeriod = normalizePeriod(params.get("period") ?? params.get("periodo"));
  const activePrice = getPlanPrice(activePlan, activePeriod);
  const activePayPalPlanId = getPayPalPlanId(activePlan, activePeriod);
  const activePlanDescription = getPlanDescription(activePlan, activePeriod);
  const activePriceLabel = formatPrice(activePrice);
  const isEnterpriseFlow = activePlan.id === "empresarial" || !activePayPalPlanId || typeof activePrice !== "number";

  trackEvent("begin_checkout", {
    currency: "USD",
    value: activePrice,
    plan_id: activePlan.id,
    plan_name: activePlan.name,
    billing_period: activePeriod,
    items: [
      {
        item_id: activePlan.id,
        item_name: activePlan.name,
        item_category: "subscription",
        price: activePrice,
        quantity: 1
      }
    ]
  });

  const summaryPlanName = document.querySelector<HTMLElement>("[data-summary-plan-name]");
  const summaryPlanMeta = document.querySelector<HTMLElement>("[data-summary-plan-meta]");
  const summaryPeriod = document.querySelector<HTMLElement>("[data-summary-period]");
  const summarySubtotal = document.querySelector<HTMLElement>("[data-summary-subtotal]");
  const summaryTotal = document.querySelector<HTMLElement>("[data-summary-total]");
  const selectedPlanInput = document.querySelector<HTMLInputElement>("[data-selected-plan]");
  const selectedPeriodInput = document.querySelector<HTMLInputElement>("[data-selected-period]");
  const selectedPriceInput = document.querySelector<HTMLInputElement>("[data-selected-price]");
  const continueButton = document.querySelector<HTMLButtonElement>("[data-checkout-continue]");
  const continueButtonText = continueButton?.querySelector<HTMLElement>("[data-button-text]");
  const continueButtonLabel = continueButton?.querySelector<HTMLElement>("[data-button-label]");
  const continueButtonIcon = continueButton?.querySelector<SVGElement>("[data-button-icon]");
  const continueButtonLoader = continueButton?.querySelector<HTMLElement>("[data-button-loader]");
  const paypalSection = document.querySelector<HTMLElement>("[data-paypal-section]");
  const paypalContainer = document.querySelector<HTMLElement>("[data-paypal-container]");
  const editButton = document.querySelector<HTMLButtonElement>("[data-checkout-edit]");
  const formCard = document.querySelector<HTMLElement>("[data-checkout-form-card]");
  const enterpriseNotice = document.querySelector<HTMLElement>("[data-enterprise-notice]");
  const enterpriseButton = document.querySelector<HTMLAnchorElement>("[data-enterprise-button]");
  const supportButton = document.querySelector<HTMLAnchorElement>("[data-checkout-support]");
  const transferButton = document.querySelector<HTMLAnchorElement>("[data-checkout-transfer]");
  const checkoutError = document.querySelector<HTMLElement>("[data-checkout-error]");
  const successMessage = document.querySelector<HTMLElement>("[data-checkout-success]");
  const primaryPhoneInput = form.elements.namedItem("primaryPhone") as HTMLInputElement | null;
  const whatsappRequestButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-request]");
  const whatsappVerificationControls = document.querySelector<HTMLElement>("[data-whatsapp-verification-controls]");
  const whatsappVerificationStatus = document.querySelector<HTMLElement>("[data-whatsapp-verification-status]");
  const otpModal = document.querySelector<HTMLElement>("[data-whatsapp-otp-modal]");
  const otpCodeInput = document.querySelector<HTMLInputElement>("[data-whatsapp-otp-code]");
  const otpVerifyButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-otp-verify]");
  const otpResendButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-otp-resend]");
  const otpMessage = document.querySelector<HTMLElement>("[data-whatsapp-otp-message]");
  const otpPhone = document.querySelector<HTMLElement>("[data-whatsapp-otp-phone]");
  const otpCloseButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-whatsapp-otp-close]"));

  if (summaryPlanName) summaryPlanName.textContent = displayPlan.name;
  if (summaryPlanMeta) summaryPlanMeta.textContent = `${displayPlan.platform} · ${displayPlan.users}`;
  if (summaryPeriod) summaryPeriod.textContent = activePeriod === "anual" ? copy.annual : copy.monthly;
  if (summarySubtotal) summarySubtotal.textContent = activePriceLabel;
  if (summaryTotal) summaryTotal.textContent = activePriceLabel;
  if (selectedPlanInput) selectedPlanInput.value = activePlanDescription;
  if (selectedPeriodInput) selectedPeriodInput.value = activePeriod;
  if (selectedPriceInput) selectedPriceInput.value = activePriceLabel;

  const purchaseMessage = isEnglish
    ? `Hi, I need help completing payment for the ${displayPlan.name} (${activePeriod === "anual" ? copy.annual : copy.monthly}) on Taller Alpha.`
    : `Hola, quiero ayuda para completar el pago del ${activePlanDescription} de Taller Alpha.`;
  const purchaseWhatsappUrl = `${salesWhatsappUrl}?text=${encodeURIComponent(purchaseMessage)}`;

  if (enterpriseNotice) enterpriseNotice.classList.toggle("hidden", !isEnterpriseFlow);
  if (enterpriseButton) {
    enterpriseButton.href = isEnglish
      ? `${salesWhatsappUrl}?text=${encodeURIComponent("Hi, I would like more information about the Taller Alpha Enterprise Plan.")}`
      : activePlan.whatsappUrl ?? purchaseWhatsappUrl;
  }
  if (supportButton) supportButton.href = purchaseWhatsappUrl;
  if (transferButton) {
    transferButton.href = `${salesWhatsappUrl}?text=${encodeURIComponent(
      isEnglish
        ? `Hi, I would like to pay for the ${displayPlan.name} on Taller Alpha by bank transfer or SINPE.`
        : `Hola, quiero pagar el ${activePlanDescription} de Taller Alpha por transferencia o SINPE.`
    )}`;
  }

  if (isEnterpriseFlow && continueButtonText) {
    if (continueButtonLabel) continueButtonLabel.textContent = copy.contactSales;
  }

  const setPrimaryButtonMode = (mode: "continue" | "back" | "enterprise") => {
    if (!continueButton || !continueButtonLabel) return;

    if (mode === "back") {
      continueButtonLabel.textContent = copy.backToDetails;
      if (continueButtonIcon) {
        continueButtonIcon.innerHTML = '<path d="m10 19-7-7m0 0 7-7m-7 7h18"></path>';
      }
      continueButton.disabled = false;
      continueButton.classList.remove("opacity-50", "cursor-not-allowed");
      return;
    }

    if (mode === "enterprise") {
      continueButtonLabel.textContent = copy.contactSales;
      if (continueButtonIcon) {
        continueButtonIcon.innerHTML = '<path d="m14 5 7 7m0 0-7 7m7-7H3"></path>';
      }
      continueButton.disabled = false;
      continueButton.classList.remove("opacity-50", "cursor-not-allowed");
      return;
    }

    continueButtonLabel.textContent = copy.continueToPayment;
    if (continueButtonIcon) {
      continueButtonIcon.innerHTML = '<path d="m14 5 7 7m0 0-7 7m7-7H3"></path>';
    }
    if (!isEnterpriseFlow) {
      continueButton.disabled = !validateForm();
      continueButton.classList.toggle("opacity-50", continueButton.disabled);
      continueButton.classList.toggle("cursor-not-allowed", continueButton.disabled);
    }
  };

  const phoneInstances = new Map<string, PhoneInputInstance>();
  form.querySelectorAll<HTMLInputElement>("[data-phone-input]").forEach((input) => {
    phoneInstances.set(input.name, initPhoneField(input));
  });

  const getFullPhone = (fieldName: string): string => {
    const input = form.elements.namedItem(fieldName) as HTMLInputElement | null;
    const rawValue = input?.value.trim() ?? "";
    if (!rawValue) return "";

    const instance = phoneInstances.get(fieldName);
    if (!instance) return rawValue;

    const fullNumber = instance.getNumber();
    if (fullNumber) return fullNumber;

    const countryData = instance.getSelectedCountry();
    return countryData?.dialCode ? `+${countryData.dialCode} ${rawValue}` : rawValue;
  };

  type VerificationPayload = {
    success?: boolean;
    verified?: boolean;
    message?: string;
    attempts_remaining?: number;
    retry_after?: number;
    resend_after?: number;
    reused?: boolean;
  };

  const normalizePhone = (value: string): string => value.replace(/\D/g, "");
  const readVerificationPayload = async (response: Response): Promise<VerificationPayload> => {
    try {
      return await response.json() as VerificationPayload;
    } catch {
      return { success: false, message: "El servidor no devolvió una respuesta válida." };
    }
  };

  const isWhatsappVerified = (): boolean => {
    const phone = normalizePhone(getFullPhone("primaryPhone"));
    return phone !== ""
      && whatsappVerificationStatus?.dataset.verified === "true"
      && whatsappVerificationStatus.dataset.verifiedPhone === phone;
  };

  const setWhatsappVerification = (verified: boolean, message = "", phone = ""): void => {
    if (!whatsappVerificationStatus) return;
    whatsappVerificationStatus.dataset.verified = verified ? "true" : "false";
    whatsappVerificationStatus.dataset.verifiedPhone = verified ? normalizePhone(phone) : "";
    const text = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-text]");
    const dot = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-dot]");
    const check = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-check]");
    if (text) text.textContent = message || (verified ? copy.verified : "");
    whatsappVerificationStatus.classList.toggle("hidden", !message && !verified);
    whatsappVerificationStatus.classList.toggle("flex", Boolean(message) || verified);
    whatsappVerificationStatus.classList.toggle("text-emerald-300", verified);
    whatsappVerificationStatus.classList.toggle("text-amber-300", !verified);
    dot?.classList.toggle("hidden", verified);
    check?.classList.toggle("hidden", !verified);
    check?.classList.toggle("flex", verified);
    if (whatsappRequestButton) {
      whatsappRequestButton.textContent = verified ? copy.verified : copy.verify;
      whatsappRequestButton.disabled = verified || whatsappRequestButton.dataset.busy === "true";
    }
  };

  const checkWhatsappVerification = async (phone = getFullPhone("primaryPhone")): Promise<boolean> => {
    const requestedPhone = normalizePhone(phone);
    if (requestedPhone.length < 5) return false;
    try {
      const response = await fetch("/api/verification-status.php", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, context: "checkout" })
      });
      const data = await readVerificationPayload(response);
      const verified = response.ok && data.verified === true
        && normalizePhone(getFullPhone("primaryPhone")) === requestedPhone;
      setWhatsappVerification(verified, verified ? copy.verified : "", requestedPhone);
      return verified;
    } catch {
      setWhatsappVerification(false, copy.unableToConfirm);
      return false;
    }
  };

  const validateField = (field: HTMLInputElement | HTMLTextAreaElement): boolean => {
    const value = field.value.trim();
    let valid = true;
    let message = copy.required;

    if (field.required && !value) {
      valid = false;
    } else if (field.type === "email" && value && !emailRegex.test(value)) {
      valid = false;
      message = copy.invalidEmail;
    } else if (field.dataset.phoneInput === "primary") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 7) {
        valid = false;
        message = copy.invalidPhone;
      }
    } else if (field.dataset.phoneInput === "secondary" && value) {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 7) {
        valid = false;
        message = copy.invalidPhone;
      }
    }

    if (field.dataset.touched === "true") {
      setFieldState(field, valid, message);
    }

    return valid;
  };

  const validateForm = (): boolean => {
    const requiredFields = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]")
    );
    const valid = requiredFields.every(validateField);
    const whatsappVerified = isEnterpriseFlow || isWhatsappVerified();

    if (whatsappRequestButton && !isEnterpriseFlow) {
      const phoneReady = normalizePhone(getFullPhone("primaryPhone")).length >= 5;
      whatsappVerificationControls?.classList.toggle("hidden", !phoneReady);
      whatsappVerificationControls?.classList.toggle("flex", phoneReady);
      whatsappRequestButton.disabled = whatsappRequestButton.dataset.busy === "true" || !phoneReady || whatsappVerified;
    }

    if (continueButton && !isEnterpriseFlow) {
      continueButton.disabled = !valid || !whatsappVerified;
      continueButton.classList.toggle("opacity-50", continueButton.disabled);
      continueButton.classList.toggle("cursor-not-allowed", continueButton.disabled);
    }

    return valid;
  };

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (checkoutError) checkoutError.classList.add("hidden");
      if (field === primaryPhoneInput) setWhatsappVerification(false);
      validateForm();
    });

    field.addEventListener("blur", () => {
      field.dataset.touched = "true";
      validateField(field);
      validateForm();
    });
  });

  let otpRequestedPhone = "";
  let resendTimer: number | undefined;

  const setOtpMessage = (message: string, error = false): void => {
    if (!otpMessage) return;
    otpMessage.textContent = message;
    otpMessage.classList.toggle("text-red-300", error);
    otpMessage.classList.toggle("text-slate-400", !error);
  };
  const closeOtpModal = (): void => {
    otpModal?.classList.add("hidden");
    otpModal?.classList.remove("flex");
  };
  const openOtpModal = (phone: string): void => {
    otpRequestedPhone = normalizePhone(phone);
    if (otpPhone) otpPhone.textContent = phone;
    if (otpCodeInput) otpCodeInput.value = "";
    otpModal?.classList.remove("hidden");
    otpModal?.classList.add("flex");
    setOtpMessage(copy.codeReceived);
    otpCodeInput?.focus();
  };
  const startResendCooldown = (seconds = 30): void => {
    if (!otpResendButton) return;
    if (resendTimer !== undefined) window.clearInterval(resendTimer);
    let remaining = Math.max(0, Math.ceil(seconds));
    otpResendButton.disabled = remaining > 0;
    otpResendButton.textContent = remaining > 0 ? `${copy.resendIn} ${remaining} s` : copy.resendCode;
    if (remaining <= 0) return;
    resendTimer = window.setInterval(() => {
      remaining -= 1;
      otpResendButton.textContent = remaining > 0 ? `${copy.resendIn} ${remaining} s` : copy.resendCode;
      if (remaining <= 0) {
        window.clearInterval(resendTimer);
        resendTimer = undefined;
        otpResendButton.disabled = false;
      }
    }, 1000);
  };
  const requestWhatsappCode = async (resend = false): Promise<void> => {
    const phone = getFullPhone("primaryPhone");
    if (!primaryPhoneInput || normalizePhone(phone).length < 5) return;
    if (whatsappRequestButton) {
      whatsappRequestButton.dataset.busy = "true";
      whatsappRequestButton.disabled = true;
      whatsappRequestButton.textContent = copy.sendingCode;
    }
    try {
      if (!resend && await checkWhatsappVerification(phone)) {
        validateForm();
        return;
      }

      const response = await fetch("/api/request-code.php", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, context: "checkout", resend })
      });
      const data = await readVerificationPayload(response);
      if (response.status === 429) {
        startResendCooldown(data.retry_after ?? 30);
        throw new Error(data.message || copy.waitBeforeRequest);
      }
      if (!response.ok || data.success !== true) throw new Error(data.message || copy.unableToSend);
      openOtpModal(phone);
      startResendCooldown(data.resend_after ?? 30);
    } catch (error) {
      setWhatsappVerification(false, error instanceof Error ? error.message : copy.unableToSend);
    } finally {
      if (whatsappRequestButton) whatsappRequestButton.dataset.busy = "false";
      validateForm();
    }
  };
  const verifyWhatsappCode = async (): Promise<void> => {
    const phone = getFullPhone("primaryPhone");
    const code = otpCodeInput?.value.replace(/\D/g, "") ?? "";
    if (normalizePhone(phone) !== otpRequestedPhone) {
      setOtpMessage(copy.phoneChanged, true);
      return;
    }
    if (code.length !== 6) {
      setOtpMessage(copy.enterCode, true);
      return;
    }
    if (otpVerifyButton) otpVerifyButton.disabled = true;
    try {
      const response = await fetch("/api/verify-code.php", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code, context: "checkout" })
      });
      const data = await readVerificationPayload(response);
      if (!response.ok || data.verified !== true) {
        const remaining = Number.isInteger(data.attempts_remaining)
          ? ` ${copy.attemptsLeft}: ${data.attempts_remaining}.`
          : "";

        setOtpMessage(`${data.message || copy.unableToValidate}${remaining}`, true);
        return;
      }

      if (!(await checkWhatsappVerification(phone))) throw new Error(copy.unableToConfirmSession);
      closeOtpModal();
      validateForm();
    } catch (error) {
      setOtpMessage(error instanceof Error ? error.message : copy.unableToValidate, true);
    } finally {
      if (otpVerifyButton) otpVerifyButton.disabled = false;
    }
  };

  whatsappRequestButton?.addEventListener("click", () => void requestWhatsappCode(false));
  otpVerifyButton?.addEventListener("click", () => void verifyWhatsappCode());
  otpResendButton?.addEventListener("click", () => void requestWhatsappCode(true));
  otpCloseButtons.forEach((button) => button.addEventListener("click", closeOtpModal));
  otpCodeInput?.addEventListener("input", () => {
    otpCodeInput.value = otpCodeInput.value.replace(/\D/g, "").slice(0, 6);
  });

  const buildPayload = () => {
    const formData = new FormData(form);

    return {
      businessName: escapeHtml(formData.get("businessName")),
      businessEmail: escapeHtml(formData.get("businessEmail")),
      businessId: escapeHtml(formData.get("businessId")),
      businessAddress: escapeHtml(formData.get("businessAddress")),
      fullName: escapeHtml(formData.get("fullName")),
      contactEmail: escapeHtml(formData.get("contactEmail")),
      primaryPhone: escapeHtml(getFullPhone("primaryPhone")),
      secondaryPhone: escapeHtml(getFullPhone("secondaryPhone") || "No proporcionado"),
      planDescription: escapeHtml(activePlanDescription),
      planPrice: escapeHtml(activePriceLabel),
      periodLabel: escapeHtml(getPeriodLabel(activePeriod)),
      dateSent: new Date().toLocaleString("es-CR")
    };
  };

  const sendLeadEmails = async (): Promise<void> => {
    const data = buildPayload();

    await Promise.allSettled([
      postToApi(mailApi, {
        business_name: `[Checkout Taller Alpha] ${data.businessName}`,
        email_subject: `Intento de compra - ${data.businessName}`,
        html_template: `
          <html lang="es">
            <body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6;">
              <h2 style="color:#2563eb;">Nuevo intento de compra en Taller Alpha</h2>
              <p>Un negocio completo el formulario de checkout y avanzo al paso de pago.</p>
              <hr>
              <p><strong>Plan:</strong> ${data.planDescription}</p>
              <p><strong>Monto:</strong> ${data.planPrice}</p>
              <p><strong>Negocio:</strong> ${data.businessName}</p>
              <p><strong>Correo empresarial:</strong> ${data.businessEmail}</p>
              <p><strong>Identificacion:</strong> ${data.businessId}</p>
              <p><strong>Direccion:</strong> ${data.businessAddress}</p>
              <p><strong>Contacto:</strong> ${data.fullName}</p>
              <p><strong>Correo:</strong> ${data.contactEmail}</p>
              <p><strong>WhatsApp:</strong> ${getWhatsappLinkHtml(data.primaryPhone)}</p>
              <p><strong>Telefono adicional:</strong> ${data.secondaryPhone === "No proporcionado" ? data.secondaryPhone : getWhatsappLinkHtml(data.secondaryPhone)}</p>
              <p style="font-size:12px;color:#6b7280;">Enviado el ${data.dateSent}</p>
            </body>
          </html>
        `
      }),
      postToApi(genericMailApi, {
        name: data.fullName,
        email: data.contactEmail,
        phone: data.primaryPhone,
        subject: "Informacion para comenzar con Taller Alpha",
        html_template: `
          <!DOCTYPE html>
          <html lang="es">
            <body style="margin:0;padding:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;background-color:#f8f9fa;color:#333;">
              <div style="width:100%;padding:40px 0;">
                <div style="max-width:600px;margin:0 auto;background-color:#ffffff;padding:40px;border-radius:6px;box-shadow:0 4px 10px rgba(0,0,0,0.05);border:1px solid #eaeaea;">
                  <div style="text-align:center;margin-bottom:30px;">
                    <h2 style="color:#111;margin:0;font-size:26px;font-weight:700;">Taller Alpha</h2>
                    <p style="color:#007AFF;margin:8px 0 0 0;font-size:16px;">Estas a un paso de comenzar</p>
                  </div>

                  <hr style="border:0;border-top:1px solid #f0f0f0;margin:25px 0;">

                  <p style="font-size:16px;line-height:1.6;color:#444;">Hola <strong>${data.fullName}</strong>,</p>
                  <p style="font-size:16px;line-height:1.6;color:#444;">
                    Hemos registrado tus datos para continuar con <strong>${data.planDescription}</strong> por un valor de <strong>${data.planPrice}</strong>.
                  </p>
                  <p style="font-size:16px;line-height:1.6;color:#444;">
                    Mientras completas el pago, puedes ver nuestros videos de ayuda para conocer mejor el software de taller mecanico, recepcion, ordenes, inventario y reportes.
                  </p>

                  <div style="text-align:left;margin:35px 0 20px 0;">
                    <a href="https://youtube.com/playlist?list=PLRWZ0MKyqGrfxIxt7mQSwg9XbjKEDns14&si=-ognADLC6Ak6GcMy" target="_blank" style="text-decoration:none;display:inline-block;">
                      <img src="https://talleralpha.com/Agendar-Capacitacion-TA.webp" alt="Videos de Taller Alpha" style="width:100%;max-width:500px;display:block;border-radius:8px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
                    </a>
                  </div>

                  <div style="background-color:#fbfbfb;padding:25px;border-radius:8px;border:1px solid #f0f0f0;">
                    <h3 style="margin-top:0;color:#333;font-size:18px;text-align:left;font-weight:600;">Quieres una demostracion en vivo?</h3>
                    <p style="font-size:15px;line-height:1.6;text-align:left;color:#666;margin-bottom:20px;">
                      Si tienes dudas o quieres ver Taller Alpha en accion antes de comprar, puedes agendar una capacitacion gratuita con nuestro equipo.
                    </p>

                    <div style="text-align:left;margin-bottom:25px;">
                      <a href="https://wa.me/50664387319?text=Hola,%20estoy%20interesado%20en%20Taller%20Alpha%20y%20quisiera%20agendar%20una%20demo" target="_blank" style="text-decoration:none;display:inline-block;">
                        <img src="https://talleralpha.com/AgendarCapa-TA.webp" alt="Agendar capacitacion Taller Alpha" style="width:100%;max-width:500px;display:block;border-radius:8px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
                      </a>
                    </div>

                    <table width="100%" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="left" style="padding-bottom:10px;">
                          <span style="font-size:14px;color:#666;">Tambien disponible en:</span>
                        </td>
                      </tr>
                      <tr>
                        <td align="left">
                          <a href="https://scheduler.zoom.us/design-soft-s-a" target="_blank" style="text-decoration:none;color:#333;font-weight:600;display:flex;align-items:center;">
                            <span style="color:#2D8CFF;font-size:20px;margin-right:10px;">&bull;</span> Agendar reunion en Zoom
                          </a>
                        </td>
                      </tr>
                    </table>
                  </div>

                  <div style="text-align:center;font-size:13px;color:#888;margin-top:40px;border-top:1px solid #f0f0f0;padding-top:20px;">
                    <p style="margin:0 0 5px 0;">Taller Alpha &copy; Todos los derechos reservados.</p>
                    <p style="margin:0;">
                      <a href="mailto:info@designsoftcr.com" target="_blank" style="color:#007AFF;text-decoration:none;">info@designsoftcr.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </body>
          </html>
        `
      })
    ]);
  };

  const sendSuccessEmails = async (subscriptionId: string): Promise<void> => {
    const data = buildPayload();
    const generatedToken =
      (await generatePresaleToken({
        fullName: data.fullName,
        planPrice: data.planPrice,
        planDescription: data.planDescription,
        periodLabel: data.periodLabel
      })) || "Pendiente";

    await Promise.allSettled([
      postToApi(mailApi, {
        business_name: `[Pago Taller Alpha] ${data.businessName}`,
        contact_email: data.contactEmail,
        email_subject: `Pago completado - ${data.businessName}`,
        html_template: `
          <html lang="es">
            <body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6;">
              <h2 style="color:#16a34a;">Pago completado en Taller Alpha</h2>
              <p><strong>Plan:</strong> ${data.planDescription}</p>
              <p><strong>Monto:</strong> ${data.planPrice}</p>
              <p><strong>Suscripcion PayPal:</strong> ${escapeHtml(subscriptionId)}</p>
              <p><strong>Token generado:</strong> <span style="background-color:#eee;padding:2px 6px;font-weight:bold;border-radius:4px;">${escapeHtml(generatedToken)}</span></p>
              <p><strong>Negocio:</strong> ${data.businessName}</p>
              <p><strong>Contacto:</strong> ${data.fullName}</p>
              <p><strong>Correo:</strong> ${data.contactEmail}</p>
              <p><strong>WhatsApp:</strong> ${getWhatsappLinkHtml(data.primaryPhone)}</p>
            </body>
          </html>
        `
      }),
      postToApi(genericMailApi, {
        name: data.fullName,
        email: data.contactEmail,
        phone: data.primaryPhone,
        subject: "Recibo de su Orden - Taller Alpha",
        html_template: `
          <!DOCTYPE html>
          <html>
            <body style="margin:0; padding:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; background-color:#f4f4f5; color:#333;">
              <div style="width:100%; padding:40px 0;">
                <div style="max-width:600px; margin:0 auto; background-color:#ffffff; padding:40px; border-radius:4px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
                  <div style="text-align:center; margin-bottom:30px;">
                    <h2 style="color:#111; margin:0; font-size:24px;">Taller Alpha</h2>
                    <p style="color:#666; margin:5px 0 0 0;">Recibo de su Orden</p>
                  </div>

                  <hr style="border:0; border-top:1px solid #eaeaea; margin:20px 0;">

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">Hola <strong>${data.fullName}</strong>,</p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">
                    Hemos recibido correctamente tu pago. Gracias por confiar en <strong>Taller Alpha</strong>.
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">
                    Est&aacute;s a un paso de tener tu cuenta lista para trabajar con un sistema que te ayuda a mantener el control total de tu taller.
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                    Utiliza el siguiente <strong>Token de Activaci&oacute;n</strong> para registrar tu licencia:
                  </p>

                  <div style="background-color:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:25px; text-align:center; margin-bottom:30px;">
                    <span style="display:block; font-size:12px; color:#6b7280; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; font-weight:600;">Token de Licencia</span>
                    <span style="display:block; font-size:24px; color:#111827; font-weight:700; letter-spacing:2px; font-family:monospace;">${escapeHtml(generatedToken)}</span>
                  </div>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                    El siguiente paso es completar el registro de tu licencia ingresando en el siguiente enlace:
                  </p>
                  <p style="font-size:16px; line-height:1.6; margin-bottom:30px;">
                    <a href="${registerUrl}" target="_blank" style="color:#007AFF; font-weight:bold; text-decoration:none; font-size:18px;">
                      Registrar mi Licencia &raquo;
                    </a>
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                    <strong>Para agendar tu capacitaci&oacute;n, elige la opci&oacute;n que prefieras:</strong>
                  </p>

                  <ul style="font-size:16px; line-height:1.6; margin-bottom:30px; padding-left:20px; color:#444;">
                    <li style="margin-bottom:10px;">
                      Cont&aacute;ctanos al WhatsApp: <a href="https://wa.me/50664387319?text=Hola,%20acabo%20de%20realizar%20el%20pago%20de%20mi%20licencia%20de%20Taller%20Alpha%20y%20deseo%20agendar%20la%20capacitacion" target="_blank" style="color:#007AFF; text-decoration:none; font-weight:600;">+506 6438 7319</a>
                    </li>
                    <li>
                      O agenda directamente en este enlace:<br>
                      <a href="https://scheduler.zoom.us/design-soft-s-a" target="_blank" style="color:#007AFF; font-weight:600; text-decoration:underline;">
                        https://scheduler.zoom.us/design-soft-s-a
                      </a>
                    </li>
                  </ul>

                  <div style="margin-bottom:30px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                      <thead>
                        <tr>
                          <th align="left" style="border-bottom:2px solid #eee; padding-bottom:10px; color:#111;">Producto</th>
                          <th align="right" style="border-bottom:2px solid #eee; padding-bottom:10px; color:#111;">Monto</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style="padding:15px 0; border-bottom:1px solid #eee; color:#333;">
                            <strong style="font-size:15px;">${data.planDescription}</strong><br>
                            <span style="font-size:13px; color:#777;">ID Suscripci&oacute;n: ${escapeHtml(subscriptionId)}</span>
                          </td>
                          <td align="right" style="padding:15px 0; border-bottom:1px solid #eee; font-size:15px; color:#333;">
                            ${data.planPrice}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:15px 0; font-weight:bold; color:#111; font-size:16px;">
                            Total pagado
                          </td>
                          <td align="right" style="padding:15px 0; font-weight:bold; color:#111; font-size:16px;">
                            ${data.planPrice}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div style="text-align:center; margin:30px 0;">
                    <a href="https://scheduler.zoom.us/design-soft-s-a" target="_blank">
                      <img src="https://talleralpha.com/CORREOPOST-COMPRA-TA.jpg" alt="Agendar Capacitaci&oacute;n" style="width:100%; max-width:600px; height:auto; display:block; margin:0 auto; border-radius:4px; border:0;">
                    </a>
                  </div>

                  <hr style="border:0; border-top:1px solid #eaeaea; margin:30px 0;">

                  <div style="text-align:center; font-size:14px; color:#666; line-height:1.8;">
                    <p style="margin:0;">
                      &iquest;Preguntas? Env&iacute;enos un mensaje por
                      <a href="https://wa.me/50664387319" target="_blank" style="color:#007AFF; text-decoration:none;">+506 6438 7319</a> |
                      <a href="https://wa.me/50663376336" target="_blank" style="color:#007AFF; text-decoration:none;">+506 6337 6336</a>
                    </p>
                    <p style="margin:5px 0 0 0;">
                      Env&iacute;enos un email a <a href="mailto:info@designsoftcr.com" target="_blank" style="color:#007AFF; text-decoration:none;">info@designsoftcr.com</a>
                    </p>
                  </div>
                </div>

                <div style="text-align:center; padding-top:20px; font-size:12px; color:#999;">
                  &copy; Taller Alpha
                </div>
              </div>
            </body>
          </html>
        `
      })
    ]);
  };

  let isSubmitting = false;

  const resetButtonState = () => {
    isSubmitting = false;
    if (!continueButton) return;
    continueButton.disabled = isEnterpriseFlow ? false : !validateForm();
    continueButtonText?.classList.remove("hidden");
    continueButtonLoader?.classList.add("hidden");
    if (paypalSection?.classList.contains("hidden")) {
      setPrimaryButtonMode(isEnterpriseFlow ? "enterprise" : "continue");
    }
  };

  continueButton?.addEventListener("click", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (paypalSection && !paypalSection.classList.contains("hidden")) {
      isSubmitting = false;
      setFormDisabled(form, false);
      formCard?.classList.remove("checkout-form-disabled");
      paypalSection.classList.add("hidden");
      editButton?.classList.add("hidden");
      if (continueButton) {
        continueButton.classList.remove("hidden");
      }
      resetButtonState();
      return;
    }

    if (isEnterpriseFlow) {
      window.open(activePlan.whatsappUrl ?? purchaseWhatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const honeyInput = form.querySelector<HTMLInputElement>('input[name="_honey"]');
    if (honeyInput?.value) return;

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]").forEach((field) => {
      field.dataset.touched = "true";
      validateField(field);
    });

    if (!validateForm() || !activePayPalPlanId || !paypalContainer) return;

    const whatsappVerified = await checkWhatsappVerification(getFullPhone("primaryPhone"));
    if (!whatsappVerified) {
      setWhatsappVerification(false, copy.verifyBeforePayment);
      validateForm();
      return;
    }

    isSubmitting = true;
    continueButton.disabled = true;
    continueButtonText?.classList.add("hidden");
    continueButtonLoader?.classList.remove("hidden");
    checkoutError?.classList.add("hidden");

    trackEvent("click_checkout_continue", {
      currency: "USD",
      value: activePrice,
      plan_id: activePlan.id,
      plan_name: activePlan.name,
      billing_period: activePeriod
    });

    trackEvent("add_payment_info", {
      currency: "USD",
      value: activePrice,
      plan_id: activePlan.id,
      plan_name: activePlan.name,
      billing_period: activePeriod,
      payment_type: "paypal_subscription",
      items: [
        {
          item_id: activePlan.id,
          item_name: activePlan.name,
          item_category: "subscription",
          price: activePrice,
          quantity: 1
        }
      ]
    });

    await sendLeadEmails();
    setFormDisabled(form, true);
    formCard?.classList.add("checkout-form-disabled");
    paypalSection?.classList.remove("hidden");
    editButton?.classList.remove("hidden");
    setPrimaryButtonMode("back");

    const paypalAlreadyRendered = paypalContainer.dataset.paypalRendered === "true"
      && paypalContainer.childElementCount > 0;

    if (paypalContainer.dataset.paypalRendered === "true" && !paypalAlreadyRendered) {
      delete paypalContainer.dataset.paypalRendered;
    }

    if (paypalAlreadyRendered) {
      resetButtonState();
      return;
    }

    paypalContainer.innerHTML =
      `<div class="flex items-center justify-center py-6 text-sm font-bold text-blue-200"><span class="mr-3 h-6 w-6 animate-spin rounded-full border-4 border-blue-300 border-t-transparent"></span>${copy.loadingPayment}</div>`;

    try {
      await withTimeout(loadPayPal());

      if (!window.paypal) {
        throw new Error(copy.paymentUnavailable);
      }

      paypalContainer.innerHTML = "";
      paypalContainer.dataset.paypalRendered = "true";

      await withTimeout(
        window.paypal
          .Buttons({
          style: { shape: "pill", color: "blue", layout: "vertical", label: "paypal" },
          createSubscription: async (_data, actions) => {
            const verified = await checkWhatsappVerification(getFullPhone("primaryPhone"));
            if (!verified) {
              setWhatsappVerification(false, copy.verificationExpired);
              throw new Error("WhatsApp no verificado");
            }
            return actions.subscription.create({ plan_id: activePayPalPlanId });
          },
          onApprove: async (data) => {
            const subscriptionId = data.subscriptionID;

            if (!subscriptionId) {
              if (checkoutError) {
                checkoutError.textContent = copy.subscriptionIdMissing;
                checkoutError.classList.remove("hidden");
              }
              return;
            }

            if (successMessage) successMessage.classList.remove("hidden");
            paypalContainer.innerHTML =
              `<div class="flex items-center justify-center py-6 text-sm font-bold text-emerald-200"><span class="mr-3 h-6 w-6 animate-spin rounded-full border-4 border-emerald-300 border-t-transparent"></span>${copy.confirmingPayment}</div>`;

            trackEvent("purchase", {
              transaction_id: subscriptionId,
              currency: "USD",
              value: activePrice,
              plan_id: activePlan.id,
              plan_name: activePlan.name,
              billing_period: activePeriod,
              payment_type: "paypal_subscription",
              items: [
                {
                  item_id: activePlan.id,
                  item_name: activePlan.name,
                  item_category: "subscription",
                  price: activePrice,
                  quantity: 1
                }
              ]
            });

            trackGoogleAdsPurchaseConversion({
              value: activePrice,
              currency: "USD",
              transactionId: subscriptionId
            });

            await sendSuccessEmails(subscriptionId);
            window.location.href = registerUrl;
          },
          onError: () => {
            delete paypalContainer.dataset.paypalRendered;
            paypalContainer.innerHTML =
              `<p class="rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">${copy.paypalError}</p>`;
            if (checkoutError) {
              checkoutError.textContent = copy.paypalLoadError;
              checkoutError.classList.remove("hidden");
            }
            setFormDisabled(form, false);
            formCard?.classList.remove("checkout-form-disabled");
            resetButtonState();
          }
          })
          .render("[data-paypal-container]")
      );

      resetButtonState();
      setPrimaryButtonMode("back");
    } catch {
      delete paypalContainer.dataset.paypalRendered;
      paypalContainer.innerHTML =
        `<p class="rounded-2xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">${copy.paymentAlternative}</p>`;
      if (checkoutError) {
        checkoutError.textContent = copy.paymentLoadError;
        checkoutError.classList.remove("hidden");
      }
      setFormDisabled(form, false);
      formCard?.classList.remove("checkout-form-disabled");
      resetButtonState();
    }
  });

  editButton?.addEventListener("click", () => {
    isSubmitting = false;
    setFormDisabled(form, false);
    formCard?.classList.remove("checkout-form-disabled");
    paypalSection?.classList.add("hidden");
    editButton.classList.add("hidden");
    if (continueButton) {
      continueButton.classList.remove("hidden");
      resetButtonState();
    }
  });

  validateForm();

  if (isEnterpriseFlow && continueButton) {
    setPrimaryButtonMode("enterprise");
  }
};
