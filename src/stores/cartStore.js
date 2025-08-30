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
