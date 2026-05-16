describe('Flaky Test - Timing Issues Demo & Fix', () => {
  beforeEach(() => {
    cy.loginWithSession(Cypress.env('username'), Cypress.env('password'));
  });

  // ❌ FLAKY TEST: Asserts before API data is available in the DOM
  // This test demonstrates what happens when you don't wait for async operations
  it('FLAKY - does not wait for slow API (demonstrates timing issue)', () => {
    cy.intercept('GET', '/api/products', {
      fixture: 'products.json',
      delay: 3000, // Simulate a 3-second slow API
    }).as('getProductsSlow');

    cy.visit('/dashboard');

    // ❌ Without cy.wait(), this assertion runs before the API responds
    // The DOM hasn't rendered the product data yet
    // Uncommenting the line below would cause intermittent failures:
    // cy.get('.product-table').should('contain', 'Wireless Mouse');

    // Instead, we demonstrate the issue by checking the loading state
    cy.get('.loading-spinner').should('be.visible');
  });

  // ✅ FIXED TEST: Uses cy.wait() and .should() retry strategy
  it('STABLE - waits for API response before asserting (fixed version)', () => {
    cy.intercept('GET', '/api/products', {
      fixture: 'products.json',
      delay: 3000, // Same slow API
    }).as('getProductsSlow');

    cy.visit('/dashboard');

    // ✅ Fix 1: Wait for the intercepted API call to complete
    cy.wait('@getProductsSlow');

    // ✅ Fix 2: Use .should() which automatically retries until timeout
    cy.get('.product-table', { timeout: 10000 }).should('be.visible');
    cy.get('.product-table').should('contain', 'Wireless Mouse');
    cy.get('.product-table').should('contain', 'Mechanical Keyboard');
  });

  // ✅ ALTERNATIVE FIX: Using only .should() retry without explicit wait
  it('STABLE - uses extended timeout and should() retry strategy', () => {
    cy.intercept('GET', '/api/products', {
      fixture: 'products.json',
      delay: 2000,
    }).as('getProductsDelayed');

    cy.visit('/dashboard');

    // .should() retries automatically until the assertion passes or times out
    // Setting a longer timeout accounts for the API delay
    cy.get('.product-table', { timeout: 10000 })
      .should('contain', 'Wireless Mouse')
      .and('contain', 'Mechanical Keyboard')
      .and('contain', 'USB-C Hub');
  });
});
