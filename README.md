

vue3-project-EC项目

## 1. 项目起步

### 1.1 element Plus按需导入配置

**安装element-plus** 

```shell
npm install element-plus --save
```

**安装两个插件**

```shell
npm install -D unplugin-vue-components unplugin-auto-import
```

**配置 vite.config.ts 文件**

```ts
// 导入插件包
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// 配置plugins选项内部两个插件
 plugins: [
    // ...
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
```

### 1.2 Element Plus主题色定制

**安装sass**

```shell
npm i sass -D
```

**准备定制化的样式文件**

styles/element/index.scss

```scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
    $colors: (
    'primary': ('base': #409eff,
    ),
    'success': ('base': #67c23a,
    ),
    'warning': ('base': #e6a23c,
    ),
    'danger': ('base': #f56c6c,
    ),
    'error': ('base': #f56c6c,
    ),
    'info': ('base': #909399,
    ),
  ),
);
```

**自动导入配置**

1. 配置element Plus采用sass样式色系统

2. 自动导入定制化样式文件进行样式覆盖

   ```scss
    plugins: [
       vue(),
       Components({
       resolvers: [
       // 配置element Plus采用sass样式色系统
       ElementPlusResolver({ importStyle: "sass"}),
       ],
       }),
   css: {
       preprocessorOptions: {
         scss: {
         // 自动导入定制化样式文件进行样式覆盖
           additionalData: `@use "@/styles/element/index.scss" as *;`,
         },
       },
     },
   ```

### 1.3 axios基础配置

**安装axios**

```shell
npm i axios
```

**在 utils文件夹下新建http.js**

1. 导入axios
2. 创建一个实例
3. 添加两个拦截器
4. export 实例

```js
// axios基础封装
import axios from "axios";

const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
})

// 添加请求拦截器
instance.interceptors.request.use(config => {
    return config;
  }, e => Promise.reject(e));

// 添加响应拦截器
instance.interceptors.response.use(res => res.data,
 e => {
    return Promise.reject(e);
  });

export default httpInstance
```

**在 apis 文件夹下新建testAPI.js**

```js
import httpInstance from "@/utils/http";

export function getCategory() {
  return httpInstance({
    url: 'home/category/head'
  })
}
```

**在 main.js 里面添加测试接口函数**

```js
// 测试接口函数
import { getCategory } from './apis/testAPI'
getCategory().then(res => {
  console.log(res)
})
```

### 1.4 项目整体路由设计

**设计一级路由（首页和登录页）**

在 eslint.config.js 添加配置

```js
{
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
```

在 router/index.js 里面配置 path 和 component 对应关系

```js
// createRouter创建 router实例对象
//  createWebHistory创建history模式的路由
import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // path和component对应关系的位置
  routes: [
    {
      path:'/',
      component: Layout
    },
    {
      path: '/login',
      component: Login
    }
  ],
})

export default router
```

在 APP.vue 里面添加路由出口

```vue
<template>
  <!-- 一级路由出口组件 -->
   <RouterView />
</template>

```

**设计二级路由（在一级路由内部进行切换）**

```js
routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',  // 可以使得在首页也一起显示home页内容（默认二级路由）
          component: Home
        },
        {
          path: 'category',
          component: Category
        },
      ]
    },
```

并且在 Layout/index.vue 里面添加二级路由出口

```vue
<template>
  <div> 我是首页
  <!-- 二级路由出口 -->
   <RouterView />
   </div>
</template>

```

### 1.5 静态资源引入

1. 图片资源：把 images 文件放在 assets 目录下

2. 样式资源： 把 common.css 文件放到 styles 目录下

3. 在main.js 里面引入

   ```js
   // 引入初始化样式文件

   import '@/styles/common.css'
   ```





### 1.6 scss文件的自动导入

1. 新增一个  styles/var.css 文件，存入色值的变量

2. 通过 vite.config.js 配置自动导入文件

   ```scss
   css: {
       preprocessorOptions: {
         scss: {
           // 自动导入定制化样式文件进行样式覆盖
           additionalData: `
             @use "@/styles/element/index.scss" as *;
             // 添加以下
             @use "@/styles/var.scss" as *;
           `,
         },
       },
     },
   ```

   ​





## 2. Layout部分

在 views/Layout/components下创建

1. Nav区域
2. Header区域
3. Footer区域



### 2.1 阿里巴巴图标引用

1. 拷贝项目下面生成的fontclass代码：、

加入 index.html 文件 head 标签里

```
<link rel="stylesheet" href="//at.alicdn.com/t/font_2143783_iq6z4ey5vu.css">
```

2. 挑选相应图标并获取类名，应用于页面：

```
<i class="iconfont icon-xxx"></i>
```



### 2.2 Layout一级导航渲染

在 api/layout.js 里面，定义一个 API 请求函数 `getCategoryAPI()`，用于向 `/home/category/head` 发送 **GET 请求**。

```js
import httpInstance from "@/utils/http";

export function getCategoryAPI()
{
  return httpInstance({
    url:'/home/category/head'
  })
}
```

在 layoutHeader.vue 里面 

