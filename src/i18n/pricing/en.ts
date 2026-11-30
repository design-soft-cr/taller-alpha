import type { PricingCopy } from "./es";

/**
 * Traducción inglesa de la página de precios.
 *
 * Sólo texto: los precios, los `id` de plan y los enlaces de checkout no
 * pasan por aquí, así que una traducción no puede alterar un cobro.
 */
const en: PricingCopy = {
  heading: {
    prefix: "Simple Plans for Your ",
    accent: "Auto Repair Shop",
    suffix: ""
  },

  page: {
    description:
      "Choose the plan that fits your shop and get the tools you need to manage customers, vehicles, repair orders, estimates, inventory, invoicing, and more.",
    billingAria: "Select billing period",
    monthly: "Monthly",
    annual: "Annual",
    annualSaving: "SAVE 2 MONTHS",
    priceNote: "Prices are in U.S. dollars and include taxes.",
    popular: "Most Popular",
    viewDetail: "View details",
    selectPlan: "Select",
    checkout: "Go to checkout for",
    contactSales: "Contact Sales for",
    mobileHeading: "Choose your plan",
    videoTitle: "Plan video",
    videoSubtitle: "Learn more about the features in the selected plan.",
    closeVideo: "Close video",
    detail: "View details for"
  },

  enterpriseWhatsappMessage:
    "Hi, I visited your website and would like more information about Taller Alpha features and pricing. Thank you.",

  plans: {
    basico: {
      name: "Basic Plan",
      monthlyPeriod: "/month",
      annualPeriod: "/year",
      users: "1 user",
      access: "Mobile app + web platform",
      description: "Manage your team's work from one place",
      ctaLabel: "Get started"
    },
    pro: {
      name: "PRO Plan",
      monthlyPeriod: "/month",
      annualPeriod: "/year",
      users: "5 users",
      access: "Mobile app + web platform",
      description: "Collaborate and streamline work across teams",
      ctaLabel: "Get started",
      videoLabel: "Why choose Pro?"
    },
    premium: {
      name: "Premium Plan",
      monthlyPeriod: "/month",
      annualPeriod: "/year",
      users: "Unlimited users",
      access: "Mobile app + web platform",
      description: "Centralize complex workflows as you scale",
      ctaLabel: "Get started",
      videoLabel: "Why choose Premium?"
    },
    empresarial: {
      name: "Enterprise Plan",
      users: "Unlimited users",
      access: "Mobile app + web platform",
      description: "A tailored solution for demanding teams with dedicated support",
      ctaLabel: "Contact Sales"
    }
  },

  featureGroups: {
    basico: [
      {
        title: "Sales and Invoicing",
        items: [
          { label: "Point of sale and invoicing", tooltip: "Create invoices, layaways, and cash closings from one precise workflow." },
          { label: "Electronic invoicing", tooltip: "Generate electronic invoices for compatible markets from the same administrative workflow." },
          { label: "Estimates", tooltip: "Manage pro formas and turn them into repair orders when the customer approves." }
        ]
      },
      {
        title: "Shop Management",
        items: [
          { label: "Shop management module", tooltip: "Manage repair orders, vehicle status, images, and damage from one centralized record." },
          { label: "Appointment management", tooltip: "Schedule, follow up on, and turn appointments into repair orders with better traceability." },
          { label: "Online repair orders", tooltip: "Let customers check vehicle progress through a more professional experience." },
          { label: "WhatsApp + email follow-up", tooltip: "Send service updates at key stages through WhatsApp and email." }
        ]
      },
      {
        title: "Additional Services",
        items: [
          { label: "Car wash module", tooltip: "Speed up vehicle check-in and control in wash areas." },
          { label: "Purchasing module", tooltip: "Update inventory and track accounts payable from purchases." },
          { label: "Expense module", tooltip: "Record business expenses, whether cash or credit." },
          { label: "Contacts module", tooltip: "Centralize suppliers, customers, and system users in one place." }
        ]
      },
      {
        title: "Reporting",
        items: [
          { label: "5 reports for each area", tooltip: "Review key reports for sales, shop operations, purchases, expenses, and more." }
        ]
      },
      {
        title: "Add-on Modules (Additional Cost)",
        items: [
          { label: "Human resources module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Accounting module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Online store module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Time and attendance module", tooltip: "Available as an add-on module at an additional cost." }
        ]
      }
    ],

    pro: [
      {
        title: "Includes the Basic Plan, plus:",
        inherited: true,
        items: [
          { label: "Offline invoicing (mobile app)", tooltip: "Invoice from the mobile app even without an internet connection.", highlight: true }
        ]
      },
      {
        title: "Banking Module",
        items: [
          { label: "Banking module", tooltip: "Record bank accounts and reconcile transactions with more control." },
          { label: "Maintenance reminders module", tooltip: "Send automated reminders based on vehicle history and needs." }
        ]
      },
      {
        title: "Advanced Management",
        items: [
          { label: "Repair order dispatch", tooltip: "Manage vehicle delivery and the payment process when service is complete." },
          { label: "Advanced shop management module", tooltip: "Automate repair-order workflow and manage time by shop stage." },
          { label: "Dynamic work bays", tooltip: "Display active repair orders and their status to improve team coordination." },
          { label: "Technician labor tracking and payment", tooltip: "Calculate and manage commissions and payments for completed work." }
        ]
      },
      {
        title: "Administration",
        items: [
          { label: "Accounts receivable and payable import", tooltip: "Make migration from another system easier by importing outstanding balances." },
          { label: "Survey manager", tooltip: "Send satisfaction surveys to understand customer feedback." },
          { label: "Customer loyalty module", tooltip: "Set up benefits and rewards to support retention." }
        ]
      },
      {
        title: "Reporting",
        items: [
          { label: "15 reports for each area", tooltip: "Get more detailed reports for operational and administrative decisions." }
        ]
      },
      {
        title: "Add-on Modules (Additional Cost)",
        items: [
          { label: "Human resources module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Accounting module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Online store module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Time and attendance module", tooltip: "Available as an add-on module at an additional cost." }
        ]
      }
    ],

    premium: [
      {
        title: "Includes the PRO Plan, plus:",
        inherited: true,
        items: [
          { label: "Bulk invoicing from Excel", tooltip: "Generate multiple invoices from an Excel template without repetitive manual work.", highlight: true },
          { label: "Warehouse dispatch", tooltip: "Streamline product and part dispatch from the warehouse.", highlight: true },
          { label: "Collections list", tooltip: "Manage accounts receivable by day, week, or custom periods.", highlight: true }
        ]
      },
      {
        title: "Advanced Features",
        items: [
          { label: "Diagnosis with suggested lists", tooltip: "Suggest inspections and services when related parts or jobs are detected." },
          { label: "Collision and paint", tooltip: "Includes specialized tools for shops with collision and paint operations." },
          { label: "Customizable Kanban", tooltip: "Customize columns, colors, and status indicators." }
        ]
      },
      {
        title: "Purchasing Modules",
        items: [
          { label: "External purchases module", tooltip: "Track purchases that are not part of the shop's core activity." },
          { label: "Subsidies module", tooltip: "Configure subsidies for customers or staff when your operation requires them." },
          { label: "Routing module", tooltip: "Optimize deliveries or routes with integrations such as Waze and Google Maps." },
          { label: "Marketing module", tooltip: "Send campaigns and promotions by email to strengthen customer relationships." }
        ]
      },
      {
        title: "Integration",
        items: [
          { label: "Automatic XML invoice upload", tooltip: "Import documents and update purchasing information more efficiently." }
        ]
      },
      {
        title: "Reporting",
        items: [
          { label: "More than 30 reports for each area", tooltip: "Access a broad library of reports and exports for advanced analysis." }
        ]
      },
      {
        title: "Add-on Modules (Additional Cost)",
        items: [
          { label: "Human resources module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Accounting module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Online store module", tooltip: "Available as an add-on module at an additional cost." },
          { label: "Time and attendance module", tooltip: "Available as an add-on module at an additional cost." }
        ]
      }
    ],

    empresarial: [
      {
        title: "Includes the Premium Plan, plus:",
        inherited: true,
        items: [
          { label: "Time clock module", tooltip: "Includes employee time clock and attendance control." },
          { label: "Human resources module", tooltip: "Includes personnel management, attendance, and related processes." },
          { label: "Accounting module", tooltip: "Includes accounting tools for more complete financial control." },
          { label: "Online store module", tooltip: "Includes online sales integration with inventory and operations." }
        ]
      }
    ]
  }
};

export default en;
