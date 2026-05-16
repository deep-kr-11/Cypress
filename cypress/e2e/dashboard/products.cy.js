describe('Product Dashboard - API Intercept', () => {
  beforeEach(() => {
    cy.loginWithSession(Cypress.env('username'), Cypress.env('password'));

    // Intercept the products API and return fixture data
    cy.intercept('GET', '/api/products', { fixture: 'products.json' }).as('getProducts');

    cy.visit('/dashboard');
  });

  it('should display product names from the mocked API', () => {
    cy.wait('@getProducts');

    cy.get('.product-table').should('be.visible');
    cy.get('.product-table').should('contain', 'Wireless Mouse');
    cy.get('.product-table').should('contain', 'Mechanical Keyboard');
    cy.get('.product-table').should('contain', 'USB-C Hub');
  });

  it('should display correct number of products', () => {
    cy.wait('@getProducts');

    cy.get('.product-table tbody tr').should('have.length', 3);
  });

  it('should display product prices', () => {
    cy.wait('@getProducts');

    cy.get('.product-table').should('contain', '29.99');
    cy.get('.product-table').should('contain', '79.99');
    cy.get('.product-table').should('contain', '45');
  });

  it('should fail if intercepted data is missing expected product', () => {
    cy.wait('@getProducts');

    // This validates that the UI correctly renders ALL products from the API
    cy.get('.product-table').should('contain', 'Wireless Mouse');
    cy.get('.product-table').should('contain', 'Mechanical Keyboard');
    cy.get('.product-table').should('contain', 'USB-C Hub');
  });
});