```vue
<script setup>
import {getCategoryAPI} from '@/apis/layout'
import { onMounted } from 'vue';

// 定义异步函数，调用 API
const getCategory = async() => {
  const res = await getCategoryAPI()
  console.log(res);
}

// 在组件挂载时自动调用 getCategory
onMounted(() => {
  getCategory()
})

</script>
```

**请求测试没问题，接下来准备导航渲染**

准备响应式数据

```js
const categoryList = ref([])
// 定义异步函数，调用 API
const getCategory = async() => {
  const res = await getCategoryAPI()
  console.log(res);
  categoryList.value = res.result
}
```

用v-for遍历

```html
<li class="home" v-for="item in categoryList" :key="item.id">
	<RouterLink to="/">{{item.name}}</RouterLink>
</li>
```



### 2.3 Layout吸顶导航

1. views/Layout/component/Layoutfixed.vue 准备吸顶导航组件。
2. 在 Layout/index.vue 中引入 <Layoutfixed />
3. 下载vueuse

```shell
npm i @vueuse/core
```

**usescroll获取滚动距离**

![75510137085](C:\Users\PC\AppData\Local\Temp\1755101370852.png)

在代码中实现

```js
import { useScroll } from '@vueuse/core'
const {y} = useScroll(window)
// 动态类实现，当滚动距离>78显示  
<div class="app-header-sticky " :class="{show: y>78}">
```



#### pinia优化导航数据

因为 layoutfixed 组件和 layoutheader 列表完全一致，发送两次网络请求存在浪费，所以进行pinia优化重复请求**

让pinia统一管控数据，再将数据下放到需要用到这个数据的组件

为了避免重复请求，采取以下：在子组件的公共父组件里（Layout/index.vue）触发action

1. 在 stores/category.js 里面写 state 和 action

```js
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout'
export const useCategoryStore = defineStore('category', () => {
  // 导航列表逻辑
  // state 导航列表数据
  const categoryList = ref([])

  // action获取导航数据的方法
  const getCategory = async () => {
    const res = await getCategoryAPI()
    console.log(res);
    categoryList.value = res.result
  }

  return {
    categoryList,
    getCategory
  }
})

```

2. 在 layout/index.vue 里面触发获取导航列表的 action

```js
// 触发获取导航列表的 action
import { useCategoryStore } from '@/stores/category'
import { onMounted } from 'vue'
const categoryStore = useCategoryStore()
onMounted(() => categoryStore.getCategory())
```

3. 在layoutHeader.vue 和 layoutfixed.vue 里面使用

```js
<script setup>
// 使用pinia里面的数据
import { useCategoryStore } from '@/stores/category';
const categoryStore = useCategoryStore()
</script>
```

```html
<li class="home" v-for="item in categoryStore.categoryList" :key="item.id">
     <RouterLink to="/">{{item.name}}</RouterLink>
</li>
```





## 3. Home模块

按照结构新增五个组件，准备最简单的模版，分别在Home模块的入口组件中引入

- HomeCategory
- HomeBanner
- HomeNew
- HomeHot
- HomeProduct



### 3.1 home-category 分类实现

Home/component/HomeCategory.vue 实现



### 3.2 轮播图实现

Home/component/HomeBanneer.vue 实现静态

在 api 下面创建 Home.js 封装接口

```js
import httpInstance from "@/utils/http";

export function getBannnerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}
```

去组件里渲染数据

```js
<script setup>
import {getBannerAPI} from '@/apis/home'
import { onMounted, ref } from 'vue';

const bannerList = ref([])

const getBanner = async()=> {
  const res = await getBannerAPI()
  bannerList.value = res.result
}
onMounted(()=> getBanner())
</script>
```



### 3.3 组件封装（新鲜好物&人气推荐）

因为 “新鲜好物” 和 “人气推荐” 结构相似，所以将可能发生变化的部分抽形成组件参数



1. 主标题和副标题是纯文本，可以抽象成 **props**

   ```vue
   <script setup>
   //定义props
   defineProps({
     //主标题
     title: {
       type:String
     },
     // 副标题
     subTiltle: {
       type:String
     }
   })
   </script>
   <!-- 主标题和副标题 -->
           <h3>
             {{title}}<small>{{subTiltle}}</small>
           </h3>
   ```

   ​

2. 主题部分是复杂内容，可以抽象成 **插槽**

   ```html
   <!-- 主体内容区域 -->
         <div>
           <slot></slot>
         </div>
   ```

   在 Home/component/HomeNews.vue 和 HomeHot.vue 中写

#### 3.3.1 新鲜好物

**封装接口 api/home.js**

```js
export function findNewAPI() {
  return httpInstance({
    url: '/home/new'
  })
}
```

**在 Home/component/HomeNews.vue 编写内容**

```vue
<script setup>
import HomePanel from './HomePanel.vue';
import { findNewAPI } from '@/apis/home';
import { onMounted, ref } from 'vue';
const NewList = ref([])
const getNewList = async()=> {
  const res = await findNewAPI()
  NewList.value = res.result
}

onMounted(() => getNewList())
</script>

<template>
  <HomePanel title="新鲜好物" sub-tiltle="新鲜出炉 品质靠谱">
    <ul class="goods-list">
        <li v-for="item in NewList" :key="item.id">
          <RouterLink to="/">
            <img :src="item.picture" alt="" />
            <p class="name">{{ item.name }}</p>
            <p class="price">&yen;{{ item.price }}</p>
          </RouterLink>
        </li>
    </ul>
  </HomePanel>
</template>
```



