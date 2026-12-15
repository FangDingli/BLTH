<script setup lang="ts">
import { ElDivider, ElOption, ElSelect, ElSwitch } from 'element-plus'
import { useModuleStore } from '@/stores'
import helpInfo from '@/library/help-info'
import UiInfoButton from '@/ui/primitives/UiInfoButton.vue'
import UiTaskStatus from '@/ui/primitives/UiTaskStatus.vue'

const moduleStore = useModuleStore()
const config = moduleStore.moduleConfig.DailyTasks.MainSiteTasks
const status = moduleStore.moduleStatus.DailyTasks.MainSiteTasks
const reset = moduleStore.moduleReset.DailyTasks.MainSiteTasks
</script>

<template>
  <div class="blth-section">
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.login.enabled" active-text="每日登录" />
        <UiInfoButton :item="helpInfo.DailyTasks.MainSiteTasks.login" />
        <UiTaskStatus :status="status.login" @click="reset.login" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.watch.enabled" active-text="每日观看视频" />
        <UiInfoButton :item="helpInfo.DailyTasks.MainSiteTasks.watch" />
        <UiTaskStatus :status="status.watch" @click="reset.watch" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.coin.enabled" active-text="每日投币" />
        <ElSelect v-model="config.coin.num" size="small" style="width: 68px">
          <ElOption v-for="i in 5" :key="i" :label="i" :value="i" />
        </ElSelect>
        <span>个</span>
        <UiInfoButton :item="helpInfo.DailyTasks.MainSiteTasks.coin" />
        <UiTaskStatus :status="status.coin" @click="reset.coin" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.share.enabled" active-text="每日分享视频" />
        <UiInfoButton :item="helpInfo.DailyTasks.MainSiteTasks.share" />
        <UiTaskStatus :status="status.share" @click="reset.share" />
      </div>
    </div>

    <ElDivider />

    <div class="blth-note">
      主站每日任务的完成情况可在
      <a
        class="blth-link"
        rel="noreferrer"
        href="https://account.bilibili.com/account/home"
        target="_blank"
        >个人中心</a
      >
      查看。数据更新可能有一定的延时。
    </div>
  </div>
</template>
