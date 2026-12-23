<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'
import { computed, ref, watch } from 'vue'
import { RouterView } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import SkipLink from '@/components/layout/SkipLink.vue'
import ErrorBoundary from '@/components/shared/ErrorBoundary.vue'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { TABLET_LAYOUT_QUERY } from '@/composables/usePlatform'
import { useAppearanceStore } from '@/stores/appearance'

const appearance = useAppearanceStore()

// On tablet widths the sidebar starts as an icon rail, leaving room for two columns. Opening it
// there is temporary; the saved preference only applies to (and is only changed on) wide screens.
const isTablet = useMediaQuery(TABLET_LAYOUT_QUERY)
const tabletSidebarOpen = ref(false)
watch(isTablet, () => (tabletSidebarOpen.value = false))
const sidebarOpen = computed({
  get: () => (isTablet.value ? tabletSidebarOpen.value : appearance.sidebarOpen),
  set: (open: boolean) => {
    if (isTablet.value) tabletSidebarOpen.value = open
    else appearance.sidebarOpen = open
  },
})
</script>

<template>
  <SkipLink />
  <SidebarProvider v-model:open="sidebarOpen" class="h-svh overflow-hidden">
    <AppSidebar />
    <SidebarInset class="min-w-0 overflow-hidden">
      <AppTopbar />
      <div id="main-content" class="scrollbar-thin @container/main relative flex-1 overflow-y-auto outline-none" tabindex="-1">
        <ErrorBoundary>
          <RouterView />
        </ErrorBoundary>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
