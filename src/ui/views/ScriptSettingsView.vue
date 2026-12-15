<script setup lang="ts">
import { ElSlider, ElTag } from 'element-plus'
import { useUIStore } from '@/stores'

const uiConfig = useUIStore().uiConfig
</script>

<template>
  <div class="blth-section">
    <div class="blth-card">
      <div class="blth-row">
        <span class="blth-settings__label">控制面板宽度</span>
        <ElSlider
          v-model="uiConfig.panelWidthPercent"
          :min="30"
          :max="60"
          :step="1"
          class="blth-settings__slider"
        />
        <ElTag size="small" type="info">{{ uiConfig.panelWidthPercent }}%</ElTag>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blth-settings__label {
  font-size: 13px;
  color: var(--el-text-color-primary);
}

.blth-settings__slider {
  width: 170px;
  margin: 0 6px;
}
</style>
