// Custom reusable commands for the Cypress test framework

// Login command - visits the login page and submits credentials
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login');
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
});

// Persistent login session - executes login only once and reuses session
Cypress.Commands.add('loginWithSession', (username, password) => {
  cy.session([username, password], () => {
    cy.visit('/login');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });
});

// Add Product command - fills in product details and submits
Cypress.Commands.add('addProduct', (productName, productPrice) => {
  cy.visit('/products');
  cy.get('input[name="productName"]').type(productName);
  cy.get('input[name="productPrice"]').type(productPrice);
  cy.get('button[type="submit"]').click();
});
