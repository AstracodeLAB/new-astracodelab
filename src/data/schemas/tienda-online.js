import { planes, precioSchema } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/tienda-online/.
// Los beneficios, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaTiendaOnline = ({ beneficios, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/tienda-online/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Diseño de Tiendas Online y E-commerce",
        "name": "Diseño y desarrollo de tiendas online",
        "description": `Tiendas online a medida para pymes y autónomos: diseño personalizado, catálogo de productos, pasarelas de pago seguras, adaptadas a todos los dispositivos y con formación para gestionarlas. Precio de partida para tiendas de hasta ${planes.ecommerce.productosIncluidos} productos.`,
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(planes.ecommerce.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(planes.ecommerce.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": `Precio de partida (E-commerce, hasta ${planes.ecommerce.productosIncluidos} productos), IVA no incluido`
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
          "audienceType": ["Pymes", "Autónomos", "Pequeños comercios", "Emprendedores", "Negocios retail", "Marcas emergentes"],
          "name": "Pymes y autónomos que quieren vender online"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de tiendas online",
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
          { "@type": "ListItem", "position": 3, "name": "Tienda online", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué necesitas una tienda online profesional",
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
