import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    excerpt: z.string(),
    cover: image(),
    coverAlt: z.string(),
    // Tema del artículo: sale en la etiqueta del listado y del artículo (por ejemplo «Precios» o «Restaurantes»)
    tema: z.string(),
    date: z.date(),
    // Última actualización (opcional): se usa como dateModified en los datos estructurados.
    updatedDate: z.date().optional(),
    // Borrador: no se publica ni sale en el listado. Con `npm run dev` se puede ver en su URL para revisarlo.
    // Para publicarlo: draft: false (o quitar la línea) y poner la fecha del día en `date`.
    draft: z.boolean().default(false),
    // Destacado: sale el primero y en grande en el listado del blog. Ponlo solo en un artículo.
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog }