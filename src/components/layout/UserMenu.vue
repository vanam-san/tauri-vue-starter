<script setup lang="ts">
import { KeyboardIcon, LogOutIcon, SettingsIcon, UserIcon } from '@lucide/vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DEMO_USER } from '@/config/demo'
import { useUiStore } from '@/stores/ui'

const router = useRouter()
const ui = useUiStore()

function signOut() {
  toast.info('Signed out of the demo session', {
    description: 'Demo authentication only. No real account is involved.',
  })
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="rounded-full" aria-label="Open profile menu">
        <Avatar class="size-8">
          <AvatarFallback class="bg-primary/15 text-primary text-xs font-semibold">
            {{ DEMO_USER.initials }}
          </AvatarFallback>
        </Avatar>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-60">
      <DropdownMenuLabel class="font-normal">
        <p class="text-sm font-medium">{{ DEMO_USER.name }}</p>
        <p class="text-muted-foreground text-xs">{{ DEMO_USER.email }}</p>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @select="router.push('/auth/profile')">
          <UserIcon class="size-4" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem @select="router.push('/settings/general')">
          <SettingsIcon class="size-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem @select="ui.commandPaletteOpen = true">
          <KeyboardIcon class="size-4" />
          Command palette
          <DropdownMenuShortcut>Ctrl K</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem @select="signOut">
        <LogOutIcon class="size-4" />
        Sign out (demo)
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
