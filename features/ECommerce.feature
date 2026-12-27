Feature: End to End test

  

  # positive scenario
  Scenario: Placing an order
    Given Login with username "standard_user" and password "secret_sauce"
    When  adds "Sauce Labs Backpack" to the cart
    Then  verified "Sauce Labs Backpack" added to the cart page
    When user information "vishnu","priya","695002" are filled
    Then Verified the Thank You page
    When Log out from the application
    
    