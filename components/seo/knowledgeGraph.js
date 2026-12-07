import { navigationItems, siteMeta } from "../siteData";

const absoluteUrl = (path = "/") => {
  if (path.startsWith("http")) return path;
  return `${siteMeta.siteUrl}${path === "/" ? "" : path}`;
};

const serviceAreas = [
  "Bonneville",
  "Cluses",
  "Scionzier",
  "Marnaz",
  "Marignier",
  "Ayse",
  "Vougy",
  "Contamine-sur-Arve",
  "La Roche-sur-Foron",
  "Saint-Pierre-en-Faucigny",
  "Sallanches",
  "Passy",
  "Chamonix",
  "Megève",
  "La Clusaz",
  "Morzine",
  "Avoriaz",
  "Les Gets",
  "Annecy",
  "Annemasse",
  "Genève",
  "Haute-Savoie",
  "Vallée de l'Arve",
];

const knowledgeTopics = [
  "Transport aéroport Genève",
  "Transfert stations de ski Haute-Savoie",
  "Taxi longue distance",
  "Taxi Bonneville",
  "Taxi Haute-Savoie",
];

const offerCatalog = [
  {
    name: "Transport aéroport et gares",
    itemListElement: [
      "Aéroport de Genève",
      "Gare de Genève Cornavin",
      "Gare d'Annemasse",
      "Gare de Cluses",
    ],
  },
  {
    name: "Trajets montagne et longues distances",
    itemListElement: [
      "La Clusaz",
      "Morzine",
      "Avoriaz",
      "Les Gets",
      "Chamonix",
      "Megève",
      "Flaine",
      "Annecy",
      "Genève",
    ],
  },
  {
    name: "Transport organisé",
    itemListElement: [
      "Transport scolaire",
      "Trajets entreprise",
      "Transport privé",
      "Trajets réguliers",
    ],
  },
];

const navigationSchema = {
  "@context": "https://schema.org",
  "@type": "SiteNavigationElement",
  name: navigationItems.map((item) => item.label),
  url: navigationItems.map((item) => absoluteUrl(item.href)),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteMeta.siteUrl}/#website`,
  name: siteMeta.siteName,
  url: siteMeta.siteUrl,
  inLanguage: "fr-FR",
  publisher: {
    "@id": `${siteMeta.siteUrl}/#business`,
  },
  about: knowledgeTopics.map((name) => ({
    "@type": "Thing",
    name,
  })),
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "TaxiService"],
  "@id": `${siteMeta.siteUrl}/#business`,
  name: siteMeta.brand,
  url: siteMeta.siteUrl,
  image: absoluteUrl(siteMeta.logoImage),
  logo: absoluteUrl(siteMeta.logoImage),
  telephone: siteMeta.phoneDisplay,
  email: siteMeta.email,
  priceRange: "Sur devis",
  areaServed: serviceAreas.map((name) => ({
    "@type": "Place",
    name,
  })),
  knowsAbout: knowledgeTopics,
  availableLanguage: ["fr"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Catalogue de services Taxi du Môle",
    itemListElement: offerCatalog.map((catalog) => ({
      "@type": "OfferCatalog",
      name: catalog.name,
      itemListElement: catalog.itemListElement.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          areaServed: "Haute-Savoie",
          provider: {
            "@id": `${siteMeta.siteUrl}/#business`,
          },
        },
      })),
    })),
  },
};

export const baseStructuredData = [
  websiteSchema,
  businessSchema,
  navigationSchema,
];

export const buildPageSchema = ({ title, description, path = "/", type = "WebPage" }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  name: title,
  description,
  url: absoluteUrl(path),
  isPartOf: {
    "@id": `${siteMeta.siteUrl}/#website`,
  },
  provider: {
    "@id": `${siteMeta.siteUrl}/#business`,
  },
});

export const buildBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.href),
  })),
});
