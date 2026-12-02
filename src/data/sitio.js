// Datos del estudio que se repiten en toda la web. Cambiarlos solo aquí.

// Ciudades donde está el equipo.
export const ciudadesEquipo = ['Castellón', 'Málaga', 'Barcelona'];

// "Castellón, Málaga y Barcelona"
export const ciudadesEquipoTexto = `${ciudadesEquipo.slice(0, -1).join(', ')} y ${ciudadesEquipo.at(-1)}`;

// Páginas de zona que existen en la web (para enlaces internos).
export const paginasZona = [
  { nombre: 'Diseño web para toda España', href: '/diseno-web-espana/' },
  { nombre: 'Diseño web en Castellón', href: '/diseno-web-castellon/' },
  { nombre: 'Diseño web en Málaga', href: '/diseno-web-malaga/' },
  { nombre: 'Diseño web en Barcelona', href: '/diseno-web-barcelona/' },
];

// Respuesta común a "¿Dónde trabajáis?", con enlaces a las páginas de zona.
export const dondeTrabajamosHtml = `AstracodeLAB tiene equipo en ${ciudadesEquipoTexto}, y trabajamos en remoto con negocios de <a href='/diseno-web-espana/'>toda España</a>. Si tu negocio está en la zona de <a href='/diseno-web-castellon/'>Castellón</a> o de <a href='/diseno-web-malaga/'>Málaga</a>, también puedes ver qué hacemos allí.`;
export const dondeTrabajamosTexto = `AstracodeLAB tiene equipo en ${ciudadesEquipoTexto}, y trabajamos en remoto con negocios de toda España.`;
