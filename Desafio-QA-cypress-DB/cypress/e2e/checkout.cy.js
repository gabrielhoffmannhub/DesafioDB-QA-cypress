// cypress/e2e/checkout.cy.js

describe('Funcionalidade: Checkout', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_link').click()
  })

  it('CT07 - Deve iniciar o checkout e exibir campos de dados pessoais', () => {
    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').should('be.visible')
    cy.get('[data-test="lastName"]').should('be.visible')
    cy.get('[data-test="postalCode"]').should('be.visible')
  })

   it('CT08 - Deve finalizar a compra com sucesso', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type('Gabriel')
    cy.get('[data-test="lastName"]').type('QA')
    cy.get('[data-test="postalCode"]').type('90000-000')
    cy.get('[data-test="continue"]').click()
    cy.url().should('include', 'checkout-step-two')
    cy.get('[data-test="finish"]').click()
    cy.url().should('include', 'checkout-complete')
    cy.get('.complete-header').should('contain', 'Thank you for your order!')
  })
  
  it('CT09 - Deve exibir mensagem de erro ao tentar prosseguir sem preencher os campos obrigatórios', () => {
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('be.visible')
    cy.get('[data-test="error"]').should('contain', 'Error: First Name is required')
  })
})
