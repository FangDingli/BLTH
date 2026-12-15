<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElInputNumber, ElOption, ElSelect, ElSwitch, ElTag } from 'element-plus'
import { useBiliStore, useModuleStore } from '@/stores'
import { useExtStore, type EmoticonSendMode } from '@/extensions/extStore'
import helpInfo from '@/library/help-info'
import { useMedalManager } from '@/ui/composables/useMedalManager'
import MedalManagerModal from '@/ui/components/MedalManagerModal.vue'
import DanmuPoolModal, { type DanmuPoolTaskKey } from '@/ui/components/DanmuPoolModal.vue'
import UiInfoButton from '@/ui/primitives/UiInfoButton.vue'
import UiTaskStatus from '@/ui/primitives/UiTaskStatus.vue'
import UiIcon from '@/ui/primitives/UiIcon.vue'

const moduleStore = useModuleStore()
const biliStore = useBiliStore()
const extStore = useExtStore()
const { getTaskListSummary, activePinnedRoomIds } = useMedalManager()

const config = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks
const status = moduleStore.moduleStatus.DailyTasks.LiveTasks.medalTasks
const reset = moduleStore.moduleReset.DailyTasks.LiveTasks.medalTasks
const emoticonMode = extStore.extConfig.emoticonMode

const medalManagerVisible = ref(false)
const danmuPoolVisible = ref(false)
const danmuPoolInitialTask = ref<DanmuPoolTaskKey>('light')

const emoticonModeOptions: Array<{ label: string; value: EmoticonSendMode }> = [
  { label: '优先表情包（失败回退文字）', value: 'prefer' },
  { label: '仅表情包', value: 'only' },
  { label: '仅文字弹幕', value: 'text' },
]

function openDanmuPool(task: DanmuPoolTaskKey) {
  danmuPoolInitialTask.value = task
  danmuPoolVisible.value = true
}
</script>

