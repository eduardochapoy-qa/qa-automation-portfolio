// SauceDemo End-to-End Purchase Flow Locators (CSS & XPath)
// Author: Eduardo Chapoy

const sauceDemoLocators = {
  // 1. Login Page (CSS Selectors)
  loginPage: {
    usernameInput: '#user-name',
    passwordInput: '#password',
    loginButton: '#login-button',
    errorMessage: '[data-test="error"]'
  },

  // 2. Inventory / Catalog Page (CSS & XPath)
  inventoryPage: {
    pageTitle: '//span[@class="title" and text()="Products"]',
    addBackpackButton: '[data-test="add-to-cart-sauce-labs-backpack"]',
    shoppingCartBadge: '.shopping_cart_badge',
    shoppingCartLink: '.shopping_cart_link'
  },

  // 3. Cart Page (CSS & XPath)
  cartPage: {
    backpackItemName: '//div[@class="inventory_item_name" and text()="Sauce Labs Backpack"]',
    checkoutButton: '#checkout'
  },

  // 4. Checkout Information & Overview (CSS Selectors)
  checkoutPage: {
    firstNameInput: '#first-name',
    lastNameInput: '#last-name',
    postalCodeInput: '#postal-code',
    continueButton: '#continue',
    finishButton: '#finish',
    confirmationHeader: '//h2[text()="Thank you for your order!"]'
  }
};

console.log("SauceDemo Locators loaded successfully! Total sections:", Object.keys(sauceDemoLocators).length);
