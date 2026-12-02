import { desdeTexto } from '../precios.js';
import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/diseno-web/.
// Los servicios, los beneficios, las ventajas, el proceso y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaDisenoWeb = ({ servicios, beneficios, ventajas, pasos, faqs }) => {
  const url = 'https://astracodelab.com/servicios/diseno-web/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "name": "AstracodeLAB - Estudio de diseño y desarrollo web",
        "description": "Estudio de diseño y desarrollo web a medida en España. Creamos páginas web rápidas, accesibles y preparadas para buscadores que convierten visitas en clientes.",
        url,
        "priceRange": desdeTexto,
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
          "sameAs": ["https://www.linkedin.com/company/astracodelab", "https://www.instagram.com/astracodelab"]
        },
        "areaServed": {
          "@type": "Country",
          "name": "Spain"
        },
        "audience": {
          "@type": "Audience",
          "audienceType": ["Empresas", "Negocios", "Autónomos", "Profesionales independientes", "Creativos", "Startups"],
          "name": "Empresas y profesionales que buscan presencia digital profesional"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Servicios de diseño y desarrollo web",
          "itemListElement": servicios.map((s) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": s.titulo,
              "description": s.texto,
              ...(s.href && { "url": `https://astracodelab.com${s.href}` })
            }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Diseño y desarrollo web", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué necesitas una página web",
        "itemListElement": beneficios.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.titulo,
          "description": b.texto
        }))
      },
      {
        "@type": "ItemList",
        "name": "Qué ganas al elegir AstracodeLAB",
        "itemListElement": ventajas.map((v, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": v.titulo,
          "description": v.texto
        }))
      },
      {
        "@type": "HowTo",
        "name": "Etapas del desarrollo de una página web en AstracodeLAB",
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
