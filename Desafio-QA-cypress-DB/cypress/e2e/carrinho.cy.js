// cypress/e2e/carrinho.cy.js

describe('Funcionalidade: Carrinho de Compras', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
  })

  it('CT05 - Deve adicionar 1 produto ao carrinho com sucesso', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible')
    cy.get('.shopping_cart_badge').should('contain', '1')
  })

  it('CT06 - Deve adicionar múltiplos produtos ao carrinho e atualizar o contador corretamente', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

    cy.get('.shopping_cart_badge').should('contain', '3')
  })
})
