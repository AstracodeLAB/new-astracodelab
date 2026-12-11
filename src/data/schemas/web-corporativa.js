import { planes, precioSchema } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/web-corporativa/.
// Los beneficios, la comparativa con las redes, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaWebCorporativa = ({ beneficios, web, redes, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/web-corporativa/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Diseño de Web Corporativa",
        "name": "Diseño y desarrollo de webs corporativas",
        "description": `Webs corporativas a medida que reflejan la esencia de tu marca y comunican tu mensaje con claridad: diseño exclusivo, estructura optimizada, adaptadas a todos los dispositivos y con soporte tras el lanzamiento. Hasta ${planes.impulso.paginasIncluidas} páginas en el plan Impulso Web.`,
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(planes.impulso.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(planes.impulso.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio de partida (Impulso Web), IVA no incluido"
          },
          url
        },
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
          "audienceType": ["Empresas", "Pymes", "Autónomos", "Organizaciones", "Startups"],
          "name": "Empresas y organizaciones que quieren reforzar su presencia digital"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de web corporativa",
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
          { "@type": "ListItem", "position": 2, "name": "Diseño y desarrollo web", "item": "https://astracodelab.com/servicios/diseno-web/" },
          { "@type": "ListItem", "position": 3, "name": "Web corporativa", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué tu empresa necesita una web corporativa profesional",
        "itemListElement": beneficios.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.titulo,
          "description": b.texto
        }))
      },
      {
        "@type": "ItemList",
        "name": "Tu web corporativa: el centro de operaciones digital",
        "itemListElement": web.map((w, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": w.titulo,
          "description": w.texto
        }))
      },
      {
        "@type": "ItemList",
        "name": "Las redes sociales: el conector social",
        "itemListElement": redes.map((r, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": r.titulo,
          "description": r.texto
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
