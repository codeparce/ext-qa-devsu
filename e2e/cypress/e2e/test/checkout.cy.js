describe('Checkout', () => {

  beforeEach(() => {
    cy.login()
    cy.fixture('user').as('userData')
    cy.get('.shopping_cart_link').click()

  })

  it('debe completar formulario', function () {

    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type(this.userData.firstName)
    cy.get('[data-test="lastName"]').type(this.userData.lastName)
    cy.get('[data-test="postalCode"]').type(this.userData.postalCode)

    cy.get('[data-test="continue"]').click()

    cy.url().should('include', 'checkout-step-two')

  })

  it('debe validar formulario incompleto', function () {


    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type(this.userData.firstName)
    cy.get('[data-test="lastName"]').type(this.userData.lastName)

    cy.get('[data-test="continue"]').click()

    cy.get('.error-message-container').should('be.visible').and('contain', 'Error: Postal Code is required')

  })
})