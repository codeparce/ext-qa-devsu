class ProductsPage {

  validateMenu() {
    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('contain', 'Products')
  }

  addProduct(productName) {
    cy.get(`[data-test="add-to-cart-sauce-labs-${productName}"]`).click()
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click()
  }
}

export default new ProductsPage()