// 存放事件进度（拆分写法）
import { defineStore } from "pinia";
import { ref } from "vue";

export const useProgressStore = defineStore(
  "progress",
  () => {
    // ✅ 拆分每个属性为顶层 ref，便于追踪和持久化
    const currentRouteName = ref("");
    const roundIndex = ref(0);
    const finished = ref(false);
    const endingIndex = ref(0);

    // ✅ 重置进度
    function $reset() {
      currentRouteName.value = "";
      roundIndex.value = 0;
      finished.value = false;
      endingIndex.value = 0;
    }

    return {
      currentRouteName,
      roundIndex,
      finished,
      endingIndex,
      // isEmpty,
      $reset,
    };
  },
  {
    persist: true, // ✅ 这样每个字段都会被自动序列化进 localStorage
  }
);
