import { computed } from 'vue'
import { useBiliStore, useModuleStore } from '@/stores'
import { useExtStore, type MedalSortPreset } from '@/extensions/extStore'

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
  /** 全量列表中的 1-based 执行排名 */
  rank: number
  /** true 表示该粉丝牌会执行对应任务（已统一屏蔽底层黑白名单差异） */
  tasks: Record<MedalTaskKey, boolean>
}

export function useMedalManager() {
  const biliStore = useBiliStore()
  const moduleStore = useModuleStore()
  const extStore = useExtStore()

  const medalTasks = moduleStore.moduleConfig.DailyTasks.LiveTasks.medalTasks
  const managerConfig = extStore.extConfig.medalManager

  /** 按全局自定义顺序计算全量粉丝牌有序列表（不受搜索/筛选影响，每条均带真实全局排名） */
  const orderedMedals = computed<UnifiedMedalRow[]>(() => {
    const rawMedals = biliStore.filteredFansMedals
    const orderIndexMap = new Map<number, number>()
    managerConfig.customOrder.forEach((id, idx) => orderIndexMap.set(id, idx))

    const taskSetMap: Record<MedalTaskKey, Set<number>> = {
      light: new Set(medalTasks.light.roomidList),
      like: new Set(medalTasks.like.roomidList),
      danmu: new Set(medalTasks.danmu.roomidList),
      watch: new Set(medalTasks.watch.roomidList),
    }

    const items = rawMedals.map((medal, origIndex) => {
      const roomid = medal.room_info.room_id
      const orderIdx = orderIndexMap.get(roomid)

      const row: UnifiedMedalRow = {
        roomid,
        targetId: medal.medal.target_id,
        avatar: medal.anchor_info.avatar,
        nickName: medal.anchor_info.nick_name,
        medalName: medal.medal.medal_name,
        medalLevel: medal.medal.level,
        isLighted: medal.medal.is_lighted === 1,
        isLiving: medal.room_info.living_status === 1,
        rank: origIndex + 1,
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

      return { row, orderIdx, origIndex }
    })

    if (orderIndexMap.size > 0) {
      items.sort((a, b) => {
        const hasA = a.orderIdx !== undefined
        const hasB = b.orderIdx !== undefined
        if (hasA && hasB) return a.orderIdx! - b.orderIdx!
        if (hasA) return -1
        if (hasB) return 1
        return a.origIndex - b.origIndex
      })
    }

    return items.map((item, idx) => {
      item.row.rank = idx + 1
      return item.row
    })
  })

  /** 每个任务当前“实际会执行”的粉丝牌数量 */
  const taskEnabledCounts = computed<Record<MedalTaskKey, number>>(() => {
    const counts: Record<MedalTaskKey, number> = { light: 0, like: 0, danmu: 0, watch: 0 }
    for (const row of orderedMedals.value) {
      for (const key of MEDAL_TASK_KEYS) {
        if (row.tasks[key]) counts[key]++
      }
    }
    return counts
  })

  /** 已启用白名单（支持自定义执行顺序）的任务数量 */
  const whiteListTaskCount = computed<number>(
    () => MEDAL_TASK_KEYS.filter((key) => medalTasks[key].isWhiteList).length,
  )

  /**
   * 按全量有序列表同步所有白名单任务的 roomidList 执行顺序
   * 保留已失效/未加载的旧 roomid 在末尾，绝不因搜索筛选而误删数据
   */
  function syncWhiteListOrders(explicitOrder?: number[]) {
    const fullOrder = explicitOrder ?? orderedMedals.value.map((row) => row.roomid)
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
      conf.roomidList = rows.filter((row) => row.tasks[key]).map((row) => row.roomid)
    } else {
      conf.roomidList = rows.filter((row) => !row.tasks[key]).map((row) => row.roomid)
    }
    conf.isWhiteList = nextIsWhiteList
  }

  /** 一键将所有黑名单任务无损转为白名单（保留全部勾选状态并立即启用自定义顺序） */
  function convertAllToWhiteList(): number {
    let converted = 0
    for (const key of MEDAL_TASK_KEYS) {
      if (!medalTasks[key].isWhiteList) {
        toggleTaskListMode(key)
        converted++
      }
    }
    return converted
  }

  /** 将任意粉丝牌移动到指定 1-based 全局排名 */
  function moveToRank(roomid: number, targetRank: number) {
    const fullIds = orderedMedals.value.map((row) => row.roomid)
    const currentIdx = fullIds.indexOf(roomid)
    if (currentIdx === -1) return

    const clampedIdx = Math.max(0, Math.min(fullIds.length - 1, Math.trunc(targetRank) - 1))
    if (clampedIdx === currentIdx) return

    fullIds.splice(currentIdx, 1)
    fullIds.splice(clampedIdx, 0, roomid)
    managerConfig.customOrder = fullIds
    syncWhiteListOrders(fullIds)
  }

  /** 将任意粉丝牌在全局列表中上移或下移一位 */
  function shiftRow(roomid: number, delta: -1 | 1) {
    const currentIdx = orderedMedals.value.findIndex((row) => row.roomid === roomid)
    if (currentIdx === -1) return
    moveToRank(roomid, currentIdx + 1 + delta)
  }

  /** 将任意粉丝牌一键置顶到第 1 位 */
  function moveToTop(roomid: number) {
    moveToRank(roomid, 1)
  }

  /** 按预设规则一键重排全量粉丝牌（之后仍可继续对任意行微调排名） */
  function applySortPreset(preset: MedalSortPreset) {
    const rawMedals = biliStore.filteredFansMedals
    if (preset === 'default') {
      managerConfig.customOrder = []
      syncWhiteListOrders(rawMedals.map((m) => m.room_info.room_id))
      return
    }

    const sorted = rawMedals.map((medal, origIndex) => ({ medal, origIndex }))
    sorted.sort((a, b) => {
      if (preset === 'level_desc') {
        return b.medal.medal.level - a.medal.medal.level || a.origIndex - b.origIndex
      }
      if (preset === 'level_asc') {
        return a.medal.medal.level - b.medal.medal.level || a.origIndex - b.origIndex
      }
      // living_first
      const liveDiff =
        Number(b.medal.room_info.living_status === 1) -
        Number(a.medal.room_info.living_status === 1)
      return liveDiff !== 0 ? liveDiff : b.medal.medal.level - a.medal.medal.level
    })

    const nextIds = sorted.map((item) => item.medal.room_info.room_id)
    managerConfig.customOrder = nextIds
    syncWhiteListOrders(nextIds)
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
    taskEnabledCounts,
    whiteListTaskCount,
    setTaskEnabled,
    setTaskEnabledBatch,
    toggleTaskListMode,
    convertAllToWhiteList,
    moveToRank,
    shiftRow,
    moveToTop,
    applySortPreset,
    syncWhiteListOrders,
    getTaskListSummary,
  }
}
