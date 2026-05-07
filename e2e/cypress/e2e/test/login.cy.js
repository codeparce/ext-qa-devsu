import LoginPage from '../../pages/LoginPage'

describe('Login', () => {

  beforeEach(() => {
    LoginPage.visit()
  })

  it('login exitoso', () => {
    LoginPage.login(
      'standard_user',
      'secret_sauce'
    )

    cy.url().should('include', '/inventory')
  })

  it('login inválido', () => {
    LoginPage.login(
      'locked_out_user',
      'wrong_password'
    )

    cy.contains('Epic sadface').should('be.visible')
  })

})