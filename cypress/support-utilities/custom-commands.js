/**
 * Custom Cypress Commands
 * Reusable command definitions to reduce code duplication
 * and improve test readability
 */

/**
 * Custom login command
 * Navigates to saucedemo, enters credentials, and clicks login
 * 
 * Usage:
 *   cy.login('standard_user', 'secret_sauce')
 *
 * @param {string} username - The username to enter
 * @param {string} password - The password to enter
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('https://www.saucedemo.com')
  cy.get('#user-name').type(username)
  cy.get('#password').type(password)
  cy.get('#login-button').click()
})

/**
 * Custom addToCart command
 * Adds the first product in the inventory to the shopping cart
 * 
 * Usage:
 *   cy.addToCart()
 */
Cypress.Commands.add('addToCart', () => {
  cy.get('.btn_inventory').first().click()
})

/**
 * Custom navigateToCart command
 * Clicks the shopping cart link to navigate to cart page
 * 
 * Usage:
 *   cy.navigateToCart()
 */
Cypress.Commands.add('navigateToCart', () => {
  cy.get('.shopping_cart_link').click()
})
