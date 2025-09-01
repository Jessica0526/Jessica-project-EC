<script setup>
import { useUserStore} from '@/stores/userStore';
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

<template>
  <nav class="app-topnav">
    <!-- 用于限制内容的宽度和居中 -->
    <div class="container">
      <ul>
        <!-- 条件渲染，控制内容的显示/隐藏 ,实际项目中通常会绑定变量，如 v-if="isLoggedIn"-->
        <template v-if="userStore.userInfo.token">
          <li>
            <a href="javascript:;">
              <i class="iconfont icon-user">
              </i>{{userStore.userInfo.account}}
            </a>
          </li>
          <li>
            <el-popconfirm @confirm = "confirm" title="确认退出吗?" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;">退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a href="javascript:;">我的订单</a></li>
          <li><a href="javascript:;">会员中心</a></li>
        </template>
        <!-- 与前面的v-if对应，显示未登录状态下的菜单 -->
        <template v-else>
          <li><a href="javascript:;" @click="$router.push('/login')">请先登录</a></li>
          <li><a href="javascript:;">帮助中心</a></li>
          <li><a href="javascript:;">关于我们</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>


<style scoped lang="scss">
.app-topnav {
  background: #333;
  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;
    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        // 行高为当前字体大小的 1 倍
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }
        // & 是 SCSS/Sass 的父选择器引用符，代表当前嵌套层级的父选择器
        &:hover {
          color: $xtxColor;
        }
      }
      // 这等同于 `li ~ li` 选择器，第一个li被排除了
      ~li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}
</style>
