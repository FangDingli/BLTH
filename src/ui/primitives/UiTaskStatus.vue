<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ModuleStatusTypes } from '@/types'
import _ from 'lodash'
import UiIcon from './UiIcon.vue'

const props = defineProps<{
  status: ModuleStatusTypes
}>()

const emit = defineEmits<{
  click: []
}>()

const throttleClick = _.throttle(() => emit('click'), 1000)
const isHovered = ref(false)

const isRunning = computed(() => props.status === 'running')
const isDone = computed(() => props.status === 'done')
const isError = computed(() => props.status === 'error')

watch(
  () => props.status,
  () => {
    isHovered.value = false
  },
)
</script>

<template>
  <span
    v-show="status"
    class="blth-status"
    :class="{
      'blth-status--running': isRunning,
      'blth-status--done': isDone,
      'blth-status--error': isError,
      'blth-status--hover': isDone && isHovered,
    }"
    :title="isDone ? '已完成（点击重新执行）' : isRunning ? '运行中' : isError ? '执行出错' : ''"
    @mouseenter="isDone && (isHovered = true)"
    @mouseleave="isDone && (isHovered = false)"
    @click="isDone && throttleClick()"
  >
    <UiIcon v-if="isRunning" name="loading" :size="15" spin />
    <UiIcon v-else-if="isDone" :name="isHovered ? 'refresh' : 'check'" :size="15" />
    <UiIcon v-else-if="isError" name="close" :size="15" />
  </span>
</template>

<style scoped>
.blth-status {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.blth-status--running {
  color: var(--el-text-color-secondary);
}

.blth-status--done {
  color: var(--el-color-success);
}

.blth-status--hover {
  color: var(--el-color-primary);
  cursor: pointer;
  background-color: var(--el-color-primary-light-9);
}

.blth-status--error {
  color: var(--el-color-danger);
}
</style>
