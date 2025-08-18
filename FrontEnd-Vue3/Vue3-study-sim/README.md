## 学习路线模拟网站 ~ 前端页面

### 项目本地部署

1. 安装依赖

   ```bash
   # 推荐使用 Yarn
   yarn install
   
   # 如果没有 Yarn，可先全局安装：
   # npm install -g yarn
   ```

2. 本地启动

   ```bash
   yarn dev
   ```

   运行后访问：
    👉 http://localhost:5173



### 目录主要结构介绍

```csharp
# 有些文件暂时没有用处，故于此处不做介绍
├── public/           # 静态资源（不会被打包处理）
├── src/
│   ├── assets/       # 静态资源（会被打包）
│   ├── components/   # 公共组件
│   │ 	├── ChatBot/  # AI 助手组件
│   │ 	└──	...	
│   ├── data/event.js # 事件数据
│   ├── views/        # 页面组件
│   │	├── HomePage  # 首页
│   │	└── SitePage  # 游戏页面
│   ├── router/       # 路由配置
│   ├── stores/       # 状态管理（使用 pinia）
│   └── main.js       # 入口文件
│
├── vite.config.js    # Vite 配置文件
├── package.json
└── yarn.lock
```

