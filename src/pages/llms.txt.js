// Genera /llms.txt al compilar, con los precios y las ciudades de los archivos de datos.
// Antes era un archivo fijo en public/llms.txt.
import { planes, eur, listaIncluidos } from '../data/precios.js';
import { ciudadesEquipoTexto } from '../data/sitio.js';

const site = 'https://astracodelab.com';
const enlace = (p) => `${site}${p.url}`;
const incluidos = (p) => {
  const t = listaIncluidos(p);
  return t[0].toLowerCase() + t.slice(1);
};

const contenido = `# AstracodeLAB

> Estudio de diseño y desarrollo web para autónomos y pymes en España. Webs a medida, sin plantillas y sin tecnicismos. El cliente es propietario de su web, sin permanencias.

AstracodeLAB diseña y desarrolla webs corporativas, landing pages, tiendas online y rediseños de webs existentes. Tiene equipo en ${ciudadesEquipoTexto}, y trabaja en remoto con negocios de toda España.

- Precios publicados y sin IVA. Todos los planes incluyen diseño responsive, configuración inicial y soporte el primer mes.
- 30 días de acompañamiento después del lanzamiento.
- La web es del cliente al completar el pago, sin licencias ocultas ni permanencias.
- Respuesta en menos de 24 horas y primera asesoría gratuita.

## Servicios y precios (IVA no incluido)

- [${planes.landing.nombre}](${enlace(planes.landing)}): desde ${eur(planes.landing.precio)}. Una sola página para campañas, eventos o webs promocionales. Incluye ${incluidos(planes.landing)}.
- [${planes.impulso.nombre}](${enlace(planes.impulso)}): desde ${eur(planes.impulso.precio)}. Web corporativa o portfolio de hasta ${planes.impulso.paginasIncluidas} páginas. Incluye ${incluidos(planes.impulso)}.
- [Tienda online](${enlace(planes.ecommerce)}): desde ${eur(planes.ecommerce.precio)}. E-commerce para pymes y emprendedores, con hasta ${planes.ecommerce.productosIncluidos} productos; para catálogos más grandes, presupuesto a medida.
- [${planes.rediseno.nombre}](${enlace(planes.rediseno)}): desde ${eur(planes.rediseno.precio)}. Renovación de webs existentes sin empezar de cero.

## Otros servicios

- [Diseño y desarrollo web a medida](${site}/servicios/diseno-web/)
- [Web multilingüe](${site}/servicios/web-multilingue/)
- [Sistemas de reservas](${site}/servicios/sistemas-de-reservas/)
- [Cartas digitales para restaurantes](${site}/servicios/cartas-digitales-restaurantes/)
- [Accesibilidad web](${site}/servicios/accesibilidad-web/)
- [Funcionalidades y optimización web](${site}/servicios/funcionalidades-optimizacion-web/)
- [Mantenimiento web](${site}/servicios/mantenimiento-web/)
- [Hosting y dominio](${site}/servicios/hosting-dominio/)
- [Plataformas para startups y proyectos educativos](${site}/servicios/plataformas-startups-proyectos-educativos/)

## Zonas

- [Diseño web para toda España](${site}/diseno-web-espana/)
- [Diseño web en Castellón](${site}/diseno-web-castellon/)
- [Diseño web en Málaga](${site}/diseno-web-malaga/)
- [Diseño web en Barcelona](${site}/diseno-web-barcelona/)

## El estudio

- [Proyectos](${site}/proyectos/): webs reales hechas para clientes.
- [Sobre nosotras](${site}/sobre-nosotras/)
- [Calcula tu presupuesto](${site}/calcula-tu-presupuesto/): precio orientativo de tu web en 6 preguntas.
- [Contacto](${site}/contacto/)

## Blog

- [Carta digital para restaurantes: idiomas, alérgenos y QR](${site}/blog/carta-digital-restaurantes/)
- [¿Cuánto cuesta una página web en España en 2026?](${site}/blog/precio-pagina-web-espana/)
- [¿Buscas diseñador web en Castellón? 9 cosas que deberías revisar antes de contratar](${site}/blog/contratar-disenador-web-castellon/)
- [Qué preparar antes de encargar tu web y evitar gastos innecesarios](${site}/blog/requisitos-encargar-web/)
- [¿Necesito una web si ya tengo Instagram?](${site}/blog/web-vs-instagram/)
- [Web para inmobiliaria vs CRM: cuál necesitas para captar clientes](${site}/blog/web-para-inmobiliarias/)
- [Subcontratar desarrollo web sin perder el control del proyecto](${site}/blog/subcontratar-desarrollo-web-sin-perder-control/)
- [Conceptos clave para entender tu proyecto web](${site}/blog/diccionario-desarrollo-web-para-empresas/)

## Contacto

- Email: info@astracodelab.com
- WhatsApp: +34 623 75 29 40
- LinkedIn: https://www.linkedin.com/company/astracodelab
- Instagram: https://www.instagram.com/astracodelab
`;

export function GET() {
  return new Response(contenido, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
