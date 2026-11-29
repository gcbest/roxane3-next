import { accreditations, allResources, founder, publications, services, site, videos } from "./site.js";

export const SITE_URL = "https://practicalpsychologyconsultancy.com";

export const defaultSeoImage = "/assets/images/work-meeting.jpg";

export const pageMetadata = [
  {
    path: "/",
    markdownPath: "/index.md",
    label: "Home",
    title: `${site.name} | Workplace Psychology Consultancy`,
    description:
      "Evidence-based workplace psychology consultancy for worker well-being, mental health, leadership development, research, and organisational effectiveness.",
    summary:
      "Overview of Practical Psychology Consultancy's evidence-led support for organisations, teams, and individuals.",
    priority: "1.0",
  },
  {
    path: "/about/",
    markdownPath: "/about.md",
    label: "About",
    title: `About | ${site.name}`,
    description:
      "Learn about Practical Psychology Consultancy Ltd and Dr. Roxane Gervais, including evidence-based organisational support, research, assessment, and workplace well-being expertise.",
    summary:
      "Background on the consultancy, Dr. Roxane Gervais, and the team's evidence-based approach to organisational support.",
    priority: "0.8",
  },
  {
    path: "/services/",
    markdownPath: "/services.md",
    label: "Services",
    title: `Services | ${site.name}`,
    description:
      "Business support, research and survey design, work-related stress support, menopause workshops, and leadership development for organisations.",
    summary:
      "Consultancy services covering organisational support, workplace stress, menopause, leadership, and research design.",
    priority: "0.9",
  },
  {
    path: "/resources/",
    markdownPath: "/resources.md",
    label: "Resources",
    title: `Resources | ${site.name}`,
    description:
      "Download Practical Psychology Consultancy PDFs on personal leadership, work stressors, coaching outcomes, and work effectiveness.",
    summary:
      "Downloadable PDF resources for leadership, mental health, coaching outcomes, and work effectiveness.",
    priority: "0.7",
  },
  {
    path: "/publications/",
    markdownPath: "/publications.md",
    label: "Publications",
    title: `Publications | ${site.name}`,
    description:
      "Published occupational safety, health, and workplace psychology articles by Dr. Roxane Gervais on psychosocial risks, worker participation, recovery, presenteeism, and work culture.",
    summary:
      "Selected articles on psychosocial risks, work-related violence, worker participation, detachment, presenteeism, and workaholism.",
    priority: "0.7",
  },
  {
    path: "/contact/",
    markdownPath: "/contact.md",
    label: "Contact",
    title: `Contact | ${site.name}`,
    description:
      "Contact Practical Psychology Consultancy Ltd in Kingston-Upon-Hull for workplace psychology, organisational consultancy, research, and well-being support.",
    summary:
      "Office address, phone, email, contact form, and map for Practical Psychology Consultancy Ltd.",
    priority: "0.8",
  },
];

export const pageMetaByPath = Object.fromEntries(pageMetadata.map((page) => [page.path, page]));

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).href;
}

export function normalizePath(pathname = "/") {
  if (pathname === "/") return pathname;
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function getPageMeta(pathname = "/") {
  return pageMetaByPath[normalizePath(pathname)] ?? pageMetaByPath["/"];
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

export function getOrganizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/assets/images/practicalpsychologyconsultancy_logo.png"),
    image: absoluteUrl(defaultSeoImage),
    description: site.description,
    slogan: site.tagline,
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      ...site.postalAddress,
    },
    hasMap: site.mapUrl,
    areaServed: site.areaServed.map((area) =>
      area === "United Kingdom" ? { "@type": "Country", name: area } : area,
    ),
    founder: {
      "@id": FOUNDER_ID,
    },
    sameAs: site.socials.map((social) => social.href),
    knowsAbout: [
      "Workplace psychology",
      "Organisational development",
      "Worker well-being",
      "Work-related stress",
      "Leadership development",
      "Research and survey design",
      "Psychological assessment",
    ],
  };
}

