import axios from "axios";

const mockURL =
  "http://127.0.0.1:4523/m1/4755954-4409227-default/mock/routes-full";

export async function fetchRoutes() {
  try {
    const res = await axios.get(mockURL);
    console.log("接口返回成功！", res.data);
    return res.data;
  } catch (e) {
    console.error("获取路线失败！", e);
    return [];
  }
}
