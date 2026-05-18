# Saucedemo E2E Test Suite

**Course:** CSE482 – Automated Software Testing | Spring 2026  
**Assignment:** Part B - Cypress End-to-End Testing Framework  
**Website Under Test:** https://www.saucedemo.com

---

## 📋 Project Overview

This repository contains a comprehensive E2E test suite built with **Cypress** for testing saucedemo.com, a practice web application designed for learning automation testing. The project is organized into two main tasks:

- **Task 1:** UI Test Suite (Functional Testing) - Login, Navigation, and Form Submission
- **Task 2:** Advanced Testing Techniques - Assertions, Aliases, and Custom Commands

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone or extract the repository:**
   ```bash
   cd saucedemo-e2e-tests
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

---

## 🧪 Running Tests

### Run All Tests (Headless Mode)
Executes all tests in headless mode without opening a browser window:
```bash
npm test
```

### Open Cypress Interactive Browser
Opens the Cypress Test Runner for interactive test development and debugging:
```bash
npm run test:open
```

### Run Task 1 Tests Only
Execute only the UI Test Suite (Task 1):
```bash
npm run test:task1
```

### Run Task 2 Tests Only
Execute only the Advanced Testing tests (Task 2):
```bash
npm run test:task2
```

### Run Tests in Different Browsers
Run tests in Chrome:
```bash
npm run test:chrome
```

Run tests in Firefox:
```bash
npm run test:firefox
```

---

## 📁 Project Structure

```
saucedemo-e2e-tests/
├── cypress/
│   ├── e2e/                              # End-to-end test files (organized by task)
│   │   ├── task1/                        # Task 1 - UI Test Suite
│   │   │   ├── task1-auth-login-tests.cy.js         # Login functionality tests
│   │   │   ├── task1-page-navigation-tests.cy.js    # Page navigation tests
│   │   │   └── task1-checkout-form-tests.cy.js      # Form submission tests
│   │   └── task2/                        # Task 2 - Advanced Techniques
│   │       └── task2-advanced-assertions-aliases.cy.js  # Assertions, aliases & commands
│   ├── test-fixtures/                    # Test data and fixtures (renamed from fixtures)
│   │   └── test-data.json                # Sample test data
│   ├── screenshots/                      # Test execution screenshots
│   └── support-utilities/                # Support files & utilities (renamed from support)
│       ├── custom-commands.js            # Reusable custom Cypress commands
│       ├── e2e.js                        # Global configuration loaded before tests
│       └── support-config.js             # Additional support configuration
├── cypress.config.js                     # Cypress configuration file (with custom paths)
├── package.json                          # Project dependencies and npm scripts
└── README.md                             # This file
```

---

## 📝 Task 1 - UI Test Suite (Functional Testing)

### Overview
Task 1 focuses on writing basic Cypress tests for core functionality of saucedemo.com.

### Test Files

#### 1. **task1-auth-login-tests.cy.js**
Tests authentication and login functionality:
- ✅ **Login with valid credentials** - Verifies successful login and redirect to inventory
- ✅ **Invalid password error** - Confirms error message displays with wrong password
- ✅ **Empty fields validation** - Asserts validation error appears when fields are empty

**Key Commands Used:** `cy.visit()`, `cy.get()`, `cy.type()`, `cy.click()`, `cy.should()`

#### 2. **task1-page-navigation-tests.cy.js**
Tests page navigation and URL transitions:
- ✅ **Menu navigation** - Clicks menu button and verifies sidebar links are visible
- ✅ **Sequential navigation** - Navigates between product listing and product details

**Key Commands Used:** `cy.visit()`, `cy.get()`, `cy.click()`, `cy.url()`, `cy.should()`

**BeforeEach Hook:** Uses `beforeEach()` to eliminate repetitive login code in each test

#### 3. **task1-checkout-form-tests.cy.js**
Tests form submission and checkout process:
- ✅ **Checkout form** - Fills customer information form and verifies successful submission

**Key Commands Used:** `cy.visit()`, `cy.get()`, `cy.type()`, `cy.click()`, `cy.should()`

---

## 🎯 Task 2 - Advanced Assertions, Aliases & Custom Commands

### Overview
Task 2 demonstrates advanced Cypress techniques for writing more maintainable and efficient tests.

### File: task2-advanced-assertions-aliases.cy.js

#### Assertion Types Demonstrated

1. **Assertion Type 1: `be.visible`**
   - Verifies that the Products page title is visible on the DOM
   - ```javascript
     cy.get('.title').should('be.visible')
     ```

2. **Assertion Type 2: `have.text`**
   - Confirms the page heading displays exact text content
   - ```javascript
     cy.get('.title').should('have.text', 'Products')
     ```

3. **Assertion Type 3: `have.attr`**
   - Validates that an element has a specific HTML attribute
   - ```javascript
     cy.get('.shopping_cart_link').should('have.class', 'shopping_cart_link')
     ```

#### Negative Assertion
- **`not.exist`** - Confirms error message does NOT appear after successful login
  - ```javascript
    cy.get('[data-test="error"]').should('not.exist')
    ```

#### Alias Practice
Demonstrates saving and reusing element references:
```javascript
cy.get('.shopping_cart_link').as('cartButton')  // Save as alias
cy.get('@cartButton').should('be.visible')       // Reuse alias
cy.get('@cartButton').click()                    // Interact with alias
```

### Custom Commands

#### Available Commands (defined in `cypress/support-utilities/custom-commands.js`)

1. **`cy.login(username, password)`**
   - Reusable login command that eliminates code duplication
   - Usage: `cy.login('standard_user', 'secret_sauce')`

2. **`cy.addToCart()`**
   - Adds the first product to the shopping cart
   - Usage: `cy.addToCart()`

3. **`cy.navigateToCart()`**
   - Navigates to the shopping cart page
   - Usage: `cy.navigateToCart()`

### BeforeEach Hook
All tests use `beforeEach()` to run the custom `cy.login()` command before each test:
```javascript
beforeEach(() => {
  cy.login('standard_user', 'secret_sauce')
})
```

---

## 🔍 Test Execution Screenshots

Screenshots are automatically captured during test execution and saved to:
```
cypress/screenshots/
```

---

## ⚙️ Configuration

### Cypress Configuration (`cypress.config.js`)

The project uses default Cypress configuration with minimal setup:
```javascript
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  e2e: {
    setupNodeEvents(on, config) {
      // Node event listeners can be added here
    },
  },
});
```

---

## 📚 Key Concepts & Learning Points

### Cypress Commands
- `cy.visit()` - Navigate to a URL
- `cy.get()` - Select HTML elements using CSS selectors
- `cy.type()` - Type text into input fields
- `cy.click()` - Click elements
- `cy.should()` - Make assertions about elements
- `cy.screenshot()` - Capture page screenshots
- `cy.url()` - Assert or interact with the current URL

### Best Practices Implemented
✅ **DRY Principle** - Use `beforeEach` hooks and custom commands to avoid repetition  
✅ **Clear Naming** - Test files and test cases clearly describe what is being tested  
✅ **Descriptive Comments** - Each test includes documentation explaining its purpose  
✅ **Separation of Concerns** - Task 1 and Task 2 tests are clearly separated  
✅ **Reusable Commands** - Custom commands in `cypress/support-utilities/custom-commands.js` eliminate boilerplate  
✅ **Error Documentation** - Screenshots capture failures for debugging  

---

## 💡 Reflection & Learning

### Most Challenging Aspect
Understanding how Cypress aliases work required careful study. Initially, the concept of saving element references for later use seemed counterintuitive, but practicing with `.as()` and `@alias` syntax clarified how aliases improve code readability and maintainability.

### Solution
Regular practice with aliases in different contexts and reading Cypress documentation helped solidify understanding. Creating custom commands that use consistent patterns also reinforced how to properly manage element interactions.

---

## 🤝 Contributing

This is an individual semester project. Please do not share or distribute without permission.

---

## 📄 License

ISC

---

## 🔗 Useful Resources

- [Cypress Official Documentation](https://docs.cypress.io)
- [Saucedemo Practice Site](https://www.saucedemo.com)
- [Cypress Commands Reference](https://docs.cypress.io/api/commands/get)
- [Assertions Guide](https://docs.cypress.io/guides/references/assertions)

---

**Last Updated:** May 2026  
**Course:** CSE482 – Automated Software Testing  
**Instructor:** Yella Mehroze
