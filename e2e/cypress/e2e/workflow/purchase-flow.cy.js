import LoginPage from '../../pages/LoginPage'
import ProductsPage from '../../pages/ProductsPage'
import CartPage from '../../pages/CartPage'
import CheckoutPage from '../../pages/CheckoutPage'

describe('Proceso de compra', () => {

  beforeEach(() => {
    cy.fixture('user').as('userData')
  })

  it('debe completar compra exitosamente', function () {

    // Login
    cy.login()

    // Validar menú
    ProductsPage.validateMenu()

    // Agregar productos
    ProductsPage.addProduct(this.userData.products[0])
    ProductsPage.addProduct(this.userData.products[1])

    // Ver carrito
    ProductsPage.openCart()
    CartPage.validateProductsInCart()

    // Checkout
    CartPage.checkout()

    CheckoutPage.fillForm(
      this.userData.firstName,
      this.userData.lastName,
      this.userData.postalCode
    )

    CheckoutPage.continue()
    CheckoutPage.finish()

    // Validación final
    CheckoutPage.validateSuccessMessage()
  })
})