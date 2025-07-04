// src/api/aiHelper.js
import axios from "axios";
const API_MOCK =
  "http://127.0.0.1:4523/m1/4755954-4409227-default/api/ai/suggest";
const API_FLASK = "http://127.0.0.1:5000/api/ai/suggest";

export async function getAiSuggestion({
  background,
  characterStatus,
  options,
}) {
  try {
    const response = await axios.post(
      API_MOCK,
      {
        background,
        character_status: characterStatus,
        options,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data; // 预期是 AI 返回建议文本
  } catch (error) {
    console.error("AI 请求失败：", error);
    throw error;
  }
}
