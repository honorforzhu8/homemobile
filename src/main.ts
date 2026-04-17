import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import vuetify from './plugins/vuetify'
import { initData } from '@/services/dataService'

// 样式
import '@/assets/styles/main.scss'
import '@/assets/styles/mobile.scss'

// 初始化全局数据（从 LocalStorage 加载或初始化默认数据）
initData()

const app = createApp(App)

// Vue Query 配置
const vueQueryOptions = {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        staleTime: 5 * 60 * 1000, // 5分钟
      },
    },
  },
}

app.use(VueQueryPlugin, vueQueryOptions)
app.use(pinia)
app.use(router)
app.use(vuetify)

app.mount('#app')