#### 3.3.2 人气推荐

封装接口 api/home.js**

```js
export const getHotAPI = () => {
  return httpInstance({
      url: 'home/hot'
  })
}
```

**在 Home/component/HomeNews.vue 编写内容**

```vue
<script setup>
import HomePanel from './HomePanel.vue'
import { getHotAPI } from '@/apis/home'
import { onMounted, ref } from 'vue'
const hotList = ref([])
const getHotList = async () => {
  const res = await getHotAPI()
  hotList.value = res.result
  console.log(hotList.value);
}
onMounted(() => getHotList())
</script>

<template>
  <HomePanel title="人气推荐" sub-title="人气爆款 不容错过">
      <ul class="goods-list">
        <li v-for="item in hotList" :key="item.id">
          <RouterLink to="/">
            <img :src="item.picture" alt="">
            <p class="name">{{ item.title }}</p>
            <p class="desc">{{ item.alt }}</p>
          </RouterLink>
        </li>
      </ul>
  </HomePanel>
</template>
```



### 3.4 图片懒加载

指令用法：

```html
<img v-img-lazy = "item.picture">
```

1. 在 directives/index.js 里面实现逻辑

```js
// 定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'

export const lazyPlugin = {
  install (app) {
    // 懒加载指令逻辑
    app.directive('img-lazy', {
      mounted (el, binding) {
        // el: 指令绑定的那个元素 img
        // binding: binding.value  指令等于号后面绑定的表达式的值  图片url
        console.log(el, binding.value)
        const { stop } = useIntersectionObserver(
          el,
          ([{ isIntersecting }]) => {
            console.log(isIntersecting)
            if (isIntersecting) {
              // 进入视口区域
              el.src = binding.value
              stop()
            }
          },
        )
      }
    })
  }
}
```

2. 在 main.js 里面引入懒加载指定插件和注册

   ```js
   // 引入懒加载指令插件和注册
   import { lazyPlugin } from './directives'

   app.use(lazyPlugin)
   ```

   ​

### 3.5 Home-Product模块

静态结构 -----> 封装接口函数 -----> 获取渲染数据 -----> 图片懒加载



### 3.5 封装GoodsItem组件

抽象props参数

```vue
<script setup>
defineProps({
  goods:{
    type: Object,
    default:() => { }
  }
})
</script>

<template>

  <RouterLink to="/" class="goods-item">
      <img v-img-lazy="goods.picture" alt="" />
      <p class="name ellipsis">{{ goods.name }}</p>
      <p class="desc ellipsis">{{ goods.desc }}</p>
      <p class="price">&yen;{{ goods.price }}</p>
  </RouterLink>
</template>

<style lang="scss">
.goods-item {
      display: block;
      width: 220px;
      padding: 20px 30px;
      text-align: center;
      transition: all .5s;

      &:hover {
        transform: translate3d(0, -3px, 0);
        box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
      }

      img {
        width: 160px;
        height: 160px;
      }

      p {
        padding-top: 10px;
      }

      .name {
        font-size: 16px;
      }

      .desc {
        color: #999;
        height: 29px;
      }

      .price {
        color: $priceColor;
        font-size: 20px;
      }
    }
</style>
```





## 4. 一级分类

### 4.1 路由配置

router / index.js

```js
{
      path: '/category/:id',
      component: Category
 },
```

Layout / component / LayoutHeader.vue 

```html
<RouterLink :to="`/category/${item.id}`">{{item.name}}</RouterLink>
```



### 4.2 面包屑导航渲染

apis / category.js 封装接口

```js
import request from '@/utils/http'
export function getCategoryAPI(id){
  return request({
    url:'/category',
    params: {
      id
    }
  })
}
```

 在 views / category / index.js 里面

**用 route 获取路由参数**

```js
<script setup>
import { getCategoryAPI } from '@/apis/layout';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const CategoryData = ref ({})
const route = useRoute()
const getCategory = async()=> {
  const res = await getCategoryAPI(route.params.id)
  CategoryData.value = res.result
}
onMounted(()=> getCategory())
</script>
```



### 4.3 一级分类轮播图

和首页的轮播图一样（只有接口参数不同），改造之前的接口

```js
export function getBannerAPI(params = {}) {
  // 默认为1 商品为2
  const {distributionSite = '1'} = params
  return httpInstance({
    url: '/home/banner',
    params:{
      distributionSite
    }
  })
}
```

其他cv首页轮播图逻辑



### 4.4 激活状态控制

![75535927357](C:\Users\PC\AppData\Local\Temp\1755359273577.png)

如上图，给 “美食” 添加激活状态，

```html
<RouterLink active-class="active" :to="`/category/${item.id}`">{{item.name}}</RouterLink>
```



### 4.5 分类列表渲染

在Category / index.vue 里面添加轮播图模块

**解决路由缓存问题：**

1. 方法一：加key

```html

<!-- 添加key 破坏复用机制 强制销毁重建 -->

  <RouterView :key="$route.fullPath"/>
```

