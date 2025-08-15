<template>
  <div class="p-4 border rounded">
    <h2 class="font-bold">{{ event.event }}</h2>
    <p>{{ event.description }}</p>
    <div class="mt-2">
      <button
        v-for="(choice, i) in event.options"
        :key="i"
        @click="handleClick(choice)"
        class="m-1 mr-1.5 btn transition-all"
        :class="{
          'bg-blue-500 text-white': selectedLabel === choice.label,
          'bg-gray-200': selectedLabel !== choice.label,
        }"
      >
        {{ choice.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  event: Object,
});
const emit = defineEmits(["choose"]);

const selectedLabel = ref(null);

function handleClick(choice) {
  selectedLabel.value = choice.label;
  emit("choose", choice);
}
</script>
