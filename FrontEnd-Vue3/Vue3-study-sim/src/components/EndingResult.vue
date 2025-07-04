<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">结局：{{ finalEnding.title }}</h2>
    <p class="mb-6">{{ finalEnding.description }}</p>
    <div ref="chartRef" style="width: 600px; height: 400px"></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts/core";

// 引入图表类型
import { BarChart } from "echarts/charts";

// 引入组件
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
} from "echarts/components";

// 标签自动布局、全局过渡动画等特性
import { LabelLayout, UniversalTransition } from "echarts/features";

// 引入渲染器
import { CanvasRenderer } from "echarts/renderers";
import PlayerStatus from "./PlayerStatus.vue";

// 注册组件
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  BarChart,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
]);

const props = defineProps({
  finalEnding: Object,
  playerStatus: Object,
});

const showResult = () => {
  console.log(props.finalEnding);
  console.log(props.playerStatus);
};

const categories = Object.keys(props.playerStatus);
const attriValues = Object.values(props.playerStatus);
const chartRef = ref(null);

onMounted(() => {
  showResult();

  const chart = echarts.init(chartRef.value);
  chart.setOption({
    title: { text: "属性值一览" },
    tooltip: {},
    xAxis: { data: categories },
    yAxis: {},
    series: [{ type: "bar", data: attriValues }],
  });
});
</script>

<style></style>
