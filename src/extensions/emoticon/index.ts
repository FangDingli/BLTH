import _ from 'lodash'
import Logger from '@/library/logger'
import type { LiveData } from '@/library/bili-api/data'
import { useExtStore, type EmoticonSendMode } from '@/extensions/extStore'
import { EmoticonAPI } from './api'

interface EmoticonItem {
  unique: string
  emoji: string
}

export type EmoticonTaskKey = 'light' | 'danmu'

const EXCLUSIVE_PKG_NAMES = new Set(['房间专属表情', 'UP主大表情'])
const COMMON_PKG_NAMES = new Set(['emoji', '通用表情'])

class EmoticonHelper {
  /** 按房间号缓存筛选后的可用表情池（空数组也缓存，避免同房间重复请求） */
  private cache = new Map<number, EmoticonItem[]>()
  private logger = new Logger('Ext_EmoticonHelper')

  /**
   * 获取指定直播间过滤后的表情包池
   * 优先级：房间专属/UP主大表情 > 通用表情
   */
  private async fetchRoomEmoticons(roomId: number): Promise<EmoticonItem[]> {
    const cached = this.cache.get(roomId)
    if (cached) {
      return cached
    }

    const exclusivePool: EmoticonItem[] = []
    const commonPool: EmoticonItem[] = []

    try {
      const response = await EmoticonAPI.getEmoticons(roomId)
      if (response.code === 0 && Array.isArray(response.data?.data)) {
        for (const pkg of response.data.data) {
          if (pkg.pkg_perm !== 1 || !Array.isArray(pkg.emoticons)) {
            continue
          }

          const validItems: EmoticonItem[] = pkg.emoticons
            .filter((emo) => emo.perm === 1 && Boolean(emo.emoticon_unique))
            .map((emo) => ({ unique: emo.emoticon_unique, emoji: emo.emoji }))

          if (validItems.length === 0) continue

          if (EXCLUSIVE_PKG_NAMES.has(pkg.pkg_name)) {
            exclusivePool.push(...validItems)
          } else if (COMMON_PKG_NAMES.has(pkg.pkg_name)) {
            commonPool.push(...validItems)
          }
        }
      } else {
        this.logger.warn(`获取房间 ${roomId} 表情包列表失败:`, response.message)
      }
    } catch (error) {
      this.logger.error(`获取房间 ${roomId} 表情包列表出错:`, error)
    }

    const finalPool = exclusivePool.length > 0 ? exclusivePool : commonPool
    this.cache.set(roomId, finalPool)
    return finalPool
  }

  /**
   * 尝试发送一条随机表情包弹幕
   */
  private async trySendEmoticon(medal: LiveData.FansMedalPanel.List): Promise<boolean> {
    const roomId = medal.room_info.room_id
    const targetId = medal.medal.target_id
    const nickName = medal.anchor_info.nick_name
    const medalName = medal.medal.medal_name

    const pool = await this.fetchRoomEmoticons(roomId)
    if (pool.length === 0) {
      this.logger.warn(
        `粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）没有可用表情包`,
      )
      return false
    }

    const chosen = pool[_.random(0, pool.length - 1)]

    try {
      const response = await EmoticonAPI.sendEmoticonMsg(chosen.unique, roomId)
      this.logger.log(`EmoticonAPI.sendEmoticonMsg(${chosen.unique}, ${roomId})`, response)

      if (response.code === 0 && response.msg === '') {
        this.logger.log(
          `粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包 ${chosen.emoji}(${chosen.unique}) 成功`,
        )
        return true
      }

      this.logger.warn(
        `粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包 ${chosen.emoji} 失败: [${response.code}] ${response.msg || response.message}`,
      )
    } catch (error) {
      this.logger.error(
        `粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${targetId}）的直播间（${roomId}）发送表情包出错:`,
        error,
      )
    }

    return false
  }

  /**
   * 按对应任务的发送模式发送弹幕或表情包
   */
  public async sendForTask(
    taskKey: EmoticonTaskKey,
    medal: LiveData.FansMedalPanel.List,
    fallbackText: string,
    sendTextFn: (msg: string) => Promise<boolean>,
  ): Promise<boolean> {
    const mode: EmoticonSendMode = useExtStore().extConfig.emoticonMode[taskKey]

    if (mode === 'text') {
      return await sendTextFn(fallbackText)
    }

    const sentEmoticon = await this.trySendEmoticon(medal)
    if (sentEmoticon) {
      return true
    }

    if (mode === 'prefer') {
      this.logger.log(
        `粉丝勋章【${medal.medal.medal_name}】表情包发送未成功，自动回退发送普通文字弹幕`,
      )
      return await sendTextFn(fallbackText)
    }

    // mode === 'only'
    return false
  }
}

export const emoticonHelper = new EmoticonHelper()
