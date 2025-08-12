# vue3-project-EC项目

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

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
