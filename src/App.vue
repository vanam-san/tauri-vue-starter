<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import 'vue-sonner/style.css'
import CommandPalette from '@/components/layout/CommandPalette.vue'
import ConfirmDialog from '@/components/shared/ConfirmDialog.vue'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useAdaptiveLayout } from '@/composables/usePlatform'
import { useAppearanceStore } from '@/stores/appearance'

// Instantiating the store applies the persisted theme immediately.
const appearance = useAppearanceStore()
const { layout } = useAdaptiveLayout()

const DesktopLayout = defineAsyncComponent(() => import('@/layouts/DesktopLayout.vue'))
const MobileLayout = defineAsyncComponent(() => import('@/layouts/MobileLayout.vue'))
</script>

<template>
  <TooltipProvider :delay-duration="300">
    <MobileLayout v-if="layout === 'mobile'" />
    <DesktopLayout v-else />
    <CommandPalette />
    <ConfirmDialog />
    <Toaster
      :theme="appearance.isDark ? 'dark' : 'light'"
      :position="layout === 'mobile' ? 'top-center' : 'bottom-right'"
      rich-colors
      close-button
    />
  </TooltipProvider>
</template>
