<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { useAppearanceStore } from '@/stores/appearance'

const appearance = useAppearanceStore()
</script>

<template>
  <SidebarProvider v-model:open="appearance.sidebarOpen" class="h-svh overflow-hidden">
    <AppSidebar />
    <SidebarInset class="min-w-0 overflow-hidden">
      <AppTopbar />
      <div id="main-content" class="scrollbar-thin flex-1 overflow-y-auto" tabindex="-1">
        <RouterView />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
