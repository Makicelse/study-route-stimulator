<template>
  <div class="status-wrapper">
    <!-- 之后改成 v-for或条件判断 会更好 -->
    <div>📘 学习力：{{ status["学习力"] }}</div>
    <div>🙂 精力：{{ status["精力"] }}</div>
    <div>🤝 社交力：{{ status["社交力"] }}</div>
    <div>🧑‍🎓 学术声望：{{ status['学术声望'] }}</div>
    <div>😣 压力：{{ status["心态"] }}</div>
  </div>
</template>
<script>
export default {
  props: ["status"],
};
</script>

<style scoped>
.status-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}
</style>
