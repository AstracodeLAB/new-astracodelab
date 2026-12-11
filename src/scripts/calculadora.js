// Calculadora "Calcula tu presupuesto" (/calcula-tu-presupuesto/).
// Los precios NO están aquí: se leen de src/data/precios.js.
import { planes, extras, mantenimientoMensual, margenRango, eur, listaIncluidos } from '../data/precios.js';

const FORMSPREE = 'https://formspree.io/f/xzzaoaya'; // el mismo formulario que la página de contacto
const TOTAL_PASOS = 7; // 6 preguntas + datos de contacto

const PLAN = { landing: planes.landing, corporativa: planes.impulso, tienda: planes.ecommerce, rediseno: planes.rediseno };

// "+ 150 €", "+ desde 40 €" o "a valorar" si el precio aún no está decidido
const mas = (extra) => (extra.precio === null ? 'a valorar' : `+ ${extra.desde ? 'desde ' : ''}${eur(extra.precio)}`);
const incluyeGratis = (tipo, cosa) => !!tipo && PLAN[tipo].incluyeGratis.includes(cosa);
// Idiomas: el plan incluye algunos y cada uno más se cobra aparte
const idiomasIncluidos = (tipo) => (tipo ? PLAN[tipo].idiomasIncluidos ?? 1 : 1);
const idiomasExtra = (tipo, n) => Math.max(0, n - idiomasIncluidos(tipo));
const nIdiomas = (id) => Number(id) || 1; // '3' = tres o más
const unIdioma = (n) => (n === 1 ? 'un idioma' : `${n} idiomas`);

function chipIdioma(tipo, n, oMas) {
  const extra = idiomasExtra(tipo, n);
  if (extra === 0) return 'incluido';
  if (extras.idiomaAdicional.precio === null) return 'a valorar';
  const total = eur(extras.idiomaAdicional.precio * extra);
  const detalle = extra === 1 ? '1 idioma extra' : `${extra} idiomas extra`;
  return oMas ? `+ desde ${total} · ${eur(extras.idiomaAdicional.precio)} por idioma extra` : `+ ${total} · ${detalle}`;
}

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Eventos de analítica (solo si Google Analytics está cargado con consentimiento)
const evento = (nombre, datos = {}) => {
  if (typeof window.gtag === 'function') window.gtag('event', nombre, datos);
};

