import { planes, precioSchema, desdeTexto } from '../precios.js';
// Datos estructurados de las páginas locales (Castellón, Málaga).
// La dirección solo lleva ciudad y región: la dirección completa se añade
// cuando esté confirmada y coincida con la ficha de Google Business.
export const schemaLocal = ({ slug, nombre, descripcion, ciudad, region, provincia, lat, lng, faqs }) => {
  const url = `https://astracodelab.com/${slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${url}#servicio`,
        name: nombre,
        description: descripcion,
        url,
        telephone: '+34-623-752-940',
        email: 'info@astracodelab.com',
        priceRange: desdeTexto,
        image: 'https://astracodelab.com/og_astracode.png',
        address: { '@type': 'PostalAddress', addressLocality: ciudad, addressRegion: region, addressCountry: 'ES' },
        geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
        areaServed: [
          { '@type': 'City', name: ciudad },
          { '@type': 'State', name: provincia },
        ],
        sameAs: ['https://www.linkedin.com/company/astracodelab', 'https://www.instagram.com/astracodelab'],
        parentOrganization: { '@type': 'Organization', '@id': 'https://astracodelab.com/#organization', name: 'AstracodeLAB', url: 'https://astracodelab.com/' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://astracodelab.com/' },
          { '@type': 'ListItem', position: 2, name: `Diseño web en ${ciudad}`, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs
          .filter((f) => !f.confirmar)
          .map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.aText ?? f.a },
          })),
      },
    ],
  };
};
