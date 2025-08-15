<template>
  <NavBar />

  <div class="flex w-screen h-screen">
    <div
      class="max-w-1/2 bg-base-300 rounded-box grow place-items-center flex justify-center items-center"
    >
      <div class="m-8">
        <div class="w-full h-full">
          <div class="w-fit h-1/3">
            <img
              src="../assets/svg/知识.svg"
              alt="知识"
              class="w-full h-full"
            />
          </div>
          <div class="w-fit h-1/3">
            <img
              src="../assets/svg/Stimulator.svg"
              alt="Stimulator"
              class="w-full h-full"
            />
          </div>
          <div class="w-fit h-1/3">
            <img
              src="../assets/svg/模拟.svg"
              alt="模拟"
              class="w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="divider divider-horizontal"></div>
    <div
      class="max-w-1/2 bg-base-300 rounded-box grow place-items-center flex justify-center items-center"
    >
      <div class="m-8">
        <div class="ml-4 mr-4">
          通过选择不同的剧情选项，模拟你的学习旅程，每一步都会影响接下来的发展！不用注册登录，只用花几分钟，看看你的决定会通向怎样的学习成果吧，既好玩又能帮你理清方向！
        </div>
        <div class="m-4 flex justify-center">
          <button @click="router.push('/play')" class="btn btn-neutral">
            开始模拟
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavBar from "../components/NavBar.vue";
import router from "../router";
</script>

<style scoped></style>
