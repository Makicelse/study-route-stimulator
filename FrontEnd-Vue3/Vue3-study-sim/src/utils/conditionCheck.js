// 判断单个属性是否满足条件
export function matchCondition(attributeValue, conditionStr) {
  // 1. 根据对象，转换为对应的检查条件   // 2. 根据检查条件，判断返回 true or false
  if (typeof conditionStr === "number") {
    return attributeValue >= conditionStr; // 默认数字按 "≥" 处理
  }

  if (typeof conditionStr === "string") {
    const match = conditionStr.match(/^(>=|<=|>|<|==|=)(\d+)$/); // 正则匹配
    if (!match) return false;

    // 从正则提取结果中获取操作符和数字（字符串形式），并将数字转换为数值类型用于判断。
    const [, operator, numStr] = match;
    const num = parseInt(numStr);

    switch (operator) {
      case ">=":
        return attributeValue >= num;
      case "<=":
        return attributeValue <= num;
      case ">":
        return attributeValue > num;
      case "<":
        return attributeValue < num;
      case "==":
      case "=":
        return attributeValue === num;
      default:
        return false;
    }
  }

  return false; // 无法识别条件，默认为失败
}
