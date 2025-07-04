<!-- src/components/ChatbotContainer.vue -->
<template>
  <div>
    <!-- 浮动按钮 -->
    <div class="floating-button" @click="toggle">🤖</div>

    <!-- 聊天框 -->
    <div
      v-if="visible"
      class="chatbot-window"
      :style="{ top: `${position.top}px`, left: `${position.left}px` }"
      @mousedown="startDrag"
    >
      <ChatBot />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ChatBot from "./ChatBot.vue";

const visible = ref(false);
const toggle = () => (visible.value = !visible.value);

// 拖动逻辑
const position = ref({
  top: window.innerHeight - 500,
  left: window.innerWidth - 320,
});
let offset = { x: 0, y: 0 };
let dragging = false;

const startDrag = (e) => {
  offset = {
    x: e.clientX - position.value.left,
    y: e.clientY - position.value.top,
  };
  dragging = true;
  document.addEventListener("mousemove", onDrag);
  document.addEventListener("mouseup", stopDrag);
};

const onDrag = (e) => {
  if (!dragging) return;
  position.value.left = e.clientX - offset.x;
  position.value.top = e.clientY - offset.y;
};

const stopDrag = () => {
  dragging = false;
  document.removeEventListener("mousemove", onDrag);
  document.removeEventListener("mouseup", stopDrag);
};
</script>

<style scoped>
.floating-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #409eff;
  color: white;
  padding: 12px;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  font-size: 24px;
  z-index: 1000;
}
.chatbot-window {
  position: fixed;
  width: 300px;
  height: 400px;
  background: white;
  border: 1px solid #ccc;
  z-index: 999;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  cursor: move;
  border-radius: 8px;
  overflow: hidden;
}
</style>