2. 方法二：用 onBeforeRouteUpdate

```js
import { onBeforeRouteUpdate } from 'vue-router';
// 获取数据
const CategoryData = ref ({})
const route = useRoute()
const getCategory = async(id = route.params.id)=> {
  const res = await getCategoryAPI(id)
  CategoryData.value = res.result
}
onMounted(() => getCategory())

// 目标：路由参数变化的时候，可以把分类数据接口重新发送
onBeforeRouteUpdate((to)=> {
  // 使用最新的路由参数请求最新的分类数据
  getCategory(to.params.id)
})
```



### 4.6 逻辑函数拆分业务

在 category / composable 下面封装业务

```js
// 封装Banner轮播图的业务代码

import { ref, onMounted } from "vue";
import { getBannerAPI } from "@/apis/home";

export function useBanner() {
  const BannerList = ref([])

  const getbanner = async () => {
    const res = await getBannerAPI({
      distributionSite: '2'
    })
    console.log(res);

    BannerList.value = res.result
  }

  onMounted(() => getbanner());

  return {
    BannerList
  }
}

```

然后在 index.vue 中引入

```js
import { useBanner } from './composables/usebanner';

const {BannerList} = useBanner()
```



## 5. 二级分类

### 5.1 整体路由配置

在 views / SubCategory / index.vue 配置二级 index 页面

然后在 router / index.js 中配置路由



### 5.2 二级面包屑导航

1. 准备接口

在 api / catergory.js 中准备接口

```js
export const getCategoryFilterAPI = (id) => {
  return request({
    url:'/category/sub/filter',
    params:{
      id
    }
  })
}
```

2. 获取面包屑导航数据

```js
<script setup>
import{getCategoryFilterAPI} from '@/apis/category'
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const categoryData = ref([])
const route = useRoute()

const getCategoryData = async()=> {
  const res = await getCategoryFilterAPI(route.params.id)
  categoryData.value = res.result
}
onMounted(() => getCategoryData())
</script>
```



### 5.3 二级商品渲染

#### 1. 定义接口，渲染列表

在 api / category.js 里面添加接口

```js
export const getSubCategoryAPI = (data) => {
  return request({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
}
```

在 index.vue 获取基础列表渲染

```js
// 获取基础列表数据渲染
const goodList = ref([])
const reqData = ref({
  categoryId:route.params.id,
  page:1,
  pageSize:20,
  sortField:'publishTime'
})
const getGoodList = async()=>{
  const res = await getSubCategoryAPI(reqData.value)
  console.log(res);
  goodList.value = res.result.items
}
onMounted(()=>getGoodList())
```



#### 2. 筛选功能实现

激活的 activeName 发生变化的时候，触发事件

```js
// tab切换回调
const tabChange = ()=>{
  // 使用最新字段发送网络请求
  reqData.value.page = 1
  getGoodList()
}
```

**v-model = “activeName” 双向绑定**

激活哪项时，激活那项的 name 会自动放到 v-model 后面的属性上去

```html
<div class="sub-container">
     <el-tabs v-model="reqData.sortField" @tab-change = 'tabChange'>
     <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
     <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
     <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
</el-tabs>
```



#### 3. 无限加载功能

​	利用 elementPlus 的 **v-infinite-scroll** 指令监听是否满足触底条件，满足加载条件时让页数加1获取下一页数据，做新老数据拼接渲染

```js
const load = async() =>{
  // 获取下一页数据、
  reqData.value.page ++
  const res = await getSubCategoryAPI(reqData.value)
  // 拼接数组
  goodList.value = [...goodList.value,...res.result.items]
  // 加载完毕 停止监听
  if (res.result.items.length === 0){
    disabled.value = true
  }
}

<div class="body" v-infinite-scroll="load" :Infinite-scroll-disabled="disabled">
```



### 5.4 定制路由滚动行为

在 route / index.js 里面定制路由滚动行为

```js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // path和component对应关系的位置
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: '/category/:id',
          component: Category
        },
        {
          path: '/category/sub/:id',
          component: SubCategory
        },
      ]
    },
    {
      path: '/login',
      component: Login
    }
  ],

  // 路由滚动行为的定制
  scrollBehavior() {
    return {
      top: 0
    }
  }
})
```



## 6. 详细页

### 6.1 整体路由配置

1. 在 views / Detail / index.vue 中写静态模板
2. 在 router / index.js 中写路由配置

### 6.2 基础数据渲染

1. 在 api / detail.js 里面封装接口

```js
import request from '@/utils/http'

export const getDetail = (id) => {
  return request({
    url: '/goods',
    params: {
      id
    }
  })
}
```

2. 调用获取数据

```js
<script setup>
import { getDetail } from '@/apis/detail';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const goods = ref([])
const route = useRoute()
const getGoods = async() => {
  const res = await getDetail(route.params.id)
  goods.value = res.result
}
onMounted(() => getGoods())
</script>
```

3. 渲染模板

### 6.3 存在问题：首次渲染时时空对象，报错：找不到对应属性

1. 可选链

   加入 ?.

```html
<li v-for="item in goods?.details?.properties" :key="item.value">
```



