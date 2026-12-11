// ============================================================
// PRECIOS DE ASTRACODELAB: el único sitio donde se cambian.
// Todos sin IVA. Al cambiar un número aquí se actualiza en toda la web:
// planes, páginas de zona, preguntas frecuentes, datos estructurados,
// llms.txt y la calculadora.
//
// null = precio pendiente de decidir.
// desde: true = es un precio de partida ("desde X €").
// ============================================================

export const planes = {
  landing: {
    nombre: 'Landing Page',
    precio: 400,
    url: '/servicios/landing-page/',
    idiomasIncluidos: 1, // idiomas que entran en el precio; cada uno más se cobra como extras.idiomaAdicional
    incluyeGratis: ['Textos', 'Accesibilidad', 'SEO técnico'],
  },
  impulso: {
    nombre: 'Impulso Web',
    precio: 700,
    url: '/servicios/web-corporativa/',
    idiomasIncluidos: 1,
    paginasIncluidas: 6,
    incluyeGratis: ['Accesibilidad', 'SEO técnico', 'Ficha de Google'],
  },
  ecommerce: {
    nombre: 'E-commerce',
    precio: 1400,
    url: '/servicios/tienda-online/',
    idiomasIncluidos: 1,
    // Hasta este número de productos vale el "desde". Con más, presupuesto a medida.
    productosIncluidos: 100,
    incluyeGratis: [],
  },
  rediseno: {
    nombre: 'Rediseño web',
    precio: 450,
    url: '/servicios/redisenio-web/',
    idiomasIncluidos: 1,
    incluyeGratis: [],
  },
};

export const extras = {
  // Una página sencilla más (por ejemplo «Sobre nosotras»).
  paginaAdicional: { nombre: 'Página adicional', precio: 40, desde: true },
  // Por cada idioma por encima de los idiomasIncluidos del plan
  idiomaAdicional: { nombre: 'Idioma adicional', precio: 80 },
  reservas: { nombre: 'Sistema de reservas', precio: 350, desde: true },
  cartaDigital: { nombre: 'Carta digital (incluye 2 idiomas)', precio: 250 },
  idiomaCartaAdicional: { nombre: 'Idioma adicional de la carta digital (a partir del 3.º)', precio: 40 },
  blog: { nombre: 'Blog', precio: 250 },
  accesibilidad: { nombre: 'Accesibilidad', precio: null },
  textos: { nombre: 'Redacción de textos', precio: null },
};

// Mantenimiento: precio de partida al mes (en la calculadora sale «desde 40 €/mes»)
export const mantenimientoMensual = 40;

// Porcentaje entre el "desde" y el "hasta" del rango de la calculadora.
export const margenRango = null;

// ------------------------------------------------------------
// Ayudas para mostrar los precios (no hace falta tocarlas)
// ------------------------------------------------------------

// 1400 → "1.400 €"  (el formato es-ES no separa los miles de 4 cifras, por eso a mano)
export const eur = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`;

// Precio con dos decimales para los datos estructurados: 400 → "400.00"
export const precioSchema = (n) => n.toFixed(2);

// El plan de web nueva más barato: "Desde 400 € + IVA" (el rediseño no cuenta, es otro servicio)
export const precioMinimo = Math.min(planes.landing.precio, planes.impulso.precio, planes.ecommerce.precio);

// ["Textos", "SEO técnico"] → "Textos y SEO técnico" (pasa a minúscula solo lo que no son siglas ni nombres)
export const listaIncluidos = (p) => {
  const l = p.incluyeGratis.map((x, i) => (i === 0 || /^[A-Z]{2}/.test(x) ? x : x[0].toLowerCase() + x.slice(1)));
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l.join('');
};
export const desdeTexto = `Desde ${eur(precioMinimo)} + IVA`;
export const desdeTextoMinus = `desde ${eur(precioMinimo)} + IVA`;

// "Landing Page desde 400 €, Impulso Web desde 700 € y E-commerce desde 1.400 €"
export const resumenPlanes = `${planes.landing.nombre} desde ${eur(planes.landing.precio)}, ${planes.impulso.nombre} desde ${eur(planes.impulso.precio)} y ${planes.ecommerce.nombre} desde ${eur(planes.ecommerce.precio)}`;
