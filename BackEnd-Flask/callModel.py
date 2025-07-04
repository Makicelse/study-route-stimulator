import os
from http import HTTPStatus
from dashscope import Application

# 可选：设置默认私网终端 URL（如果你想每次使用私网）
os.environ['DASHSCOPE_HTTP_BASE_URL'] = 'https://ep-2zei6917b47eed******.dashscope.cn-beijing.privatelink.aliyuncs.com/api/v1/'

def ask_dashscope(prompt: str, 
                  app_id: str, 
                  api_key: str = None, 
                  use_private_link: bool = True) -> str:
    """
    调用 DashScope 应用接口并返回响应结果。
    
    参数:
        prompt: 用户输入的问题
        app_id: 应用 ID（从 DashScope 控制台获取）
        api_key: API Key，如果未提供则尝试从环境变量 DASH_SCOPE_API_KEY 获取
        use_private_link: 是否启用私网终端访问（默认启用）

    返回:
        模型的输出文本，或错误信息。
    """
    # 获取 API Key（安全建议通过环境变量设置）
    if api_key is None:
        api_key = os.getenv("DASH_SCOPE_API_KEY")
        if not api_key:
            raise ValueError("API Key 未提供，也未在环境变量中找到 'DASH_SCOPE_API_KEY'。")

    # 发起请求
    response = Application.call(
        api_key=api_key,
        app_id=app_id,
        prompt=prompt
    )

    # 错误处理
    if response.status_code != HTTPStatus.OK:
        return (
            f"[请求失败]\n"
            f"Request ID: {response.request_id}\n"
            f"状态码: {response.status_code}\n"
            f"错误信息: {response.message}\n"
            f"详见文档: https://help.aliyun.com/zh/model-studio/developer-reference/error-code"
        )
    else:
        return response.output.text

# 示例调用（实际使用时请替换 app_id 和 api_key）
if __name__ == "__main__":
    result = ask_dashscope(
        prompt="你是谁？",
        app_id="52d4c1fa5f6b4c14b9c3940a65b35c7f",
        api_key="sk-0527ec5e17fe468d95821cb32a9412eb"  # 建议改为环境变量方式
    )
    print(result)
