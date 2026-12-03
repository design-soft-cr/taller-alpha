import type { MecanicosCopy } from "./es";

const en: MecanicosCopy = {
  profile: { business: "Auto Repair Shop", subject: "vehicle", plural: "vehicles", description: "Bring diagnostics, repair orders, technicians, customers, parts, invoicing, and shop reporting into one practical operating system.", features: ["Digital repair orders", "Technicians and parts", "Invoicing and reports"] },
  mechanicExtras: {
    value: {
      eyebrow: "One platform for the entire operation",
      titlePrefix: "Run the shop without separating ",
      titleAccent: "operations from administration",
      description: "Taller Alpha connects every vehicle journey with the technical work and its administrative result, giving the shop clearer tracking, traceability, and business visibility.",
      benefits: [
        { number: "01", title: "Every repair order keeps its context", text: "Check-in, diagnostics, estimates, owners, parts, and payment stay connected throughout the job.", href: "/en/vehicle-check-in-software/", linkLabel: "Explore vehicle check-in" },
        { number: "02", title: "The team knows what comes next", text: "Clear statuses and ownership keep each repair moving without rebuilding the process from messages or paperwork.", href: "/en/kanban-board-for-auto-shops/", linkLabel: "Explore the Kanban board" },
        { number: "03", title: "Management can measure results", text: "Inventory, invoicing, productivity, and reporting turn daily activity into information the business can act on.", href: "/en/auto-shop-reporting-software/", linkLabel: "Explore reporting" }
      ]
    },
    faq: {
      eyebrow: "Frequently asked questions", titlePrefix: "Software for your ", titleAccent: "auto repair shop", description: "Answers about the platform, its workflows, and how to evaluate Taller Alpha before implementation.", relatedLabel: "You may also be interested in", relatedAria: "Related auto repair shop software resources", links: [{ href: "/en/blog/best-auto-repair-shop-software/", label: "How to choose auto repair shop software" }, { href: "/en/auto-shop-management-software/", label: "Auto shop management software" }]
    },
    socialProof: {
      lead: "More than",
      workshops: "5,000 auto repair shops",
      connector: "in",
      countries: "Latin America",
      suffix: "already work with Taller Alpha",
      ariaLabel: "Auto repair shops that already work with Taller Alpha"
    },
    cta: {
      eyebrow: "A demo built around your operation", titlePrefix: "See Taller Alpha in your ", titleAccent: "auto repair shop", description: "Explore how vehicle check-in, repair orders, technicians, parts, invoicing, and reporting connect around the workflow you use today.", button: "Request a Demo", buttonAria: "Request a Taller Alpha demo on WhatsApp", pricing: "View Plans and Pricing"
    }
  },
} as const;

export default en;
