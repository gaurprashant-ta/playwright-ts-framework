Feature: Shopping cart
  As a logged-in customer
  I want to add products to my cart
  So that I can buy them later

  Background:
    Given I am on the products page

  Scenario: User adds a product to the cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"

  Scenario: User adds two products to the cart
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"

  Scenario: User add and remove the products from cart
    When I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I remove "Sauce Labs Backpack" from the cart
    Then button should display "Add to Cart" for "Sauce Labs Backpack"  