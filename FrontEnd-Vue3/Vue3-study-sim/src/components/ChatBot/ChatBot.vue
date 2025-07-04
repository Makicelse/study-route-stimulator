<template>
  <div class="chatbot-container">
    <div class="messages">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        :class="['message', msg.role]"
      >
        <span class="role">{{ msg.role }}:</span>
        <span class="content">{{ msg.content }}</span>
      </div>
    </div>
    <form @submit.prevent="handleSend" class="input-form">
      <input
        v-model="userInput"
        type="text"
        placeholder="输入问题..."
        class="input-box"
      />
      <button type="submit" :disabled="loading">发送</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";

// api 接口地址
const mockURL =
  "http://127.0.0.1:4523/m1/4755954-4409227-default/api/ai/suggest";
const userInput = ref("");
const messages = ref([
  { role: "assistant", content: "我是一个有帮助的 AI 助手。有什么能帮到你的？" },
]);
const loading = ref(false);

const handleSend = async () => {
  const input = userInput.value.trim();
  if (!input) return;

  messages.value.push({ role: "user", content: input });
  userInput.value = "";
  loading.value = true;

  try {
    // TODO: 替换为真实 API 调用
    const response = await fetch(mockURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();
    console.log("data: ", data);
    // 提取回答内容
    const reply =
      data.reply || data.choices?.[0]?.message?.content || "（无回复）";
    messages.value.push({ role: "assistant", content: reply });
  } catch (err) {
    console.error(err);
    messages.value.push({ role: "assistant", content: "出错了，请稍后再试。" });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.chatbot-container {
  max-width: 600px;
  margin: 20px auto;
  border-radius: 12px;
  padding: 16px;
  background: #fafafa;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}
.messages {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 16px;
  color: black;
}
.message {
  margin-bottom: 12px;
}
.message.user {
  text-align: right;
}
.message.assistant {
  text-align: left;
}
.role {
  font-weight: bold;
  margin-right: 6px;
}
.input-form {
  display: flex;
  gap: 8px;
}
.input-box {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background-color: #409eff;
  color: white;
  cursor: pointer;
}
button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
