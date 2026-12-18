<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import {
  ElButton,
  ElCheckbox,
  ElDialog,
  ElInput,
  ElMessage,
  ElOption,
  ElSegmented,
  ElSelect,
  ElTag,
} from 'element-plus'
import { useBiliStore, useModuleStore } from '@/stores'
import type { MedalSortPreset } from '@/extensions/extStore'
import {
  MEDAL_TASK_KEYS,
  MEDAL_TASK_LABELS,
  useMedalManager,
  type MedalTaskKey,
  type UnifiedMedalRow,
} from '@/ui/composables/useMedalManager'
import UiIcon from '@/ui/primitives/UiIcon.vue'

type MedalFilterType = 'all' | 'lighted' | 'unlighted' | 'living' | 'enabled'

const ROW_HEIGHT = 56
const OVERSCAN = 8
const FALLBACK_AVATAR = '//i0.hdslb.com/bfs/face/member/noface.jpg'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const biliStore = useBiliStore()
const moduleStore = useModuleStore()

const {
  medalTasks,
  orderedMedals,
  taskEnabledCounts,
  setTaskEnabled,
  setTaskEnabledBatch,
  toggleTaskListMode,
  convertAllToWhiteList,
  moveToRank,
  shiftRow,
  moveToTop,
  applySortPreset,
} = useMedalManager()

const visible = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit('update:modelValue', val),
})

const searchQuery = ref('')
const activeFilter = ref<MedalFilterType>('all')
const selectedPreset = ref<MedalSortPreset | ''>('')
const loading = ref(false)
const scrollContainerRef = ref<HTMLElement | null>(null)
const scrollTop = ref(0)
const viewportHeight = ref(560)
const editingRankRoomId = ref<number | null>(null)
const editingRankValue = ref('')

const vFocus = {
  mounted(el: HTMLElement) {
    const input = el.tagName === 'INPUT' ? (el as HTMLInputElement) : el.querySelector('input')
    if (input) {
      input.focus()
      input.select()
    }
  },
}

const filterTabs: Array<{ value: MedalFilterType; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'lighted', label: '已点亮' },
  { value: 'unlighted', label: '未点亮' },
  { value: 'living', label: '直播中' },
  { value: 'enabled', label: '已启用' },
]

const sortOptions: Array<{ label: string; value: MedalSortPreset }> = [
  { label: 'B站默认顺序', value: 'default' },
  { label: '勋章等级：高 → 低', value: 'level_desc' },
  { label: '勋章等级：低 → 高', value: 'level_asc' },
  { label: '直播中优先', value: 'living_first' },
]

const filteredRows = computed<UnifiedMedalRow[]>(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const filter = activeFilter.value

  return orderedMedals.value.filter((row) => {
    if (filter === 'lighted' && !row.isLighted) return false
    if (filter === 'unlighted' && row.isLighted) return false
    if (filter === 'living' && !row.isLiving) return false
    if (filter === 'enabled' && !MEDAL_TASK_KEYS.some((k) => row.tasks[k])) return false

    if (query) {
      return (
        row.nickName.toLowerCase().includes(query) ||
        row.medalName.toLowerCase().includes(query) ||
        String(row.roomid).includes(query) ||
        String(row.targetId).includes(query)
      )
    }
    return true
  })
})

const hasAnyBlackListTask = computed(() =>
  MEDAL_TASK_KEYS.some((key) => !medalTasks[key].isWhiteList),
)

// ─── 虚拟滚动 ───
const totalHeight = computed(() => filteredRows.value.length * ROW_HEIGHT)

const startIndex = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW_HEIGHT) - OVERSCAN))

const endIndex = computed(() =>
  Math.min(
    filteredRows.value.length,
    Math.ceil((scrollTop.value + viewportHeight.value) / ROW_HEIGHT) + OVERSCAN,
  ),
)

const visibleRows = computed(() => filteredRows.value.slice(startIndex.value, endIndex.value))
const offsetY = computed(() => startIndex.value * ROW_HEIGHT)

function syncViewportHeight() {
  if (scrollContainerRef.value && scrollContainerRef.value.clientHeight > 0) {
    viewportHeight.value = scrollContainerRef.value.clientHeight
  }
}

function onScroll(event: Event) {
  const el = event.target as HTMLElement
  scrollTop.value = el.scrollTop
  if (el.clientHeight > 0 && el.clientHeight !== viewportHeight.value) {
    viewportHeight.value = el.clientHeight
  }
}

