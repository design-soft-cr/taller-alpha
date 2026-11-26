type AnalyticsValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | AnalyticsValue[]
  | { [key: string]: AnalyticsValue };

type AnalyticsParams = Record<string, AnalyticsValue>;

const googleAdsId = import.meta.env.PUBLIC_GOOGLE_ADS_ID || "";
const googleAdsPurchaseConversionLabel = import.meta.env.PUBLIC_GOOGLE_ADS_PURCHASE_CONVERSION_LABEL || "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: "event", eventName: string, params?: AnalyticsParams) => void;
    __taLoadGtag?: () => void;
    taTrackEvent?: (eventName: string, params?: AnalyticsParams) => void;
    __taAnalyticsClickTrackingReady?: boolean;
  }
}

const cleanParams = (params: AnalyticsParams): AnalyticsParams =>
  Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== null));

export const trackEvent = (eventName: string, params: AnalyticsParams = {}): void => {
  if (typeof window === "undefined" || !eventName) return;

  const eventParams = cleanParams({
    ...params,
    transport_type: "beacon"
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParams);
    return;
  }

  window.dataLayer?.push({
    event: eventName,
    ...eventParams
  });
};

export const trackGoogleAdsPurchaseConversion = ({
  value,
  currency = "USD",
  transactionId
}: {
  value?: number;
  currency?: string;
  transactionId?: string;
} = {}): void => {
  if (typeof window === "undefined" || !googleAdsId || !googleAdsPurchaseConversionLabel) return;

  window.__taLoadGtag?.();

  const conversionParams = cleanParams({
    send_to: `${googleAdsId}/${googleAdsPurchaseConversionLabel}`,
    value,
    currency,
    transaction_id: transactionId,
    transport_type: "beacon"
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", conversionParams);
    return;
  }

  window.dataLayer?.push({
    event: "conversion",
    ...conversionParams
  });
};

const parseAnalyticsParams = (value?: string): AnalyticsParams => {
  if (!value) return {};

  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const getLinkPath = (href: string): string => {
  try {
    return new URL(href, window.location.origin).pathname.replace(/\/+$/, "") || "/";
  } catch {
    return "";
  }
};

const getAutomaticEventName = (anchor: HTMLAnchorElement | null): string => {
  if (!anchor) return "";

  const href = anchor.href;
  const path = getLinkPath(href);

  if (/\/\/wa\.me\//i.test(href)) return "click_whatsapp";
  if (/\/\/demo\.talleralpha\.com/i.test(href)) return "click_demo";
  if (/\/\/apps\.apple\.com|\/\/play\.google\.com\/store\/apps/i.test(href)) return "click_app_download";
  if (path === "/precios") return "click_pricing";
  if (path === "/checkout") return "click_checkout_link";

  return "";
};

const getElementParams = (element: HTMLElement, anchor: HTMLAnchorElement | null): AnalyticsParams => {
  const params: AnalyticsParams = parseAnalyticsParams(element.dataset.analyticsParams);
  const pricingRoot = element.closest<HTMLElement>("[data-pricing-plans]");

  if (element.dataset.analyticsLabel) params.label = element.dataset.analyticsLabel;
  if (element.dataset.analyticsLocation) params.location = element.dataset.analyticsLocation;
  if (element.dataset.analyticsPlan) params.plan_id = element.dataset.analyticsPlan;
  if (element.dataset.analyticsPlatform) params.platform = element.dataset.analyticsPlatform;
  if (pricingRoot?.dataset.billingPeriod) params.billing_period = pricingRoot.dataset.billingPeriod;

  if (anchor) {
    params.link_url = anchor.href;
    params.link_text = anchor.textContent?.replace(/\s+/g, " ").trim().slice(0, 120) || anchor.ariaLabel || "";
  }

  return params;
};

export const initAnalyticsClickTracking = (): void => {
  if (typeof document === "undefined" || window.__taAnalyticsClickTrackingReady) return;

  window.__taAnalyticsClickTrackingReady = true;
  window.taTrackEvent = trackEvent;

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const element = target?.closest<HTMLElement>("[data-analytics-event], a");
      if (!element) return;

      const anchor =
        element instanceof HTMLAnchorElement ? element : element.closest<HTMLAnchorElement>("a");
      const eventName = element.dataset.analyticsEvent || getAutomaticEventName(anchor);

      if (!eventName) return;

      trackEvent(eventName, getElementParams(element, anchor));
    },
    { capture: true }
  );
};
