const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',     // Vue 本地服务地址
    specPattern: 'tests/**/*.cy.js',      // Cypress 测试文件路径
    supportFile: false,                   // 如果你没有额外的 setup 文件，可以禁用
    video: false,                         // 关闭自动录制视频
    screenshotOnRunFailure: false,        // 关闭失败截图（可根据需要开启）
  },
})