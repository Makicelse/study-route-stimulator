<template>
  <div class="status-wrapper">
    <!-- 之后改成 v-for或条件判断 会更好 -->
    <ul class="list w-50 grow bg-base-100 rounded-box shadow-md">
      <li
        v-for="[key, value] in Object.entries(status)"
        :key="key"
        class="list-row p-3 pl-4 pr-4"
        :class="getBgColorClass(value)"
      >
        <span>{{ key }} :</span>
        <span :class="getColorClass(key, value)">
          {{ value }}
        </span>

        <!-- 向上绿箭头 -->
        <svg
          v-if="value > originStatus[key]"
          t="1752485056552"
          class="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          p-id="5306"
          id="mx_n_1752485056554"
          width="16"
          height="16"
        >
          <path
            d="M426.752 344.149333v554.666667c0 23.68 19.285333 42.666667 43.093333 42.666667h84.48a42.666667 42.666667 0 0 0 43.093334-42.666667v-554.666667h84.949333c47.232 0 62.805333-30.549333 34.56-68.266666l-153.642667-204.8c-28.501333-37.973333-74.112-37.717333-102.4 0l-153.6 204.8c-28.501333 37.973333-12.8 68.266667 34.517334 68.266666h84.949333z"
            fill="#4ade80"
            p-id="5307"
          ></path>
        </svg>
        <!-- 向下红箭头 -->
        <svg
          v-if="value < originStatus[key]"
          t="1752485119685"
          class="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          p-id="14843"
          width="16"
          height="16"
        >
          <path
            d="M597.333333 640V85.333333c0-23.68-19.285333-42.666667-43.093333-42.666666h-84.48A42.666667 42.666667 0 0 0 426.666667 85.333333v554.666667H341.717333c-47.232 0-62.805333 30.549333-34.56 68.266667l153.642667 204.8c28.501333 37.973333 74.112 37.717333 102.4 0l153.6-204.8c28.501333-37.973333 12.8-68.266667-34.517333-68.266667H597.333333z"
            fill="#f87171"
            p-id="14844"
          ></path>
        </svg>
      </li>
    </ul>
  </div>
</template>
<script setup>
// import { usePlayerStore } from "../stores";

const { status, originStatus } = defineProps({
  status: Object,
  originStatus: Object,
});

function getBgColorClass(value) {
  if (value <= 0) {
    return "bg-red-200";
  }
}

function getColorClass(key, value) {
  const original = originStatus?.[key];
  // console.log("开始比较颜色");

  if (original === undefined) {
    console.log("颜色undefined");
    return ""; // 不比较未知原值
  }
  if (value > original) {
    // console.log("大于！");

    return "text-green-500 font-semibold";
  }
  if (value < original) {
    // console.log("小于！");

    return "text-red-500 font-semibold";
  }
  // console.log("相等不变色");

  return ""; // 相等不变色
}
</script>

<style scoped>
.status-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}
</style>
