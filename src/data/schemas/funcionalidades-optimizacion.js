import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/funcionalidades-optimizacion-web/.
// Las funcionalidades, la optimización y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaFuncionalidadesOptimizacion = ({ funcionalidades, optimizacion, faqs }) => {
  const url = 'https://astracodelab.com/servicios/funcionalidades-optimizacion-web/';
  const site = 'https://astracodelab.com';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Funcionalidades y optimización web",
        "name": "Funcionalidades y optimización web",
        "description": "Funcionalidades para tu web (sistemas de reservas, web multilingüe, accesibilidad WCAG, carta digital, chat online) y optimización técnica: velocidad de carga, diseño responsive y SEO técnico.",
        url,
        "provider": {
          "@type": "Organization",
          "@id": "https://astracodelab.com#AstracodeLAB",
          "name": "AstracodeLAB",
          "url": "https://astracodelab.com",
          "logo": "https://astracodelab.com/logoColor.svg",
          "areaServed": "ES",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "ES",
            "addressLocality": ciudadesEquipo
          },
          "sameAs": [
            "https://www.linkedin.com/company/astracodelab",
            "https://www.instagram.com/astracodelab"
          ]
        },
        "areaServed": {
          "@type": "Country",
          "name": "Spain"
        },
        "audience": {
          "@type": "Audience",
          "audienceType": ["Empresas", "Negocios online", "Tiendas online", "Startups", "Autónomos", "Organizaciones"],
          "name": "Negocios que quieren potenciar su web con funcionalidades y optimización técnica"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Funcionalidades y optimización web",
          "itemListElement": [...funcionalidades, ...optimizacion].map((f) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": f.titulo,
              "description": f.texto,
              ...(f.href ? { "url": `${site}${f.href}` } : {})
            }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Funcionalidades y optimización web", "item": url }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.aText ?? f.a }
        }))
      }
    ]
  };
};
