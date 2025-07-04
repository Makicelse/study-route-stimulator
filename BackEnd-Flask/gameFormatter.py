def format_game_text(data):
    background = data["background"]
    status = data["character_status"]
    options = data["options"]

    # 拼接角色属性状态（每行一个）
    status_lines = "\n".join([f"- {k}: {v}" for k, v in status.items()])

    # 拼接选项（A、B、C...）
    option_lines = ""
    for i, opt in enumerate(options):
        label = opt["label"]
        option_letter = chr(ord("A") + i)
        option_lines += f"{option_letter}. {label}\n"

    # 多行 f-string 构造最终文本
    result = f"""【游戏背景】
{background}

【角色当前状态】
{status_lines}

【可选选项】
{option_lines.strip()}
"""
    return result


