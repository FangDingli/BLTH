<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { unsafeWindow } from '$'
import _ from 'lodash'
import PanelAside from './components/PanelAside.vue'
import PanelHeader from './components/PanelHeader.vue'
import PanelMain from './components/PanelMain.vue'
import { dce, dq, isSelfTopFrame, topFrameDocumentElement, waitForElement } from '@/library/dom'
import Logger from '@/library/logger'
import { useUIStore } from '@/stores'

const uiStore = useUIStore()
const logger = new Logger('UI_App')

const isShowPanel = uiStore.uiConfig.isShowPanel
uiStore.uiConfig.isShowPanel = false

let button: HTMLButtonElement | null = null
let buttonAnchor: HTMLElement | null = null
let buttonAnchorObserver: ResizeObserver | null = null
let domObserver: MutationObserver | null = null
const keydownCleanups: Array<() => void> = []

function updateButtonPosition() {
  if (!button || !buttonAnchor) return
  button.style.left = `${buttonAnchor.offsetLeft + buttonAnchor.offsetWidth + 15}px`
}

function syncLivePlayerRect() {
  if (!livePlayer) return
  const rect: DOMRect = livePlayer.getBoundingClientRect()
  uiStore.livePlayerRect.top = rect.top
  uiStore.livePlayerRect.left = rect.left
  uiStore.livePlayerRect.height = rect.height
  uiStore.livePlayerRect.width = rect.width
  uiStore.windowScrollPosition.x = unsafeWindow.scrollX
  uiStore.windowScrollPosition.y = unsafeWindow.scrollY
}

function buttonOnClick() {
  uiStore.changeShowPanel()
  if (button) {
    button.innerText = uiStore.isShowPanelButtonText
  }
}

const throttleButtonOnClick = _.throttle(buttonOnClick, 300)

function bindAltBHotkey(target: EventTarget) {
  const handler = (event: Event) => {
    const keyEvent = event as KeyboardEvent
    if (
      !keyEvent.altKey ||
      keyEvent.ctrlKey ||
      keyEvent.metaKey ||
      keyEvent.shiftKey ||
      keyEvent.key.toLowerCase() !== 'b'
    ) {
      return
    }
    const el = keyEvent.target as HTMLElement | null
    if (
      el &&
      (el.tagName === 'INPUT' ||
        el.tagName === 'TEXTAREA' ||
        el.tagName === 'SELECT' ||
        el.isContentEditable)
    ) {
      return
    }
    keyEvent.preventDefault()
    throttleButtonOnClick()
  }
  target.addEventListener('keydown', handler)
  keydownCleanups.push(() => target.removeEventListener('keydown', handler))
}

const livePlayer = dq('.player-section')

if (livePlayer) {
  syncLivePlayerRect()

  waitForElement(dq('#player-ctnr')!, '#head-info-vm > .header-left', 10e3)
    .then((anchor) => {
      buttonAnchor = anchor as HTMLElement
      button = dce('button')
      button.setAttribute('class', 'blth-btn')
      button.onclick = throttleButtonOnClick
      button.innerText = uiStore.isShowPanelButtonText
      buttonAnchor.after(button)
      updateButtonPosition()
      buttonAnchorObserver = new ResizeObserver(() => updateButtonPosition())
      buttonAnchorObserver.observe(buttonAnchor)
    })
    .catch((e: Error) => logger.error(e))

  if (!isSelfTopFrame()) {
    const topEl = topFrameDocumentElement()
    if (topEl) {
      bindAltBHotkey(topEl)
    }
  }
  bindAltBHotkey(document)

  window.addEventListener('resize', syncLivePlayerRect)

  domObserver = new MutationObserver(() => syncLivePlayerRect())
  domObserver.observe(document.body, { attributes: true })
  domObserver.observe(document.documentElement, { attributes: true })

  if (isShowPanel) {
    uiStore.uiConfig.isShowPanel = true
  }
} else {
  logger.error('livePlayer not found')
}

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncLivePlayerRect)
  buttonAnchorObserver?.disconnect()
  domObserver?.disconnect()
  keydownCleanups.forEach((cleanup) => cleanup())
})
</script>

<template>
  <Transition name="blth-panel-collapse">
    <section v-show="uiStore.uiConfig.isShowPanel" :style="uiStore.panelStyle" class="blth-panel">
      <header class="blth-panel__header">
        <PanelHeader />
      </header>
      <div class="blth-panel__body">
        <aside class="blth-panel__aside">
          <PanelAside />
        </aside>
        <main class="blth-panel__main">
          <PanelMain />
        </main>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.blth-panel {
  position: absolute;
  z-index: 1003;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--el-text-color-primary);
  background-color: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  box-shadow: var(--el-box-shadow-light);
}

.blth-panel__header {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
  align-items: center;
  height: 52px;
  padding: 0 14px;
  background-color: var(--el-bg-color-overlay);
  border-bottom: 1px solid var(--el-border-color-light);
}

.blth-panel__body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.blth-panel__aside {
  flex-shrink: 0;
  overflow-y: auto;
  background-color: var(--el-bg-color);
  border-right: 1px solid var(--el-border-color-light);
}

.blth-panel__main {
  flex: 1;
  min-width: 0;
  padding: 14px 16px;
  overflow-y: auto;
}

.blth-panel-collapse-enter-active,
.blth-panel-collapse-leave-active {
  transition: opacity 0.16s ease;
}

.blth-panel-collapse-enter-from,
.blth-panel-collapse-leave-to {
  opacity: 0;
}
</style>