watch([searchQuery, activeFilter], () => {
  scrollTop.value = 0
  if (scrollContainerRef.value) {
    scrollContainerRef.value.scrollTop = 0
  }
})

// ─── 加载与刷新粉丝勋章 ───
let unwatchFansMedals: () => void = () => {}

function ensureFansMedalsLoaded(forceRefresh = false) {
  if (!forceRefresh && biliStore.fansMedals) {
    loading.value = false
    return
  }
  loading.value = true
  unwatchFansMedals()
  unwatchFansMedals = watch(
    () => biliStore.fansMedalsMeta.status,
    (status) => {
      if (status === 'loaded' || status === 'error') {
        loading.value = false
        unwatchFansMedals()
      }
    },
  )
  if (forceRefresh || !biliStore.fansMedalsMeta.status) {
    moduleStore.rerunModule('Default_FansMedals', true)
  }
}

watch(visible, async (isOpen) => {
  if (isOpen) {
    ensureFansMedalsLoaded(false)
    await nextTick()
    syncViewportHeight()
  } else {
    unwatchFansMedals()
    editingRankRoomId.value = null
  }
})

// ─── 列级批量勾选 ───
function getColumnCheckState(key: MedalTaskKey): 'all' | 'some' | 'none' {
  const rows = filteredRows.value
  if (rows.length === 0) return 'none'
  let count = 0
  for (const row of rows) {
    if (row.tasks[key]) count++
  }
  if (count === 0) return 'none'
  if (count === rows.length) return 'all'
  return 'some'
}

function handleToggleColumnAll(key: MedalTaskKey) {
  const rows = filteredRows.value
  if (rows.length === 0) return
  const nextEnabled = getColumnCheckState(key) !== 'all'
  setTaskEnabledBatch(
    rows.map((row) => row.roomid),
    key,
    nextEnabled,
  )
  ElMessage.success({
    message: `已将当前筛选的 ${rows.length} 个粉丝牌的【${MEDAL_TASK_LABELS[key]}】设为${nextEnabled ? '执行' : '跳过'}`,
    duration: 2000,
  })
}

function handleToggleListMode(key: MedalTaskKey) {
  toggleTaskListMode(key)
  const isWhite = medalTasks[key].isWhiteList
  ElMessage.info({
    message: `【${MEDAL_TASK_LABELS[key]}】已无损切换为${isWhite ? '白名单（按自定义顺序执行，新牌子默认跳过）' : '黑名单（新牌子默认执行）'}`,
    duration: 2800,
  })
}

function handleConvertAllToWhiteList() {
  const count = convertAllToWhiteList()
  if (count > 0) {
    ElMessage.success({
      message: `已将 ${count} 个黑名单任务无损转为白名单（保留原勾选状态），自定义执行顺序已生效`,
      duration: 2800,
    })
  }
}

function handleApplyPreset(preset: MedalSortPreset) {
  applySortPreset(preset)
  const label = sortOptions.find((o) => o.value === preset)?.label ?? preset
  ElMessage.success({ message: `已按「${label}」重排全部粉丝牌`, duration: 1800 })
  selectedPreset.value = ''
}

function startEditRank(row: UnifiedMedalRow) {
  editingRankRoomId.value = row.roomid
  editingRankValue.value = String(row.rank)
}

function commitEditRank(roomid: number) {
  if (editingRankRoomId.value !== roomid) return
  const parsed = Number(editingRankValue.value)
  if (Number.isFinite(parsed) && parsed >= 1) {
    moveToRank(roomid, parsed)
  }
  editingRankRoomId.value = null
}

function cancelEditRank() {
  editingRankRoomId.value = null
}

function onAvatarError(event: Event) {
  const img = event.target as HTMLImageElement
  if (!img.src.includes('noface.jpg')) {
    img.src = FALLBACK_AVATAR
  }
}
</script>

