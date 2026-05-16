describe('Add Product Flow', () => {
  beforeEach(() => {
    cy.loginWithSession(Cypress.env('username'), Cypress.env('password'));

    // Intercept POST request for adding a product
    cy.intercept('POST', '/api/products', {
      statusCode: 201,
      body: { id: 4, name: 'Gaming Headset', price: 59.99, category: 'Electronics' },
    }).as('addProduct');
  });

  it('should add a new product successfully', () => {
    cy.addProduct('Gaming Headset', '59.99');

    cy.wait('@addProduct');

    // Assert success message or product appears in list
    cy.get('.success-message').should('contain', 'Product added');
  });

  it('should display the new product in the product list after adding', () => {
    cy.addProduct('Bluetooth Speaker', '35.00');

    cy.intercept('GET', '/api/products', {
      body: [
        { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'Electronics' },
        { id: 2, name: 'Mechanical Keyboard', price: 79.99, category: 'Electronics' },
        { id: 3, name: 'USB-C Hub', price: 45.00, category: 'Accessories' },
        { id: 5, name: 'Bluetooth Speaker', price: 35.00, category: 'Electronics' },
      ],
    }).as('getUpdatedProducts');

    cy.visit('/dashboard');
    cy.wait('@getUpdatedProducts');

    cy.get('.product-table').should('contain', 'Bluetooth Speaker');
  });
});
