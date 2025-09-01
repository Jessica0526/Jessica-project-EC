// 封装倒计时
import { computed, onMounted, ref } from "vue"
import dayjs from 'dayjs';

export const useCountDown = () => {
  // 响应式数据
  const time = ref(0)
  let timer = null
  // 格式化实现为xx分 xx秒
  const formatTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  //开启倒计时函数
  const start = (currentTime) => {
    // 开始倒计时的逻辑
    time.value = currentTime
    setInterval(() => {
      time.value--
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
