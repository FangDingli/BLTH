<script setup lang="ts">
import { ElSwitch } from 'element-plus'
import { useModuleStore } from '@/stores'
import helpInfo from '@/library/help-info'
import UiInfoButton from '@/ui/primitives/UiInfoButton.vue'

const moduleStore = useModuleStore()
const config = moduleStore.moduleConfig.RemoveElement
</script>

<template>
  <div class="blth-section">
    <div class="blth-card">
      <div class="blth-row">
        <ElSwitch v-model="config.removePKBox.enabled" active-text="移除大乱斗元素" />
        <UiInfoButton :item="helpInfo.RemoveElement.removePKBox" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeLiveWaterMark.enabled" active-text="移除直播间水印" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeLiveWaterMark" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeShopPopover.enabled" active-text="移除直播间小橙车弹窗" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeShopPopover" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeGameParty.enabled" active-text="移除直播间幻星派对标志" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeGameParty" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeGiftPopover.enabled" active-text="移除礼物赠送提示弹窗" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeGiftPopover" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeMicPopover.enabled" active-text="移除连麦状态提示" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeMicPopover" />
      </div>

      <div class="blth-row">
        <ElSwitch
          v-model="config.removeComboCard.enabled"
          active-text="移除直播间相同弹幕连续提示"
        />
        <UiInfoButton :item="helpInfo.RemoveElement.removeComboCard" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeHeaderStuff.enabled" active-text="移除直播画面上方杂项" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeHeaderStuff" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeFlipView.enabled" active-text="移除礼物栏下方广告" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeFlipView" />
      </div>

      <div class="blth-row">
        <ElSwitch v-model="config.removeLiveMosaic.enabled" active-text="移除直播间马赛克" />
        <UiInfoButton :item="helpInfo.RemoveElement.removeLiveMosaic" />
      </div>
    </div>
  </div>
</template>
