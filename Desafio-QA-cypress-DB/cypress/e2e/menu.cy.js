// cypress/e2e/login.cy.js

describe('Funcionalidade: Login e Menu Lateral', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('CT03 - Deve exibir o menu lateral corretamente após o login', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('#react-burger-menu-btn').click()
    cy.get('.bm-menu-wrap').should('be.visible')
  })

   it('CT04 - Deve realizar logout e voltar para a tela de login', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()

    cy.url().should('include', 'https://www.saucedemo.com/')
    cy.get('[data-test="login-button"]').should('be.visible')
  })
})
