<template>
  <div class="p-4 border rounded">
    <h2 class="font-bold">{{ event.event }}</h2>
    <p>{{ event.description }}</p>
    <div class="mt-2">
      <button
        v-for="(choice, i) in event.options"
        :key="i"
        @click="$emit('choose', choice)"
        class="mr-2 btn"
      >
        {{ choice.label }}
      </button>
    </div>
  </div>
</template>
<script>
export default {
  props: ["event"],
};
</script>
