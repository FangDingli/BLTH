// emoticonHelper.ts
import BAPI from '@/library/bili-api'
import _ from 'lodash'
import Logger from '@/library/logger'

interface EmoticonSingle {
  emoji: string
  emoticon_unique: string
  perm: number // 1代表当前账号可用
}

interface EmoticonPackage {
  pkg_name: string
  pkg_perm: number // 1代表当前套组可用
  emoticons: EmoticonSingle[]
}

interface EmoticonItem {
  unique: string // 表情包代码
  emoji: string // 表情包名称
}

class EmoticonHelper {
  /** * 按房间号暂存最终筛选出的可用表情代码数组 (emoticon_unique[])
   * 哪怕筛选后池子为空也会存入空数组，避免同一个房间连发10条弹幕时重复请求网络接口
   */
  private cache: Map<number, EmoticonItem[]> = new Map()

  private logger: Logger = new Logger('DailyTasks_LiveTasks_EmoticonHelper')

  /**
   * 获取指定直播间过滤后的表情包代码池
   */
  private async fetchRoomEmoticons(roomId: number): Promise<EmoticonItem[]> {
    if (this.cache.has(roomId)) {
      return this.cache.get(roomId)!
    }

    const exclusivePool: EmoticonItem[] = [] // 高优先级专属池 ("房间专属表情", "UP主大表情")
    const commonPool: EmoticonItem[] = [] // 低优先级通用池 ("emoji", "通用表情")

    try {
      const url = `https://api.live.bilibili.com/xlive/web-ucenter/v2/emoticon/GetEmoticons?platform=pc&room_id=${roomId}`
      const res = await fetch(url, { credentials: 'include' }).then((r) => r.json())

      if (res.code === 0 && res.data && Array.isArray(res.data.data)) {
        const packages: EmoticonPackage[] = res.data.data

        for (const pkg of packages) {
          if (pkg.pkg_perm !== 1 || !pkg.emoticons || !Array.isArray(pkg.emoticons)) {
            continue
          }

          const validUniques = pkg.emoticons
            .filter((emo) => emo.perm === 1 && emo.emoticon_unique)
            .map((emo) => ({ unique: emo.emoticon_unique, emoji: emo.emoji }))

          if (validUniques.length === 0) continue

          if (pkg.pkg_name === '房间专属表情' || pkg.pkg_name === 'UP主大表情') {
            exclusivePool.push(...validUniques)
          } else if (pkg.pkg_name === 'emoji' || pkg.pkg_name === '通用表情') {
            commonPool.push(...validUniques)
          }
        }
      }
    } catch (error) {
      this.logger.error(`获取房间 ${roomId} 表情包失败:`, error)
    }

    const finalPool = exclusivePool.length > 0 ? exclusivePool : commonPool
    this.cache.set(roomId, finalPool)
    return finalPool
  }

  /**
   * @param nickName 主播昵称
   * @param medalName 粉丝牌名称
   * @param uid 主播 UID
   * @param roomId 直播间号
   * @param defaultText 文字弹幕（当没有可用表情包时发送）
   * @param sendMsgFn 原作者组件自带的普通弹幕发送函数指针
   */
  public async executeSend(
    nickName: string,
    medalName: string,
    uid: number,
    roomId: number,
    defaultText: string,
    sendMsgFn: (msg: string) => Promise<boolean>,
  ): Promise<boolean> {
    const emoticonsPool = await this.fetchRoomEmoticons(roomId)

    // 找到可用表情包，发送表情包
    if (emoticonsPool && emoticonsPool.length > 0) {
      const chosenItem = emoticonsPool[_.random(0, emoticonsPool.length - 1)]
      const chosenEmojiCode = chosenItem.unique
      const emoticonName = chosenItem.emoji

      try {
        const response = await BAPI.live.sendEmoticonMsg(chosenEmojiCode, roomId)

        this.logger.log(`BAPI.live.sendEmoticonMsg(${chosenEmojiCode}, ${roomId})`, response)

        if (response.code === 0 && response.msg === '') {
          // this.logger.log(`在主播房间（${roomId}）成功随机发送表情包弹幕: ${chosenEmojiCode}`)
          this.logger.log(
            `粉丝勋章【${medalName}】 在主播【${nickName}】（UID：${uid}）的直播间（${roomId}）发送随机表情包弹幕: ${emoticonName}(${chosenEmojiCode}) 成功`,
          )
          return true
        }

        this.logger.warn(
          `粉丝勋章【${medalName}】 在主播【${nickName}】的直播间（${roomId}）发送表情包 [${emoticonName}] 失败: [${response.code}] ${response.msg || response.message}`,
        )
      } catch (err) {
        this.logger.error(
          `粉丝勋章【${medalName}】 在主播【${nickName}】的直播间（${roomId}）发送表情包出错:`,
          err,
        )
      }

      return false
    }

    // 找不到可用表情包，发送普通弹幕
    return await sendMsgFn(defaultText)
  }
}

export const emoticonHelper = new EmoticonHelper()