<template>
  <div class="blth-live">
    <!-- 顶部统一管理栏 -->
    <div class="blth-live__hero">
      <div class="blth-live__hero-actions">
        <ElButton type="primary" size="small" @click="medalManagerVisible = true">
          <UiIcon name="medal" :size="14" class="blth-live__btn-icon" />
          <span>管理粉丝牌与执行顺序</span>
          <span v-if="biliStore.filteredFansMedals.length > 0" class="blth-live__count-badge">
            {{ biliStore.filteredFansMedals.length }}
          </span>
        </ElButton>
        <ElButton size="small" @click="openDanmuPool('danmu')">
          <UiIcon name="edit" :size="13" class="blth-live__btn-icon" />
          <span>管理文字弹幕池</span>
        </ElButton>
      </div>
      <div class="blth-live__hero-meta">
        <ElTag v-if="activePinnedRoomIds.length > 0" size="small" effect="plain">
          已置顶 {{ activePinnedRoomIds.length }} 个
        </ElTag>
        <span v-else class="blth-live__muted">未设置置顶队列</span>
        <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.list" />
      </div>
    </div>

    <!-- 点亮熄灭勋章 -->
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.light.enabled" active-text="点亮熄灭勋章" />
        <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.light" />
        <UiTaskStatus :status="status.light" @click="reset.light" />
        <ElTag
          size="small"
          class="blth-live__summary-tag"
          :type="config.light.isWhiteList ? 'primary' : 'info'"
          effect="plain"
          title="点击在粉丝牌管理中编辑"
          @click="medalManagerVisible = true"
        >
          {{ getTaskListSummary('light') }}
        </ElTag>
      </div>
      <div class="blth-sub-group">
        <div class="blth-row">
          <span class="blth-live__field-label">弹幕模式</span>
          <ElSelect v-model="emoticonMode.light" size="small" style="width: 205px">
            <ElOption
              v-for="opt in emoticonModeOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </ElSelect>
          <ElButton text size="small" @click="openDanmuPool('light')">
            <UiIcon name="edit" :size="13" class="blth-live__btn-icon" />
            <span>弹幕池</span>
          </ElButton>
        </div>
      </div>
    </div>

    <!-- 点赞 -->
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.like.enabled" active-text="点赞" />
        <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.like" />
        <UiTaskStatus :status="status.like" @click="reset.like" />
        <ElTag
          size="small"
          class="blth-live__summary-tag"
          :type="config.like.isWhiteList ? 'primary' : 'info'"
          effect="plain"
          title="点击在粉丝牌管理中编辑"
          @click="medalManagerVisible = true"
        >
          {{ getTaskListSummary('like') }}
        </ElTag>
      </div>
      <div class="blth-sub-group">
        <div class="blth-row">
          <ElSwitch
            v-model="config.like.useTargetRounds"
            size="small"
            inactive-text="跟随每日上限"
            active-text="完成目标轮次"
          />
          <ElInputNumber
            v-model="config.like.targetRounds"
            class="blth-live__round-input"
            size="small"
            :min="1"
            :step="1"
            step-strictly
            :controls="false"
            :disabled="!config.like.useTargetRounds"
          />
          <span>轮</span>
          <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.rounds" />
        </div>
        <div class="blth-row">
          <ElSwitch
            v-model="config.like.waitUntilLiving"
            size="small"
            active-text="等待开播后再点赞"
          />
          <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.likeWaitUntilLiving" />
        </div>
      </div>
    </div>

    <!-- 发弹幕 -->
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.danmu.enabled" active-text="发弹幕" />
        <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.danmu" />
        <UiTaskStatus :status="status.danmu" @click="reset.danmu" />
        <ElTag
          size="small"
          class="blth-live__summary-tag"
          :type="config.danmu.isWhiteList ? 'primary' : 'info'"
          effect="plain"
          title="点击在粉丝牌管理中编辑"
          @click="medalManagerVisible = true"
        >
          {{ getTaskListSummary('danmu') }}
        </ElTag>
      </div>
      <div class="blth-sub-group">
        <div class="blth-row">
          <span class="blth-live__field-label">弹幕模式</span>
          <ElSelect v-model="emoticonMode.danmu" size="small" style="width: 205px">
            <ElOption
              v-for="opt in emoticonModeOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </ElSelect>
          <ElButton text size="small" @click="openDanmuPool('danmu')">
            <UiIcon name="edit" :size="13" class="blth-live__btn-icon" />
            <span>弹幕池</span>
          </ElButton>
        </div>
        <div class="blth-row">
          <ElSwitch
            v-model="config.danmu.useTargetRounds"
            size="small"
            inactive-text="跟随每日上限"
            active-text="完成目标轮次"
          />
          <ElInputNumber
            v-model="config.danmu.targetRounds"
            class="blth-live__round-input"
            size="small"
            :min="1"
            :step="1"
            step-strictly
            :controls="false"
            :disabled="!config.danmu.useTargetRounds"
          />
          <span>轮</span>
          <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.rounds" />
        </div>
        <div class="blth-row">
          <ElSwitch
            v-model="config.danmu.onlyWhenNotLiving"
            size="small"
            active-text="仅在未开播的直播间发弹幕"
          />
        </div>
        <div class="blth-row">
          <ElSwitch
            v-model="config.danmu.waitUntilNotLiving"
            size="small"
            active-text="等待下播后再发弹幕"
            :disabled="!config.danmu.onlyWhenNotLiving"
          />
          <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.danmuWaitUntilNotLiving" />
        </div>
      </div>
    </div>

    <!-- 观看直播 -->
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.watch.enabled" active-text="观看直播" />
        <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.watch" />
        <UiTaskStatus :status="status.watch" @click="reset.watch" />
        <ElTag
          size="small"
          class="blth-live__summary-tag"
          :type="config.watch.isWhiteList ? 'primary' : 'info'"
          effect="plain"
          title="点击在粉丝牌管理中编辑"
          @click="medalManagerVisible = true"
        >
          {{ getTaskListSummary('watch') }}
        </ElTag>
      </div>
      <div class="blth-sub-group">
        <div class="blth-row">
          <ElSwitch
            v-model="config.watch.useTargetRounds"
            size="small"
            inactive-text="跟随每日上限"
            active-text="完成目标轮次"
          />
          <ElInputNumber
            v-model="config.watch.targetRounds"
            class="blth-live__round-input"
            size="small"
            :min="1"
            :step="1"
            step-strictly
            :controls="false"
            :disabled="!config.watch.useTargetRounds"
          />
          <span>轮</span>
          <UiInfoButton :item="helpInfo.DailyTasks.LiveTasks.medalTasks.rounds" />
        </div>
      </div>
    </div>

    <div class="blth-note">
      粉丝团任务相关信息可在
      <a
        class="blth-link"
        rel="noreferrer"
        href="https://link.bilibili.com/p/help/index#/audience-fans-medal"
        target="_blank"
        >帮助中心</a
      >
      查看。
    </div>

    <MedalManagerModal v-model="medalManagerVisible" />
    <DanmuPoolModal v-model="danmuPoolVisible" :initial-task="danmuPoolInitialTask" />
  </div>
</template>

<style scoped>
.blth-live {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.blth-live__hero {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background-color: var(--el-bg-color-overlay);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
}

.blth-live__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.blth-live__hero-meta {
  display: flex;
  gap: 6px;
  align-items: center;
}

.blth-live__btn-icon {
  margin-right: 4px;
}

.blth-live__muted {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.blth-live__count-badge {
  padding: 1px 6px;
  margin-left: 5px;
  font-size: 11px;
  background-color: rgb(255 255 255 / 22%);
  border-radius: 999px;
}

.blth-live__field-label {
  font-size: 12.5px;
  color: var(--el-text-color-secondary);
}

.blth-live__summary-tag {
  margin-left: auto;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.blth-live__summary-tag:hover {
  opacity: 0.82;
}

.blth-live__round-input {
  width: 58px;
}
</style>
