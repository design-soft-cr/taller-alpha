import type { ImageMetadata } from "astro";
import { translatePath, type Locale } from "./index";
import { getCommonCopy } from "./common";
import { getTalleresMotoCopy } from "./talleresMoto";
import { getCamionesCopy } from "./camiones";
import { getConcesionariosCopy } from "./concesionarios";
import { getMecanicosCopy } from "./mecanicos";
import { getReparacionesCopy } from "./reparaciones";
import { getLlantasCopy } from "./llantas";
import { getLubricentrosCopy } from "./lubricentros";
import { getAutolavadoCopy } from "./autolavado";
import { getTiendaLineaCopy } from "./tiendaLinea";
import { getRepuestosCopy } from "./repuestos";
import { getFranquiciasCopy } from "./franquicias";

export interface SolutionSlide {
  badge: string;
  eyebrow: string;
  titleHtml: string;
  text: string;
  href?: string;
  textHtml?: string;
  buttonLabel?: string;
  ctaLabel?: string;
}

export interface ImageSolutionSlide extends SolutionSlide {
  image: ImageMetadata;
  alt: string;
  position?: string;
  badgeVariant?: string;
}

export type MediaSolutionSlide =
  | (ImageSolutionSlide & { type: "image" })
  | (SolutionSlide & { type: "video"; desktopVideo: string; mobileVideo: string; alt?: string });

type LocalizableSlide = Omit<SolutionSlide, "eyebrow" | "text"> & {
  alt?: string;
  eyebrow?: string;
  text?: string;
};

// Only translated fields widen to string. Media types and layout fields keep their original types.
type LocalizedSlide<Slide extends LocalizableSlide> = LocalizableSlide & {
  [Key in keyof Slide]: Key extends keyof LocalizableSlide ? Slide[Key] | string : Slide[Key];
};

export interface SolutionProps<Slide extends LocalizableSlide> {
  titlePrefix?: string;
  titleAccent?: string;
  description?: string;
  sliderAriaLabel?: string;
  dotsAriaLabel?: string;
  slides?: readonly Slide[];
}

type SolutionPropsWithSlides<Slide extends LocalizableSlide> = SolutionProps<Slide> & { slides: readonly Slide[] };

export type SolutionSection =
  | "flow"
  | "customize"
  | "reception"
  | "pos"
  | "inventory"
  | "reports"
  | "dashboard"
  | "download"
  | "accounting"
  | "crm"
  | "attendance"
  | "body"
  | "billing"
  | "store"
  | "hr";

const profiles = {
  "/en/motorcycle-shop-software/": getTalleresMotoCopy("en").profile,
  "/en/truck-repair-shop-software/": getCamionesCopy("en").profile,
  "/en/dealership-management-software/": getConcesionariosCopy("en").profile,
  "/en/auto-repair-shop-software/": getMecanicosCopy("en").profile,
  "/en/automotive-repair-management-software/": getReparacionesCopy("en").profile,
  "/en/tire-shop-software/": getLlantasCopy("en").profile,
  "/en/oil-change-shop-software/": getLubricentrosCopy("en").profile,
  "/en/car-wash-management-software/": getAutolavadoCopy("en").profile,
  "/en/online-auto-parts-store/": getTiendaLineaCopy("en").profile,
  "/en/auto-parts-store-software/": getRepuestosCopy("en").profile,
  "/en/auto-parts-franchise-software/": getFranquiciasCopy("en").profile
} as const;

type Profile = (typeof profiles)[keyof typeof profiles];

const normalizePath = (pathname: string): string =>
  pathname === "/" ? pathname : `${pathname.replace(/\/+$/, "")}/`;

export const getSolutionProfile = (pathname: string): Profile | null =>
  profiles[normalizePath(pathname) as keyof typeof profiles] ?? null;

