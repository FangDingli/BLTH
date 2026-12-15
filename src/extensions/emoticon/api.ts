import Request from '@/library/request'
import type { Live } from '@/library/bili-api/response'
import { packFormData, wbiSign } from '@/library/utils'
import { ts } from '@/library/luxon'
import { useBiliStore } from '@/stores'

export interface EmoticonSingle {
  emoji: string
  descript: string
  url: string
  is_dynamic: number
  in_player_area: number
  width: number
  height: number
  identity: number
  unlock_need_gift: number
  perm: number
  unlock_need_level: number
  emoticon_value_type: number
  bulge_display: number
  unlock_show_text: string
  unlock_show_color: string
  emoticon_unique: string
  emoticon_id: number
}

export interface EmoticonPackage {
  emoticons: EmoticonSingle[]
  pkg_id: number
  pkg_name: string
  pkg_type: number
  pkg_descript: string
  pkg_perm: number
  unlock_identity: number
  unlock_need_gift: number
  current_cover: string
}

export interface GetEmoticonsResponse {
  code: number
  message: string
  ttl: number
  data: {
    fans_brand: number
    purchase_url: string
    data: EmoticonPackage[]
  }
}

const liveRequest = new Request('https://api.live.bilibili.com', 'https://live.bilibili.com')

export const EmoticonAPI = {
  /**
   * 获取指定直播间可用的表情包列表
   */
  getEmoticons(room_id: number, platform = 'pc'): Promise<GetEmoticonsResponse> {
    return liveRequest.get<GetEmoticonsResponse>('/xlive/web-ucenter/v2/emoticon/GetEmoticons', {
      platform,
      room_id,
    })
  },

  /**
   * 发送直播间表情包弹幕
   */
  sendEmoticonMsg(
    msg: string,
    roomid: number,
    color = 16772431,
    web_location = '444.8',
  ): Promise<Live.SendMsg> {
    const bili_jct = useBiliStore().cookies!.bili_jct
    return liveRequest.post<Live.SendMsg>(
      '/msg/send',
      packFormData({
        bubble: 0,
        msg,
        color,
        mode: 1,
        dm_type: 1,
        emoticonOptions: '{"dm_type":1}',
        data_extend: '{"trackid":"-99998"}',
        fontsize: 25,
        rnd: ts(),
        roomid,
        csrf: bili_jct,
        csrf_token: bili_jct,
      }),
      {
        params: wbiSign({ web_location }),
      },
    )
  },
}