<template>
  <ElDialog
    v-model="visible"
    title="粉丝牌统一管理与执行顺序"
    width="min(980px, 95vw)"
    top="3vh"
    :lock-scroll="false"
    append-to-body
    class="blth-dialog"
  >
    <div class="blth-mm">
      <!-- 语义说明条 -->
      <div class="blth-mm__banner">
        <span>
          <strong>勾选 = 执行任务</strong>，未勾选 =
          跳过该主播（原版黑名单中拉黑的主播已自动显示为未勾选）。
        </span>
        <span class="blth-mm__stats">
          共 {{ orderedMedals.length }} 个 · 当前显示 {{ filteredRows.length }} 个
        </span>
      </div>

      <!-- 第 1 排：搜索 + 状态筛选 + 刷新 -->
      <div class="blth-mm__toolbar">
        <ElInput
          v-model="searchQuery"
          size="small"
          clearable
          placeholder="搜索昵称 / 勋章名 / 房间号 / UID..."
          class="blth-mm__search"
        >
          <template #prefix>
            <UiIcon name="search" :size="14" />
          </template>
        </ElInput>

        <ElSegmented v-model="activeFilter" :options="filterTabs" size="small" />

        <ElButton
          size="small"
          :disabled="loading"
          title="重新获取最新粉丝勋章列表"
          @click="ensureFansMedalsLoaded(true)"
        >
          <UiIcon name="refresh" :size="13" :spin="loading" class="blth-mm__btn-icon" />
          <span>刷新</span>
        </ElButton>
      </div>

      <!-- 第 2 排：全局排序与白名单快捷控制栏 -->
      <div class="blth-mm__sortbar">
        <div class="blth-mm__sortbar-left">
          <span class="blth-mm__sortbar-label">一键重排：</span>
          <ElSelect
            v-model="selectedPreset"
            size="small"
            placeholder="选择规则快速重排..."
            :teleported="false"
            style="width: 170px"
            @change="(val) => val && handleApplyPreset(val as MedalSortPreset)"
          >
            <ElOption
              v-for="opt in sortOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </ElSelect>
          <span class="blth-mm__sortbar-tip">
            所有行均可直接点击 #序号 输入目标排名，或使用 ↑ / ↓ / 顶 调整顺序
          </span>
        </div>

        <div v-if="hasAnyBlackListTask" class="blth-mm__sortbar-right">
          <span class="blth-mm__warn-text">自定义顺序仅对白名单生效</span>
          <ElButton
            size="small"
            type="primary"
            plain
            title="将所有黑名单任务无损转为白名单，保留每个主播当前的勾选状态"
            @click="handleConvertAllToWhiteList"
          >
            全部转为白名单（保留勾选）
          </ElButton>
        </div>
      </div>

      <!-- 表头 -->
      <div class="blth-mm__grid blth-mm__head">
        <div class="blth-mm__col-rank">执行顺序</div>
        <div class="blth-mm__col-anchor">主播与粉丝勋章</div>
        <div v-for="key in MEDAL_TASK_KEYS" :key="key" class="blth-mm__col-task">
          <div
            class="blth-mm__head-check"
            :title="`批量全选/取消当前筛选的【${MEDAL_TASK_LABELS[key]}】`"
            @click="handleToggleColumnAll(key)"
          >
            <ElCheckbox
              :model-value="getColumnCheckState(key) === 'all'"
              :indeterminate="getColumnCheckState(key) === 'some'"
              size="small"
              @click.stop
              @change="handleToggleColumnAll(key)"
            />
            <span>{{ MEDAL_TASK_LABELS[key] }}</span>
          </div>
          <div class="blth-mm__head-meta">
            <span class="blth-mm__head-count">
              {{ taskEnabledCounts[key] }}/{{ orderedMedals.length }}
            </span>
            <ElTag
              size="small"
              class="blth-mm__mode-tag"
              :type="medalTasks[key].isWhiteList ? 'primary' : 'info'"
              effect="plain"
              :title="
                medalTasks[key].isWhiteList
                  ? '白名单：按自定义顺序执行，新牌子默认跳过（点击无损切换为黑名单）'
                  : '黑名单：新牌子默认执行（点击无损切换为白名单以启用自定义顺序）'
              "
              @click="handleToggleListMode(key)"
            >
              {{ medalTasks[key].isWhiteList ? '白名单' : '黑名单' }}
            </ElTag>
          </div>
        </div>
      </div>

      <!-- 虚拟滚动主体 -->
      <div ref="scrollContainerRef" class="blth-mm__viewport" @scroll="onScroll">
        <div v-if="loading" class="blth-mm__empty">
          <UiIcon name="loading" :size="18" spin />
          <span>正在加载粉丝勋章列表...</span>
        </div>

        <div v-else-if="filteredRows.length === 0" class="blth-mm__empty">
          <span>没有符合条件的粉丝勋章</span>
        </div>

        <div v-else class="blth-mm__spacer" :style="{ height: `${totalHeight}px` }">
          <div class="blth-mm__list" :style="{ transform: `translateY(${offsetY}px)` }">
            <div
              v-for="row in visibleRows"
              :key="row.roomid"
              class="blth-mm__grid blth-mm__row"
              :style="{ height: `${ROW_HEIGHT}px` }"
            >
              <!-- 全量统一排序列：每行均展示 #排名、上移、下移、一键置顶 -->
              <div class="blth-mm__col-rank">
                <ElInput
                  v-if="editingRankRoomId === row.roomid"
                  v-model="editingRankValue"
                  v-focus
                  type="number"
                  size="small"
                  class="blth-mm__rank-input"
                  @keydown.enter="commitEditRank(row.roomid)"
                  @keydown.esc="cancelEditRank"
                  @blur="commitEditRank(row.roomid)"
                />
                <ElTag
                  v-else
                  size="small"
                  :type="row.rank <= 3 ? 'primary' : 'info'"
                  effect="plain"
                  class="blth-mm__rank-tag"
                  title="点击直接输入目标排名，回车跳转"
                  @click="startEditRank(row)"
                >
                  #{{ row.rank }}
                </ElTag>

                <div class="blth-mm__rank-actions">
                  <button
                    type="button"
                    class="blth-mm__mini-btn"
                    :disabled="row.rank <= 1"
                    title="上移一位"
                    @click="shiftRow(row.roomid, -1)"
                  >
                    <UiIcon name="arrow-up" :size="12" />
                  </button>
                  <button
                    type="button"
                    class="blth-mm__mini-btn"
                    :disabled="row.rank >= orderedMedals.length"
                    title="下移一位"
                    @click="shiftRow(row.roomid, 1)"
                  >
                    <UiIcon name="arrow-down" :size="12" />
                  </button>
                  <button
                    type="button"
                    class="blth-mm__mini-btn blth-mm__mini-btn--top"
                    :disabled="row.rank <= 1"
                    title="一键移到第 1 位"
                    @click="moveToTop(row.roomid)"
                  >
                    顶
                  </button>
                </div>
              </div>

              <!-- 主播信息 + 直播间 / B站主页快捷按钮 -->
              <div class="blth-mm__col-anchor">
                <img
                  :src="row.avatar || FALLBACK_AVATAR"
                  loading="lazy"
                  referrerpolicy="origin"
                  alt=""
                  class="blth-mm__avatar"
                  @error="onAvatarError"
                />
                <div class="blth-mm__anchor-meta">
                  <div class="blth-mm__anchor-line">
                    <span class="blth-mm__nick" :title="row.nickName">{{ row.nickName }}</span>
                    <ElTag size="small" :type="row.isLighted ? 'primary' : 'info'" effect="plain">
                      {{ row.medalName }} Lv.{{ row.medalLevel }}
                    </ElTag>
                    <ElTag v-if="row.isLiving" size="small" type="success" effect="plain">
                      直播中
                    </ElTag>
                  </div>
                  <div class="blth-mm__room-line">
                    <a
                      class="blth-mm__ext-btn"
                      :href="`https://live.bilibili.com/${row.roomid}?visit_id=`"
                      target="_blank"
                      rel="noreferrer"
                      title="打开主播直播间"
                    >
                      <UiIcon name="external-link" :size="11" />
                      <span>直播间 {{ row.roomid }}</span>
                    </a>
                    <a
                      class="blth-mm__ext-btn"
                      :href="`https://space.bilibili.com/${row.targetId}`"
                      target="_blank"
                      rel="noreferrer"
                      title="打开主播 B 站个人空间"
                    >
                      <UiIcon name="user" :size="11" />
                      <span>B站主页</span>
                    </a>
                    <span v-if="!row.isLighted" class="blth-mm__dim-text">已熄灭</span>
                  </div>
                </div>
              </div>

              <!-- 4 个任务复选框 -->
              <div v-for="key in MEDAL_TASK_KEYS" :key="key" class="blth-mm__col-task">
                <ElCheckbox
                  :model-value="row.tasks[key]"
                  @change="setTaskEnabled(row.roomid, key, Boolean($event))"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="blth-mm__footer">
        <span class="blth-mm__footer-tip">
          提示：点击任意行的 #序号
          可直接输入目标排名跳转；点击列头「白名单/黑名单」标签可单独无损切换。
        </span>
        <ElButton type="primary" size="small" @click="visible = false">完成</ElButton>
      </div>
    </template>
  </ElDialog>
