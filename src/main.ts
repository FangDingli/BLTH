import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './ui/App.vue'
import './ui/theme/elementPlus'
import './assets/css/element-dark-css-vars.css'
import './assets/css/base.css'
import './ui/styles/theme.css'
import { useCacheStore, useModuleStore } from './stores'
import { useExtStore } from './extensions/extStore'
import { dce, isTargetFrame } from './library/dom'
import Logger from './library/logger'
import { waitForMoment } from './library/utils'

async function bootstrap() {
  const logger = new Logger('Main')

  logger.log('document.readyState', document.readyState)

  const pinia = createPinia()

  const cacheStore = useCacheStore(pinia)
  const moduleStore = useModuleStore(pinia)
  useExtStore(pinia)

  cacheStore.checkCurrentScriptType()
  logger.log('当前脚本的类型为', cacheStore.currentScriptType)

  if (cacheStore.currentScriptType === 'Main') {
    cacheStore.startMainBLTHAliveHeartBeat()
  }

  moduleStore.loadModules('unknown')

  await waitForMoment('document-body')

  if (isTargetFrame()) {
    const app = createApp(App)

    app.use(pinia)

    moduleStore.loadModules('yes')

    await waitForMoment('document-end')

    const div = dce('div')
    div.id = 'BLTH'
    div.className = 'blth-root'
    document.body.append(div)
    app.mount(div)
  }
}

void bootstrap()
