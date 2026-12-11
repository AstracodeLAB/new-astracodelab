import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/hosting-dominio/.
// El proceso y las preguntas frecuentes llegan desde la página, así el schema siempre dice lo mismo que se ve.
export const schemaHostingDominio = ({ pasos, faqs }) => {
  const url = 'https://astracodelab.com/servicios/hosting-dominio/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Gestión de Hosting y Dominio Web",
        "name": "Gestión de hosting y dominio web",
        "description": "Registro del dominio a nombre del cliente, elección y configuración del hosting, instalación del certificado SSL, correo con dominio propio y soporte técnico continuo. La configuración inicial va incluida en los planes de web.",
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
          "audienceType": ["Empresas", "Negocios", "Autónomos", "Startups", "Profesionales", "Emprendedores"],
          "name": "Empresas y profesionales que necesitan hosting y dominio para su web"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Gestión de hosting y dominio",
          "itemListElement": pasos.map((p) => ({
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": p.titulo, "description": p.texto }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Hosting y dominio", "item": url }
        ]
      },
      {
        "@type": "HowTo",
        "name": "Nuestro proceso para gestionar tu hosting y tu dominio",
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
