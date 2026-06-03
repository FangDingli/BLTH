// emoticonHelper.ts
import BAPI from '@/library/bili-api'
import _ from 'lodash'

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

class EmoticonHelper {
  /** * 按房间号暂存最终筛选出的可用表情代码数组 (emoticon_unique[])
   * 哪怕筛选后池子为空也会存入空数组，避免同一个房间连发10条弹幕时重复请求网络接口
   */
  private cache: Map<number, string[]> = new Map()

  /**
   * 获取指定直播间过滤后的表情包代码池
   */
  private async fetchRoomEmoticons(roomId: number): Promise<string[]> {
    if (this.cache.has(roomId)) {
      return this.cache.get(roomId)!
    }

    const exclusivePool: string[] = [] // 高优先级专属池 ("房间专属表情", "UP主大表情")
    const commonPool: string[] = [] // 低优先级通用池 ("emoji", "通用表情")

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
            .map((emo) => emo.emoticon_unique)

          if (validUniques.length === 0) continue

          if (pkg.pkg_name === '房间专属表情' || pkg.pkg_name === 'UP主大表情') {
            exclusivePool.push(...validUniques)
          } else if (pkg.pkg_name === 'emoji' || pkg.pkg_name === '通用表情') {
            commonPool.push(...validUniques)
          }
        }
      }
    } catch (error) {
      console.error(`[EmoticonHelper] 获取房间 ${roomId} 表情包失败:`, error)
    }

    const finalPool = exclusivePool.length > 0 ? exclusivePool : commonPool
    this.cache.set(roomId, finalPool)
    return finalPool
  }

  /**
   * 托管发送方法：干净利落，绝不二次尝试
   * @param roomId 直播间长号
   * @param defaultText 默认备用文本
   * @param sendMsgFn 原作者组件自带的普通弹幕发送函数指针
   */
  public async executeSend(
    roomId: number,
    defaultText: string,
    sendMsgFn: (msg: string) => Promise<boolean>,
  ): Promise<boolean> {
    const emoticonsPool = await this.fetchRoomEmoticons(roomId)

    // 分支 1：如果本地清洗后，发现池子里有可用表情，【只发表情】
    if (emoticonsPool && emoticonsPool.length > 0) {
      const chosenEmojiCode = emoticonsPool[_.random(0, emoticonsPool.length - 1)]

      try {
        const response = await BAPI.live.sendEmoticonMsg(chosenEmojiCode, roomId)

        if (response.code === 0 && response.msg === '') {
          return true // 表情包弹幕成功送达
        }
        // 如果被禁言、房间封禁、或者触发 B 站敏感词，接口会返回对应的错误码（如 code: 1650001 等）
        console.warn(
          `[EmoticonHelper] 房间 ${roomId} 表情发送失败: [${response.code}] ${response.msg || response.message}`,
        )
      } catch (err) {
        console.error(`[EmoticonHelper] 房间 ${roomId} 发送表情遭遇网络异常:`, err)
      }

      // 🎯 核心改动：只要决定了发表情，无论因为什么原因失败（如被禁言），
      // 都直接返回 false 宣告本次失败，绝对不调用 sendMsgFn 去碰纯文字，不产生二次请求。
      return false
    }

    // 分支 2：只有在本地彻底找不到任何可用表情包时，才直接走纯文字打卡
    return await sendMsgFn(defaultText)
  }
}

export const emoticonHelper = new EmoticonHelper()
