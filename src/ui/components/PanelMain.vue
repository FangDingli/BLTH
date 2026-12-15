<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useUIStore } from '@/stores'
import type { MenuIndex } from '@/types'
import MainSiteTasksView from '@/ui/views/MainSiteTasksView.vue'
import LiveTasksView from '@/ui/views/LiveTasksView.vue'
import OtherTasksView from '@/ui/views/OtherTasksView.vue'
import EnhanceExperienceView from '@/ui/views/EnhanceExperienceView.vue'
import RemoveElementView from '@/ui/views/RemoveElementView.vue'
import ScriptSettingsView from '@/ui/views/ScriptSettingsView.vue'

const uiStore = useUIStore()

const viewMap: Record<MenuIndex, Component> = {
  MainSiteTasks: MainSiteTasksView,
  LiveTasks: LiveTasksView,
  OtherTasks: OtherTasksView,
  EnhanceExperience: EnhanceExperienceView,
  RemoveElement: RemoveElementView,
  ScriptSettings: ScriptSettingsView,
}

const currentView = computed(() => viewMap[uiStore.uiConfig.activeMenuIndex] ?? MainSiteTasksView)
</script>

<template>
  <Transition name="blth-view-fade" mode="out-in">
    <KeepAlive>
      <component :is="currentView" :key="uiStore.uiConfig.activeMenuIndex" />
    </KeepAlive>
  </Transition>
</template>

<style scoped>
.blth-view-fade-enter-active {
  transition: opacity 0.14s ease;
}

.blth-view-fade-enter-from,
.blth-view-fade-leave-to {
  opacity: 0;
}
</style>
