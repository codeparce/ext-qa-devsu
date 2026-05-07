class CartPage {
  validateProductsInCart() {
    cy.get('.cart_item').should('have.length', 2)
  }

  checkout() {
    cy.get('[data-test=checkout]').click()
  }
}

export default new CartPage()