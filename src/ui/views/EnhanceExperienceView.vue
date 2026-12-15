<script setup lang="ts">
import { ElOption, ElSelect, ElSwitch } from 'element-plus'
import { useModuleStore } from '@/stores'
import helpInfo from '@/library/help-info'
import UiInfoButton from '@/ui/primitives/UiInfoButton.vue'

const moduleStore = useModuleStore()
const config = moduleStore.moduleConfig.EnhanceExperience

const qualityDescList = ['原画（HDR）', '原画', '蓝光', '超清', '高清']

if (!qualityDescList.includes(config.switchLiveStreamQuality.qualityDesc)) {
  config.switchLiveStreamQuality.qualityDesc = '原画'
}
</script>

<template>
  <div class="blth-section">
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.switchLiveStreamQuality.enabled" active-text="自动切换画质" />
        <ElSelect
          v-model="config.switchLiveStreamQuality.qualityDesc"
          size="small"
          style="width: 136px"
        >
          <ElOption v-for="desc in qualityDescList" :key="desc" :label="desc" :value="desc" />
        </ElSelect>
        <UiInfoButton :item="helpInfo.EnhanceExperience.switchLiveStreamQuality" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.banp2p.enabled" active-text="禁用P2P" />
        <UiInfoButton :item="helpInfo.EnhanceExperience.banp2p" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.noReport.enabled" active-text="拦截日志数据上报" />
        <UiInfoButton :item="helpInfo.EnhanceExperience.noReport" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.noSleep.enabled" active-text="屏蔽挂机检测" />
        <UiInfoButton :item="helpInfo.EnhanceExperience.noSleep" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.invisibility.enabled" active-text="隐身入场" />
        <UiInfoButton :item="helpInfo.EnhanceExperience.invisibility" />
      </div>
    </div>
  </div>
</template>
