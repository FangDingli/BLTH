<script setup lang="ts">
import { ref } from 'vue'
import { useUIStore } from '@/stores'
import type { MenuIndex } from '@/types'
import UiIcon, { type IconName } from '@/ui/primitives/UiIcon.vue'

interface SubMenuItem {
  title: string
  index: MenuIndex
}

interface MenuItem {
  icon: IconName
  title: string
  index: string
  subs?: SubMenuItem[]
}

const uiStore = useUIStore()
const dailyTasksOpen = ref(true)

const items: MenuItem[] = [
  {
    icon: 'tasks',
    title: '每日任务',
    index: 'DailyTasks',
    subs: [
      { title: '主站任务', index: 'MainSiteTasks' },
      { title: '直播任务', index: 'LiveTasks' },
      { title: '其它任务', index: 'OtherTasks' },
    ],
  },
  {
    icon: 'monitor',
    title: '体验优化',
    index: 'EnhanceExperience',
  },
  {
    icon: 'scissor',
    title: '移除元素',
    index: 'RemoveElement',
  },
  {
    icon: 'setting',
    title: '设置',
    index: 'ScriptSettings',
  },
]

function isGroupActive(item: MenuItem): boolean {
  return Boolean(item.subs?.some((sub) => sub.index === uiStore.uiConfig.activeMenuIndex))
}

function handleGroupClick(item: MenuItem) {
  if (uiStore.uiConfig.isCollapse) {
    uiStore.changeCollapse()
    dailyTasksOpen.value = true
    if (!isGroupActive(item) && item.subs?.[0]) {
      uiStore.setActiveMenuIndex(item.subs[0].index)
    }
    return
  }
  dailyTasksOpen.value = !dailyTasksOpen.value
}
</script>

<template>
  <nav class="blth-nav" :class="{ 'blth-nav--collapsed': uiStore.uiConfig.isCollapse }">
    <template v-for="item in items" :key="item.index">
      <div v-if="item.subs" class="blth-nav__group">
        <button
          type="button"
          class="blth-nav__item"
          :class="{ 'blth-nav__item--group-active': isGroupActive(item) }"
          :title="item.title"
          @click="handleGroupClick(item)"
        >
          <UiIcon :name="item.icon" :size="16" />
          <span v-if="!uiStore.uiConfig.isCollapse" class="blth-nav__label">{{ item.title }}</span>
          <UiIcon
            v-if="!uiStore.uiConfig.isCollapse"
            name="chevron-down"
            :size="14"
            class="blth-nav__chevron"
            :class="{ 'blth-nav__chevron--open': dailyTasksOpen }"
          />
        </button>
        <div v-if="!uiStore.uiConfig.isCollapse && dailyTasksOpen" class="blth-nav__subs">
          <button
            v-for="sub in item.subs"
            :key="sub.index"
            type="button"
            class="blth-nav__sub-item"
            :class="{
              'blth-nav__sub-item--active': uiStore.uiConfig.activeMenuIndex === sub.index,
            }"
            @click="uiStore.setActiveMenuIndex(sub.index)"
          >
            {{ sub.title }}
          </button>
        </div>
      </div>

      <button
        v-else
        type="button"
        class="blth-nav__item"
        :class="{ 'blth-nav__item--active': uiStore.uiConfig.activeMenuIndex === item.index }"
        :title="item.title"
        @click="uiStore.setActiveMenuIndex(item.index as MenuIndex)"
      >
        <UiIcon :name="item.icon" :size="16" />
        <span v-if="!uiStore.uiConfig.isCollapse" class="blth-nav__label">{{ item.title }}</span>
      </button>
    </template>
  </nav>
</template>

<style scoped>
.blth-nav {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 146px;
  padding: 10px 8px;
  transition: width 0.16s ease;
}

.blth-nav--collapsed {
  width: 50px;
}

.blth-nav__item,
.blth-nav__sub-item {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
  height: 36px;
  padding: 0 10px;
  font-family: inherit;
  font-size: 13px;
  color: var(--el-text-color-regular);
  text-align: left;
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 6px;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.blth-nav__sub-item {
  height: 32px;
  padding-left: 32px;
  font-size: 12.5px;
}

.blth-nav--collapsed .blth-nav__item {
  justify-content: center;
  padding: 0;
}

.blth-nav__item:hover,
.blth-nav__sub-item:hover {
  color: var(--el-text-color-primary);
  background-color: var(--el-fill-color-light);
}

.blth-nav__item--group-active {
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.blth-nav__item--active,
.blth-nav__sub-item--active {
  font-weight: 600;
  color: var(--el-color-primary);
  background-color: var(--el-color-primary-light-9);
}

.blth-nav__label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.blth-nav__chevron {
  color: var(--el-text-color-secondary);
  transition: transform 0.16s ease;
}

.blth-nav__chevron--open {
  transform: rotate(180deg);
}

.blth-nav__subs {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 2px;
}
</style>
