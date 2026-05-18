/**
 * Task 2 - Advanced Assertions, Aliases & Custom Commands
 * Demonstrates various Cypress assertion types, aliases, and reusable commands
 * 
 * Topics Covered:
 * - Multiple assertion types (be.visible, have.text, have.attr)
 * - Negative assertions (not.exist, not.be.visible)
 * - Aliases for element reuse
 * - Custom login command from support/custom-commands.js
 * - beforeEach hook for test setup
 */

describe('Task 2 - Advanced Assertions, Aliases & Custom Commands', () => {
  /**
   * beforeEach Hook
   * Runs before each test to log in using custom login command
   * This eliminates code repetition across tests
   */
  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce')
  })

  /**
   * Assertion Example 1: be.visible
   * Tests that the products page title is visible on the page
   */
  it('should verify Products page title is visible', () => {
    cy.get('.title').should('be.visible')
  })

  /**
   * Assertion Example 2: have.text
   * Tests that the page heading displays exact text "Products"
   */
  it('should assert the page heading contains correct text', () => {
    cy.get('.title').should('have.text', 'Products')
  })

  /**
   * Assertion Example 3: have.attr
   * Tests that shopping cart link has the correct CSS class
   */
  it('should verify shopping cart element has correct CSS class', () => {
    cy.get('.shopping_cart_link').should('have.class', 'shopping_cart_link')
  })

  /**
   * Negative Assertion: not.exist
   * Tests that error message does NOT exist after successful login
   */
  it('should confirm error message does not exist on successful login', () => {
    cy.get('[data-test="error"]').should('not.exist')
  })

  /**
   * Alias Practice
   * Demonstrates saving an element reference as an alias
   * and reusing it later in the same test
   */
  it('should use alias to interact with cart button multiple times', () => {
    // Save shopping cart link element as alias
    cy.get('.shopping_cart_link').as('cartButton')
    
    // Assert the aliased element is visible
    cy.get('@cartButton').should('be.visible')
    
    // Click the aliased element
    cy.get('@cartButton').click()
    
    // Assert successful navigation to cart page
    cy.url().should('include', '/cart')
  })
})
