describe('Menu', () => {

  beforeEach(() => {
    cy.login()
  })

  it('debe mostrar el menú lateral', () => {

    cy.get('#react-burger-menu-btn').click()

    cy.get('.bm-menu').should('be.visible')

    cy.contains('All Items').should('be.visible')
    cy.contains('Logout').should('be.visible')

  })


  it('debe agregar dos productos', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

    cy.get('.shopping_cart_badge').should('contain', '3')

  })

  it('debe eliminar un producto del carrito', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    cy.get('.shopping_cart_badge').should('contain', '2')

    cy.get('[data-test="remove-sauce-labs-backpack"]').click()

    cy.get('.shopping_cart_badge').should('contain', '1')
  })

  it('debe validar los filtros', () => {
    cy.get('[data-test="product-sort-container"]').select('za');
    cy.get('[data-test="product-sort-container"]').select('hilo');
    cy.get('[data-test="product-sort-container"]').select('az');
    cy.get('[data-test="product-sort-container"]').select('lohi');
  });

})