// ---------- Preguntas ----------
function preguntas(r) {
  const tienda = r.tipo === 'tienda';
  const productos = planes.ecommerce.productosIncluidos;
  let tamano;
  if (tienda) {
    tamano = [
      { id: 'hasta100', titulo: `Hasta ${productos} productos`, texto: 'Por ejemplo, un negocio o un comercio con un catálogo pequeño o mediano.', precio: 'incluido' },
      { id: 'mas100', titulo: `Más de ${productos} productos`, texto: 'Un catálogo grande, con cientos de productos.', precio: 'presupuesto a medida' },
    ];
  } else if (r.tipo === 'landing') {
    tamano = [{ id: 'una', titulo: 'Una sola página', texto: 'La landing es una página con varias secciones.', precio: 'incluido' }];
  } else {
    const n = planes.impulso.paginasIncluidas;
    tamano = [
      { id: 'base', titulo: `Hasta ${n} páginas`, texto: 'Inicio, servicios, sobre ti, contacto…', precio: 'incluido' },
      { id: 'mas', titulo: `De ${n + 1} a 10 páginas`, texto: 'Una web con más contenido o servicios.', precio: `${mas(extras.paginaAdicional)} por página` },
      { id: 'grande', titulo: 'Más de 10 páginas', texto: 'Una web grande: lo valoramos contigo.', precio: 'a valorar' },
    ];
  }

  return [
    {
      clave: 'tipo', nombre: 'Tipo de web', titulo: '¿Qué necesitas?', ayuda: 'Elige lo que más se parezca a tu proyecto.',
      opciones: [
        { id: 'landing', titulo: 'Landing page', texto: 'Una sola página para una campaña, un evento o un servicio concreto.', precio: `desde ${eur(planes.landing.precio)}` },
        { id: 'corporativa', titulo: 'Web corporativa o portfolio', texto: `La web de tu negocio, con hasta ${planes.impulso.paginasIncluidas} páginas.`, precio: `desde ${eur(planes.impulso.precio)}` },
        { id: 'tienda', titulo: 'Tienda online', texto: 'Vende tus productos desde tu propia web.', precio: `desde ${eur(planes.ecommerce.precio)}` },
        { id: 'rediseno', titulo: 'Rediseño de mi web', texto: 'Ya tengo web y quiero renovarla sin empezar de cero.', precio: `desde ${eur(planes.rediseno.precio)}` },
      ],
    },
    {
      clave: 'tam', nombre: 'Tamaño',
      titulo: tienda ? '¿Cuántos productos vas a vender?' : '¿Cuántas páginas tendrá tu web?',
      ayuda: tienda ? 'Cuantos más productos, más trabajo de catálogo, fichas y pruebas.' : 'Cada página es una parte de tu web con su propio enlace en el menú, por ejemplo «Sobre nosotras» o «Contacto».',
      opciones: tamano,
    },
    {
      clave: 'idiomas', nombre: 'Idiomas', titulo: '¿En cuántos idiomas?',
      ayuda: `${r.tipo ? `Tu plan incluye ${unIdioma(idiomasIncluidos(r.tipo))}.` : ''} Cada idioma extra es una versión completa de tu web: traducción, revisión y maquetación.`.trim(),
      opciones: [
        { id: '1', titulo: 'Solo en español', texto: 'Un idioma.', precio: chipIdioma(r.tipo, 1) },
        { id: '2', titulo: 'Dos idiomas', texto: 'Por ejemplo, español e inglés.', precio: chipIdioma(r.tipo, 2) },
        { id: '3', titulo: 'Tres idiomas o más', texto: 'Por ejemplo, español, inglés y francés.', precio: chipIdioma(r.tipo, 3, true) },
      ],
    },
    {
      clave: 'funcs', multi: true, nombre: 'Funcionalidades', titulo: '¿Necesitas alguna de estas funciones?', ayuda: 'Puedes elegir varias.',
      opciones: [
        { id: 'reservas', titulo: 'Reservas online', texto: 'Citas, mesas o actividades desde la web.', precio: mas(extras.reservas) },
        { id: 'carta', titulo: 'Carta digital', texto: 'Incluye 2 idiomas. A partir del tercero, se cobra aparte.', precio: mas(extras.cartaDigital) },
        { id: 'blog', titulo: 'Blog', texto: 'Para publicar noticias o artículos.', precio: mas(extras.blog) },
        { id: 'accesibilidad', titulo: 'Accesibilidad', texto: 'Que todo el mundo pueda usar tu web.', precio: incluyeGratis(r.tipo, 'Accesibilidad') ? 'incluido' : mas(extras.accesibilidad) },
        { id: 'ninguna', titulo: 'Nada de esto, de momento', texto: 'Lo podrás añadir más adelante.', precio: '' },
      ],
    },
    {
      clave: 'textos', nombre: 'Textos', titulo: '¿Quién escribe los textos?', ayuda: 'Los textos de tu web: quién eres, qué haces y por qué elegirte.',
      opciones: [
        { id: 'yo', titulo: 'Los aporto yo', texto: 'Ya los tengo o prefiero escribirlos.', precio: 'incluido' },
        { id: 'vosotras', titulo: 'Redactadlos vosotras', texto: 'Los escribimos a partir de una conversación contigo.', precio: incluyeGratis(r.tipo, 'Textos') ? 'incluido en tu plan' : mas(extras.textos) },
      ],
    },
    {
      clave: 'mant', nombre: 'Mantenimiento', titulo: '¿Quieres que nos ocupemos del mantenimiento?', ayuda: 'Actualizaciones, copias de seguridad y pequeños cambios cada mes.',
      opciones: [
        { id: 'si', titulo: 'Sí, quiero mantenimiento', texto: 'Una tarifa mensual y te olvidas.', precio: `desde ${eur(mantenimientoMensual)}/mes` },
        { id: 'no', titulo: 'No, de momento no', texto: 'Lo puedes contratar cuando quieras.', precio: '' },
      ],
    },
  ];
}

function notaDelPaso(paso, r) {
  if (paso === 2 && r.tam === 'grande') return 'Para una web tan grande te damos un precio de partida y lo afinamos contigo en la primera asesoría, que es gratuita.';
  if (paso === 2 && r.tam === 'mas100') return `Con más de ${planes.ecommerce.productosIncluidos} productos te preparamos un presupuesto a medida. Te mostramos el precio de partida y lo afinamos contigo en la primera asesoría, que es gratuita.`;
  if (paso === 3 && r.idiomas === '3') return `Te mostramos el precio con tres idiomas. Cada idioma más suma ${eur(extras.idiomaAdicional.precio)}.`;
  if (paso === 4 && r.funcs.carta && extras.idiomaCartaAdicional.precio !== null) return `La carta digital incluye 2 idiomas. A partir del tercero se cobra ${eur(extras.idiomaCartaAdicional.precio)} por idioma.`;
  return '';
}

