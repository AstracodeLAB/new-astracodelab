
// Datos estructurados de /servicios/accesibilidad-web/.
// Los beneficios, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaAccesibilidadWeb = ({ beneficios, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/accesibilidad-web/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Diseño de Webs Accesibles (WCAG)",
        "name": "Accesibilidad web según las pautas WCAG",
        "description": "Diseño y desarrollo de webs accesibles siguiendo las pautas WCAG: navegación sin ratón, textos alternativos, contraste y tipografía legibles y estructura semántica, para que cualquier persona pueda usar tu web.",
        url,
        "provider": {
          "@type": "Organization",
          "@id": "https://astracodelab.com#AstracodeLAB",
          "name": "AstracodeLAB",
          "url": "https://astracodelab.com",
          "logo": "https://astracodelab.com/logoColor.svg",
          "areaServed": "ES",
          "sameAs": ["https://www.linkedin.com/company/astracodelab", "https://www.instagram.com/astracodelab"]
        },
        "areaServed": {
          "@type": "Country",
          "name": "Spain"
        },
        "audience": {
          "@type": "Audience",
          "audienceType": ["Entidades públicas", "Empresas", "ONGs", "Startups", "Autónomos", "Pymes"],
          "name": "Empresas y organizaciones que quieren una web accesible para todo el mundo"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de diseño web accesible",
          "itemListElement": incluye.map((e) => ({
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": e.titulo, "description": e.texto }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Funcionalidades y optimización web", "item": "https://astracodelab.com/servicios/funcionalidades-optimizacion-web/" },
          { "@type": "ListItem", "position": 3, "name": "Accesibilidad web", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué tu negocio necesita una web accesible",
        "itemListElement": beneficios.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.titulo,
          "description": b.texto
        }))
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
