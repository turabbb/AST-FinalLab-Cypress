/**
 * Task 1 - Page Navigation Tests
 * Tests navigation functionality after logging into saucedemo.com
 * 
 * Test Cases:
 * - Menu navigation should open sidebar
 * - Sequential page navigation should show correct page content
 */

describe('Task 1 - Page Navigation Tests', () => {
  const BASE_URL = 'https://www.saucedemo.com'
  const VALID_USERNAME = 'standard_user'
  const VALID_PASSWORD = 'secret_sauce'

  /**
   * beforeEach Hook
   * Logs in before each test to avoid repetition
   */
  beforeEach(() => {
    cy.visit(BASE_URL)
    cy.get('#user-name').type(VALID_USERNAME)
    cy.get('#password').type(VALID_PASSWORD)
    cy.get('#login-button').click()
  })

  /**
   * Navigation Test 1: Menu Link Click
   * Clicks menu button and asserts About link is visible
   */
  it('should open sidebar menu and display navigation links', () => {
    cy.get('#react-burger-menu-btn').click()
    cy.get('#about_sidebar_link').should('be.visible')
  })

  /**
   * Navigation Test 2: Sequential Page Navigation
   * Navigate to products page, then to product details page
   * Asserts correct page content on each step
   */
  it('should navigate to product details and display correct information', () => {
    // Assert we are on inventory/products page
    cy.url().should('include', '/inventory')
    cy.get('.title').should('have.text', 'Products')
    
    // Click first product to navigate to details page
    cy.get('.inventory_item_name').first().click()
    
    // Assert we navigated to product details page
    cy.url().should('include', '/inventory-item')
    cy.get('.inventory_details_name').should('be.visible')
  })
})
