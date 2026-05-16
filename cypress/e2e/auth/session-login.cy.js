describe('Login with Session Caching', () => {
  beforeEach(() => {
    // Uses cy.session() to cache login state — login only runs once
    cy.loginWithSession(Cypress.env('username'), Cypress.env('password'));
  });

  it('should restore session and access dashboard directly', () => {
    cy.visit('/dashboard');
    cy.url().should('include', '/dashboard');
    cy.get('.welcome-message').should('be.visible');
  });

  it('should maintain session across multiple tests', () => {
    cy.visit('/dashboard');
    cy.get('.user-profile').should('be.visible');
  });

  it('should allow navigating to products page with active session', () => {
    cy.visit('/products');
    cy.url().should('include', '/products');
    cy.get('.product-list').should('be.visible');
  });
});