export const getSolutionExtras = (locale: Locale) => ({
  mechanicExtras: getMecanicosCopy(locale).mechanicExtras,
  partsStoreExtras: getRepuestosCopy(locale).ui
});

export const localizeSolutionWhatsappUrl = (locale: Locale, url: string, kind: "sales" | "demo" = "sales") => {
  const message = kind === "demo" ? getCommonCopy(locale).actions.demoMessage : getCommonCopy(locale).actions.salesMessage;
  return `${url.split("?")[0]}?text=${encodeURIComponent(message)}`;
};

export const getSolutionSoftwareSchema = (pathname: string) => {
  const normalized = normalizePath(pathname);
  const profile = getSolutionProfile(normalized);
  if (!profile) return null;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${profile.business} Software by Taller Alpha`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: `${profile.business} Management Software`,
    operatingSystem: "Web, iOS, Android",
    url: `https://talleralpha.com${normalized}`,
    description: profile.description,
    featureList: profile.features,
    provider: { "@type": "Organization", name: "Taller Alpha", url: "https://talleralpha.com/" }
  };
};

export const getSolutionHeroCopy = (locale: Locale, pathname: string) => {
  if (locale !== "en") return null;
  const profile = getSolutionProfile(pathname);
  if (!profile) return null;

  return {
    alt: `${profile.business} software by Taller Alpha`,
    eyebrow: `${profile.business} software`,
    titlePrefix: "Run your business with",
    titleAccent: `${profile.business} Software`,
    mobileDescription: profile.description,
    desktopDescription: profile.description,
    demo: "Try Free Demo",
    sales: "Contact Sales",
    requestDemo: "Request a Demo",
    seeHow: "See How It Works",
    proofLabel: "Taller Alpha availability and customer reach",
    proof: ["More than 5,000 shops", "Across Latin America", "Web, iOS, and Android"],
    customerLink: "See businesses using Taller Alpha",
    features: profile.features
  };
};

const titleFor = (section: SolutionSection, profile: Profile) => {
  const business = profile.business;
  const subject = profile.subject;
  const titles: Record<SolutionSection, { titlePrefix: string; titleAccent: string; description?: string }> = {
    flow: { titlePrefix: "Automate Your", titleAccent: `${business} Workflow`, description: `Connect each step of your ${business.toLowerCase()} operation so work advances with clearer ownership and less manual follow-up.` },
    customize: { titlePrefix: "Customize Your", titleAccent: `${business} Operations`, description: `Configure stages, roles, permissions, and alerts around the way your ${business.toLowerCase()} actually works.` },
    reception: { titlePrefix: "Vehicle Check-In for", titleAccent: business, description: `Capture customer details, condition, photos, requested work, and approval in one organized check-in for every ${subject}.` },
    pos: { titlePrefix: "Point of Sale for", titleAccent: business, description: `Connect services, products, payments, and customer records in a faster sales workflow built for your ${business.toLowerCase()}.` },
    inventory: { titlePrefix: "Inventory Management for", titleAccent: business, description: `Track parts, products, supplies, purchases, usage, and stock levels with the context your ${business.toLowerCase()} needs.` },
    reports: { titlePrefix: "Business Reports for", titleAccent: business, description: `Track performance, sales, productivity, and operational results across your ${business.toLowerCase()}.` },
    dashboard: { titlePrefix: "One Dashboard for Your", titleAccent: business, description: `See the work, team, sales, and priorities that keep your ${business.toLowerCase()} moving.` },
    download: { titlePrefix: "Manage Your", titleAccent: `${business} from Any Device`, description: `Use Taller Alpha on iPhone, Android, or the web to stay connected to your ${business.toLowerCase()} wherever you work.` },
    accounting: { titlePrefix: "Accounting Software for", titleAccent: business, description: `Connect income, expenses, balances, and business performance to the daily activity of your ${business.toLowerCase()}.` },
    crm: { titlePrefix: "Customer Management for", titleAccent: business, description: `Organize opportunities, customer history, estimates, reminders, and follow-up to build stronger long-term relationships.` },
    attendance: { titlePrefix: "Time and Attendance for", titleAccent: business, description: `Record attendance, worked hours, overtime, and exceptions with dependable employee-level history.` },
    body: { titlePrefix: "Damage Estimating for", titleAccent: business, description: `Document damage, required work, specialists, materials, and repair progress inside the same operational record.` },
    billing: { titlePrefix: "Invoicing Software for", titleAccent: business, description: `Keep sales documents, supplier purchases, customer invoices, and transaction history organized and easy to retrieve.` },
    store: { titlePrefix: "Online Sales for", titleAccent: business, description: `Connect your digital catalog, availability, orders, and customer experience to the rest of the business.` },
    hr: { titlePrefix: "Human Resources for", titleAccent: business, description: `Keep employee information, responsibilities, payroll support, leave, and attendance connected in one place.` }
  };
  return titles[section];
};