1. v-if 控制渲染

   在父组件中添加 v-if，当 v-if 后面的属性有数据了，才进行渲染

```html
 <div class="container" v-if="goods.details">
```



### 6.4 两个热榜区的封装

#### 6.4.1 基础组件封装

1. 在 views / detail / component / DetailHot.vue 中写静态模板
2. 在 api / detail.js 里面写接口
3. 在 DetailHot.vue 中 调用接口 渲染模板

```js
// 调用接口渲染模板
const hotList = ref([])
const route = useRoute()
const  getHotList = async()=> {
  const res = await fetchHotGoodsAPI({
    id:route.params.id,
    type: 1
  })
  hotList.value = res.result
}
onMounted(() => getHotList())
</script>
```

####  6.4.2 适配不同title和数据列表

1. 定义 props 参数

在  DetailHot.vue 中定义 props 参数

```js
// 设计props参数 适应不同的 title 和 数据
const props = defineProps ({
  hotType:{
    type:Number
  }
})
```

在 index.vue 中传递不同参数

```html
<!-- 24小时 -->
<DetailHot :hot-type="1"/>
<!-- 周 -->
<DetailHot :hot-type="2"/>
```

2. 适配不同 title

在  DetailHot.vue 中定义 映射对象

```js
// 适配title 1-24h 2-周热榜
const TYPEMAP = {
  1: '24小时热榜',
  2: '周热榜'
}
const title = computed(() => TYPEMAP[props.hotType])
```



### 6.5 图片预览 —— 小图切换大图显示

维护一个 **数组图片** 列表，鼠标划入小图记录当前小图下标值，通过下标值在数组中取对应图片，显示到大图位置 

1. 在 component / imageView.vue 中编写静态模板
2. 绑定事件

```js
// 小图切换大图显示
const activeIndex = ref(0)
const enterhandler = (i) => {
  activeIndex.value = i
}
```

```html
<li v-for="(img, i) in imageList" :key="i" @mouseenter="enterhandler(i)" :class="{active: i === activeIndex}">
```



### 6.6 图片预览 —— 放大镜

1. 左侧滑块根据鼠标移动

> 获取当前的鼠标在盒子内的相对位置（ useMountInElement，控制滑块跟随鼠标移动

2. 右侧大图放大效果实现
3. 鼠标移入控制滑块和大图显示隐藏 

```js
watch([elementX, elementY],() => {
  // 如果鼠标没有移入盒子里面，就不执行后面的逻辑
  if(isOutside.value) return
  // 有效范围内移动（减去小滑块宽度的一半）
  // 横向
  if (elementX.value > 100 && elementX.value < 300 ) {
    left.value = elementX.value - 100
  }
  // 纵向
  if (elementY.value > 100 && elementY.value < 300 ) {
    top.value = elementY.value - 100
  }

  // 处理边界
  if(elementX.value > 300) {
    left.value = 200
  }
  if(elementX.value < 100) {
    left.value = 0
  }
  if(elementY.value > 300) {
    top.value = 200
  }
  if(elementY.value < 100) {
    top.value = 0
  }
```

4. 放大镜效果 —— 大图显示

> 为实现放大效果，大图宽度时小图的2倍
>
> 思路：大图的移动方向和滑块移动放心相反，且数据为2倍



在 watch 里面继续写逻辑

```js
  // 控制大图的显示
  positionX.value = -left.value * 2
  positionY.value = -top.value * 2
```





### 6.7 SKU组件

SKU 是 **库存组件**

SKU 组件的作用： 产出当前用户选择的商品规格，为加入购物车操作提供数据信息

#### 6.7.1 注册为全局组件

>  components 目录下可能还有很多其他通用型组件，有可能在多个业务模块中共享，所有统一进行全局组件注册比较好



1. 在 components 里面定义插件

```js
// 把 components 所有组件都进行全局化注册（插件）
import ImageView from "./imageView.vue"
import ImageView from "./imageView.vue"
import Sku from './XtxSku/index.vue'
export const componentPlugin = {
  install(app) {
    // app.component ('组件名字','组件配置对象')
    app.component('ImageView', ImageView)
    app.component('Sku', Sku)
  }
}
```

2. 在 main.js 里面注册插件

```js
// 引入全局组件
import { componentPlugin } from '@/components'

app.use(componentPlugin)
```



## 7. 登录页

### 7.1 整体配置和路由配置

在 views / login / component / index.js 搭建静态结构



### 7.2 表单校验实现

#### 7.2.1 用户名-密码校验规则

ElementPlus 内置了表单校验功能，只需要按照组件要求配置参数

> 用户名： 不能为空，字段名为 account
>
> 密码：不能为空且为6-14字符，字段名为 password
>
> 同意协议：必选，字段名为 agree

1. el - form：绑定表单对象和对象规则

```js
//表单校验 （账户名+密码）
import { ref } from 'vue';
//1. 准备表单对象
const form = ref({
  account:'',
  password:''
})
```

用 :model 绑定对象，:rules 绑定规则

```html
<el-form :model="form" :rules="rules" label-position="right" label-width="60px"
```



2. el - form - item：绑定使用的规则字段

