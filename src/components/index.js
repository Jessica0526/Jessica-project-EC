
// 把 components 所有组件都进行全局化注册（插件）
import ImageView from "./imageView.vue"
import Sku from './XtxSku/index.vue'
export const componentPlugin = {
  install(app) {
    // app.component ('组件名字','组件配置对象')
    app.component('ImageView', ImageView)
    app.component('Sku', Sku)
  }
}