type SlideTemplate = { badge: string; eyebrow: string; lead: string; accent: string; text: string };

const slideTemplates = (section: SolutionSection, profile: Profile) => {
  const { business, subject, plural } = profile;
  const templates: Record<SolutionSection, [SlideTemplate, ...SlideTemplate[]]> = {
    flow: [
      { badge: "Digital intake", eyebrow: "A clearer starting point", lead: `Document each ${subject}`, accent: "with complete context", text: `Capture the information your team needs before work begins and keep every ${subject} connected to one organized order.` },
      { badge: "Estimate", eyebrow: "Services and parts", lead: "Build estimates", accent: "with fewer manual steps", text: `Combine labor, services, and parts in a professional estimate that is easier for customers and teams to understand.` },
      { badge: "Assignment", eyebrow: "Team coordination", lead: "Assign every task", accent: "to the right technician", text: `Distribute work clearly, balance workloads, and make ownership visible throughout the operation.` },
      { badge: "Parts request", eyebrow: "Connected inventory", lead: "Request parts", accent: "without stopping the job", text: `Connect technicians and inventory so required items can move into the job with better traceability.` },
      { badge: "Quality control", eyebrow: "Before delivery", lead: "Verify completed work", accent: "with a documented check", text: `Review the final result, record observations, and close each job with stronger operational support.` },
      { badge: "Delivery and billing", eyebrow: "A complete history", lead: "Close every order", accent: "with less friction", text: `Move completed work into payment and preserve the service history for future visits and follow-up.` }
    ],
    customize: [
      { badge: "Configuration", eyebrow: "Your operation", lead: "Configure the platform", accent: `for your ${business.toLowerCase()}`, text: `Adapt Taller Alpha to the way your team, services, and daily operation already work.` },
      { badge: "Workflow", eyebrow: "Repeatable processes", lead: "Design a workflow", accent: "your team can follow", text: `Define clear stages so work advances consistently from the first request through completion.` },
      { badge: "Roles and permissions", eyebrow: "Controlled access", lead: "Give every role", accent: "the right visibility", text: `Protect sensitive information while each person gets the tools required for their responsibilities.` },
      { badge: "Notifications", eyebrow: "Real-time updates", lead: "Keep the team informed", accent: "without constant follow-up", text: `Use operational alerts to reduce delays and keep important activity visible.` },
      { badge: "Management", eyebrow: "Centralized control", lead: "Standardize daily work", accent: "across the business", text: `Keep processes, users, and operating rules aligned as the business grows.` },
      { badge: "Order alerts", eyebrow: "Immediate context", lead: "Receive updates", accent: "when work changes", text: `Stay aware of approvals, assignments, and status changes at the moment they happen.` }
    ],
    reception: [
      { badge: "Customer", eyebrow: "Fast intake", lead: "Find or create customers", accent: "in seconds", text: `Start every ${subject} record with reliable customer information and less repetitive entry.` },
      { badge: "Vehicle type", eyebrow: "Accurate identification", lead: `Classify each ${subject}`, accent: "with the right details", text: `Record the information required to identify the unit and prepare the correct service workflow.` },
      { badge: "Vehicle details", eyebrow: "Documented condition", lead: "Capture mileage and condition", accent: "at check-in", text: `Keep initial observations connected to the order for clearer communication and accountability.` },
      { badge: "Services", eyebrow: "A clear request", lead: "Add services and products", accent: "without duplicate work", text: `Build the requested work directly from the intake process and prepare a clearer estimate.` },
      { badge: "Special work", eyebrow: "Additional requirements", lead: "Document specialized work", accent: "from the start", text: `Include special services and observations before the order reaches the team.` },
      { badge: "Deposits", eyebrow: "Payment control", lead: "Record deposits", accent: "with full traceability", text: `Keep advance payments and balances connected to the correct customer and order.` },
      { badge: "Inspection", eyebrow: "Visual reference", lead: "Review every area", accent: "with a consistent checklist", text: `Use a structured inspection to reduce omissions and protect both the customer and the business.` },
      { badge: "Photos", eyebrow: "Visual evidence", lead: "Attach images", accent: "to the service history", text: `Preserve before-and-after evidence inside the same digital record.` },
      { badge: "Damage marking", eyebrow: "Clear condition report", lead: "Mark existing damage", accent: "before work begins", text: `Document visible details so the original condition remains easy to verify.` },
      { badge: "Approval", eyebrow: "Customer confirmation", lead: "Capture authorization", accent: "with a digital signature", text: `Keep approval linked to the scope of work and the original intake.` },
      { badge: "WhatsApp", eyebrow: "Immediate communication", lead: "Share the order", accent: "through WhatsApp", text: `Send useful service information without rebuilding the message outside the platform.` },
      { badge: "Online tracking", eyebrow: "Customer visibility", lead: "Let customers follow progress", accent: "from their phone", text: `Reduce interruptions while customers review the current status online.` }
    ],
    pos: [
      { badge: "Point of sale", eyebrow: "Faster checkout", lead: `Charge for ${plural}`, accent: "with better control", text: `Keep products, services, payments, and customer details together in one sales workflow.` },
      { badge: "Web and tablet", eyebrow: "Flexible service", lead: "Sell from the counter", accent: "or anywhere in the operation", text: `Use a computer or tablet without depending on one fixed checkout station.` },
      { badge: "Connected payment", eyebrow: "From order to sale", lead: "Turn completed work", accent: "into a ready-to-pay transaction", text: `Reduce duplicate entry by connecting the operational record with payment.` },
      { badge: "Fast checkout", eyebrow: "Fewer steps", lead: "Complete every sale", accent: "in less time", text: `Select the payment method, confirm the total, and close the transaction with a reliable record.` }
    ],
    inventory: [
      { badge: "Mobile inventory", eyebrow: "Real-time availability", lead: "Check stock", accent: "from anywhere", text: `Review parts, products, and supplies without leaving the customer or the job waiting.` },
      { badge: "Stock control", eyebrow: "Connected movements", lead: "Keep inventory", accent: "accurate and traceable", text: `Connect purchases, sales, usage, and adjustments to maintain more reliable quantities.` },
      { badge: "Alerts", eyebrow: "Replenishment", lead: "Spot shortages", accent: "before they stop the operation", text: `Identify critical stock and prepare replenishment with more time and better context.` },
      { badge: "Physical count", eyebrow: "Verification", lead: "Count and adjust stock", accent: "with fewer errors", text: `Compare physical quantities with the system and document every correction.` }
    ],
    reports: [
      { badge: "Performance", eyebrow: "Operational results", lead: "Measure the business", accent: "with useful context", text: `Review productivity, work volume, sales, and profitability to understand what is driving results.` },
      { badge: "Detailed analysis", eyebrow: "Better decisions", lead: "Analyze every result", accent: "in greater depth", text: `Move from totals into the details behind technicians, products, services, and transactions.` },
      { badge: "PDF reports", eyebrow: "Professional records", lead: "Share information", accent: "with more confidence", text: `Create clear reports for customers, managers, and business follow-up.` }
    ],
    dashboard: [
      { badge: "Overview", eyebrow: "One operating view", lead: "See the entire business", accent: "from one dashboard", text: `Bring the most important operational indicators together for faster daily decisions.` },
      { badge: "Workload", eyebrow: "Team visibility", lead: "Detect bottlenecks", accent: "before they become delays", text: `Compare assignments and workload to keep the team balanced.` },
      { badge: "Financial view", eyebrow: "Sales and collections", lead: "Understand revenue", accent: "with clearer context", text: `Follow sales, payments, and outstanding balances without rebuilding reports manually.` },
      { badge: "Scheduling", eyebrow: "Upcoming work", lead: "Organize appointments", accent: "without losing capacity", text: `Plan upcoming demand and prepare the team before customers arrive.` },
      { badge: "Management", eyebrow: "Connected decisions", lead: "Manage priorities", accent: "with real-time information", text: `Keep daily decisions connected to current operational data.` }
    ],
    download: [
      { badge: "App Store", eyebrow: "Work from iPhone", lead: `Manage your ${business.toLowerCase()}`, accent: "from iPhone and iPad", text: `Review customers, orders, inventory, sales, and reports from your Apple device.` },
      { badge: "Google Play", eyebrow: "Work from Android", lead: "Keep the operation moving", accent: "from Android", text: `Access the information your team needs without depending on one computer.` },
      { badge: "Web platform", eyebrow: "Browser access", lead: "Run the business", accent: "from the web", text: `Use Taller Alpha from a desktop, laptop, or tablet with your operation synchronized.` }
    ],
    accounting: [
      { badge: "Financial control", eyebrow: "Business health", lead: "Review income and expenses", accent: "with greater clarity", text: `Understand cash flow, receivables, and business performance from connected records.` },
      { badge: "Accounting balance", eyebrow: "Reliable closing", lead: "Verify balances", accent: "with better accounting control", text: `Review movements and maintain more dependable financial information.` }
    ],
    crm: [
      { badge: "Sales pipeline", eyebrow: "Customer follow-up", lead: "Convert more opportunities", accent: "with consistent follow-up", text: `Keep estimates, conversations, and next steps visible for the entire team.` },
      { badge: "Customer history", eyebrow: "Long-term relationships", lead: "Bring customers back", accent: "with service reminders", text: `Use customer and service history to create more relevant follow-up.` }
    ],
    attendance: [
      { badge: "Secure time clock", eyebrow: "Team attendance", lead: "Record attendance", accent: "with greater confidence", text: `Capture clock-ins and clock-outs with a reliable record connected to each employee.` },
      { badge: "Hours worked", eyebrow: "Payroll support", lead: "Review worked hours", accent: "with better organization", text: `Keep attendance, overtime, and exceptions ready for administrative review.` }
    ],
    body: [
      { badge: "Damage estimate", eyebrow: "Specialized service", lead: "Estimate visible damage", accent: "with more precision", text: `Document affected areas, labor, and materials inside the same service order.` },
      { badge: "Technician control", eyebrow: "Repair progress", lead: "Assign specialists", accent: "and track repair time", text: `Keep ownership and progress clear throughout specialized repair work.` }
    ],
    billing: [
      { badge: "Invoices", eyebrow: "Documented sales", lead: "Track every invoice", accent: "with full traceability", text: `Keep issued documents, statuses, and customer transactions organized.` },
      { badge: "Purchases", eyebrow: "Supplier documents", lead: "Record purchases and expenses", accent: "without losing visibility", text: `Connect supplier documents with costs and inventory activity.` },
      { badge: "Customer service", eyebrow: "Fast document access", lead: "Resend invoices", accent: "with less friction", text: `Find completed transactions and share the required document quickly.` },
      { badge: "Tax control", eyebrow: "Reliable closing", lead: "Support financial closing", accent: "with clearer records", text: `Reduce manual work and keep transaction information ready for review.` }
    ],
    store: [
      { badge: "Online catalog", eyebrow: "Sell beyond the counter", lead: "Publish products and services", accent: "for online customers", text: `Give customers a professional way to explore what the business offers.` },
      { badge: "Connected stock", eyebrow: "One inventory", lead: "Keep prices and availability", accent: "synchronized", text: `Reduce manual updates by connecting online activity with inventory.` },
      { badge: "Mobile shopping", eyebrow: "Easy ordering", lead: "Make ordering easier", accent: "from any phone", text: `Present products clearly for customers who prefer to buy from mobile.` },
      { badge: "Responsive store", eyebrow: "Professional experience", lead: "Show the catalog", accent: "on every screen", text: `Support customers and sales teams across desktop, tablet, and mobile.` }
    ],
    hr: [
      { badge: "Team dashboard", eyebrow: "Employee management", lead: "Organize your team", accent: "from one place", text: `Keep employee information, responsibilities, and administrative activity connected.` },
      { badge: "Payroll", eyebrow: "Administrative control", lead: "Prepare payroll", accent: "with reliable information", text: `Use connected employee and attendance data to reduce manual work.` },
      { badge: "Time off", eyebrow: "Employee history", lead: "Track absences and leave", accent: "with clear records", text: `Maintain useful history for better planning and employee support.` }
    ]
  };
  return templates[section];
};

