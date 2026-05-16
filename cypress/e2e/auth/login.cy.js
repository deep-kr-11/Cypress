describe('Login Functionality', () => {
  beforeEach(() => {
    cy.fixture('user').as('userData');
  });

  it('should login successfully with valid credentials from env variables', () => {
    const username = Cypress.env('username');
    const password = Cypress.env('password');

    cy.login(username, password);

    // Assert successful login by checking for dashboard or welcome message
    cy.url().should('include', '/dashboard');
    cy.get('.welcome-message').should('contain', 'Welcome');
  });

  it('should login successfully using fixture data', function () {
    const { username, password } = this.userData.validUser;

    cy.login(username, password);

    // Assert successful login
    cy.url().should('include', '/dashboard');
    cy.get('.welcome-message').should('be.visible');
  });

  it('should show error with invalid credentials', function () {
    const { username, password } = this.userData.invalidUser;

    cy.login(username, password);

    // Assert error message is displayed
    cy.get('.error-message').should('be.visible');
  });
});
