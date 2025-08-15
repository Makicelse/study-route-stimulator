<template>
  <button
    v-for="(name, index) in routeNames"
    :key="index"
    @click="handleClick(name, index)"
    class="btn btn-soft"
    :class="{
      'bg-blue-500 text-white': selectedLabel === name,
      'bg-gray-100 text-gray-800': selectedLabel !== name,
    }"
  >
    <h3 class="text-lg font-bold">{{ name }}</h3>
  </button>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  routeNames: Array,
});
const emit = defineEmits(["select"]);

const selectedLabel = ref(null);

const handleClick = (name, index) => {
  selectedLabel.value = name;

  console.log("route_index: ", index);
  emit("select", index);
};
</script>