```js
//2. 准备规则对象
const rules = {
  account:[
    {required:true, message:'用户名不能为空', trigger:'blur'}
  ],
  password:[
    {required:true, message:'密码不能为空', trigger:'blur'},
    {min:6, max:14, message:'密码要在6-14之间', trigger:'blur'},
  ]
}
```

```html
<el-form-item  prop="account" label="账户">
<el-form-item prop="password" label="密码">
```



3. el - input：双向绑定表单数据

```html
<el-input v-model="form.account" />
<el-input v-model="form.password" />
```



#### 7.2.2 自定义校验规则

```js
agree:[
    {
      validator:(rule, value, callback) => {
        // 自定义校验逻辑
        if (value) {
          callback()
        }
        else {
          callback(new Error('请勾选协议'))
        }
      }
    }
  ]
```



#### 7.2.3 表单整体校验

```js
// 获取form实例做统一校验
const formRef = ref(null)
const doLogin = ()=>{
  // 调用实例方法
  formRef.value.validate((valid)=>{
    // valid: 所有表单都通过校验，才为true
    if(valid) {
      //TODO LOGIN
    }
  })
}
```





### 7.3 接口封装和调用

封装接口：

```js
import request from '@/utils/http'

export const loginAPI = ({ account, password }) => {
  return request({
    url: '/login',
    method: 'POST',
    data: {
      account,
      password
    }
  })
}

```



```js
// 获取form实例做统一校验
const formRef = ref(null)
const router = useRouter()
const doLogin = ()=>{
  const {account,password} = form.value
  // 调用实例方法
  formRef.value.validate(async(valid)=>{
    // valid: 所有表单都通过校验，才为true
    if(valid) {
      //TODO LOGIN
      const res = await loginAPI({account, password})
      // 提示用户
      console.log(res);

      ElMessage({type:'success',message:'登录成功'})
      // 跳转首页
      router.replace({path:'/'})
    }
  })
}
```



### 7.4 pinia 管理用户数据

在 store / user.js 里面管理用户数据 definstore

```js
import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from "@/apis/user";
export const useUserStore = defineStore('user', () => {
  // 定义用户数据 state
  const userInfo = ref({})
  // 定义获取接口数据的 action 函数
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
  }
  // return 对象
  return {
    userInfo,
    getUserInfo
  }
})
```

然后调用 usestore

```js
import { useUserStore } from '@/stores/user';

const userStore = useUserStore()

//TODO LOGIN
      await userStore.getUserInfo({account,password})
```



### 7.5 pinia用户数据持久化

在设置 state 的时候 ，会自动把数据同步给 localstorage，在获取 state 数据的时候， 会优先从 localstorage 里面取

#### 7.5.1 配置与使用插件

下载插件

```shell
npm i pinia-plugin-persistedstate
```

将插件添加到pinia实例上（在 main.js

```js
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const pinia = createPinia()
// 注册持久化插件
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
```

在创建store 时候，把persistent 设为 true

```js
  // return 对象
  return {
    userInfo,
    getUserInfo
  }, {
    persist: true
  }
```



### 7.6 登录和非登录状态下模板适配

在 layout / LayoutNav.vue中

```js
import { useUserStore} from '@/stores/user';
const userStore = useUserStore()
```

用 v - if 控制条件

```html
<template v-if="userStore.userInfo.token">
```



### 7.7 请求拦截器携带 Token

```js
// 添加请求拦截器
httpInstance.interceptors.request.use(config => {
  // 从pinia获取 token 数据
  const useStore = useUserStore()
  // 按照后端的要求拼接 token 数据
  const token = useStore.userInfo.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
}, e => Promise.reject(e));
```



### 7.8 退出登录

在 stores / user.js 里面 ，添加 action

```js
 // 退出时候，清除用户信息
  const clearUserInfo = () => {
    userInfo.value = {}
  }
```

在 LayoutNav.vue 里面实现逻辑

```js
<script setup>
import { useUserStore} from '@/stores/user';
import { useRouter } from 'vue-router';
const userStore = useUserStore()
const router = useRouter()
const confirm = ()=>{
  //1. 清除用户信息
  userStore.clearUserInfo()
  //2.跳转登录页
  router.push('/login')
}
</script>
```



### 7.9 401拦截处理

在 axios 里添加401处理逻辑

```js
    // 401token失效处理
    //1. 清除本地用户数据
    if (e.response.status === 401) {
      userStore.clearUserInfo()
      //2. 跳转到登录页
      router.push('/login')
    }
```



## 8. 购物车

### 8.1 本地购物车加入购物车

1. 封装 cartStore
2. 调用 action （传递商品参数）

在 stores / cartstore 封装

```js
// 封装购物车模块
import { defineStore } from "pinia";
import { ref } from "vue";
export const useCartStore = defineStore('cart', () => {
  //1. 定义 state
  const cartList = ref([])
  //2. 定义方法
  const addCart = (goods) => {
    //添加操作
    // 添加过 count+1，否则直接 push
    const item = cartList.value.find((item) => goods.skuId === item.skuId)
    if (item) {
      item.count++
    } else {
      cartList.value.push(goods)
    }
  }
  return {
    cartList,
    addCart
  }, {
    persist: true,
  }
})

```



### 8.2 购物车列表渲染

