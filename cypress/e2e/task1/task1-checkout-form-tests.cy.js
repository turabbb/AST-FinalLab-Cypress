/**
 * Task 1 - Checkout Form Tests
 * Tests form submission functionality on saucedemo.com
 * 
 * Test Case:
 * - Fill checkout form with valid data and assert successful submission
 */

describe('Task 1 - Checkout Form Submission Tests', () => {
  const BASE_URL = 'https://www.saucedemo.com'
  const VALID_USERNAME = 'standard_user'
  const VALID_PASSWORD = 'secret_sauce'

  /**
   * Form Test: Checkout Process
   * Adds item to cart, navigates to checkout, fills form with data
   * and asserts successful form submission
   */
  it('should fill checkout form and proceed to order review', () => {
    // Login
    cy.visit(BASE_URL)
    cy.get('#user-name').type(VALID_USERNAME)
    cy.get('#password').type(VALID_PASSWORD)
    cy.get('#login-button').click()

    // Add first product to cart
    cy.get('.btn_inventory').first().click()
    
    // Navigate to shopping cart
    cy.get('.shopping_cart_link').click()
    
    // Click checkout button
    cy.get('#checkout').click()

    // Fill checkout form with customer information
    cy.get('#first-name').type('John')
    cy.get('#last-name').type('Doe')
    cy.get('#postal-code').type('12345')
    
    // Click continue to proceed to order review
    cy.get('#continue').click()

    // Assert successful form submission by checking for order summary
    cy.get('.summary_info').should('be.visible')
  })
})
