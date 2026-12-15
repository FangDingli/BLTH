import { acceptHMRUpdate, defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { GM_getValue, GM_setValue } from '$'
import _ from 'lodash'

/** 表情包弹幕发送模式 */
export type EmoticonSendMode = 'prefer' | 'only' | 'text'

/** 非置顶粉丝牌的默认排序规则 */
export type MedalDefaultSortBy = 'default' | 'level_desc' | 'level_asc' | 'living_first'

export interface ExtConfig {
  emoticonMode: {
    light: EmoticonSendMode
    danmu: EmoticonSendMode
  }
  medalManager: {
    /** 置顶优先队列（按优先级从高到低排列的房间号） */
    pinnedRoomIds: number[]
    /** 非置顶粉丝牌的默认排序方式 */
    defaultSortBy: MedalDefaultSortBy
  }
}

const STORAGE_KEY = 'blth_ext'

const VALID_EMOTICON_MODES: readonly EmoticonSendMode[] = ['prefer', 'only', 'text']
const VALID_SORT_MODES: readonly MedalDefaultSortBy[] = [
  'default',
  'level_desc',
  'level_asc',
  'living_first',
]

function createDefaultExtConfig(): ExtConfig {
  return {
    emoticonMode: {
      light: 'prefer',
      danmu: 'prefer',
    },
    medalManager: {
      pinnedRoomIds: [],
      defaultSortBy: 'default',
    },
  }
}

function loadExtConfig(): ExtConfig {
  const raw = GM_getValue<Partial<ExtConfig>>(STORAGE_KEY, {})
  const defaults = createDefaultExtConfig()

  const rawLight = raw?.emoticonMode?.light
  const rawDanmu = raw?.emoticonMode?.danmu
  const rawPinned = raw?.medalManager?.pinnedRoomIds
  const rawSort = raw?.medalManager?.defaultSortBy

  return {
    emoticonMode: {
      light:
        rawLight && VALID_EMOTICON_MODES.includes(rawLight)
          ? rawLight
          : defaults.emoticonMode.light,
      danmu:
        rawDanmu && VALID_EMOTICON_MODES.includes(rawDanmu)
          ? rawDanmu
          : defaults.emoticonMode.danmu,
    },
    medalManager: {
      pinnedRoomIds: Array.isArray(rawPinned)
        ? Array.from(
            new Set(rawPinned.filter((id) => typeof id === 'number' && Number.isFinite(id))),
          )
        : defaults.medalManager.pinnedRoomIds,
      defaultSortBy:
        rawSort && VALID_SORT_MODES.includes(rawSort)
          ? rawSort
          : defaults.medalManager.defaultSortBy,
    },
  }
}

export const useExtStore = defineStore('blth_ext', () => {
  const extConfig = ref<ExtConfig>(loadExtConfig())

  watch(
    extConfig,
    _.debounce((newConfig: ExtConfig) => GM_setValue(STORAGE_KEY, newConfig), 250, {
      leading: true,
      trailing: true,
    }),
    { deep: true },
  )

  return {
    extConfig,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useExtStore, import.meta.hot))
}
