// Reseñas de Google mostradas en la web.
// Fuente única: la portada y las páginas locales leen de aquí.
// Copiadas tal cual de la ficha de Google. Más adelante este archivo
// se podrá rellenar automáticamente desde la API sin tocar las páginas.
//
// ─── CÓMO AÑADIR UNA RESEÑA ──────────────────────────────────────────
// Copia esta plantilla al final de la lista (antes del `];`) y rellénala:
//
//   {
//     nombre: 'Nombre tal cual sale en Google',
//     rating: 5,                    // estrellas, de 1 a 5
//     fecha: 'Hace 2 meses',        // opcional: si no la pones, no se muestra
//     testimonial: 'Texto de la reseña copiado de Google.',  // si solo dejó estrellas, quita esta línea
//     destacada: true,              // opcional: degradado violeta en el carrusel de la home
//   },
//
// Qué pasa automáticamente al añadirla:
//   · Aparece en el carrusel de la home (TestimonialMarquee).
//   · La nota media de la píldora («5,0 ★★★★★») se recalcula con esta lista.
//   · Con 6 reseñas o más, el carrusel pasa a dos filas en tablet y escritorio
//     (en móvil siempre es una sola fila).
// Ojo: las 3 primeras de la lista son también las que salen en las páginas
// de servicios, en Barcelona y en España (ZonaComun).
// Castellón y Málaga eligen las suyas por nombre, con `elegir` en <ZonaComun bloque='resenas'>.
// Para ocultar una reseña sin borrarla, coméntala con // delante de cada línea.
// ─────────────────────────────────────────────────────────────────────
export const googleReviewsUrl = 'https://www.google.com/search?q=Astracodelab+Rese%C3%B1as';

export const resenas = [
  {
    nombre: 'Roji M',
    rating: 5,
    fecha: 'Hace 11 meses',
    destacada: true,
    testimonial:
      'Muy contenta con el trabajo de esta empresa. Les di el contacto para un familiar y ha quedado encantado. Estuvieron en todo momento en contacto, supieron plasmar sus ideas y, además, aportaron mucha creatividad al proyecto. También me dice que son encantadoras y que, desde el primer momento, ya sabía que estaba en buenas manos. Las volveré a recomendar sin duda.',
  },
  {
    nombre: 'Helena Heras',
    rating: 5,
    testimonial:
      'Ha sido genial trabajar con el equipo AstraCodeLab. Desde el principio han mostrado una gran profesionalidad y han cumplido con todo lo acordado y plazos propuestos.Su implicación en el proyecto ha hecho obtener un diseño de la web maravilloso. Nos encanta el resultado.Sin duda cuento con ellas para futuros trabajos.',
  },
  {
    nombre: 'Alex N',
    rating: 5,
    fecha: 'Hace 11 meses',
    testimonial:
      'Muy satisfecho con el resultado obtenido, la web que me han diseñado funciona estupendamente y a un precio muy competitivo. El trato recibido estupendo, no se puede ser más profesional.',
  },
  {
    nombre: 'Thais Hidalgo',
    rating: 5,
    fecha: 'Hace 4 meses',
    destacada: true,
    testimonial:
      'Las chicas son estupendas. Atentas y profesionales. Adaptan perfectamente tus ideas a la web. 100% recomendables!!',
  },
  {
    nombre: 'Elisa Martin-Caro Zapardiel',
    rating: 5,
    testimonial:
      'La experiencia con Astracodelab está siendo fantástica. Acompañan tu proyecto con una gran atención, flexibilidad, disponibilidad, haciendo propuestas interesantes y buscando responder de la mejor manera a las exigencias del proyecto. El hecho de que propongan un servicio de accesibilidad web me parece algo fundamental.',
  },
  {
    nombre: 'Secretaría Sodepaz',
    rating: 5,
    fecha: 'Hace 3 meses',
    testimonial:
      'Excelente servicio. Un trato accesible y cercano. Escuchan todas tus necesidades, responden a todas tus preguntas con mucha paciencia. Rápidas. Resolutivas. Unas profesionales de 10. Gracias.',
  },
  {
    nombre: 'Wildcares Sp',
    rating: 5,
    fecha: 'Hace 4 meses',
    testimonial:
      'Trabajar con ellas ha sido magnífico, siempre atenta y serviciales además de que han realizado una pedazo de web. Siempre adaptándose a los requerimientos. Gracias por todo!',
  },
  {
    nombre: 'antonio luque',
    rating: 5,
    fecha: 'Hace 4 meses',
    testimonial:
      'Son unas Chicas 10/10 su trato es inmejorable y son unas pedazo de artistas! Siempre atentas a lo que les pides!',
  },
  {
    // Solo dejó estrellas, sin texto: cuenta para la media y sale en el carrusel de la home.
    nombre: 'Laraglass 85',
    rating: 5,
    fecha: 'Hace un mes',
  },
];