// ---------- Cálculo ----------
export { preguntas };

export function calcular(r) {
  const plan = PLAN[r.tipo];
  let total = plan.precio;
  let aMedida = false;
  const desglose = [{ concepto: `${plan.nombre} (punto de partida)`, importe: eur(plan.precio) }];
  const sumar = (concepto, extra, veces = 1, desde = false) => {
    if (extra.precio === null) {
      aMedida = true;
      desglose.push({ concepto, importe: 'a valorar' });
      return;
    }
    total += extra.precio * veces;
    desglose.push({ concepto, importe: `+ ${extra.desde || desde ? 'desde ' : ''}${eur(extra.precio * veces)}` });
  };
  const incluido = (concepto) => desglose.push({ concepto, importe: 'incluido', incluido: true });

  if (r.tam === 'mas') sumar('Páginas adicionales (desde 1)', extras.paginaAdicional);
  if (r.tam === 'grande') { aMedida = true; desglose.push({ concepto: 'Más de 10 páginas', importe: 'a valorar' }); }
  if (r.tam === 'hasta100') incluido(`Hasta ${planes.ecommerce.productosIncluidos} productos`);
  if (r.tam === 'mas100') { aMedida = true; desglose.push({ concepto: `Más de ${planes.ecommerce.productosIncluidos} productos`, importe: 'a medida' }); }
  const idiomas = nIdiomas(r.idiomas);
  const idiomasMas = idiomasExtra(r.tipo, idiomas);
  const oMas = r.idiomas === '3' ? ' o más' : '';
  if (idiomasMas > 0) {
    sumar(idiomasMas === 1 && !oMas ? '1 idioma extra' : `${idiomasMas}${oMas} idiomas extra`, extras.idiomaAdicional, idiomasMas, !!oMas);
  } else if (idiomas > 1) {
    incluido(`${idiomas} idiomas`);
  }
  if (r.funcs.reservas) sumar('Reservas online', extras.reservas);
  if (r.funcs.carta) sumar('Carta digital', extras.cartaDigital);
  if (r.funcs.blog) sumar('Blog', extras.blog);
  if (r.funcs.accesibilidad) {
    if (incluyeGratis(r.tipo, 'Accesibilidad')) incluido('Accesibilidad');
    else sumar('Accesibilidad', extras.accesibilidad);
  }
  if (r.textos === 'vosotras') {
    if (incluyeGratis(r.tipo, 'Textos')) incluido('Redacción de textos');
    else sumar('Redacción de textos', extras.textos);
  }

  const rango = aMedida || margenRango === null
    ? `Desde ${eur(total)} + IVA`
    : `De ${eur(total)} a ${eur(Math.round(total * (1 + margenRango / 100)))} + IVA`;

  const incluidos = [
    'Diseño adaptado a móvil, tablet y ordenador',
    'Configuración inicial y soporte el primer mes',
    ...plan.incluyeGratis,
    'La web es tuya, sin permanencias',
  ];

  return {
    rango,
    plan: plan.nombre,
    desglose,
    incluidos,
    aMedida,
    mantenimiento: r.mant === 'si' ? `desde ${eur(mantenimientoMensual)}/mes` : '',
    incluyeGratisTexto: plan.incluyeGratis.length ? listaIncluidos(plan) : '',
  };
}

