import { planes, precioSchema, desdeTexto } from '../precios.js';
const url = 'https://astracodelab.com/diseno-web-espana/';

export const schemaDisenoWebEspana = (faqs) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${url}#servicio`,
      name: 'AstracodeLAB - Diseño web para toda España',
      description:
        'Estudio de diseño y desarrollo web que trabaja en remoto con negocios de toda España. Webs a medida, sin plantillas y sin tecnicismos.',
      url,
      telephone: '+34-623-752-940',
      email: 'info@astracodelab.com',
      priceRange: desdeTexto,
      image: 'https://astracodelab.com/og_astracode.png',
      areaServed: { '@type': 'Country', name: 'España' },
      provider: {
        '@type': 'Organization',
        '@id': 'https://astracodelab.com#AstracodeLAB',
        name: 'AstracodeLAB',
        url: 'https://astracodelab.com',
        logo: 'https://astracodelab.com/logoColor.svg',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://astracodelab.com/' },
        { '@type': 'ListItem', position: 2, name: 'Diseño web para toda España', item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.aText },
      })),
    },
  ],
});
