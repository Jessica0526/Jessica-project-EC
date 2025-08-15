import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引入初始化样式文件
import '@/styles/common.css'

// 引入懒加载指令插件和注册
import { lazyPlugin } from './directives'

const app = createApp(App)
app.use(router)
app.use(lazyPlugin)
app.use(createPinia())
app.mount('#app')


