import { acceptHMRUpdate, defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { GM_getValue, GM_setValue } from '$'
import _ from 'lodash'

/** 表情包弹幕发送模式 */
export type EmoticonSendMode = 'prefer' | 'only' | 'text'

/** 一键重排粉丝牌的预设排序规则 */
export type MedalSortPreset = 'default' | 'level_desc' | 'level_asc' | 'living_first'

export interface ExtConfig {
  emoticonMode: {
    light: EmoticonSendMode
    danmu: EmoticonSendMode
  }
  medalManager: {
    /** 全局自定义执行顺序（按优先级从高到低排列的房间号） */
    customOrder: number[]
  }
}

const STORAGE_KEY = 'blth_ext'

const VALID_EMOTICON_MODES: readonly EmoticonSendMode[] = ['prefer', 'only', 'text']

function createDefaultExtConfig(): ExtConfig {
  return {
    emoticonMode: {
      light: 'prefer',
      danmu: 'prefer',
    },
    medalManager: {
      customOrder: [],
    },
  }
}

function sanitizeRoomIdList(raw: unknown): number[] {
  if (!Array.isArray(raw)) return []
  return Array.from(new Set(raw.filter((id) => typeof id === 'number' && Number.isFinite(id))))
}

function loadExtConfig(): ExtConfig {
  const raw = GM_getValue<Record<string, any>>(STORAGE_KEY, {})
  const defaults = createDefaultExtConfig()

  const rawLight = raw?.emoticonMode?.light
  const rawDanmu = raw?.emoticonMode?.danmu
  // 兼容旧版 pinnedRoomIds，平滑迁移至 customOrder
  const rawOrder = raw?.medalManager?.customOrder ?? raw?.medalManager?.pinnedRoomIds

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
      customOrder: sanitizeRoomIdList(rawOrder),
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
