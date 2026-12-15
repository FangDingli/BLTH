<script setup lang="ts">
import { ElButton, ElTag } from 'element-plus'
import { useUIStore } from '@/stores'
import UiIcon from '@/ui/primitives/UiIcon.vue'

const uiStore = useUIStore()
</script>

<template>
  <ElButton
    text
    circle
    size="small"
    class="blth-header__toggle"
    :title="uiStore.uiConfig.isCollapse ? '展开菜单' : '折叠菜单'"
    @click="uiStore.changeCollapse"
  >
    <UiIcon :name="uiStore.uiConfig.isCollapse ? 'expand' : 'fold'" :size="17" />
  </ElButton>
  <div class="blth-header__title-group">
    <strong class="blth-header__title">控制面板</strong>
    <ElTag size="small" effect="plain">{{ uiStore.activeMenuName }}</ElTag>
  </div>
</template>

<style scoped>
.blth-header__toggle {
  width: 30px;
  height: 30px;
  padding: 0;
}

.blth-header__title-group {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.blth-header__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  white-space: nowrap;
}
</style>
