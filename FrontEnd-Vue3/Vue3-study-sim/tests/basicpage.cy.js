describe('默认首页功能测试', () => {
  it('访问首页并点击按钮', () => {
    cy.visit('/')  // 打开 http://localhost:5173/

    // 假设你首页上有一个按钮，按钮文字是“点击我”
    cy.contains('点击我').click()

    // 你可以添加断言来验证点击后页面是否有变化：
    // cy.url().should('include', '/下一页')
    // cy.get('.结果区域').should('contain.text', '成功')
  })
})