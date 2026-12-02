import { planes, precioSchema } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/landing-page/.
// Los beneficios, los casos de uso, los elementos incluidos y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaLandingPage = ({ beneficios, casos, elementos, faqs }) => {
  const url = 'https://astracodelab.com/servicios/landing-page/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Diseño de Landing Pages",
        "name": "Diseño y desarrollo de landing pages",
        "description": "Landing pages a medida con un único objetivo: convertir visitas en clientes. Mensaje claro, una sola llamada a la acción, formularios optimizados y diseño adaptado a todos los dispositivos. Textos, accesibilidad y SEO técnico incluidos.",
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(planes.landing.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(planes.landing.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio de partida (Landing Page), IVA no incluido"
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
          "audienceType": ["Empresas", "Negocios online", "Startups", "Emprendedores", "Autónomos"],
          "name": "Negocios que quieren convertir visitas en clientes con campañas de marketing"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de landing pages",
          "itemListElement": elementos.map((e) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": e.opcional ? `${e.titulo} (opcional)` : e.titulo,
              "description": e.texto
            }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Diseño y desarrollo web", "item": "https://astracodelab.com/servicios/diseno-web/" },
          { "@type": "ListItem", "position": 3, "name": "Landing pages", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué tu negocio necesita una landing page profesional",
        "itemListElement": beneficios.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.titulo,
          "description": b.texto
        }))
      },
      {
        "@type": "ItemList",
        "name": "Cuándo necesitas una landing page",
        "itemListElement": casos.map((c, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": c.titulo,
          "description": c.texto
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
