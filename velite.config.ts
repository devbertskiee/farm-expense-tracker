import rehypeShiki from '@shikijs/rehype';
import {
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight
} from '@shikijs/transformers';
import rehypeSlug from 'rehype-slug';
import { defineCollection, defineConfig, s } from 'velite';
const computedFields = <T extends { slug: string }>(data: T) => ({
  ...data,
  slugAsParams: data.slug.split('/').slice(1).join('/')
});

const notes = defineCollection({
  name: 'Notes',
  pattern: 'notes/**/*.mdx',
  schema: s
    .object({
      slug: s.path(),
      title: s.string().max(99),
      description: s.string().max(999).optional(),
      published: s.boolean().default(true),
      date: s.isodate(),
      isImportant: s.boolean().default(false),
      body: s.mdx()
    })
    .transform(computedFields)
});

const tags = defineCollection({
  name: 'tag',
  pattern: 'tags/index.yml',
  schema: s
    .object({
      name: s.string().max(20),
      slug: s.slug('global', ['admin', 'login'])
    })
    .transform((data) => ({ ...data, permalink: `/${data.slug}` }))
});

export default defineConfig({
  root: 'src/features/notes/content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true
  },
  collections: { notes, tags },
  mdx: {
    rehypePlugins: [
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rehypeSlug as any,
      [
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rehypeShiki as any,
        {
          theme: 'poimandres',
          transformers: [
            transformerNotationDiff({ matchAlgorithm: 'v3' }),
            transformerNotationHighlight({ matchAlgorithm: 'v3' }),
            transformerNotationFocus({ matchAlgorithm: 'v3' }),
            transformerNotationErrorLevel({ matchAlgorithm: 'v3' })
          ]
        }
      ]
    ]
  }
});
