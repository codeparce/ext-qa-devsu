class CheckoutPage {
  fillForm(firstName, lastName, postalCode) {
    cy.get('[data-test=firstName]').type(firstName)
    cy.get('[data-test=lastName]').type(lastName)
    cy.get('[data-test=postalCode]').type(postalCode)
  }

  continue() {
    cy.get('[data-test=continue]').click()
  }

  finish() {
    cy.get('[data-test=finish]').click()
  }

  validateSuccessMessage() {
    cy.contains('Thank you for your order').should('be.visible')
  }
}

export default new CheckoutPage()