import type { KanbanCopy } from "./es";

/** Traducción inglesa, adaptada al vocabulario del sector en EE. UU. */
const en: KanbanCopy = {
    seo: {
      title: "Kanban Board for Auto Repair Shops | Taller Alpha",
      metaTitle: "Kanban Workflow Board for Auto Repair Shops | Taller Alpha",
      description: "Kanban workflow software for auto repair and collision shops. Track repairs in real time, assign tasks, spot bottlenecks and hit promised times with a customizable visual board.",
      keywords: "kanban board auto repair shop, shop workflow board, repair order tracking board, auto shop workflow software, collision shop workflow, visual repair tracking",
      ogImageAlt: "Kanban workflow board for auto repair shops with Taller Alpha",
      breadcrumb: "Kanban Board for Auto Shops",
      schemaSubcategory: "Kanban workflow software for auto repair and collision shops",
      schemaDescription: "Kanban workflow software for auto repair and collision shops that helps you see repairs in real time, assign tasks, spot bottlenecks and improve on-time delivery with a customizable board.",
      features: [
        "Kanban board for auto shops",
        "Custom stages per repair",
        "Color-coded time alerts",
        "Task assignment by technician",
        "Visual progress tracking",
        "Stage and productivity reporting"
      ]
    },
    hero: {
      imageAlt: "Kanban board for auto repair and collision shops with visual repair tracking",
      titlePrefix: "Kanban Board for",
      titleAccent: "Auto Repair Shops",
      mobileDescription: "Track repairs in real time, assign tasks and stop missing promised times with a visual Kanban board for your shop.",
      description: "Use Kanban workflow software built for auto repair and collision shops to see exactly where each repair stands, assign work by stage, catch bottlenecks the moment they form, and hit promised times with real operational control.",
      demoButton: "Try the Free Demo",
      salesButton: "Contact Sales",
      badges: [
        "Real-time control",
        "Custom stages",
        "On-time delivery"
      ]
    },
    video: {
      kicker: "Kanban software for auto repair shops",
      titlePrefix: "Kanban Board",
      titleAccent: "You Can Customize",
      description: "Organize your shop's workflow with a customizable Kanban board for auto repair and collision shops. Set up columns, stage times and visual alerts to keep every repair under control.",
      bullets: [
        "Build columns that match how your shop actually works.",
        "Set stage times and use color indicators to catch delays early.",
        "Choose exactly what information shows on each job card."
      ]
    },
    board: {
      titlePrefix: "Kanban Board for",
      titleAccent: "Auto Repair Shops",
      sliderAria: "Kanban board for auto shops with custom columns, permissions and alerts",
      dotsAria: "Kanban board navigation",
      slides: [
        {
          alt: "Kanban board setup for auto shops with columns, permissions and workflow access",
          badge: "Step 1: Setup",
          eyebrow: "Board settings",
          titleHtml: "Open your <span class=\"config-highlight\">Kanban settings</span>",
          text: "Open the settings panel to customize your Kanban board, manage shop permissions and shape the visual workflow around how your business actually runs."
        },
        {
          alt: "Column and stage setup on the Kanban board for auto repair shops",
          badge: "Step 2: Stages",
          eyebrow: "Workflow",
          titleHtml: "Customize every <span class=\"config-highlight\">stage of the process</span>",
          text: "Create custom columns, define statuses like check-in, diagnosis, waiting, in repair or delivered, and shape the Kanban flow around your real operation."
        },
        {
          alt: "Role permissions on the Kanban board controlling who moves, edits or views repair orders",
          badge: "Step 3: Roles",
          eyebrow: "Access control",
          titleHtml: "Permissions by <span class=\"config-highlight\">role and stage</span>",
          text: "Control who can move repair orders, edit cards or see key information in each column, based on the user's role."
        },
        {
          alt: "Alert and stage-time setup on the Kanban board for shops with visual tracking",
          badge: "Step 4: Alerts",
          eyebrow: "Indicators and alerts",
          titleHtml: "Automate <span class=\"config-highlight\">time-based alerts</span>",
          text: "Set up color indicators, time tolerances and automatic notifications so delays, bottlenecks and stages that need attention surface right away."
        },
        {
          alt: "Global management permissions for modules connected to the shop's Kanban board",
          badge: "Step 5: Management",
          eyebrow: "Organization-wide control",
          titleHtml: "Connect the board to <span class=\"config-highlight\">the whole shop</span>",
          text: "Tie the Kanban board to repair orders, vehicle check-in, inventory and general administration to centralize control of the shop."
        },
        {
          alt: "Real-time Kanban board notifications for auto repair shops",
          badge: "Step 6: Real time",
          eyebrow: "Operational tracking",
          titleHtml: "Get updates in <span class=\"config-highlight\">real time</span>",
          text: "Keep the team informed when a repair moves forward, falls behind or changes hands, so coordination improves and promised times hold."
        }
      ]
    },
    pos: {
      titlePrefix: "Point of Sale for",
      titleAccent: "the Kanban Board",
      sliderAria: "Shop point of sale connected to the Kanban board, payments and invoicing",
      dotsAria: "Point-of-sale navigation connected to the Kanban board",
      slides: [
        {
          alt: "Shop point of sale connected to the Kanban board for billing services, parts and repair orders in one flow",
          badge: "Board to payment",
          eyebrow: "Point of sale for auto shops",
          titleHtml: "Turn every stage into <span class=\"pos-highlight\">cleaner billing</span>",
          text: "Connect the Kanban board to your point of sale so services and parts get billed clearly as the repair moves toward delivery and invoicing."
        },
        {
          alt: "Point of sale on desktop and tablet for Kanban shops that need to close repair orders fast",
          badge: "Counter and checkout",
          eyebrow: "Operational close-out",
          titleHtml: "Go from the board to <span class=\"pos-highlight\">the closed ticket</span>",
          text: "Use a desktop or tablet to turn board cards into sales, deposits or invoices with a cleaner handoff between the bay and the front counter."
        },
        {
          alt: "Mobile invoicing for shops working with a Kanban board, services and parts",
          badge: "Web and mobile",
          eyebrow: "Flexible invoicing",
          titleHtml: "Invoices and deposits <span class=\"pos-highlight\">from wherever you work</span>",
          text: "Collect progress payments, services or parts from web or mobile so the team keeps continuity between the Kanban board and closing the job."
        },
        {
          badge: "Service close-out",
          eyebrow: "Invoice in seconds",
          titleHtml: "Close repair orders with <span class=\"pos-highlight\">more control and speed</span>",
          text: "Finish sales in seconds, apply payment methods and issue receipts when the repair order is ready for delivery, without losing the Kanban trail."
        }
      ]
    },
    inventory: {
      titlePrefix: "Parts Inventory for",
      titleAccent: "the Kanban Board",
      sliderAria: "Shop inventory connected to the Kanban board and parts control",
      dotsAria: "Inventory navigation connected to the Kanban board",
      slides: [
        {
          alt: "Mobile inventory for shops coordinating parts by stage on the Kanban board",
          badge: "Mobile lookup",
          eyebrow: "Inventory for Kanban",
          titleHtml: "Check parts <span class=\"inv-highlight\">by job status</span>",
          text: "Check stock and products from your phone so you can answer fast when a repair order moves on the board and needs parts or a stock check."
        },
        {
          alt: "Auto shop inventory software connected to the Kanban board and parts control",
          badge: "Parts control",
          eyebrow: "Inventory tied to the workflow",
          titleHtml: "Prevent stockouts with <span class=\"inv-highlight\">inventory tied to every stage</span>",
          text: "Keep control of parts, costs and availability so the board shows clearly which jobs can move and which need attention."
        },
        {
          alt: "Stock alerts for Kanban shops that need continuity in repairs and deliveries",
          badge: "Stock and alerts",
          eyebrow: "Operational continuity",
          titleHtml: "Catch bottlenecks <span class=\"inv-highlight\">caused by missing parts</span>",
          text: "See shortages and critical stock before a column on the board stalls waiting on parts."
        },
        {
          alt: "Physical inventory count with scanning for shops that need more accuracy in the Kanban flow",
          badge: "Physical count",
          eyebrow: "Counting and accuracy",
          titleHtml: "Update quantities <span class=\"inv-highlight\">with more accuracy</span>",
          text: "Run physical counts with barcode scanning and align inventory with the board so every repair moves on reliable information."
        }
      ]
    },
    reports: {
      titlePrefix: "Reporting for",
      titleAccent: "the Kanban Board",
      description: "Use Kanban board reporting built for auto repair shops to measure productivity, stage times and on-time delivery with real precision.",
      sliderAria: "Kanban board reporting with team performance, stage analysis and PDF reports",
      dotsAria: "Kanban board report navigation",
      slides: [
        {
          alt: "Kanban board reports measuring productivity, cycle time and team performance",
          badge: "Team performance",
          eyebrow: "Kanban reporting",
          titleHtml: "Find the stages <span class=\"rep-highlight\">that slow you down</span>",
          text: "Analyze repair orders, stage times and team performance to see where delays start and how to improve the flow on the board."
        },
        {
          alt: "Detailed repair order and stage-time analysis on the Kanban board for auto shops",
          badge: "Detailed analysis",
          eyebrow: "Stage-level control",
          titleHtml: "Analyze every repair order <span class=\"rep-highlight\">in more depth</span>",
          text: "See exactly how long a repair sat in each column, what work was done, and which technician touched it along the way."
        },
        {
          alt: "PDF report documenting the flow from the Kanban board through vehicle delivery",
          badge: "PDF report",
          eyebrow: "Customer transparency",
          titleHtml: "Hand over reports with <span class=\"rep-highlight\">more clarity and backup</span>",
          text: "Generate PDF reports with services, parts and documented progress to back up the work from the board through final delivery."
        }
      ]
    },
    download: {
      titlePrefix: "Download the",
      titleAccent: "Kanban Board App",
      description: "Get the Taller Alpha app on the App Store or Google Play, or use a web browser to manage the Kanban board, repair orders, technicians and inventory from any device.",
      sliderAria: "Ways to download or access Taller Alpha for the Kanban board",
      dotsAria: "Kanban board app download navigation",
      browsersAria: "Browsers compatible with the Taller Alpha Kanban board",
      browsersNote: "Compatible with Chrome, Edge, Firefox, and Safari.",
      recommendPrefix: "We recommend",
      recommendSuffix: "for a more stable experience.",
      appleAvailability: "Available for iPhone and iPad",
      appleAria: "Download Taller Alpha from the App Store",
      androidAvailability: "Available for Android phones",
      androidAria: "Download Taller Alpha from Google Play",
      slides: [
        {
          alt: "Taller Alpha app on the App Store for following the shop's Kanban board from an iPhone",
          badge: "App Store",
          eyebrow: "Kanban on iPhone",
          titleHtml: "Take the board with you <span class=\"download-highlight\">from the App Store</span>",
          text: "Use the Taller Alpha app on iPhone to review columns, repair orders, technicians and board progress from anywhere."
        },
        {
          alt: "Taller Alpha app on Google Play for tracking the Kanban board and shop operations from Android",
          badge: "Google Play",
          eyebrow: "Kanban on Android",
          titleHtml: "Manage stages <span class=\"download-highlight\">from Android</span>",
          text: "Reach the Kanban board from Android to follow repairs, owners and timing without being tied to one computer."
        },
        {
          alt: "Taller Alpha web access for managing the Kanban board, repair orders, inventory and customers from a computer",
          badge: "Web access",
          eyebrow: "Kanban in the browser",
          titleHtml: "Work from <span class=\"download-highlight\">the web too</span>",
          text: "Sign in from a browser to manage the Kanban board, move repair orders, check inventory, collect payment and run the shop."
        }
      ]
    }
  };

export default en;