在 views / Layout / componnent / HeaderCart.vue 中放入列表静态模板，引用 cartStore 进行数据渲染



### 8.3 购物车删除功能

在 cartStore 里面编写删除功能

```js
// 删除购物车
  const delCart = (skuId) => {
    //1. 找到要删除项的下标值 - splice
    //2. 使用数组的过滤方法 - fliter
    const idx = cartList.value.findIndex((item) => skuId === item.skuId)
    cartList.value.splice(idx, 1)
  }
```



### 8.4 头部购物车统计计算

用 **计算属性** 去实现

在 cartStore 里面实现

```js
// 计算属性
  //1. 总数量
  const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
  //2.总价
  const allPrice
    = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))
```



### 8.5 购物车基础数据渲染

1. 在 CartList / index.vue 中 实现基础模板

2. 在 route / index.js 里面添加路由 路径

3. 在头部购物车中，添加点击前往对应页面

   ```js
   @click="$router.push('/cartlist')"
   ```




### 8.6  列表购物车单选功能

始终把 **单选框的状态 **和 **Pinia 中 store** 的状态保持同步

: model - value 使用 store 渲染 单选框

@change 单选框切换时，修改 store里对应的状态



> @change="(selected)=>singleCheck(i,selected)" 在原有参数的基础上，再传一个参数

```js
// 单选回调
const singleCheck = (i,selected)=> {
  cartStore.singleCheck(i.skuId,selected)
}

<!-- 单选框 -->
<el-checkbox :model-value="i.selected" @change="(selected)=>singleCheck(i,selected)"/>
```

在 pinia 的 cartStore 中实现

```js
  // 单选功能
  const singleCheck = (skuId, selected) => {
    // 通过skuid找到要修改的哪一项，然后修改 selected
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }
```



### 8.7 列表购物车全选功能

在 cartStore 里面绑定

```js
// 是否全选
  const isAll = computed(() => cartList.value.every((item) => item.selected))

  // 全选
  const allCheck = (selected) => {
    cartList.value.forEach(item => item.selected = selected);
  }
```

```js
const allCheck =(selected)=>{
  cartStore.allCheck(selected)
}
<el-checkbox :model-value="cartStore.isAll" @change="allCheck"/>
```



### 8.8 统计数据实现

比之前做的 多一步：selected 的筛选

在 cartStore 里实现

```js
//3.已选择数量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
  //4.已选择商品数
  const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))
```



### 8.9 接口购物车 —— 加入购物车

判断是否登录（isLogin.value），如果登录：

1.  调用加入购物车接口
2.  调用获取购物车列表接口
3.  用接口购物车列表覆盖本地购物车列表

```js
export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)
  // 1. 定义state - cartList
  const cartList = ref([])
  // 2. 定义action - addCart
  const addCart = async (goods) => {
    const { skuId, count } = goods
    if (isLogin.value) {
      // 登录逻辑: 加入购物车列表，获取最新的购物车列表，覆盖购物车
      await insertCartAPI({ skuId, count })
      const res = await findNewCartListAPI()
      cartList.value = res.result

    } else {
      // 本地购物车
      // 添加购物车操作
      // 已添加过 - count + 1
      // 没有添加过 - 直接push
      // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        // 找到了
        item.count++
      } else {
        // 没找到
        cartList.value.push(goods)
      }
    }
  }
```



### 8.10 接口购物车 —— 删除购物车

如 添加购物车的逻辑



### 8.11 退出登录 —— 清空购物车列表

在 cartStore 里面添加

```js
  // 清除购物车
  const clearCart = () => {
    cartList.value = []
  }
```



### 8.12 合并购物车到本地服务器

为了使 非登录状态下的操作有效

在 cart.js 里面 封装接口

```js
// 合并购物车
export const mergeCartAPI = (data) => {
  return request({
    url: '/member/cart/merge',
    method: 'POST',
    data
  })
}
```

在 userStore.js 里面 在获取定义数据的 action 函数，添加如下

```js
    // 合并购物车,map: 根据现有数据经过映射获得全新数组
    await mergeCartAPI(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))
    // 获取最新购物车列表
    cartStore.updateNewList()
```



## 9. 结算 & 支付

### 9.1 整体配置和路由配置

1. 准备路由组件
2. 配置路由关系

```js
{
    path: 'checkout',
    component: Checkout
}
```

3. 配置路由跳转

```js
<el-button size="large" type="primary" @click="$router.push('/checkout')">下单结算</el-button>
```

4. 基础数据渲染

准备接口（api / checkout.js ）：

```js
export const getCheckoutInfoAPI = () => {
  return request({
    url:'/member/order/pre'
  })
}
```

调用接口

```js
import { getCheckInfoAPI } from '@/apis/checkout';
const checkInfo = ref({})  // 订单对象
const curAddress = ref({})  // 地址对象
const getCheckInfo = async()=>{
  const res = await getCheckInfoAPI()
  checkInfo.value = res.result
  // 适配默认地址
  //从地址列表中筛选出来 isDefault === 0 那一项
  const item = checkInfo.value.userAddresses.find(item => item.isDefault === 0)
  curAddress.value = item
}
onMounted(()=>getCheckInfo())
```



### 9.2 地址切换

