import { ciudadesEquipo } from '../sitio.js';

// Datos estructurados de /servicios/plataformas-startups-proyectos-educativos/.
// El enfoque, lo que desarrollamos, el proceso y las preguntas frecuentes llegan desde la página,
// así el schema siempre dice lo mismo que se ve.
export const schemaPlataformas = ({ description, beneficios, desarrollos, pasos, faqs }) => {
  const url = 'https://astracodelab.com/servicios/plataformas-startups-proyectos-educativos/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Desarrollo de plataformas web a medida",
        "name": "Desarrollo de plataformas web para startups y proyectos educativos",
        description,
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
          "audienceType": ["Startups", "Proyectos EdTech", "Academias", "Centros de formación", "Proyectos educativos"],
          "name": "Startups y proyectos educativos que necesitan una plataforma digital a medida"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Qué desarrollamos",
          "itemListElement": desarrollos.map((d) => ({
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": d.titulo, "description": d.texto }
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Diseño y desarrollo web", "item": "https://astracodelab.com/servicios/diseno-web/" },
          { "@type": "ListItem", "position": 3, "name": "Plataformas para startups y proyectos educativos", "item": url }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Por qué abordamos este tipo de proyecto de forma diferente",
        "itemListElement": beneficios.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.titulo,
          "description": b.texto
        }))
      },
      {
        "@type": "HowTo",
        "name": "Cómo trabajamos en proyectos de plataforma",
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
