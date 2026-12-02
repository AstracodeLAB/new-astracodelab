import { extras, precioSchema } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/sistemas-de-reservas/.
// Los beneficios, lo que incluye y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaSistemasReservas = ({ beneficios, incluye, faqs }) => {
  const url = 'https://astracodelab.com/servicios/sistemas-de-reservas/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Sistemas de Reservas Online",
        "name": "Sistemas de reservas online para tu web",
        "description": "Sistemas de reservas online integrados en tu web: tus clientes reservan a cualquier hora, con confirmaciones y recordatorios automáticos, pagos seguros y sincronización con Google Calendar u Outlook.",
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(extras.reservas.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(extras.reservas.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio de partida del sistema de reservas, IVA no incluido"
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
            "Gimnasios",
            "Centros de belleza",
            "Clínicas de salud",
            "Consultorías",
            "Instructores",
            "Peluquerías",
            "Servicios de alquiler",
            "Abogados",
            "Negocios con citas"
          ],
          "name": "Negocios que gestionan citas, clases, eventos o servicios con disponibilidad limitada"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué incluye nuestro servicio de sistemas de reservas",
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
          { "@type": "ListItem", "position": 3, "name": "Sistemas de reservas", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué tu negocio necesita un sistema de reservas online",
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
