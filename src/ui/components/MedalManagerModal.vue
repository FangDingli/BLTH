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
import type { MedalDefaultSortBy } from '@/extensions/extStore'
import {
  MEDAL_TASK_KEYS,
  MEDAL_TASK_LABELS,
  useMedalManager,
  type MedalTaskKey,
  type UnifiedMedalRow,
} from '@/ui/composables/useMedalManager'
import UiIcon from '@/ui/primitives/UiIcon.vue'

type MedalFilterType = 'all' | 'pinned' | 'lighted' | 'unlighted' | 'living' | 'enabled'

const ROW_HEIGHT = 54
const OVERSCAN = 6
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
  managerConfig,
  orderedMedals,
  activePinnedRoomIds,
  setTaskEnabled,
  setTaskEnabledBatch,
  toggleTaskListMode,
  togglePin,
  movePinnedToRank,
  shiftPinned,
  setDefaultSortBy,
} = useMedalManager()

const visible = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit('update:modelValue', val),
})

const searchQuery = ref('')
const activeFilter = ref<MedalFilterType>('all')
const loading = ref(false)
const scrollContainerRef = ref<HTMLElement | null>(null)
const scrollTop = ref(0)
const viewportHeight = ref(420)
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
  { value: 'pinned', label: '已置顶' },
  { value: 'lighted', label: '已点亮' },
  { value: 'unlighted', label: '未点亮' },
  { value: 'living', label: '直播中' },
  { value: 'enabled', label: '已启用' },
]

const sortOptions: Array<{ label: string; value: MedalDefaultSortBy }> = [
  { label: '非置顶：B站默认', value: 'default' },
  { label: '非置顶：等级降序', value: 'level_desc' },
  { label: '非置顶：等级升序', value: 'level_asc' },
  { label: '非置顶：直播中优先', value: 'living_first' },
]

