import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from "@/apis/user";
import { useCartStore } from "./cartStore";
import { mergeCartAPI } from "@/apis/cart";

export const useUserStore = defineStore('user', () => {
  const cartStore = useCartStore()
  // 定义用户数据 state
  const userInfo = ref({})
  // 定义获取接口数据的 action 函数
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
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
  }


  // 退出时候，清除用户信息
  const clearUserInfo = () => {
    userInfo.value = {}
    // 执行清除购物车的 action
    cartStore.clearCart()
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
