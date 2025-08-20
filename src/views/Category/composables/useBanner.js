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