export function getFounderSchema() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: founder.name,
    jobTitle: founder.jobTitle,
    description: founder.description,
    image: absoluteUrl(founder.image),
    url: absoluteUrl("/about/"),
    worksFor: {
      "@id": ORGANIZATION_ID,
    },
    sameAs: founder.sameAs,
    knowsAbout: founder.knowsAbout,
    hasCredential: accreditations.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      name: credential.name,
      credentialCategory: credential.credentialCategory,
      recognizedBy: {
        "@type": "Organization",
        name: credential.issuer,
        url: credential.issuerUrl,
      },
    })),
  };
}

export function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.name,
    url: SITE_URL,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-GB",
  };
}

export function getWebPageSchema(meta) {
  return {
    "@type": meta.path === "/about/" ? "ProfilePage" : "WebPage",
    "@id": `${absoluteUrl(meta.path)}#webpage`,
    url: absoluteUrl(meta.path),
    name: meta.title,
    description: meta.description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": ORGANIZATION_ID,
    },
    ...(meta.path === "/about/" ? { mainEntity: { "@id": FOUNDER_ID } } : {}),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(defaultSeoImage),
    },
    inLanguage: "en-GB",
  };
}

export function getBreadcrumbSchema(meta) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/"),
    },
  ];

  if (meta.path !== "/") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: meta.label,
      item: absoluteUrl(meta.path),
    });
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(meta.path)}#breadcrumb`,
    itemListElement: items,
  };
}

export function getPageSpecificSchemas(meta) {
  if (meta.path === "/services/") {
    return [
      {
        "@type": "OfferCatalog",
        "@id": `${absoluteUrl("/services/")}#services`,
        name: "Workplace psychology consultancy services",
        itemListElement: services.map((service, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: {
              "@id": ORGANIZATION_ID,
            },
          },
        })),
      },
    ];
  }

  if (meta.path === "/about/") {
    return videos.map((video) => ({
      "@type": "VideoObject",
      "@id": `${absoluteUrl("/about/")}#video-${video.id}`,
      name: video.title,
      description: `${video.title} (YouTube, ${video.channel}). Workplace well-being video listed on the ${site.name} About page.`,
      uploadDate: video.uploadDate,
      thumbnailUrl: video.thumbnailUrl,
      embedUrl: video.embedUrl,
      url: video.watchUrl,
      author: {
        "@type": "Organization",
        name: video.channel,
      },
      isPartOf: {
        "@id": `${absoluteUrl("/about/")}#webpage`,
      },
    }));
  }

  if (meta.path === "/resources/") {
    return [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/resources/")}#resources`,
        name: "Workplace psychology resources",
        hasPart: allResources.map((resource) => ({
          "@type": "DigitalDocument",
          name: resource.title,
          description: resource.summary,
          about: {
            "@type": "Thing",
            name: resource.category,
          },
          url: absoluteUrl(resource.url),
          encodingFormat: "application/pdf",
          inLanguage: "en-GB",
          copyrightYear: Number(resource.published),
          author: {
            "@id": ORGANIZATION_ID,
          },
        })),
      },
    ];
  }

  if (meta.path === "/publications/") {
    return [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/publications/")}#publications`,
        name: "Workplace psychology publications",
        hasPart: publications.map((publication) => ({
          "@type": "ScholarlyArticle",
          headline: publication.title,
          description: publication.description,
          url: publication.url,
          author: {
            "@id": FOUNDER_ID,
          },
          publisher: {
            "@type": "Organization",
            name: publication.source,
          },
        })),
      },
    ];
  }

  if (meta.path === "/contact/") {
    return [
      {
        "@type": "ContactPage",
        "@id": `${absoluteUrl("/contact/")}#contact`,
        name: "Contact Practical Psychology Consultancy",
        url: absoluteUrl("/contact/"),
        mainEntity: {
          "@id": ORGANIZATION_ID,
        },
      },
    ];
  }

  return [];
}
