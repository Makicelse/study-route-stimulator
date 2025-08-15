<template>
  <div class="mr-4">
    <button class="btn btn-secondary" @click="$emit('reset')">重开游戏</button>
  </div>
</template>
<script>
export default {
  emits: ["reset"],
};
</script>
