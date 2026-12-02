import { extras, precioSchema } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/web-multilingue/.
// Los beneficios, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaWebMultilingue = ({ beneficios, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/web-multilingue/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Diseño de Webs Multilingües",
        "name": "Diseño y desarrollo de webs multilingües",
        "description": "Webs en varios idiomas con estructura multilingüe optimizada, configuración para buscadores internacionales, selector de idiomas y la misma velocidad en cada versión.",
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(extras.idiomaAdicional.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(extras.idiomaAdicional.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio por cada idioma adicional, IVA no incluido"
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
          "audienceType": [
            "Empresas internacionales",
            "Negocios exportadores",
            "Startups globales",
            "Hoteles y turismo",
            "E-commerce internacional",
            "Organizaciones multinacionales"
          ],
          "name": "Negocios que quieren llegar a otros mercados o atender a clientes que hablan otros idiomas"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de webs multilingües",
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
          { "@type": "ListItem", "position": 3, "name": "Web multilingüe", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué necesitas una web multilingüe",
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