// Resumen en texto para el email que os llega por Formspree
function resumen(r, res) {
  const qs = preguntas(r);
  const lineas = qs.map((q) => {
    const elegidas = q.multi
      ? q.opciones.filter((o) => r.funcs[o.id]).map((o) => o.titulo).join(', ')
      : (q.opciones.find((o) => o.id === r[q.clave]) || {}).titulo;
    return `- ${q.nombre}: ${elegidas || '-'}`;
  });
  return [
    'Presupuesto calculado en la web (calculadora)',
    '',
    `Precio orientativo: ${res.rango}`,
    `Plan: ${res.plan}`,
    res.mantenimiento ? `Mantenimiento: ${res.mantenimiento}` : 'Mantenimiento: no',
    res.aMedida ? 'Ojo: parte del proyecto es a medida, hay que valorarlo.' : '',
    '',
    'Respuestas:',
    ...lineas,
    '',
    'Desglose:',
    ...res.desglose.map((d) => `- ${d.concepto}: ${d.importe}`),
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
}

// ---------- Interfaz ----------
export function iniciarCalculadora(raiz) {
  const $ = (sel) => raiz.querySelector(sel);
  const ui = {
    progreso: $('[data-calc-progress]'), paso: $('[data-calc-paso]'), nombre: $('[data-calc-nombre]'),
    barra: $('[data-calc-barra]'), relleno: $('[data-calc-relleno]'),
    pregunta: $('[data-calc-pregunta]'), titulo: $('[data-calc-titulo]'), ayuda: $('[data-calc-ayuda]'),
    opciones: $('[data-calc-opciones]'), nota: $('[data-calc-nota]'), error: $('[data-calc-error]'),
    atras: $('[data-calc-atras]'), siguienteTexto: $('[data-calc-siguiente-texto]'),
    contacto: $('[data-calc-contacto]'), contactoTitulo: $('[data-calc-contacto-titulo]'),
    contactoAtras: $('[data-calc-contacto-atras]'), contactoError: $('[data-calc-contacto-error]'),
    enviar: $('[data-calc-enviar]'), enviarTexto: $('[data-calc-enviar-texto]'),
    resultado: $('[data-calc-resultado]'), rango: $('[data-calc-rango]'), plan: $('[data-calc-plan]'),
    mant: $('[data-calc-mant]'), desglose: $('[data-calc-desglose]'), incluidos: $('[data-calc-incluidos]'),
    aviso: $('[data-calc-aviso]'), estado: $('[data-calc-estado]'), reiniciar: $('[data-calc-reiniciar]'),
  };

  let r = { tipo: null, tam: null, idiomas: null, funcs: {}, textos: null, mant: null };
  let paso = 1;
  let empezado = false;

  const respondida = (q) => (q.multi ? Object.values(r.funcs).some(Boolean) : !!r[q.clave]);

  function pintarProgreso() {
    ui.progreso.hidden = paso > TOTAL_PASOS;
    ui.paso.textContent = `Paso ${Math.min(paso, TOTAL_PASOS)} de ${TOTAL_PASOS}`;
    ui.barra.setAttribute('aria-valuenow', String(Math.min(paso, TOTAL_PASOS)));
    ui.relleno.style.width = `${Math.round((Math.min(paso, TOTAL_PASOS) / TOTAL_PASOS) * 100)}%`;
  }

  function pintarPregunta(enfocar) {
    const q = preguntas(r)[paso - 1];
    ui.nombre.textContent = q.nombre;
    ui.titulo.textContent = q.titulo;
    ui.ayuda.textContent = q.ayuda;
    ui.atras.hidden = paso === 1;
    ui.siguienteTexto.textContent = paso === 6 ? 'Último paso' : 'Siguiente';
    ui.error.hidden = true;

    const tipoInput = q.multi ? 'checkbox' : 'radio';
    ui.opciones.innerHTML = q.opciones
      .map((o) => {
        const sel = q.multi ? !!r.funcs[o.id] : r[q.clave] === o.id;
        const chip = o.precio
          ? `<span class="calc-opt__chip${o.precio.startsWith('incluido') ? ' calc-opt__chip--ok' : ''}">${esc(o.precio)}</span>`
          : '';
        return `<label class="calc-opt">
          <input class="calc-opt__input" type="${tipoInput}" name="calc-${q.clave}" value="${esc(o.id)}"${sel ? ' checked' : ''}>
          <span class="calc-opt__card">
            <span class="calc-opt__top">
              <span class="calc-opt__text">
                <span class="calc-opt__title">${esc(o.titulo)}</span>
                <span class="calc-opt__desc">${esc(o.texto)}</span>
              </span>
              <span class="calc-opt__mark calc-opt__mark--${tipoInput}" aria-hidden="true"></span>
            </span>
            ${chip}
          </span>
        </label>`;
      })
      .join('');

    const nota = notaDelPaso(paso, r);
    ui.nota.textContent = nota;
    ui.nota.hidden = !nota;
    if (enfocar) ui.titulo.focus();
  }

  function mostrar(vista, enfocar = true) {
    ui.pregunta.hidden = vista !== 'pregunta';
    ui.contacto.hidden = vista !== 'contacto';
    ui.resultado.hidden = vista !== 'resultado';
    pintarProgreso();
    if (vista === 'pregunta') pintarPregunta(enfocar);
    if (vista === 'contacto') {
      ui.nombre.textContent = 'Tus datos';
      ui.contactoError.hidden = true;
      if (enfocar) ui.contactoTitulo.focus();
    }
  }

  // Cambios en las opciones
  ui.opciones.addEventListener('change', (e) => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (!empezado) { empezado = true; evento('calculadora_inicio'); }
    const q = preguntas(r)[paso - 1];
    if (q.multi) {
      if (input.value === 'ninguna') r.funcs = input.checked ? { ninguna: true } : {};
      else { delete r.funcs.ninguna; r.funcs[input.value] = input.checked; }
      pintarPregunta(false);
      raiz.querySelector(`input[value="${CSS.escape(input.value)}"]`)?.focus();
    } else {
      if (q.clave === 'tipo' && r.tipo !== input.value) r.tam = null;
      r[q.clave] = input.value;
      const nota = notaDelPaso(paso, r);
      ui.nota.textContent = nota;
      ui.nota.hidden = !nota;
    }
    ui.error.hidden = true;
  });

  // Siguiente
  ui.pregunta.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = preguntas(r)[paso - 1];
    if (!respondida(q)) { ui.error.hidden = false; return; }
    paso += 1;
    mostrar(paso <= 6 ? 'pregunta' : 'contacto');
  });

  ui.atras.addEventListener('click', () => { paso -= 1; mostrar('pregunta'); });
  ui.contactoAtras.addEventListener('click', () => { paso = 6; mostrar('pregunta'); });

  // Envío de los datos a Formspree y resultado
  ui.contacto.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = ui.contacto;
    const nombre = f.elements.namedItem('name').value.trim();
    const email = f.elements.namedItem('email').value.trim();
    const telefono = f.elements.namedItem('phone').value.trim();
    const consent = f.elements.namedItem('privacy').checked;

    const faltan = [];
    if (!nombre) faltan.push('tu nombre');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) faltan.push('un email válido');
    if (!consent) faltan.push('marcar la casilla de privacidad');
    if (faltan.length) {
      ui.contactoError.textContent = `Para ver tu presupuesto falta ${faltan.join(', ').replace(/, ([^,]*)$/, ' y $1')}.`;
      ui.contactoError.hidden = false;
      return;
    }

    const res = calcular(r);
    ui.enviar.disabled = true;
    ui.enviarTexto.textContent = 'Enviando…';

    let enviado = false;
    try {
      const resp = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: `Presupuesto calculado: ${res.plan} · ${res.rango}`,
          origen: 'Calculadora de presupuesto',
          name: nombre,
          email,
          phone: telefono || '-',
          presupuesto: res.rango,
          plan: res.plan,
          fecha: new Date().toLocaleString('es-ES'),
          privacy: 'Aceptada',
          message: resumen(r, res),
        }),
      });
      enviado = resp.ok;
    } catch {
      enviado = false;
    }
    ui.enviar.disabled = false;
    ui.enviarTexto.textContent = 'Ver mi presupuesto';
    evento('calculadora_email', { enviado });

    // Resultado en pantalla
    ui.rango.textContent = res.rango;
    ui.plan.textContent = res.plan;
    ui.mant.textContent = res.mantenimiento ? `Mantenimiento: ${res.mantenimiento}` : '';
    ui.mant.hidden = !res.mantenimiento;
    ui.desglose.innerHTML = res.desglose
      .map((d) => `<li><span>${esc(d.concepto)}</span><span class="calc-list__importe${d.incluido ? ' calc-list__importe--ok' : ''}">${esc(d.importe)}</span></li>`)
      .join('');
    ui.incluidos.innerHTML = res.incluidos.map((t) => `<li>${esc(t)}</li>`).join('');
    ui.aviso.textContent = res.aMedida
      ? 'Parte de tu proyecto necesita un presupuesto a medida: este es el precio de partida y lo afinamos contigo en la primera asesoría, que es gratuita.'
      : '';
    ui.aviso.hidden = !res.aMedida;
    const saludo = esc(nombre.split(' ')[0]);
    ui.estado.className = `calc-status ${enviado ? 'calc-status--ok' : 'calc-status--error'}`;
    ui.estado.innerHTML = enviado
      ? `<p><strong>¡Gracias, ${saludo}! Ya tenemos tu presupuesto.</strong></p><p>Te escribimos a ${esc(email)} en menos de 24 horas${telefono ? ` o te llamamos al ${esc(telefono)}` : ''}.</p>`
      : `<p><strong>No hemos podido enviarnos tus datos.</strong></p><p>Tu presupuesto está aquí abajo, pero escríbenos por WhatsApp o a <a href="mailto:info@astracodelab.com">info@astracodelab.com</a> para que podamos contactarte.</p>`;

    paso = TOTAL_PASOS + 1;
    mostrar('resultado');
    evento('calculadora_resultado', { plan: res.plan });
    ui.rango.focus();
  });

  ui.reiniciar.addEventListener('click', () => {
    r = { tipo: null, tam: null, idiomas: null, funcs: {}, textos: null, mant: null };
    paso = 1;
    mostrar('pregunta');
  });

  mostrar('pregunta', false);
}
