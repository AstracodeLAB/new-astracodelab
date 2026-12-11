import { extras, precioSchema } from '../precios.js';

// Datos estructurados de /servicios/cartas-digitales-restaurantes/.
// Las preguntas frecuentes llegan desde la página, así el schema dice lo mismo que se ve.
export const schemaCartasDigitales = ({ faqs }) => {
  const url = 'https://astracodelab.com/servicios/cartas-digitales-restaurantes/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "Carta digital para restaurantes",
        "name": "Carta digital para restaurantes con código QR",
        "description": "Carta digital a medida para restaurantes, bares y cafeterías: se abre con un código QR, en varios idiomas, con los alérgenos de cada plato y precios que se cambian al momento. Incluye 2 idiomas.",
        url,
        "offers": {
          "@type": "Offer",
          "price": precioSchema(extras.cartaDigital.precio),
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": precioSchema(extras.cartaDigital.precio),
            "priceCurrency": "EUR",
            "valueAddedTaxIncluded": false,
            "description": "Precio de partida de la carta digital (incluye 2 idiomas), IVA no incluido"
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
          "sameAs": ["https://www.linkedin.com/company/astracodelab", "https://www.instagram.com/astracodelab"]
        },
        "areaServed": {
          "@type": "Country",
          "name": "Spain"
        },
        "audience": {
          "@type": "Audience",
          "audienceType": ["Restaurantes", "Cafeterías", "Bares", "Hoteles con restaurante", "Negocios de hostelería"],
          "name": "Restaurantes y negocios de hostelería"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://astracodelab.com/" },
          { "@type": "ListItem", "position": 2, "name": "Funcionalidades y optimización web", "item": "https://astracodelab.com/servicios/funcionalidades-optimizacion-web/" },
          { "@type": "ListItem", "position": 3, "name": "Cartas digitales para restaurantes", "item": url }
        ]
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
