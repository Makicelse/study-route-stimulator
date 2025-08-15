<template>
  <div class="mt-4 space-x-2">
    <button class="btn btn-info" @click="$emit('next')">下一天</button>
    <button class="btn" @click="$emit('reset')">重开游戏</button>
  </div>
</template>
<script>
export default {
  emits: ["next", "reset"],
};
</script>
