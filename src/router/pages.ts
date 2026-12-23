import type { RouteComponent } from 'vue-router'

type Loader = () => Promise<RouteComponent | { default: RouteComponent }>

export interface SectionPages {
  /** Page for the section root, e.g. `/charts`. */
  index: Loader
  /** Page for `/<section>/:slug`; receives `slug` as a prop. Defaults to `index`. */
  child?: Loader
}

const SectionPage: Loader = () => import('@/pages/SectionPage.vue')

/**
 * Section id → page components. Sections without an entry use the generic
 * SectionPage, which labels them with their delivery phase.
 */
export const SECTION_PAGES: Record<string, SectionPages> = {
  dashboard: { index: () => import('@/pages/dashboard/DashboardPage.vue') },
  charts: {
    index: () => import('@/pages/charts/ChartsIndexPage.vue'),
    child: () => import('@/pages/charts/ChartDemoPage.vue'),
  },
  auth: { index: () => import('@/pages/auth/AuthPage.vue'), child: () => import('@/pages/auth/AuthPage.vue') },
  forms: { index: () => import('@/pages/forms/FormsPage.vue') },
  tables: { index: () => import('@/pages/tables/TablesPage.vue') },
  components: { index: () => import('@/pages/components/ComponentsPage.vue') },
  native: { index: () => import('@/pages/native/NativePage.vue') },
  settings: { index: () => import('@/pages/settings/SettingsPage.vue') },
}

export function pagesFor(sectionId: string): Required<SectionPages> {
  const pages = SECTION_PAGES[sectionId]
  return { index: pages?.index ?? SectionPage, child: pages?.child ?? pages?.index ?? SectionPage }
}