</template>

<style scoped>
.blth-mm {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.blth-mm__banner {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  background-color: var(--el-color-primary-light-9);
  border: 1px solid var(--el-color-primary-light-7);
  border-radius: 6px;
}

.blth-mm__stats {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.blth-mm__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.blth-mm__search {
  flex: 1;
  min-width: 200px;
}

.blth-mm__sortbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  background-color: var(--el-fill-color-lighter);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.blth-mm__sortbar-left,
.blth-mm__sortbar-right {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.blth-mm__sortbar-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.blth-mm__sortbar-tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.blth-mm__warn-text {
  font-size: 12px;
  color: var(--el-color-warning);
}

.blth-mm__btn-icon {
  margin-right: 3px;
}

.blth-mm__grid {
  display: grid;
  grid-template-columns: 132px minmax(260px, 1fr) repeat(4, 92px);
  gap: 6px;
  align-items: center;
  padding: 0 12px;
}

.blth-mm__head {
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--el-text-color-regular);
  background-color: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-lighter);
  border-bottom: none;
  border-radius: 6px 6px 0 0;
}

.blth-mm__head-check {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  cursor: pointer;
  user-select: none;
}

.blth-mm__head-meta {
  display: flex;
  gap: 4px;
  align-items: center;
  margin-top: 4px;
}

.blth-mm__head-count {
  font-size: 11px;
  font-weight: 400;
  color: var(--el-text-color-secondary);
}

.blth-mm__mode-tag {
  height: 18px;
  padding: 0 5px;
  font-size: 11px;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.blth-mm__mode-tag:hover {
  opacity: 0.82;
}

.blth-mm__viewport {
  position: relative;
  height: clamp(360px, 60vh, 720px);
  overflow-y: auto;
  background-color: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 0 0 6px 6px;
}

.blth-mm__spacer {
  position: relative;
  width: 100%;
}

.blth-mm__list {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
}

.blth-mm__row {
  border-bottom: 1px solid var(--el-border-color-extra-light);
  transition: background-color 0.12s ease;
}

.blth-mm__row:hover {
  background-color: var(--el-fill-color-light);
}

.blth-mm__col-rank {
  display: flex;
  gap: 5px;
  align-items: center;
}

.blth-mm__rank-tag {
  min-width: 38px;
  cursor: pointer;
}

.blth-mm__rank-input {
  width: 46px;
}

.blth-mm__rank-actions {
  display: inline-flex;
  gap: 2px;
  align-items: center;
}

.blth-mm__mini-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 21px;
  height: 21px;
  padding: 0;
  font-family: inherit;
  font-size: 11px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  background-color: var(--el-bg-color);
  border: 1px solid var(--el-border-color-light);
  border-radius: 4px;
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.blth-mm__mini-btn:disabled {
  cursor: not-allowed;
  opacity: 0.35;
}

.blth-mm__mini-btn:hover:not(:disabled) {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.blth-mm__mini-btn--top {
  font-weight: 500;
}

.blth-mm__col-anchor {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.blth-mm__avatar {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  object-fit: cover;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 50%;
}

.blth-mm__anchor-meta {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.blth-mm__anchor-line {
  display: flex;
  gap: 6px;
  align-items: center;
  min-width: 0;
}

.blth-mm__nick {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
  white-space: nowrap;
}

.blth-mm__room-line {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 11.5px;
}

.blth-mm__ext-btn {
  display: inline-flex;
  gap: 3px;
  align-items: center;
  padding: 1px 6px;
  font-size: 11px;
  line-height: 16px;
  color: var(--el-text-color-regular);
  text-decoration: none;
  background-color: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 4px;
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.blth-mm__ext-btn:hover {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.blth-mm__dim-text {
  color: var(--el-text-color-placeholder);
}

.blth-mm__col-task {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.blth-mm__empty {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  height: 240px;
  color: var(--el-text-color-secondary);
}

.blth-mm__footer {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.blth-mm__footer-tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
</style>
