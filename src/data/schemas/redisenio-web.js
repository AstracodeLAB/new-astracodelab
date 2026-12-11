import { ciudadesEquipo } from '../sitio.js';
import { planes, precioSchema } from '../precios.js';

// Datos estructurados de /servicios/redisenio-web/.
// Las señales, los pasos y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaRedisenioWeb = ({ senales, pasos, faqs }) => {
  const url = 'https://astracodelab.com/servicios/redisenio-web/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Rediseño Web",
        "name": "Rediseño web sin perder posicionamiento",
        "description": "Rediseño de webs existentes sin empezar de cero: diseño actual, rápida en el móvil y propiedad del cliente. Se conservan los contenidos y el dominio, y se redirigen las direcciones que cambian para no perder posicionamiento.",
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(planes.rediseno.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(planes.rediseno.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio de partida (Rediseño web), IVA no incluido"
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
          "audienceType": ["Autónomos", "Pymes", "Negocios con web obsoleta"],
          "name": "Negocios con una web que ya no funciona como debería"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Diseño y desarrollo web", "item": "https://astracodelab.com/servicios/diseno-web/" },
          { "@type": "ListItem", "position": 3, "name": "Rediseño web", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Señales de que tu web necesita un rediseño",
        "itemListElement": senales.map((s, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": s.titulo,
          "description": s.texto
        }))
      },
      {
        "@type": "HowTo",
        "name": "Proceso de rediseño web en AstracodeLAB",
        "step": pasos.map((p, i) => ({
          "@type": "HowToStep",
          "position": i + 1,
          "name": p.titulo,
          "text": p.texto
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
