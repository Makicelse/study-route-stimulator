from flask import Flask, request, jsonify
import requests
from flask_cors import CORS

# 封装好的函数
from callModel import ask_dashscope  
from gameFormatter import format_game_text

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})


@app.route('/api/ai/suggest', methods=['POST'])
def ai_suggest():
    data = request.get_json()
    print("Parsed JSON:", data)

    # 将玩家数据从 JSON 格式，转换成文本格式
    user_prompt = format_game_text(data)
    print('user_prompt: ', user_prompt)
    
    # 调用封装函数，返回结果
    # content = ask_dashscope(user_prompt)
    
    # return jsonify({"result": content})
    return "Received"


if __name__ == '__main__':
    app.run(host='localhost', port=5000, debug=True)
