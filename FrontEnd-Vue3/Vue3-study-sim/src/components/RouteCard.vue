<template>
  <button
    @click="select"
    class="p-4 border rounded hover:bg-gray-100 cursor-pointer"
  >
    <!-- 这里之后改为 button，点击选择 -->
    <h3 class="text-lg font-bold">{{ route.route_name }}</h3>
  </button>
</template>

<script>
export default {
  props: {
    route: Object,
  },
  emits: ["select"],
  methods: {
    select() {
      this.$emit("select");
    },
  },
};
</script>
