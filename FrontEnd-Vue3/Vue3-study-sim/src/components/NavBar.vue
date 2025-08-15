<template>
  <div class="navbar bg-base-100 shadow-sm">
    <!-- nav栏 LOGO 为svg形式
    <img src="../assets/svg/home_grey.svg" alt="这是LOGO"> -->
    <a @click="router.replace('/')" class="btn btn-ghost text-xl">学习路线模拟器</a>
  </div>
</template>

<script setup>
import router from "../router";
</script>

<style scoped></style>
