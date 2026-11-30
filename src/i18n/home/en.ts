import type { HomeCopy } from "./es";

/**
 * Traducción inglesa de la Home.
 *
 * El tipo `HomeCopy` sale del diccionario español, así que TypeScript exige
 * exactamente las mismas claves. `slides` debe mantener el MISMO ORDEN que en
 * español: el componente las combina por índice con sus imágenes.
 */
const en: HomeCopy = {
  seo: {
    title: "Auto Repair Shop Management Software | Taller Alpha",
    description:
      "Run your auto repair shop from one platform: appointments, repair orders, estimates, parts, invoicing, payments and customer communication.",
    keywords:
      "auto repair shop management software, auto repair shop software, auto shop management software, automotive shop management software, auto repair management software, mechanic shop software, shop management system, auto repair workflow software, repair order software, auto repair estimating and invoicing software, Taller Alpha",
    ogImageAlt: "Auto repair shop management software by Taller Alpha"
  },

  hero: {
    ariaLabel: "Auto Repair Shop Management Software",
    title: "Auto Repair Shop",
    accent: "Management Software",
    mobileDescription:
      "The all-in-one shop management software to run appointments, estimates, repair orders, parts, invoicing, payments, and customer communication from one connected platform.",
    description:
      "The all-in-one shop management software to run appointments, estimates, repair orders, parts, invoicing, payments, and customer communication from one connected platform.",
    showcase: {
      keyword: "Auto Repair Shop Management Software",
      statement: "You lead your shop. Taller Alpha powers it with AI.",
      description:
        "Taller Alpha is auto repair shop software that connects repair orders, customers, parts inventory, invoicing, and payments. Use AI for diagnostics and estimates, and share updates via WhatsApp.",
      cta: "Try it free",
      advisor: "Talk to an advisor",
      advisorAria: "Talk to a Taller Alpha advisor on WhatsApp",
      note: "From US$50 per month. Onboarding and training included."
    },
    socialProof: {
      lead: "More than",
      workshops: "5,000 repair shops",
      countries: "Latin America",
      mobileSuffix: "trust Taller Alpha",
      suffix: "already work with Taller Alpha",
      ariaLabel: "Repair shops working with Taller Alpha"
    },
    slides: [
      ["AI module", "Still handling <span class=\"ta-title-accent font-extrabold\">diagnostics by hand</span>?", "Dictate observations and create structured customer reports with <span class=\"ta-title-accent font-extrabold\">AI-powered intake</span>."],
      ["Vehicle check-in", "<span class=\"ta-title-accent font-extrabold\">Lost paperwork</span> at vehicle check-in?", "Move vehicle check-in to a digital workflow and keep every opportunity moving from any device."],
      ["Kanban board", "<span class=\"ta-title-accent font-extrabold\">Unexpected delays</span> in repairs?", "Spot bottlenecks with contextual alerts and a clearer view of each technician’s work."],
      ["Inventory", "<span class=\"ta-title-accent font-extrabold\">Missing parts</span> when you need them?", "Keep stock organized with a connected digital record of parts and movements."],
      ["Diagnostics", "Problems that only happen <span class=\"ta-title-accent font-extrabold\">on the road</span>?", "Document field tests from mobile with the evidence needed for complex diagnostics."],
      ["Notifications", "<span class=\"ta-title-accent font-extrabold\">Losing track of details</span>?", "Stay current with important updates through one integrated alert center."],
      ["Photo evidence", "Claims about <span class=\"ta-title-accent font-extrabold\">pre-existing damage</span>?", "Record vehicle condition and final results with clear photo evidence."]
    ],
    alts: [
      "Taller Alpha AI assistant for auto repair shops",
      "Digital vehicle check-in in Taller Alpha",
      "Kanban board for auto repair shop operations",
      "Auto repair parts inventory in Taller Alpha",
      "Field test and diagnostics in Taller Alpha",
      "Taller Alpha notification center",
      "Before-and-after photo evidence in Taller Alpha"
    ],
    sliderLabel: "Taller Alpha product views and modules",
    imageLabel: "View image",
    pause: "Pause carousel",
    play: "Play carousel"
  },

  summary: {
    eyebrow: "One platform",
    title: "One platform for the full",
    accent: "auto repair workflow",
    description:
      "Taller Alpha connects the key areas of your business so every vehicle keeps moving with clear information from check-in through payment and delivery.",
    managementPrefix:
      "For a closer look at productivity, technicians, costs, and performance indicators, explore our",
    managementLink: "auto shop management software",
    capabilitiesLabel: "Core Taller Alpha capabilities",
    capabilities: [
      ["Vehicle check-in", "record customers, vehicles, observations, and evidence at check-in."],
      ["Repair orders and Kanban", "organize every job, owner, and service status."],
      ["Inventory", "track stock, movements, and parts used on each repair order."],
      ["Invoicing and payments", "create invoices and record payments within the same workflow."],
      ["Point of sale", "charge for services and parts from the front desk or counter."],
      ["Reports", "review productivity, repair orders, and operating indicators."],
      ["AI assistance", "support diagnostics, technical reports, and estimates."],
      ["Mobile operations", "access your shop from the web, iOS, and Android."]
    ]
  },

  cta: {
    eyebrow: "One platform for your operation",
    title: "See how Taller Alpha fits your auto repair shop",
    description:
      "Explore how to connect the people, appointments, repair orders, parts, and payments your shop manages every day.",
    demo: "Request a demo",
    demoLabel: "Request a Taller Alpha demo on WhatsApp",
    video: "See how it works",
    pricing: "View plans and pricing"
  },

  faq: {
    eyebrow: "Frequently asked questions",
    title: "Frequently asked questions",
    description:
      "Quick answers about appointments, vehicles, technicians, parts, sales, and reporting in Taller Alpha.",
    items: [
      ["Why choose Taller Alpha over other auto repair shop software?", "Taller Alpha brings vehicle check-in, repair orders, parts inventory, invoicing, and payments together in one platform. It also includes AI tools and a WhatsApp agent, with web and mobile access to keep your team connected."],
      ["What does the WhatsApp AI agent do for a repair shop?", "The AI agent connected to Taller Alpha answers questions, schedules appointments, and follows up with customers on WhatsApp using shop information such as repair orders, availability, and parts."],
      ["What does Taller Alpha auto repair shop software include?", "Taller Alpha connects vehicle check-in, repair orders, parts inventory, invoicing, point of sale, and reports. You can also access your shop's information from the web and mobile app."],
      ["Does Taller Alpha use AI for diagnostics and estimates?", "Yes. The Alpha AI Assistant can analyze technician observations, vehicle information, and worksheet details to support services, parts, and estimates. Voice-to-text also helps technicians capture diagnostic notes faster."],
      ["Can the software manage appointments, vehicle check-in, and repair orders?", "Yes. It includes appointment scheduling, filters, notifications, online booking links, rescheduling, digital vehicle check-in, license plate scanning, and repair orders with evidence."],
      ["Which administrative modules are included?", "Taller Alpha includes invoicing, sales, point of sale, inventory, accounts receivable, reports, dashboards, and CRM. Accounting, HR, the online store, and time and attendance are separate modules: they are available at extra cost on Basic, PRO, and Premium, and included in Enterprise."],
      ["Does Taller Alpha work for shops with mobile or multi-department operations?", "Yes. It includes mobile access, role-based shortcuts, configurable permissions, notifications, and tools for coordinating multiple areas of the shop."],
      ["Can collision repair and paint shops use Taller Alpha?", "Yes. Taller Alpha helps collision repair and paint shops estimate damage and organize repairs alongside repair orders, inventory, and invoicing."],
      ["How much does Taller Alpha cost and what plans are available?", "Taller Alpha offers Basic for US$50/month or US$500/year (1 user), PRO for US$70/month or US$700/year (5 users), Premium for US$99/month or US$990/year (unlimited users), and Enterprise by quote (unlimited users). Taxes are included."],
      ["What tools does Taller Alpha integrate with?", "Taller Alpha integrates with WhatsApp through an AI agent for inquiries, appointments, and follow-up. Premium offers routing with support from integrations such as Waze and Google Maps, and automatic XML invoice import. The supplier XML workflow applies to Costa Rica: it connects an email account via IMAP and updates inventory. Access is available on the web and iOS/Android apps; ask an advisor about other integrations."]
    ]
  },

  cases: {
    kicker: "Built for your operation",
    titlePrefix: "One system for",
    titleAccent: "different automotive businesses",
    description:
      "A platform that adapts to how your shop checks in vehicles, organizes work, sells, and stays in control.",
    cards: [
      { badge: "Vehicle check-in", title: "Multi-brand repair shop", text: "Register customers and vehicles through a clear workflow for different makes and services.", alt: "Digital vehicle check-in in Taller Alpha" },
      { badge: "Repair workflow", title: "Quick service", text: "Coordinate repair orders and owners without losing visibility.", alt: "Kanban board for coordinating repair shop services" },
      { badge: "Stockroom", title: "Parts", alt: "Parts inventory in Taller Alpha" },
      { badge: "Control", title: "Multiple locations", alt: "Automotive repair shop management dashboard" }
    ],
    solutionsKicker: "Specialized solutions",
    solutionsTitle: "Find the right solution for your automotive business",
    solutionsText:
      "Choose your type of operation to explore the available tools and workflows.",
    solutionFor: "Solution for",
    navAria: "Solutions by automotive business type",
    businesses: [
      "Auto repair shops",
      "Motorcycle repair shops",
      "Oil change shops",
      "Car washes",
      "Tire shops",
      "Collision and body shops",
      "Dealerships",
      "Truck repair shops",
      "Auto parts stores"
    ]
  },

  clients: {
    kicker: "Auto repair shop software",
    titlePrefix: "Repair shops already",
    titleAccent: "running on Taller Alpha",
    mobileDescription:
      "Auto repair shop software that centralizes repair orders, customers, inventory, invoicing, and reports.",
    description:
      "Taller Alpha helps automotive businesses centralize repair orders, vehicle check-in, customers, inventory, invoicing, and reports in one professional platform.",
    overviewAlt: "Logos of automotive repair shops that use Taller Alpha software",
    clientsAria: "Taller Alpha customers",
    reachAria: "Taller Alpha reach and platform activity",
    metrics: [
      { unit: "Countries", label: "with Taller Alpha presence in the automotive industry" },
      { unit: "Shops", label: "using the software to organize processes and improve control" },
      { unit: "Vehicles", label: "managed with service history, traceability, and status tracking" },
      { unit: "Orders", label: "processed through the platform each year" }
    ]
  },

  download: {
    appleAvailability: "Available for iPhone and iPad",
    appleAria: "Download Taller Alpha from the App Store",
    androidAvailability: "Available for Android phones",
    androidAria: "Download Taller Alpha from Google Play",
    browsersAria: "Browsers compatible with Taller Alpha",
    browsersNote: "Compatible with Chrome, Edge, Firefox, and Safari.",
    recommendPrefix: "We recommend",
    recommendSuffix: "for a more stable experience."
  },

  shared: {
    exploreModule: "Explore Module",
    viewSolution: "View solution"
  },

  sections: {
    flujoOperativo: {
      homeTitlePrefix: "Repair orders",
      homeTitleAccent: "for your shop",
      homeDescription: "Use Taller Alpha auto repair shop software to record diagnoses, prepare estimates, assign technicians and request parts from each repair order",
      titlePrefix: "Automate Your Shop's",
      titleAccent: "Operational Workflow",
      sliderAriaLabel: "Taller Alpha automated repair shop workflow",
      dotsAriaLabel: "Operational workflow navigation",
      slides: [
        { alt: "Structured repair order diagnosis", badge: "Structured diagnosis", eyebrow: "New capabilities", titleHtml: "Create a <span class=\"flow-highlight\">professional repair order</span>", text: "Record reported issues in a structured format in seconds and improve technical communication between your team and the customer." },
        { alt: "Voice diagnosis in the repair shop", badge: "Voice diagnosis", eyebrow: "Shop efficiency", titleHtml: "Speak your notes and <span class=\"flow-highlight\">the system writes them</span>", text: "Keep working without stopping to type. Speak naturally and the tool transcribes your technical diagnosis for you." },
        { alt: "Repair order estimate and quote", badge: "Fast estimates", eyebrow: "Smarter quoting", titleHtml: "Build detailed estimates <span class=\"flow-highlight\">in less time</span>", text: "Turn the diagnosis into a clear estimate with parts and labor, ready for the customer's approval." },
        { alt: "Alpha AI Assistant selection for repair shops", badge: "Alpha AI Assistant", eyebrow: "Assisted sales workflow", titleHtml: "Meet the <span class=\"flow-highlight\">Alpha AI Assistant</span>", text: "Use AI to analyze the diagnosis, interpret the reported issues, and prepare relevant recommendations." },
        { alt: "AI analysis of parts and service bundles", badge: "Analysis in progress", eyebrow: "Artificial intelligence", titleHtml: "Process information <span class=\"flow-highlight\">in real time</span>", text: "Alpha AI uses the technician's diagnosis and reviews available inventory to identify relevant solution combinations." },
        { alt: "AI suggestions for parts and service bundles", badge: "Bundle suggestions", eyebrow: "Smarter sales", titleHtml: "Get relevant <span class=\"flow-highlight\">parts and service suggestions</span>", text: "Based on the diagnosis, AI presents a suggested combination of parts and labor that your team can review before quoting." },
        { alt: "Repair order completion and quality control", badge: "Work completion", eyebrow: "Ready for delivery", titleHtml: "Complete the repair order and <span class=\"flow-highlight\">verify every detail</span>", text: "Confirm that the work is complete and properly documented before moving the vehicle to final testing." },
        { alt: "Road testing and final review in Taller Alpha", badge: "Quality control", eyebrow: "Final inspection", titleHtml: "Run final tests and <span class=\"flow-highlight\">review the repair</span>", text: "Evaluate the completed work, approve the vehicle, or return it to the workflow when an item still needs attention." },
        { alt: "Repair shop workflow configuration in Taller Alpha", badge: "Advanced setup", eyebrow: "Full shop control", titleHtml: "Choose the right <span class=\"flow-highlight\">workflow for your shop</span>", text: "Select a basic or advanced workflow and configure permissions so managers and technicians see only what they need." },
        { alt: "Assigning owners to each workflow step", badge: "Assign owners", eyebrow: "Task delegation", titleHtml: "Assign an <span class=\"flow-highlight\">owner</span> to every step", text: "Make responsibilities clear by assigning each stage to the appropriate technician or team member." },
        { alt: "Internal parts request to the stockroom", badge: "Stockroom request", eyebrow: "Inventory management", titleHtml: "Request <span class=\"flow-highlight\">parts</span> from the stockroom", text: "Create internal parts requests directly from the repair order so the inventory team can prepare them." },
        { alt: "Purchase order for a parts supplier", badge: "Purchase orders", eyebrow: "Procurement", titleHtml: "Create accurate <span class=\"flow-highlight\">purchase orders</span>", text: "When stock is unavailable, create supplier purchase orders with quantities and costs without leaving the repair workflow." },
        { alt: "Notification settings in Taller Alpha", badge: "Custom notifications", eyebrow: "Notification center", titleHtml: "Configure <span class=\"flow-highlight\">relevant alerts</span>", text: "Choose which alerts are active and who receives them so each team member gets the information that matters." },
        { alt: "Real-time app notifications", badge: "In-app alerts", eyebrow: "Clear communication", titleHtml: "Receive updates <span class=\"flow-highlight\">in real time</span>", text: "Keep your team and customers informed with repair status updates delivered through the Taller Alpha app." }
      ]
    },

    personalizaFlujo: {
      titlePrefix: "Customize Your",
      titleAccent: "Repair Workflow",
      sliderAriaLabel: "Taller Alpha workflow customization",
      dotsAriaLabel: "Workflow customization navigation",
      slides: [
        { alt: "Vehicle check-in configuration options", badge: "Step 1: Open settings", eyebrow: "System settings", titleHtml: "Explore your <span class=\"config-highlight\">configuration options</span>", text: "Open workflow settings to enable editing by stage, or manage shop permissions to define access and roles." },
        { alt: "Advanced repair workflow configuration", badge: "Step 2: Advanced mode", eyebrow: "Repair workflow", titleHtml: "Customize every <span class=\"config-highlight\">stage</span>", text: "Edit each step on the board and adapt check-in, diagnosis, estimates, and approvals to the way your shop actually works." },
        { alt: "Role permissions for each workflow stage", badge: "Step 3: Role permissions", eyebrow: "Access control", titleHtml: "Set permissions by <span class=\"config-highlight\">stage</span>", text: "Choose exactly who can act at each stage and assign the right permissions to managers, technicians, and service advisors." },
        { alt: "Automated notification management", badge: "Step 4: Automated alerts", eyebrow: "Notification center", titleHtml: "Manage <span class=\"config-highlight\">notifications</span>", text: "Configure alerts for the start or completion of a stage, define timing tolerances, and choose which roles receive each notice." },
        { alt: "Repair shop management permissions", badge: "Step 5: Shop management", eyebrow: "Organization-wide control", titleHtml: "Control <span class=\"config-highlight\">shop management permissions</span>", text: "Manage who can view or edit key areas such as administration, repair orders, check-in, and inventory." },
        { alt: "Real-time notifications in Taller Alpha", badge: "Step 6: In-app notifications", eyebrow: "In action", titleHtml: "Receive alerts <span class=\"config-highlight\">in real time</span>", text: "Once configured, your team receives alerts whenever a vehicle changes status or a task is assigned." }
      ]
    },

    recepcionVehicular: {
      titlePrefix: "Vehicle",
      titleAccent: "Check-In Software",
      sliderAriaLabel: "Taller Alpha vehicle check-in workflow",
      dotsAriaLabel: "Vehicle check-in navigation",
      liveExampleLabel: "See Live Example",
      slides: [
        { alt: "Select or create a customer during vehicle check-in", badge: "Vehicle check-in", eyebrow: "Customer management", titleHtml: "Select or create <span class=\"recv-highlight\">customers</span>", text: "Find an existing customer or add a new one in seconds to keep check-in moving without delays." },
        { alt: "Choose the vehicle type during repair shop check-in", badge: "Vehicle type", eyebrow: "Vehicle classification", titleHtml: "Classify the <span class=\"recv-highlight\">vehicle</span>", text: "Identify whether the shop is receiving a car, SUV, motorcycle, or heavy vehicle so the inspection workflow fits the job." },
        { alt: "Vehicle technical details and initial condition", badge: "Vehicle details", eyebrow: "Vehicle profile", titleHtml: "Record its <span class=\"recv-highlight\">initial condition</span>", text: "Capture the license plate, make, mileage, fuel level, and temperature when the vehicle arrives." },
        { alt: "Assign services and parts to the repair order", badge: "Services and parts", eyebrow: "Clear estimates", titleHtml: "Add the requested <span class=\"recv-highlight\">services</span>", text: "Add maintenance work, repairs, or specific products directly to the customer's repair order." },
        { alt: "Collision and body repair services", badge: "Body work", eyebrow: "Body repair details", titleHtml: "Document body and <span class=\"recv-highlight\">paint work</span>", text: "Select the affected panels and define the paint or body repairs required for the vehicle." },
        { alt: "Record deposits and advance payments", badge: "Customer deposits", eyebrow: "Payment control", titleHtml: "Record <span class=\"recv-highlight\">deposits</span>", text: "Register customer deposits or advance payments and keep them connected to the final repair balance." },
        { alt: "Detailed vehicle component inspection", badge: "Interactive check-in", eyebrow: "Interactive inspection", titleHtml: "Inspect vehicle <span class=\"recv-highlight\">components</span>", text: "Record the condition of lights, tires, mirrors, and accessories at drop-off to create a clear baseline." },
        { alt: "Before-and-after repair photos", badge: "Photo evidence", eyebrow: "Visual documentation", titleHtml: "Keep photo evidence <span class=\"recv-highlight\">before and after service</span>", text: "Document the vehicle's condition at check-in and the completed repair to improve transparency with the customer." },
        { alt: "Visual damage mapping on a 360-degree vehicle diagram", badge: "Damage mapping", eyebrow: "360° diagram", titleHtml: "Mark existing <span class=\"recv-highlight\">damage</span>", text: "Identify scratches, dents, and previous damage directly on the vehicle diagram for a more accurate check-in." },
        { alt: "Digital signature for vehicle check-in authorization", badge: "Authorization", eyebrow: "Final validation", titleHtml: "Capture a <span class=\"recv-highlight\">digital signature</span>", text: "Let the customer approve the repair order and check-in terms directly on screen." },
        { alt: "Send the check-in document through WhatsApp", badge: "Send via WhatsApp", eyebrow: "Direct communication", titleHtml: "Share the order through <span class=\"recv-highlight\">WhatsApp</span>", text: "Send the check-in receipt and online tracking link directly to the customer." },
        { alt: "Customer repair status portal", badge: "Online status portal", eyebrow: "Online status portal", titleHtml: "Customers track their car while <span class=\"recv-highlight\">your team focuses on repairs</span>", text: "Customers can check vehicle status from their phone, reducing routine status calls to your shop." }
      ]
    },

    inventario: {
      homeTitlePrefix: "Parts",
      homeTitleAccent: "inventory",
      homeDescription: "Track stock levels and movements in your auto repair shop with inventory software connected to purchasing and sales",
      titlePrefix: "Repair Shop",
      titleAccent: "Inventory Software",
      sliderAriaLabel: "Taller Alpha repair shop inventory and parts control",
      dotsAriaLabel: "Inventory module navigation",
      slides: [
        { alt: "Mobile inventory view for parts, stock, and product details", badge: "Mobile inventory", eyebrow: "On-the-go access", titleHtml: "Check parts <span class=\"inv-highlight\">from anywhere</span>", text: "Review important inventory information from the stockroom, service counter, or away from the business." },
        { alt: "Repair shop inventory software for parts and stock movements", badge: "Parts control", eyebrow: "Repair shop inventory software", titleHtml: "Prevent shortages with <span class=\"inv-highlight\">accurate inventory control</span>", text: "Review on-hand quantities, costs, movements, and parts availability from one place." },
        { alt: "Inventory system with stock levels and replenishment alerts", badge: "Stock and alerts", eyebrow: "Operational control", titleHtml: "Track stock and <span class=\"inv-highlight\">replenishment alerts</span>", text: "Spot slow-moving, unavailable, or critically low products before they delay a repair or sale." },
        { alt: "Physical inventory count with barcode scanning", badge: "Physical count", eyebrow: "Counting and scanning", titleHtml: "Scan barcodes and <span class=\"inv-highlight\">update quantities</span>", text: "Run physical counts with barcode scanning to reduce manual errors and keep recorded stock aligned with the shelf." }
      ]
    },

    puntoVenta: {
      titlePrefix: "Repair Shop",
      titleAccent: "Point-of-Sale Software",
      sliderAriaLabel: "Taller Alpha point-of-sale and payment control for repair shops",
      dotsAriaLabel: "Point-of-sale navigation",
      slides: [
        { alt: "Repair shop point-of-sale software for payments, invoicing, and cash control", badge: "Point of sale", eyebrow: "Payments for repair shops", titleHtml: "Collect payments and invoice <span class=\"pos-highlight\">without unnecessary steps</span>", text: "Sell parts and services, collect payment, and issue receipts or invoices from one screen built for a busy service counter." },
        { alt: "Repair shop POS on desktop and tablet", badge: "Web and tablet", eyebrow: "Operational flexibility", titleHtml: "Sell from a <span class=\"pos-highlight\">desktop or tablet</span>", text: "Serve customers at reception, the parts counter, or checkout while reviewing balances and payment methods." },
        { alt: "Web and mobile point-of-sale system for repair shops", badge: "Web and mobile", eyebrow: "Payments from anywhere", titleHtml: "Invoice and collect payment <span class=\"pos-highlight\">wherever you work</span>", text: "Use the POS from the web or mobile app for parts, services, deposits, and quick sales." },
        { alt: "Fast checkout workflow in Taller Alpha", badge: "Checkout workflow", eyebrow: "Invoice in seconds", titleHtml: "Complete sales <span class=\"pos-highlight\">faster</span>", text: "Select products or services, apply the payment method, and finish the sale with a clear checkout workflow." }
      ]
    },

    gestionaTaller: {
      titlePrefix: "Manage Your Repair Shop with",
      titleAccent: "One Platform",
      sliderAriaLabel: "Taller Alpha modules for managing an auto repair shop",
      dotsAriaLabel: "Repair shop module navigation",
      slides: [
        { alt: "Collision repair software with visual damage tracking", badge: "Collision & body shop", eyebrow: "Taller Alpha ecosystem", titleHtml: "Collision and <span class=\"modulos-highlight\">body shop software</span>", text: "Estimate damage, organize repairs by stage, and keep technicians, progress, and invoicing connected." },
        { alt: "Online vehicle repair status tracking for customers", badge: "Online tracking", eyebrow: "Taller Alpha ecosystem", titleHtml: "Customer <span class=\"modulos-highlight\">status tracking</span>", text: "Let customers check repair progress online and reduce routine calls to the service desk." },
        { alt: "Repair shop inventory software with scanning and physical counts", badge: "Inventory", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Inventory software</span>", text: "Control parts, stock levels, movements, and physical counts in one system." },
        { alt: "Automotive CRM for customers, estimates, and opportunities", badge: "Automotive CRM", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Automotive CRM</span>", text: "Follow up on estimates, organize customer relationships, and keep sales opportunities visible." },
        { alt: "Human resources software for repair shop teams", badge: "Human resources", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Human resources software</span>", text: "Centralize employee records, time off, permissions, and team information." },
        { alt: "Time and attendance software for repair shop employees", badge: "Time & attendance", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Time and attendance</span>", text: "Record clock-ins, clock-outs, and hours worked to improve workforce visibility." },
        { alt: "Accounting software for repair shops", badge: "Accounting", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Accounting software</span>", text: "Track receivables, expenses, income, and key business movements from one platform." },
        { alt: "Online store software for automotive parts and services", badge: "Online store", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Online store software</span>", text: "Publish parts or services online and create another sales channel for your business." },
        { alt: "Repair shop reports and KPIs", badge: "Reports and KPIs", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Reports and KPIs</span>", text: "Review sales, margins, productivity, and profitability with clearer operational data." },
        { alt: "Repair shop point-of-sale software", badge: "Point of sale", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Point-of-sale software</span>", text: "Collect payments for services and parts while keeping customer balances and cash flow organized." },
        { alt: "Electronic invoicing for automotive repair shops", badge: "Electronic invoicing", eyebrow: "Taller Alpha ecosystem", titleHtml: "<span class=\"modulos-highlight\">Electronic invoicing</span>", text: "Issue invoices and receipts through a more organized administrative workflow." }
      ]
    },

    crm: {
      titlePrefix: "Repair Shop",
      titleAccent: "CRM Software",
      sliderAriaLabel: "Automotive CRM and customer follow-up in Taller Alpha",
      dotsAriaLabel: "CRM module navigation",
      slides: [
        { alt: "Repair shop CRM with sales pipeline and estimate follow-up", badge: "Sales pipeline", eyebrow: "CRM software for repair shops", titleHtml: "Follow up and <span class=\"crm-highlight\">convert more estimates</span>", text: "Organize leads, customers, and opportunities in a visual pipeline so your team follows up on time.", ctaLabel: "Contact Sales" },
        { alt: "Automotive CRM with customer and vehicle history", badge: "Customer follow-up", eyebrow: "Customer and vehicle history", titleHtml: "Keep every customer interaction <span class=\"crm-highlight\">organized</span>", text: "Review customer and vehicle history, plan the next action, and keep commercial follow-up visible to the team." }
      ]
    },

    contabilidad: {
      titlePrefix: "Repair Shop",
      titleAccent: "Accounting",
      sliderAriaLabel: "Accounting and financial control for repair shops in Taller Alpha",
      dotsAriaLabel: "Accounting module navigation",
      slides: [
        { alt: "Repair shop accounting dashboard with income, expenses, and receivables", badge: "Accounting software", eyebrow: "Financial control", titleHtml: "Review your <span class=\"acc-highlight\">financial health in real time</span>", text: "See income, expenses, accounts receivable, and key movements from one dashboard." },
        { alt: "Trial balance for repair shops", badge: "Trial balance", eyebrow: "Financial statements", titleHtml: "Verify balances with a <span class=\"acc-highlight\">trial balance</span>", text: "Review whether movements are balanced, identify differences, and export accounting reports." },
        { alt: "Chart of accounts for repair shops", badge: "Chart of accounts", eyebrow: "Account management", titleHtml: "Organize your <span class=\"acc-highlight\">chart of accounts</span>", text: "Maintain a clean structure for classifying movements and configuring accounting parameters." },
        { alt: "Cost centers for repair shops", badge: "Cost centers", eyebrow: "Operational control", titleHtml: "Assign expenses by <span class=\"acc-highlight\">cost center</span>", text: "Distribute costs across areas or business units to understand where resources are being used." },
        { alt: "Accounting period management for repair shops", badge: "Accounting periods", eyebrow: "Period management", titleHtml: "Manage closeouts with <span class=\"acc-highlight\">organized accounting periods</span>", text: "Control accounting years and months through a consistent period-close process." },
        { alt: "Accounting journal types for repair shops", badge: "Journal types", eyebrow: "Accounting classification", titleHtml: "Classify entries with <span class=\"acc-highlight\">journal types</span>", text: "Organize accounting entries so financial activity is easier to review and analyze." }
      ]
    },

    rrhh: {
      titlePrefix: "Repair Shop",
      titleAccent: "Human Resources",
      sliderAriaLabel: "Human resources and payroll module for repair shops",
      dotsAriaLabel: "Human resources module navigation",
      slides: [
        { alt: "Human resources software for repair shops", badge: "Human resources", eyebrow: "HR software for repair shops", titleHtml: "Organize your team with <span class=\"rrhh-highlight\">digital employee management</span>", text: "Centralize employee records, time off, permissions, and work information." },
        { alt: "Repair shop payroll module", badge: "Payroll", eyebrow: "Payroll management", titleHtml: "Organize pay, deductions, and <span class=\"rrhh-highlight\">commissions</span>", text: "Process payroll information with clearer control over employee payments." },
        { alt: "Detailed payroll report", badge: "Payroll reports", eyebrow: "Payroll history", titleHtml: "Review your <span class=\"rrhh-highlight\">payroll history</span>", text: "Track payments, deductions, and payroll activity for every pay period." },
        { alt: "Absence and leave report", badge: "Absences and leave", eyebrow: "Workforce control", titleHtml: "Record absences, late arrivals, and <span class=\"rrhh-highlight\">leave</span>", text: "Keep a structured history of absences and late arrivals for fair, informed decisions." },
        { alt: "Employee termination calculation", badge: "Final settlements", eyebrow: "Employment calculations", titleHtml: "Prepare final settlements with <span class=\"rrhh-highlight\">clearer calculations</span>", text: "Keep termination and other employment calculations organized and documented." },
        { alt: "Employee loans and advances", badge: "Loans and advances", eyebrow: "Internal control", titleHtml: "Manage advances with <span class=\"rrhh-highlight\">scheduled deductions</span>", text: "Track employee loans, advances, installments, and related payroll deductions." },
        { alt: "Mobile HR app for repair shop teams", badge: "Mobile HR", eyebrow: "Mobile access", titleHtml: "Employees review information <span class=\"rrhh-highlight\">from their phone</span>", text: "Give team members mobile access to pay records, hours, and requests." },
        { alt: "Vacation management for repair shops", badge: "Time off", eyebrow: "Team planning", titleHtml: "Manage time off with <span class=\"rrhh-highlight\">better planning</span>", text: "Review requests and available balances while keeping shop coverage visible." },
        { alt: "Employee loan report", badge: "Loan report", eyebrow: "Financial follow-up", titleHtml: "Monitor installments and <span class=\"rrhh-highlight\">outstanding balances</span>", text: "Review each employee's loan activity and related deductions." },
        { alt: "Digital pay statement", badge: "Digital pay statement", eyebrow: "Employee documents", titleHtml: "Share pay statements <span class=\"rrhh-highlight\">without paper</span>", text: "Generate digital pay statements and share them with employees more efficiently." }
      ]
    },

    controlAsistencia: {
      titlePrefix: "Repair Shop",
      titleAccent: "Time & Attendance",
      description:
        "Track clock-ins, clock-outs, overtime, and employee attendance with facial recognition, detailed history, and information ready for HR review.",
      sliderAriaLabel: "Time and attendance module for repair shops",
      dotsAriaLabel: "Time and attendance module navigation",
      slides: [
        { alt: "Facial recognition time clock for repair shop employees", badge: "Facial recognition", eyebrow: "Biometric attendance", titleHtml: "Track attendance with <span class=\"asistencia-highlight\">facial recognition</span>", text: "Technicians, advisors, and office staff can clock in and out from a phone, tablet, or fixed station." },
        { alt: "Anti-fraud Face ID attendance validation", badge: "Face ID", eyebrow: "Operational security", titleHtml: "Prevent buddy punching with <span class=\"asistencia-highlight\">identity validation</span>", text: "Biometric validation confirms that each employee records their own attendance." },
        { alt: "Identified employee attendance confirmation", badge: "Employee identified", eyebrow: "Real-time record", titleHtml: "Connect every punch to the <span class=\"asistencia-highlight\">right employee</span>", text: "Each entry is associated with the correct person for clear records of shifts and breaks." },
        { alt: "Employee portal for attendance and HR requests", badge: "Employee portal", eyebrow: "Team self-service", titleHtml: "Give employees access through the <span class=\"asistencia-highlight\">employee portal</span>", text: "Employees can review attendance records and requests from the app." },
        { alt: "Repair shop attendance history", badge: "Attendance history", eyebrow: "Time tracking", titleHtml: "Review the full <span class=\"asistencia-highlight\">attendance history</span>", text: "Review clock-ins, clock-outs, absences, and records by employee." },
        { alt: "Overtime calculation for repair shop employees", badge: "Overtime", eyebrow: "Time calculation", titleHtml: "Review overtime with <span class=\"asistencia-highlight\">greater accuracy</span>", text: "Identify additional hours and resolve differences before payroll processing." },
        { alt: "Attendance, absence, and leave administration", badge: "Administration", eyebrow: "Schedule management", titleHtml: "Manage attendance, leave, and <span class=\"asistencia-highlight\">irregular punches</span>", text: "Review, justify, and correct records from one centralized panel." },
        { alt: "Repair shop attendance dashboard", badge: "Attendance dashboard", eyebrow: "At-a-glance status", titleHtml: "See team status on an <span class=\"asistencia-highlight\">attendance dashboard</span>", text: "Check who is active, absent, or has a record that needs review." },
        { alt: "Attendance period closeout for payroll", badge: "Attendance closeout", eyebrow: "Payroll connection", titleHtml: "Close periods and prepare hours for <span class=\"asistencia-highlight\">payroll</span>", text: "Consolidate worked hours, overtime, absences, and leave at the end of each period." }
      ]
    },

    tiendaLinea: {
      titlePrefix: "Repair Shop",
      titleAccent: "Online Store",
      description:
        "Publish parts and services in an online store connected to your operation, with a consistent shopping experience across web, mobile, and tablet.",
      sliderAriaLabel: "Repair shop online store with catalog, synced inventory, and mobile shopping",
      dotsAriaLabel: "Online store navigation",
      slides: [
        { alt: "Online store software for repair shop parts and services", badge: "Online store", eyebrow: "Digital sales", titleHtml: "Sell parts and services <span class=\"store-highlight\">beyond business hours</span>", text: "Turn your inventory into a clear online catalog that can receive orders at any time." },
        { alt: "Online store connected to inventory and pricing", badge: "Synced inventory", eyebrow: "Connected operations", titleHtml: "Keep stock, prices, and orders <span class=\"store-highlight\">aligned</span>", text: "Connect parts, quantities, and sales to reduce manual work and overselling." },
        { alt: "Mobile online store for automotive parts", badge: "Mobile shopping", eyebrow: "Buy from a phone", titleHtml: "A catalog built for <span class=\"store-highlight\">mobile customers</span>", text: "Make it easier to browse products, add parts to the cart, and place an order from a smartphone." },
        { alt: "Online catalog for desktop and tablet", badge: "Tablet and desktop", eyebrow: "Multi-device experience", titleHtml: "A professional store for <span class=\"store-highlight\">larger screens</span>", text: "Offer comfortable browsing on tablets and desktops for customers and sales teams comparing parts." }
      ]
    },

    enderezadoPintura: {
      titlePrefix: "Collision &",
      titleAccent: "Body Shop Software",
      sliderAriaLabel: "Collision repair software with visual estimating and repair management",
      dotsAriaLabel: "Collision repair module navigation",
      slides: [
        { alt: "Collision repair software with visual damage selection", badge: "Interactive diagram", eyebrow: "Collision repair module", titleHtml: "Estimate damage with <span class=\"ep-highlight\">greater accuracy</span>", text: "Select affected panels on the vehicle diagram, define paint work, and record the insurer or customer." },
        { alt: "Collision repair workflow management", badge: "Repair management", eyebrow: "Operational control", titleHtml: "Assign technicians and protect <span class=\"ep-highlight\">repair profitability</span>", text: "Organize collision work visually, assign owners, and follow progress from the web or mobile app." }
      ]
    },

    descargaApp: {
      titlePrefix: "Download the",
      titleAccent: "Taller Alpha App",
      description:
        "Get Taller Alpha on the App Store or Google Play, or use it in a web browser to manage repair orders, customers, inventory, and daily operations from any device.",
      sliderAriaLabel: "Ways to download or access Taller Alpha",
      dotsAriaLabel: "App access options navigation",
      slides: [
        { alt: "Download Taller Alpha from the App Store", badge: "App Store", eyebrow: "iPhone app", titleHtml: "Download Taller Alpha <span class=\"download-highlight\">from the App Store</span>", text: "Use Taller Alpha on iPhone to review repair orders, customers, and shop processes wherever you work." },
        { alt: "Download Taller Alpha from Google Play", badge: "Google Play", eyebrow: "Android app", titleHtml: "Take your operation <span class=\"download-highlight\">to Android</span>", text: "Use the Android app to follow shop activity and review important information on the go." },
        { alt: "Use Taller Alpha in a desktop web browser", badge: "Web access", eyebrow: "Browser compatible", titleHtml: "Work from the <span class=\"download-highlight\">web</span>", text: "Manage repair orders, inventory, customers, payments, and reports from a modern desktop browser." }
      ]
    },

    reportes: {
      homeTitlePrefix: "Reports",
      homeTitleAccent: "for your shop",
      homeDescription: "Review repair orders, hours and parts by technician with reports in Taller Alpha auto repair shop software",
      titlePrefix: "Repair Shop",
      titleAccent: "Reporting Software",
      description:
        "Measure performance, understand technician productivity, and document completed work with repair shop reports built for clearer decisions.",
      sliderAriaLabel: "Repair shop reporting with technician performance and PDF reports",
      dotsAriaLabel: "Report navigation",
      slides: [
        { alt: "Repair shop report with technician performance", badge: "Team performance", eyebrow: "Repair shop reporting", titleHtml: "See which technicians <span class=\"rep-highlight\">drive results</span>", text: "Review repair orders, hours worked, and financial contribution by technician." },
        { alt: "Detailed technician report with orders, parts, and time", badge: "Detailed analysis", eyebrow: "Productivity control", titleHtml: "Analyze every job in <span class=\"rep-highlight\">greater detail</span>", text: "See which orders each technician worked on, the time invested, and the parts or tasks involved." },
        { alt: "PDF report of services and installed parts", badge: "PDF report", eyebrow: "Customer transparency", titleHtml: "Document completed services with <span class=\"rep-highlight\">greater clarity</span>", text: "Generate PDF reports listing completed services and installed parts to explain and support the work performed." }
      ]
    },

    dashboard: {
      titlePrefix: "Repair Shop",
      titleAccent: "Dashboard",
      description:
        "Monitor repair orders, productivity, finances, and appointments from a clear dashboard built for faster, better-informed decisions.",
      sliderAriaLabel:
        "Repair shop dashboard with operations, technician performance, finances, and appointments",
      dotsAriaLabel: "Dashboard navigation",
      slides: [
        { alt: "Main repair shop dashboard with key operating metrics", badge: "Overview", eyebrow: "Repair shop dashboard", titleHtml: "See shop operations from <span class=\"dash-highlight\">one dashboard</span>", text: "Review key metrics, current activity, and signals that help your team respond faster." },
        { alt: "Repair order and operational workflow dashboard", badge: "Operational workflow", eyebrow: "Repair order control", titleHtml: "Follow repairs with <span class=\"dash-highlight\">clearer status visibility</span>", text: "Monitor check-in, diagnosis, repair, quality control, and orders ready to invoice." },
        { alt: "Technician dashboard with workload and performance", badge: "Technician performance", eyebrow: "Team productivity", titleHtml: "Understand workload and performance <span class=\"dash-highlight\">by technician</span>", text: "Review assignments, hours, and progress to distribute work and identify bottlenecks." },
        { alt: "Financial dashboard with income and receivables", badge: "Financial metrics", eyebrow: "Business health", titleHtml: "Review income and receivables with <span class=\"dash-highlight\">better context</span>", text: "See income, accounts receivable, active estimates, and other financial signals." },
        { alt: "Appointment dashboard for repair shops", badge: "Appointments", eyebrow: "Daily planning", titleHtml: "Organize the shop schedule <span class=\"dash-highlight\">without losing momentum</span>", text: "Review confirmed and pending appointments alongside vehicles already in process." }
      ]
    }
  }
};

export default en;
