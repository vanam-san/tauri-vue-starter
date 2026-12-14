import type { RouteRecordRaw } from 'vue-router'
import { NAV_SECTIONS } from '@/config/navigation'

declare module 'vue-router' {
  interface RouteMeta {
    /** Navigation section this route belongs to. */
    sectionId?: string
    title?: string
  }
}

const SectionPage = () => import('@/pages/SectionPage.vue')
const SettingsPage = () => import('@/pages/settings/SettingsPage.vue')

/** Build the route table from the navigation config so they can never drift apart. */
export function buildRoutes(): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []

  for (const section of NAV_SECTIONS) {
    const meta = { sectionId: section.id, title: section.title }
    const component = section.id === 'settings' ? SettingsPage : SectionPage
    const firstChild = section.children?.[0]

    if (section.id === 'settings' && firstChild) {
      // Settings always shows a sub-page; default to Appearance.
      routes.push({ path: section.path, redirect: `${section.path}/appearance` })
    } else {
      routes.push({ path: section.path, name: section.id, component, meta })
    }

    if (section.children?.length) {
      const slugs = new Set(section.children.map((c) => c.slug))
      routes.push({
        path: `${section.path}/:slug`,
        name: `${section.id}-child`,
        component,
        meta,
        beforeEnter: (to) =>
          typeof to.params.slug === 'string' && slugs.has(to.params.slug)
            ? true
            : { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } },
      })
    }
  }

  routes.push({
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { title: 'Not found' },
  })

  return routes
}