> 记录激活项
>
> 动态类型控制 :class，判断条件是 激活地址对象的id === 当前项的id

1. 准备弹框组件

```html
  <el-dialog title="切换收货地址" width="30%" center>
  <div class="addressWrapper">
    <div class="text item" v-for="item in checkInfo.userAddresses"  :key="item.id">
      <ul>
      <li><span>收<i />货<i />人：</span>{{ item.receiver }} </li>
      <li><span>联系方式：</span>{{ item.contact }}</li>
      <li><span>收货地址：</span>{{ item.fullLocation + item.address }}</li>
      </ul>
    </div>
  </div>
  <template #footer>
    <span class="dialog-footer">
      <el-button>取消</el-button>
      <el-button type="primary">确定</el-button>
    </span>
  </template>
</el-dialog>
```

2. 组件 v-model 绑定

```html
<el-dialog v-model="showDialog" title="切换收货地址" width="30%" center>
```

3. 点击按钮控制响应式数据

```js
// 控制弹框打开
const showDialog = ref(false)

<el-button size="large" @click="showDialog = true">切换地址</el-button>
```

4. 地址激活交互实现

> 点击时，记录当前激活对象 activeAddress
>
> ```js
> // 切换地址
> const activeAddress = ref({})
> const switchAddress = (item)=>{
>   activeAddress.value = item
> }
> ```
>
> 通过动态类名 : class 控制激活样式类型 active是否存在，判断条件为：激活地址对象的 id === 当前项id
>
> ```html
> :class="{active:activeAddress.id === item.id}"
> ```

5. 确定地址切换

```js
const confirm  =()=> {
  curAddress.value = activeAddress.value
  showDialog.value = false
}
```



### 9.3 生成订单功能实现

> 1. 调用接口生成订单id，并且携带id跳转到支付页
> 2. 调用更新购物车列表接口，更新购物车状态



1. 在 view / Pay / index.vue 里面准备静态模板
2. 在 router / index.js 里面配置路由
3. 在 apis 里面创建订单接口
4. 调用接口

```js
// 创建订单
const createOrder = async()=>{
  const res = await createOrderAPI({
    deliveryTimeType:1,
    payType:1,
    payChannel:1,
    buyerMessage:'',
    goods:checkInfo.value.goods.map(item =>{
      return {
        skuId:item.skuId,
        count:item.count
      }
    }),
    addressId:curAddress.value.id
  })
  const orderId = res.result.id
  router.push({
    path:'pay',
    query:{
      id:orderId
    }
  })
  // 更新购物车
  cartStore.updateNewList()
}
```



### 9.4 渲染基础数据

1. 封装接口
2. 调用接口

```js
import { useRoute } from 'vue-router';
const route = useRoute()
const payInfo = ref({})

// 获取订单数据
const getPayInfo = async()=>{
  const res = await getOrderAPI(route.query.id)
  payInfo.value = res.result
}
onMounted(() => getPayInfo())
```



### 9.5 实现支付功能

1. 支付宝实现

> 跳转支付地址（后端决定）订单id+回跳地址 url
>
> 跳转到回跳地址url（订单id + 支付状态）

```js
// 跳转支付
// 携带订单id以及回调地址跳转到支付地址（get）
// 支付地址
const baseURL = 'http://pcapi-xiaotuxian-front-devtest.itheima.net/'
const backURL = 'http://127.0.0.1:5173/paycallback'
const redirectUrl = encodeURIComponent(backURL)
const payUrl = `${baseURL}pay/aliPay?orderId=${route.query.id}&redirect=${redirectUrl}`
```

```html
<a class="btn alipay" :href="payUrl"></a>
```



### 9.6 支付结果展示

> 准备静态模板
>
> 配置路由
>
> 准备接口，渲染数据



### 9.7 封装倒计时

> formatTime 为显示的倒计时时间

1. 编写函数框架，确定 参数和返回值

在 composable / useCountDown.js 里面封装倒计时函数

2. 编写核心倒计时逻辑

```js
// 封装倒计时
import { ref } from "vue"

export const useCountDown = () => {
  // 响应式数据
  const formatTime = ref(0)
  //开启倒计时函数
  const start = (currentTime) => {
    // 开始倒计时的逻辑
    formatTime.value = currentTime
    setInterval(() => {
      formatTime.value--
    }, 1000)
  }
  // 组件销毁时 清除定时器
  onMounted(() => {
    timer && clearInterval(timer)
  })
  return {
    formatTime,
    start
  }
}
```

在 pay / index.vue中使用

```js
import { useCountDown } from '@/composables/useCountDown';
const {formatTime,start} = useCountDown()
start(res.result.countdown)
```



3. 实现格式化

安装格式化插件

```shell
npm i dayjs  
```

添加格式化

```js
// 格式化实现为xx分 xx秒
  const formatTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
```



## 10. 个人中心

### 10.1 整体配置和路由配置

个人中心包含 二级路由和三级路由

1. 先在 views / member / index.vue 中准备二级静态模板
2. 在 router / index.js 里面配置 二级路由
3.  添加其他静态模板和三级路由配置



### 10.2 个人中心渲染

1. 封装接口
2. 引用 api



### 10.3 基础订单列表实现

如上