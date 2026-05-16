# Cypress Mini Shop — Modular E2E Test Suite

A complete, modular Cypress test suite for a mock e-commerce web application. This project demonstrates best practices in test automation including custom commands, fixtures, environment variables, API interception, session caching, flaky test debugging, parallel execution, and Mochawesome reporting.

---

## Project Structure

```
cypress-mini-shop-tests/
├── app/                              # Mock frontend application
│   ├── index.html                    # Home page
│   ├── login.html                    # Login page
│   ├── dashboard.html                # Product dashboard
│   ├── products.html                 # Add product page
│   └── analytics.html                # Analytics page
├── cypress/
│   ├── e2e/
│   │   ├── auth/
│   │   │   ├── login.cy.js           # Login tests (fixtures + env vars)
│   │   │   └── session-login.cy.js   # Session-cached login tests
│   │   └── dashboard/
│   │       ├── products.cy.js        # Product dashboard with API intercept
│   │       ├── add-product.cy.js     # Add product workflow
│   │       └── flaky-test.cy.js      # Flaky test demo + fix
│   ├── fixtures/
│   │   ├── user.json                 # User credentials fixture
│   │   └── products.json             # Mock product API data
│   ├── support/
│   │   ├── commands.js               # Custom commands (login, loginWithSession, addProduct)
│   │   └── e2e.js                    # Support file loader
│   └── reports/                      # Generated Mochawesome reports
├── cypress.config.js                 # Cypress config with env vars + reporter
├── package.json                      # NPM scripts for test execution
├── server.js                         # Local mock server (Node.js)
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm

### Installation

```bash
npm install
```

### Start the Mock Server

```bash
node server.js
```

The app will be available at `http://localhost:3000`.

### Run Tests (Interactive)

```bash
npx cypress open
```

### Run Tests (Headless)

```bash
npm test
```

---

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the mock server |
| `npm test` | Run all tests headlessly |
| `npm run test:auth` | Run only auth spec files |
| `npm run test:dashboard` | Run only dashboard spec files |
| `npm run test:parallel` | Run auth and dashboard specs in parallel |
| `npm run report` | Run tests + generate Mochawesome HTML report |
| `npm run cypress:open` | Open Cypress interactive runner |

---

## Key Features Demonstrated

### 1. Custom Commands (`cypress/support/commands.js`)

- `cy.login(username, password)` — UI-based login flow
- `cy.loginWithSession(username, password)` — Session-cached login (runs once, restores after)
- `cy.addProduct(name, price)` — Add product workflow

### 2. Fixtures (`cypress/fixtures/`)

- `user.json` — Valid and invalid user credentials
- `products.json` — Mock product data for API stubbing

### 3. Environment Variables (`cypress.config.js`)

```javascript
env: {
  username: "testuser",
  password: "password123",
}
```

Used via `Cypress.env('username')` in tests.

### 4. API Interception (`cy.intercept()`)

```javascript
cy.intercept('GET', '/api/products', { fixture: 'products.json' }).as('getProducts');
```

Mocks backend responses for deterministic, fast tests.

### 5. Session Caching (`cy.session()`)

```javascript
cy.session([username, password], () => {
  // login logic runs only once
});
```

Caches cookies, localStorage, and sessionStorage across tests.

### 6. Flaky Test Debugging

`dashboard/flaky-test.cy.js` demonstrates:
- A flaky test that asserts before API data arrives
- The fix using `cy.wait('@alias')` and `.should()` retry strategy

### 7. Parallel Execution & Mochawesome Reporting

- Tests split into `auth/` and `dashboard/` for parallel runs
- Mochawesome generates visual HTML reports with pass/fail charts

---

## Generating the Mochawesome Report

```bash
npm run report
```

Or step by step:

```bash
rm -rf cypress/reports
npx cypress run --reporter mochawesome --reporter-options reportDir=cypress/reports,overwrite=false,html=true,json=true
npx mochawesome-merge cypress/reports/*.json > cypress/reports/combined-report.json
npx marge cypress/reports/combined-report.json -f report -o cypress/reports
```

Open `cypress/reports/report.html` in your browser.

---

## Test Credentials

| User | Username | Password |
|------|----------|----------|
| Valid | testuser | password123 |
| Invalid | wronguser | wrongpass |

---

## Deliverable Checklist

- [x] Cypress test suite with custom commands and modular test files
- [x] At least one test using fixtures
- [x] At least one test using environment variables
- [x] A test using `cy.session()`
- [x] A test using `cy.intercept()`
- [x] A flaky test scenario with the appropriate fix
- [x] Mochawesome HTML test report
- [x] Project reflection (see `Final-Project-Report.md`)

---

## Technologies Used

- [Cypress](https://www.cypress.io/) v14.5.4
- [Mochawesome](https://github.com/adamgruber/mochawesome) — HTML test reporting
- [Concurrently](https://github.com/open-cli-tools/concurrently) — Parallel test execution
- Node.js built-in `http` module — Mock server

---

## License

ISC
