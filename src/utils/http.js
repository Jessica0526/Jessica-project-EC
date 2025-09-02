// axios基础封装
import axios from "axios";
import { ElMessage } from 'element-plus';
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from "@/stores/userStore";
import router from "@/router";
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 100000
})

// 拦截器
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

// 添加响应拦截器
httpInstance.interceptors.response.use(res => res.data,
  e => {
    const userStore = useUserStore()
    //统一错误提示
    ElMessage({
      type: 'warning',
      message: e.response.data.message
    })
    // 401token失效处理
    //1. 清除本地用户数据
    if (e.response.status === 401) {
      userStore.clearUserInfo()
      //2. 跳转到登录页
      router.push('/login')
    }

    return Promise.reject(e);
  });

export default httpInstance
