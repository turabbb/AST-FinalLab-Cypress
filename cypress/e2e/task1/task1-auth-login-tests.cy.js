/**
 * Task 1 - Authentication & Login Tests
 * Tests login functionality on saucedemo.com
 * 
 * Test Cases:
 * - Valid login credentials should redirect to inventory page
 * - Invalid password should display error message
 * - Empty fields should display validation error
 */

describe('Task 1 - Authentication Login Tests', () => {
  const BASE_URL = 'https://www.saucedemo.com'
  const VALID_USERNAME = 'standard_user'
  const VALID_PASSWORD = 'secret_sauce'

  /**
   * Test Case 1: Valid Login
   * Enters valid credentials and asserts successful login
   */
  it('should log in successfully with valid credentials', () => {
    cy.visit(BASE_URL)
    cy.get('#user-name').type(VALID_USERNAME)
    cy.get('#password').type(VALID_PASSWORD)
    cy.get('#login-button').click()
    
    // Take screenshot for documentation
    cy.screenshot('successful-login')
    
    // Assert successful login by checking URL
    cy.url().should('include', '/inventory')
  })

  /**
   * Test Case 2: Invalid Password
   * Enters valid username but wrong password and asserts error message
   */
  it('should display error message with incorrect password', () => {
    cy.visit(BASE_URL)
    cy.get('#user-name').type(VALID_USERNAME)
    cy.get('#password').type('wrongpassword123')
    cy.get('#login-button').click()
    
    // Assert error message is visible
    cy.get('[data-test="error"]').should('be.visible')
  })

  /**
   * Test Case 3: Empty Fields Validation
   * Attempts login without entering any credentials
   * and asserts validation error
   */
  it('should display validation error when login fields are empty', () => {
    cy.visit(BASE_URL)
    cy.get('#login-button').click()
    
    // Assert error message appears
    cy.get('[data-test="error"]').should('be.visible')
  })
})
