import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import { SITE } from './site.config.ts'

// Set by the `website` service in compose.yaml: bind mounts from Windows deliver no file events.
const inContainer = Boolean(process.env.VITE_USE_POLLING)

export default defineConfig({
  site: SITE.origin,
  base: SITE.base,
  trailingSlash: 'always',
  server: { host: inContainer },
  vite: {
    server: {
      watch: { usePolling: inContainer },
      // Not '..': the repository can hold git-ignored signing keys. Astro's own loaders can still
      // read some files outside this list, so keep the server off the network (see compose.yaml).
      fs: { allow: ['.', '../doc/screenshots', '../public'] },
    },
  },
  integrations: [
    starlight({
      title: SITE.title,
      description: SITE.description,
      logo: { src: '../public/favicon.svg' },
      social: [{ icon: 'github', label: 'GitHub', href: SITE.repo }],
      editLink: { baseUrl: `${SITE.repo}/edit/${SITE.branch}/website/` },
      customCss: ['./src/styles/custom.css'],
      components: { MarkdownContent: './src/components/MarkdownContent.astro' },
      sidebar: [
        { label: 'Start here', items: ['start/quick-start', 'start/make-it-your-own'] },
        {
          label: 'Features',
          items: [
            'features/layouts-and-themes',
            'features/dashboard',
            'features/charts',
            'features/components',
            'features/tables',
            'features/forms',
            'features/auth',
            'features/native',
            'features/settings',
          ],
        },
        { label: 'Guides', items: ['guides/update-the-docs'] },
        {
          label: 'Reference',
          items: [
            'reference/development',
            'reference/troubleshooting',
            'reference/architecture',
            'reference/tech-stack',
            'reference/releases',
            'reference/changelog',
          ],
        },
      ],
    }),
  ],
})
