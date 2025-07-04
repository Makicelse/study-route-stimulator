// 存放玩家属性（如 status）
import { defineStore } from "pinia";
import { ref } from "vue";

export const usePlayerStore = defineStore(
  "player",
  () => {
    // 初始属性不一定相同，先用空对象
    const status = ref({});

    // 给 store 赋值的时候，记得调用该方法————防止浅拷贝问题
    function initStatus(initialAttributes) {
      status.value = { ...initialAttributes };
    }

    function $reset() {
      // 重置游戏后会选择不同的路线，造成初始属性变化
      // 因此清空 status
      status.value = {};
    }

    return { status, initStatus, $reset };
  },
  {
    persist: true,
  }
);