export function localizeSolutionProps<Slide extends LocalizableSlide>(
  locale: Locale,
  pathname: string,
  section: SolutionSection,
  props: SolutionPropsWithSlides<Slide>
): SolutionPropsWithSlides<LocalizedSlide<Slide>>;
export function localizeSolutionProps<Slide extends LocalizableSlide>(
  locale: Locale,
  pathname: string,
  section: SolutionSection,
  props: SolutionProps<Slide>
): SolutionProps<LocalizedSlide<Slide>>;
export function localizeSolutionProps(
  locale: Locale,
  pathname: string,
  section: SolutionSection,
  props: SolutionProps<LocalizableSlide>
): SolutionProps<LocalizableSlide> {
  if (locale !== "en") return props;
  const profile = getSolutionProfile(pathname);
  if (!profile) return props;

  const title = titleFor(section, profile);
  const templates = slideTemplates(section, profile);
  const customSlides = props.slides?.map((slide, index) => {
    const template = templates[index % templates.length] ?? templates[0];
    return {
      ...slide,
      ...(typeof slide.href === "string" && slide.href.startsWith("https://wa.me/")
        ? { href: localizeSolutionWhatsappUrl(locale, slide.href) }
        : {}),
      ...(typeof slide.href === "string" && slide.href.startsWith("/")
        ? { href: translatePath(slide.href, locale) }
        : {}),
      alt: `${profile.business} software: ${template.badge.toLowerCase()}`,
      badge: template.badge,
      eyebrow: template.eyebrow,
      titleHtml: `${template.lead} <span class="ta-title-accent font-extrabold">${template.accent}</span>`,
      text: template.text,
      ...(slide.textHtml ? { textHtml: template.text } : {}),
      ...(slide.buttonLabel ? { buttonLabel: "View Live Example" } : {}),
      ...(slide.ctaLabel ? { ctaLabel: "Contact Sales" } : {})
    };
  });

  return {
    ...props,
    ...title,
    ...(customSlides ? { slides: customSlides } : {}),
    sliderAriaLabel: `${profile.business} ${section} software features`,
    dotsAriaLabel: `${profile.business} ${section} carousel navigation`
  };
}
