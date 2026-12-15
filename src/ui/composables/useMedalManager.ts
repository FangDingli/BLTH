import { computed } from 'vue'
import { useBiliStore, useModuleStore } from '@/stores'
import { useExtStore, type MedalDefaultSortBy } from '@/extensions/extStore'

export type MedalTaskKey = 'light' | 'like' | 'danmu' | 'watch'

export const MEDAL_TASK_KEYS: readonly MedalTaskKey[] = ['light', 'like', 'danmu', 'watch']

export const MEDAL_TASK_LABELS: Record<MedalTaskKey, string> = {
  light: '点亮',
  like: '点赞',
  danmu: '弹幕',
  watch: '观看',
}

export const MEDAL_TASK_FULL_LABELS: Record<MedalTaskKey, string> = {
  light: '点亮熄灭勋章',
  like: '点赞',
  danmu: '发弹幕',
  watch: '观看直播',
}

export interface UnifiedMedalRow {
  roomid: number
  targetId: number
  avatar: string
  nickName: string
  medalName: string
  medalLevel: number
  isLighted: boolean
  isLiving: boolean
  isPinned: boolean
  /** 置顶序号（1-based），未置顶为 null */
  pinRank: number | null
  tasks: Record<MedalTaskKey, boolean>
}

export function useMedalManager() {
  const biliStore = useBiliStore()
  const moduleStore = useModuleStore()
  const extStore = useExtStore()

  const medalTasks = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks
  const managerConfig = extStore.extConfig.medalManager

  /** 按当前置顶顺序 + 默认排序规则计算全量粉丝牌有序列表（不受搜索/筛选影响） */
  const orderedMedals = computed<UnifiedMedalRow[]>(() => {
    const rawMedals = biliStore.filteredFansMedals
    const pinnedIndexMap = new Map<number, number>()
    managerConfig.pinnedRoomIds.forEach((id, idx) => pinnedIndexMap.set(id, idx))

    const taskSetMap: Record<MedalTaskKey, Set<number>> = {
      light: new Set(medalTasks.light.roomidList),
      like: new Set(medalTasks.like.roomidList),
      danmu: new Set(medalTasks.danmu.roomidList),
      watch: new Set(medalTasks.watch.roomidList),
    }

    const pinnedRows: Array<{ row: UnifiedMedalRow; pinOrder: number }> = []
    const normalRows: Array<{ row: UnifiedMedalRow; origIndex: number }> = []

    rawMedals.forEach((medal, origIndex) => {
      const roomid = medal.room_info.room_id
      const pinOrder = pinnedIndexMap.get(roomid)
      const isPinned = pinOrder !== undefined

      const row: UnifiedMedalRow = {
        roomid,
        targetId: medal.medal.target_id,
        avatar: medal.anchor_info.avatar,
        nickName: medal.anchor_info.nick_name,
        medalName: medal.medal.medal_name,
        medalLevel: medal.medal.level,
        isLighted: medal.medal.is_lighted === 1,
        isLiving: medal.room_info.living_status === 1,
        isPinned,
        pinRank: null,
        tasks: {
          light: medalTasks.light.isWhiteList
            ? taskSetMap.light.has(roomid)
            : !taskSetMap.light.has(roomid),
          like: medalTasks.like.isWhiteList
            ? taskSetMap.like.has(roomid)
            : !taskSetMap.like.has(roomid),
          danmu: medalTasks.danmu.isWhiteList
            ? taskSetMap.danmu.has(roomid)
            : !taskSetMap.danmu.has(roomid),
          watch: medalTasks.watch.isWhiteList
            ? taskSetMap.watch.has(roomid)
            : !taskSetMap.watch.has(roomid),
        },
      }

      if (isPinned) {
        pinnedRows.push({ row, pinOrder })
      } else {
        normalRows.push({ row, origIndex })
      }
    })

    pinnedRows.sort((a, b) => a.pinOrder - b.pinOrder)
    pinnedRows.forEach((item, idx) => {
      item.row.pinRank = idx + 1
    })

    const sortBy = managerConfig.defaultSortBy
    normalRows.sort((a, b) => {
      if (sortBy === 'level_desc') {
        return b.row.medalLevel - a.row.medalLevel || a.origIndex - b.origIndex
      }
      if (sortBy === 'level_asc') {
        return a.row.medalLevel - b.row.medalLevel || a.origIndex - b.origIndex
      }
      if (sortBy === 'living_first') {
        const liveDiff = Number(b.row.isLiving) - Number(a.row.isLiving)
        return liveDiff !== 0 ? liveDiff : b.row.medalLevel - a.row.medalLevel
      }
      return a.origIndex - b.origIndex
    })

    return [...pinnedRows.map((x) => x.row), ...normalRows.map((x) => x.row)]
  })

  /** 仅包含当前仍拥有的粉丝牌的有效置顶列表 */
  const activePinnedRoomIds = computed<number[]>(() =>
    orderedMedals.value.filter((row) => row.isPinned).map((row) => row.roomid),
  )

  /**
   * 按全量有序列表同步所有白名单任务的 roomidList 执行顺序
   * 保留用户已失效/未加载的旧 roomid 在末尾，绝不因搜索筛选而误删数据
   */
  function syncWhiteListOrders() {
    const fullOrder = orderedMedals.value.map((row) => row.roomid)
    const knownSet = new Set(fullOrder)

    for (const key of MEDAL_TASK_KEYS) {
      const conf = medalTasks[key]
      if (!conf.isWhiteList) continue
      const currentSet = new Set(conf.roomidList)
      const reorderedKnown = fullOrder.filter((id) => currentSet.has(id))
      const preservedUnknown = conf.roomidList.filter((id) => !knownSet.has(id))
      conf.roomidList = [...reorderedKnown, ...preservedUnknown]
    }
  }

  /** 设置单个粉丝牌在指定任务中的启用状态（白名单下自动维持全局顺序） */
  function setTaskEnabled(roomid: number, key: MedalTaskKey, enabled: boolean) {
    const conf = medalTasks[key]
    const shouldBeInList = conf.isWhiteList ? enabled : !enabled
    const idx = conf.roomidList.indexOf(roomid)

    if (shouldBeInList && idx === -1) {
      conf.roomidList.push(roomid)
      if (conf.isWhiteList) {
        syncWhiteListOrders()
      }
    } else if (!shouldBeInList && idx !== -1) {
      conf.roomidList.splice(idx, 1)
    }
  }

  /** 批量设置指定房间列表在某任务下的启用状态 */
  function setTaskEnabledBatch(roomids: number[], key: MedalTaskKey, enabled: boolean) {
    const conf = medalTasks[key]
    const shouldBeInList = conf.isWhiteList ? enabled : !enabled
    const listSet = new Set(conf.roomidList)

    for (const id of roomids) {
      if (shouldBeInList) {
        listSet.add(id)
      } else {
        listSet.delete(id)
      }
    }

    if (conf.isWhiteList) {
      const fullOrder = orderedMedals.value.map((row) => row.roomid)
      const knownSet = new Set(fullOrder)
      const ordered = fullOrder.filter((id) => listSet.has(id))
      const unknown = conf.roomidList.filter((id) => !knownSet.has(id) && listSet.has(id))
      conf.roomidList = [...ordered, ...unknown]
    } else {
      conf.roomidList = Array.from(listSet)
    }
  }

  /**
   * 切换指定任务的白名单/黑名单模式，并智能转换 roomidList 以保留当前所有粉丝牌的勾选状态
   */
  function toggleTaskListMode(key: MedalTaskKey) {
    const conf = medalTasks[key]
    const nextIsWhiteList = !conf.isWhiteList
    const rows = orderedMedals.value

    if (nextIsWhiteList) {
      // 黑名单 -> 白名单：把当前所有“启用”的勋章按全局顺序写入白名单
      conf.roomidList = rows.filter((row) => row.tasks[key]).map((row) => row.roomid)
    } else {
      // 白名单 -> 黑名单：把当前所有“停用”的勋章写入黑名单
      conf.roomidList = rows.filter((row) => !row.tasks[key]).map((row) => row.roomid)
    }
    conf.isWhiteList = nextIsWhiteList
  }

  /** 置顶/取消置顶某个粉丝牌 */
  function togglePin(roomid: number) {
    const active = [...activePinnedRoomIds.value]
    const idx = active.indexOf(roomid)
    if (idx !== -1) {
      active.splice(idx, 1)
    } else {
      active.push(roomid)
    }
    managerConfig.pinnedRoomIds = active
    syncWhiteListOrders()
  }

  /** 将已置顶粉丝牌调整到指定 1-based 排名 */
  function movePinnedToRank(roomid: number, targetRank: number) {
    const active = [...activePinnedRoomIds.value]
    const currentIdx = active.indexOf(roomid)
    if (currentIdx === -1) return

    const clampedIdx = Math.max(0, Math.min(active.length - 1, Math.trunc(targetRank) - 1))
    if (clampedIdx === currentIdx) return

    active.splice(currentIdx, 1)
    active.splice(clampedIdx, 0, roomid)
    managerConfig.pinnedRoomIds = active
    syncWhiteListOrders()
  }

  /** 将已置顶粉丝牌上移或下移一位 */
  function shiftPinned(roomid: number, delta: -1 | 1) {
    const currentIdx = activePinnedRoomIds.value.indexOf(roomid)
    if (currentIdx === -1) return
    movePinnedToRank(roomid, currentIdx + 1 + delta)
  }

  /** 更新默认排序规则并同步所有白名单顺序 */
  function setDefaultSortBy(sortBy: MedalDefaultSortBy) {
    managerConfig.defaultSortBy = sortBy
    syncWhiteListOrders()
  }

  /** 生成单个任务在主界面的简洁名单摘要文案 */
  function getTaskListSummary(key: MedalTaskKey): string {
    const conf = medalTasks[key]
    if (conf.isWhiteList) {
      return `白名单 · ${conf.roomidList.length} 个`
    }
    return conf.roomidList.length === 0
      ? '黑名单 · 全部参与'
      : `黑名单 · 排除 ${conf.roomidList.length} 个`
  }

  return {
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
    syncWhiteListOrders,
    getTaskListSummary,
  }
}
