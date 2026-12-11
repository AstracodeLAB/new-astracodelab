// Convierte la sección «Preguntas frecuentes» de los artículos del blog en desplegables.
// Busca un ## que empiece por «Preguntas frecuentes» y agrupa cada ### de después (y el texto que lo sigue)
// en <details class="post-faq"><summary><h3>…</h3></summary><div class="post-faq__a">…</div></details>,
// hasta el siguiente ## o el siguiente bloque HTML (como el recuadro final del artículo).
// El texto sigue en el HTML, así que Google lo lee igual.

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

const isHeading = (node, tag) => node.type === 'element' && node.tagName === tag;

export default function rehypeFaqDetails() {
  return (tree) => {
    const out = [];
    let inFaq = false;
    let current = null;

    const close = () => {
      if (!current) return;
      out.push({
        type: 'element',
        tagName: 'details',
        properties: { className: ['post-faq'] },
        children: [
          { type: 'element', tagName: 'summary', properties: {}, children: [current.heading] },
          { type: 'element', tagName: 'div', properties: { className: ['post-faq__a'] }, children: current.body },
        ],
      });
      current = null;
    };

    for (const node of tree.children) {
      if (isHeading(node, 'h2')) {
        close();
        inFaq = /^preguntas frecuentes/i.test(textOf(node).trim());
        out.push(node);
      } else if (inFaq && isHeading(node, 'h3')) {
        close();
        current = { heading: node, body: [] };
      } else if (current && node.type !== 'element' && node.type !== 'text') {
        // Bloque HTML o componente: termina las preguntas
        close();
        inFaq = false;
        out.push(node);
      } else if (current) {
        current.body.push(node);
      } else {
        out.push(node);
      }
    }
    close();
    tree.children = out;
  };
}
