<template>
  <div class="mt-4 space-x-2">
    <button class="btn" @click="$emit('reset')">重开游戏</button>
  </div>
</template>
<script>
export default {
  emits: ["reset"],
};
</script>
