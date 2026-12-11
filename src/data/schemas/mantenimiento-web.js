import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/mantenimiento-web/.
// Los beneficios, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaMantenimientoWeb = ({ beneficios, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/mantenimiento-web/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Mantenimiento y soporte web",
        "name": "Mantenimiento y soporte web",
        "description": "Mantenimiento web mensual: actualización del sistema, revisión de enlaces rotos, velocidad de carga optimizada, soporte técnico prioritario y pequeños cambios de contenido sin coste adicional.",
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
          "audienceType": ["Empresas", "Negocios online", "Tiendas online", "Autónomos", "Startups", "Organizaciones"],
          "name": "Negocios que quieren su web segura, actualizada y funcionando bien"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluyen nuestros planes de mantenimiento y soporte web",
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
          { "@type": "ListItem", "position": 2, "name": "Mantenimiento web", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué tu web necesita mantenimiento y soporte profesional",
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
