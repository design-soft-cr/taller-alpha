import type { BlogCopy } from "./es";

/**
 * Traducción inglesa de la interfaz del blog.
 * Adaptada al vocabulario del sector en EE. UU. (repair orders, estimates,
 * parts inventory), no traducida literalmente.
 */
const en: BlogCopy = {
  seo: {
    title: "Auto Repair Shop Blog | Taller Alpha",
    description:
      "Practical guides for running an auto repair shop: repair orders, parts inventory, scheduling, labor rates, KPIs, and shop technology.",
    keywords:
      "auto repair shop blog, auto shop management, repair orders, parts inventory, auto repair shop software, shop management tips",
    ogImageAlt: "Taller Alpha blog for auto repair shops",
    collectionName: "Taller Alpha Blog",
    collectionDescription:
      "Guides, ideas, and practical resources for running an auto repair shop, improving day-to-day operations, and getting more out of shop technology.",
    aboutName: "Auto repair shop management"
  },

  index: {
    heroTitle: "The Taller Alpha Blog",
    heroSubtitle:
      "Practical ideas and guides for running a better shop with technology, data and clearer processes.",
    kicker: "Knowledge center",
    heading: "Latest from the blog",
    postsLabel: "Articles",
    countSingular: "article",
    countPlural: "articles",
    searchLabel: "Search articles",
    searchPlaceholder: "Search by topic, feature, or question",
    clearSearch: "Clear search",
    emptyHint: "Try a shorter phrase, or terms like inventory, repair orders or invoicing.",
    emptyResults: "No articles match those words",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    readMore: "Read article"
  },

  article: {
    tocLabel: "In this guide",
    relatedTitle: "Related guides",
    tocAria: "Article contents",
    backToBlog: "Back to the blog",
    whatsappSupport: "Support on WhatsApp",
    ctaTitle: "See Taller Alpha running your own shop workflow",
    ctaDescription: "Let's talk through your operation and walk a real repair order end to end, from check-in to invoicing.",
    ctaButton: "Request a demo",
    whatsappMessage:
      "Hi, I found Taller Alpha through your blog and would like to request a demo of the software.",
    publishedLabel: "Published",
    updatedLabel: "Updated"
  },

  dateLocale: "en-US"
};

export default en;