const filteredRows = computed<UnifiedMedalRow[]>(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const filter = activeFilter.value

  return orderedMedals.value.filter((row) => {
    if (filter === 'pinned' && !row.isPinned) return false
    if (filter === 'lighted' && !row.isLighted) return false
    if (filter === 'unlighted' && row.isLighted) return false
    if (filter === 'living' && !row.isLiving) return false
    if (filter === 'enabled' && !MEDAL_TASK_KEYS.some((k) => row.tasks[k])) return false

    if (query) {
      return (
        row.nickName.toLowerCase().includes(query) ||
        row.medalName.toLowerCase().includes(query) ||
        String(row.roomid).includes(query)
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
    if (scrollContainerRef.value && scrollContainerRef.value.clientHeight > 0) {
      viewportHeight.value = scrollContainerRef.value.clientHeight
    }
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
    message: `已将当前筛选的 ${rows.length} 个粉丝牌的【${MEDAL_TASK_LABELS[key]}】设为${nextEnabled ? '开启' : '关闭'}`,
    duration: 2000,
  })
}

function handleToggleListMode(key: MedalTaskKey) {
  toggleTaskListMode(key)
  const isWhite = medalTasks[key].isWhiteList
  ElMessage.info({
    message: `【${MEDAL_TASK_LABELS[key]}】已切换为${isWhite ? '白名单（支持自定义执行顺序，新勋章默认跳过）' : '黑名单（新勋章默认参与）'}，已保留原有勾选状态`,
    duration: 2800,
  })
}

function startEditRank(row: UnifiedMedalRow) {
  if (row.pinRank === null) return
  editingRankRoomId.value = row.roomid
  editingRankValue.value = String(row.pinRank)
}

function commitEditRank(roomid: number) {
  if (editingRankRoomId.value !== roomid) return
  const parsed = Number(editingRankValue.value)
  if (Number.isFinite(parsed) && parsed >= 1) {
    movePinnedToRank(roomid, parsed)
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

function handleSortChange(sortBy: MedalDefaultSortBy) {
  setDefaultSortBy(sortBy)
}
</script>

<template>
  <ElDialog
    v-model="visible"
    title="粉丝牌统一管理与执行顺序"
    width="880px"
    top="6vh"
    :lock-scroll="false"
    :z-index="2100"
    append-to-body
    class="blth-dialog"
  >
    <div class="blth-mm">
      <!-- 顶栏：搜索 + 排序 + 刷新 -->
      <div class="blth-mm__toolbar">
        <ElInput
          v-model="searchQuery"
          size="small"
          clearable
          placeholder="搜索主播昵称 / 勋章名 / 房间号..."
          class="blth-mm__search"
        >
          <template #prefix>
            <UiIcon name="search" :size="14" />
          </template>
        </ElInput>

        <div class="blth-mm__toolbar-right">
          <ElSelect
            :model-value="managerConfig.defaultSortBy"
            size="small"
            style="width: 164px"
            @update:model-value="handleSortChange"
          >
            <ElOption
              v-for="opt in sortOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </ElSelect>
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
      </div>

      <!-- 筛选与统计 -->
      <div class="blth-mm__filters">
        <ElSegmented v-model="activeFilter" :options="filterTabs" size="small" />
        <span class="blth-mm__stats">
          共 {{ orderedMedals.length }} 个 · 置顶 {{ activePinnedRoomIds.length }} 个 · 显示
          {{ filteredRows.length }} 个
        </span>
      </div>

      <!-- 表头 -->
      <div class="blth-mm__grid blth-mm__head">
        <div class="blth-mm__col-rank">优先级</div>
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
          <ElTag
            size="small"
            class="blth-mm__mode-tag"
            :type="medalTasks[key].isWhiteList ? 'primary' : 'info'"
            effect="plain"
            :title="
              medalTasks[key].isWhiteList
                ? '白名单：按自定义顺序执行，新勋章默认跳过（点击无损切换为黑名单）'
                : '黑名单：新勋章默认参与（点击无损切换为白名单以启用自定义顺序）'
            "
            @click="handleToggleListMode(key)"
          >
            {{ medalTasks[key].isWhiteList ? '白名单' : '黑名单' }}
          </ElTag>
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
              :class="{ 'blth-mm__row--pinned': row.isPinned }"
              :style="{ height: `${ROW_HEIGHT}px` }"
            >
              <!-- 置顶与排序 -->
              <div class="blth-mm__col-rank">
                <ElButton
                  text
                  circle
                  size="small"
                  :type="row.isPinned ? 'primary' : 'default'"
                  class="blth-mm__pin-btn"
                  :title="row.isPinned ? '取消置顶' : '置顶到优先队列'"
                  @click="togglePin(row.roomid)"
                >
                  <UiIcon :name="row.isPinned ? 'pin-filled' : 'pin'" :size="14" />
                </ElButton>

                <template v-if="row.isPinned && row.pinRank !== null">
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
                    effect="plain"
                    class="blth-mm__rank-tag"
                    title="点击直接输入目标排名"
                    @click="startEditRank(row)"
                  >
                    #{{ row.pinRank }}
                  </ElTag>

                  <div class="blth-mm__shift-group">
                    <button
                      type="button"
                      class="blth-mm__shift-btn"
                      :disabled="row.pinRank <= 1"
                      title="上移一位"
                      @click="shiftPinned(row.roomid, -1)"
                    >
                      <UiIcon name="arrow-up" :size="11" />
                    </button>
                    <button
                      type="button"
                      class="blth-mm__shift-btn"
                      :disabled="row.pinRank >= activePinnedRoomIds.length"
                      title="下移一位"
                      @click="shiftPinned(row.roomid, 1)"
                    >
                      <UiIcon name="arrow-down" :size="11" />
                    </button>
                  </div>
                </template>
                <span v-else class="blth-mm__rank-dash">-</span>
              </div>

              <!-- 主播信息 -->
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
                      class="blth-mm__room-link"
                      :href="`https://live.bilibili.com/${row.roomid}?visit_id=`"
                      target="_blank"
                      rel="noreferrer"
                    >
                      房间 {{ row.roomid }}
                      <UiIcon name="external-link" :size="11" />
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

      <!-- 底部说明 -->
      <div class="blth-mm__hint">
        <span>提示：点击置顶图标加入优先队列，点击 #序号 可直接输入目标排名跳转。</span>
        <span v-if="hasAnyBlackListTask" class="blth-mm__hint-warn">
          自定义执行顺序仅对「白名单」任务生效，点击表头模式标签可无损切换。
        </span>
      </div>
    </div>

    <template #footer>
      <ElButton type="primary" size="small" @click="visible = false">完成</ElButton>
    </template>
  </ElDialog>
</template>

<style scoped>
.blth-mm {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.blth-mm__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
}

.blth-mm__search {
  flex: 1;
  min-width: 220px;
  max-width: 340px;
}

.blth-mm__toolbar-right {
  display: flex;
  gap: 8px;
  align-items: center;
}

.blth-mm__btn-icon {
  margin-right: 4px;
}

.blth-mm__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.blth-mm__stats {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.blth-mm__grid {
  display: grid;
  grid-template-columns: 116px minmax(240px, 1fr) repeat(4, 80px);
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
  gap: 5px;
  align-items: center;
  cursor: pointer;
  user-select: none;
}

.blth-mm__mode-tag {
  margin-top: 4px;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.blth-mm__mode-tag:hover {
  opacity: 0.82;
}

.blth-mm__viewport {
  position: relative;
  height: min(52vh, 440px);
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

.blth-mm__row--pinned {
  background-color: var(--el-color-primary-light-9);
}

.blth-mm__col-rank {
  display: flex;
  gap: 4px;
  align-items: center;
}

.blth-mm__pin-btn {
  width: 26px;
  height: 26px;
  padding: 0;
}

.blth-mm__rank-tag {
  min-width: 34px;
  cursor: pointer;
}

.blth-mm__rank-input {
  width: 44px;
}

.blth-mm__shift-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.blth-mm__shift-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 14px;
  padding: 0;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 3px;
}

.blth-mm__shift-btn:disabled {
  cursor: not-allowed;
  opacity: 0.3;
}

.blth-mm__shift-btn:hover:not(:disabled) {
  color: var(--el-color-primary);
  background-color: var(--el-fill-color);
}

.blth-mm__rank-dash {
  padding-left: 6px;
  font-size: 12px;
  color: var(--el-text-color-placeholder);
}

.blth-mm__col-anchor {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.blth-mm__avatar {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  object-fit: cover;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 50%;
}

.blth-mm__anchor-meta {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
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
  gap: 8px;
  align-items: center;
  font-size: 11.5px;
}

.blth-mm__room-link {
  display: inline-flex;
  gap: 3px;
  align-items: center;
  color: var(--el-text-color-secondary);
  text-decoration: none;
}

.blth-mm__room-link:hover {
  color: var(--el-color-primary);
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
  height: 180px;
  color: var(--el-text-color-secondary);
}

.blth-mm__hint {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.blth-mm__hint-warn {
  color: var(--el-color-warning);
}
</style>
