<script setup lang="ts">
import { defineComponent, ref, type PropType, type VNode } from 'vue'
import { ElButton, ElDialog } from 'element-plus'
import type { HelpInfoItem } from '@/types'
import UiIcon from './UiIcon.vue'

defineProps<{
  item: HelpInfoItem
}>()

const visible = ref(false)

/** 渲染上游 helpInfo 的 string | VNode | (() => VNode) */
const RenderMessage = defineComponent({
  props: {
    message: {
      type: [String, Object, Function] as PropType<string | VNode | (() => VNode)>,
      required: true,
    },
  },
  setup(props) {
    return () => (typeof props.message === 'function' ? props.message() : props.message)
  },
})
</script>

<template>
  <button
    type="button"
    class="blth-info-btn"
    :title="item.title"
    aria-label="查看说明"
    @click="visible = true"
  >
    <UiIcon name="info" :size="15" />
  </button>

  <ElDialog
    v-model="visible"
    :title="item.title"
    width="460px"
    :lock-scroll="false"
    :z-index="2200"
    append-to-body
    class="blth-dialog"
  >
    <div class="blth-help-body">
      <RenderMessage :message="item.message" />
    </div>
    <template #footer>
      <ElButton type="primary" size="small" @click="visible = false">知道了</ElButton>
    </template>
  </ElDialog>
</template>

<style scoped>
.blth-info-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  color: var(--el-color-primary);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 50%;
  opacity: 0.85;
  transition:
    opacity 0.15s ease,
    background-color 0.15s ease;
}

.blth-info-btn:hover {
  background-color: var(--el-color-primary-light-9);
  opacity: 1;
}
</style>
