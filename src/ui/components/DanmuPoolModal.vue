<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElButton, ElDialog, ElInput, ElMessage, ElSegmented } from 'element-plus'
import { useModuleStore } from '@/stores'
import UiIcon from '@/ui/primitives/UiIcon.vue'

export type DanmuPoolTaskKey = 'light' | 'danmu'

const props = defineProps<{
  modelValue: boolean
  initialTask: DanmuPoolTaskKey
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const moduleStore = useModuleStore()
const medalTasks = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks

const visible = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit('update:modelValue', val),
})

const activeTask = ref<DanmuPoolTaskKey>(props.initialTask)
const newDanmuText = ref('')
const editingIndex = ref<number | null>(null)
const editingText = ref('')

const vFocus = {
  mounted(el: HTMLElement) {
    const input = el.tagName === 'INPUT' ? (el as HTMLInputElement) : el.querySelector('input')
    if (input) {
      input.focus()
      input.select()
    }
  },
}

const taskTabOptions = computed(() => [
  { label: `点亮熄灭勋章（${medalTasks.light.danmuList.length}）`, value: 'light' },
  { label: `发弹幕任务（${medalTasks.danmu.danmuList.length}）`, value: 'danmu' },
])

watch(
  () => props.initialTask,
  (task) => {
    activeTask.value = task
  },
)

watch(visible, (open) => {
  if (open) {
    activeTask.value = props.initialTask
    editingIndex.value = null
    newDanmuText.value = ''
  }
})

watch(activeTask, () => {
  editingIndex.value = null
})

const danmuList = computed(() => medalTasks[activeTask.value].danmuList)

function validateDanmu(text: string): string | null {
  const trimmed = text.trim()
  if (trimmed.length === 0 || trimmed.length > 30) {
    ElMessage.warning('弹幕内容不得为空且长度不能超过 30 个字符')
    return null
  }
  return trimmed
}

function handleAdd() {
  const valid = validateDanmu(newDanmuText.value)
  if (!valid) return
  danmuList.value.push(valid)
  newDanmuText.value = ''
  ElMessage.success('已添加弹幕')
}

function startEdit(index: number, current: string) {
  editingIndex.value = index
  editingText.value = current
}

function commitEdit(index: number) {
  const valid = validateDanmu(editingText.value)
  if (!valid) return
  danmuList.value[index] = valid
  editingIndex.value = null
}

function cancelEdit() {
  editingIndex.value = null
}

function handleDelete(index: number) {
  if (danmuList.value.length <= 1) {
    ElMessage.warning('至少要保留一条弹幕')
    return
  }
  danmuList.value.splice(index, 1)
  if (editingIndex.value === index) {
    editingIndex.value = null
  }
}
</script>

<template>
  <ElDialog
    v-model="visible"
    title="管理文字弹幕池"
    width="540px"
    :lock-scroll="false"
    :z-index="2100"
    append-to-body
    class="blth-dialog"
  >
    <div class="blth-dp">
      <ElSegmented v-model="activeTask" :options="taskTabOptions" size="small" block />

      <!-- 新增弹幕 -->
      <div class="blth-dp__add-bar">
        <ElInput
          v-model="newDanmuText"
          maxlength="30"
          size="small"
          placeholder="输入新弹幕（1~30 字），回车添加..."
          class="blth-dp__input"
          @keydown.enter="handleAdd"
        />
        <ElButton type="primary" size="small" @click="handleAdd">
          <UiIcon name="plus" :size="13" class="blth-dp__btn-icon" />
          <span>新增</span>
        </ElButton>
      </div>

      <!-- 弹幕列表 -->
      <div class="blth-dp__list">
        <div v-for="(content, idx) in danmuList" :key="idx" class="blth-dp__item">
          <span class="blth-dp__index">{{ idx + 1 }}</span>

          <template v-if="editingIndex === idx">
            <ElInput
              v-model="editingText"
              v-focus
              maxlength="30"
              size="small"
              class="blth-dp__input"
              @keydown.enter="commitEdit(idx)"
              @keydown.esc="cancelEdit"
            />
            <div class="blth-dp__actions">
              <ElButton type="primary" size="small" @click="commitEdit(idx)">保存</ElButton>
              <ElButton text size="small" @click="cancelEdit">取消</ElButton>
            </div>
          </template>

          <template v-else>
            <span class="blth-dp__content">{{ content }}</span>
            <div class="blth-dp__actions">
              <ElButton text size="small" @click="startEdit(idx, content)">
                <UiIcon name="edit" :size="13" class="blth-dp__btn-icon" />
                <span>修改</span>
              </ElButton>
              <ElButton text type="danger" size="small" @click="handleDelete(idx)">
                <UiIcon name="delete" :size="13" class="blth-dp__btn-icon" />
                <span>删除</span>
              </ElButton>
            </div>
          </template>
        </div>
      </div>

      <div class="blth-note">
        当发送模式为「仅文字弹幕」，或「优先表情包」模式下直播间无可用表情包 /
        发送失败时，将自动从此弹幕池轮询发送。
      </div>
    </div>

    <template #footer>
      <ElButton type="primary" size="small" @click="visible = false">完成</ElButton>
    </template>
  </ElDialog>
</template>

<style scoped>
.blth-dp {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.blth-dp__add-bar {
  display: flex;
  gap: 8px;
  align-items: center;
}

.blth-dp__input {
  flex: 1;
}

.blth-dp__btn-icon {
  margin-right: 4px;
}

.blth-dp__list {
  max-height: 320px;
  overflow-y: auto;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.blth-dp__item {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 6px 10px;
  border-bottom: 1px solid var(--el-border-color-extra-light);
}

.blth-dp__item:last-child {
  border-bottom: none;
}

.blth-dp__index {
  min-width: 24px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  text-align: center;
}

.blth-dp__content {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  color: var(--el-text-color-primary);
  white-space: nowrap;
}

.blth-dp__actions {
  display: flex;
  flex-shrink: 0;
  gap: 4px;
}
</style>
