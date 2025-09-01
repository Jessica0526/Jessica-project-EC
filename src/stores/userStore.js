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
  // 退出时候，清除用户信息
  const clearUserInfo = () => {
    userInfo.value = {}
  }
  // return 对象
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
}, {
  persist: true,
})
