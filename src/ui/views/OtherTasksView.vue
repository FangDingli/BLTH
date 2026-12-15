<script setup lang="ts">
import { ElOption, ElSelect, ElSwitch } from 'element-plus'
import { useModuleStore } from '@/stores'
import helpInfo from '@/library/help-info'
import UiInfoButton from '@/ui/primitives/UiInfoButton.vue'
import UiTaskStatus from '@/ui/primitives/UiTaskStatus.vue'

const moduleStore = useModuleStore()
const config = moduleStore.moduleConfig.DailyTasks.OtherTasks
const status = moduleStore.moduleStatus.DailyTasks.OtherTasks
const reset = moduleStore.moduleReset.DailyTasks.OtherTasks
</script>

<template>
  <div class="blth-section">
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.silverToCoin.enabled" active-text="银瓜子换硬币" />
        <UiInfoButton :item="helpInfo.DailyTasks.OtherTasks.silverToCoin" />
        <UiTaskStatus :status="status.silverToCoin" @click="reset.silverToCoin" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.coinToSilver.enabled" active-text="硬币换银瓜子" />
        <span>花费硬币</span>
        <ElSelect v-model="config.coinToSilver.num" size="small" style="width: 72px">
          <ElOption v-for="i in 50" :key="i" :label="i" :value="i" />
        </ElSelect>
        <span>个</span>
        <UiInfoButton :item="helpInfo.DailyTasks.OtherTasks.coinToSilver" />
        <UiTaskStatus :status="status.coinToSilver" @click="reset.coinToSilver" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.getYearVipPrivilege.enabled" active-text="领取年度大会员权益" />
        <UiInfoButton :item="helpInfo.DailyTasks.OtherTasks.getYearVipPrivilege" />
        <UiTaskStatus :status="status.getYearVipPrivilege" @click="reset.getYearVipPrivilege" />
      </div>
    </div>
  </div>
</template>
