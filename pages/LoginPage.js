class LoginPage {
  constructor(page) {
    this.page = page;
    // Selectores centralizados en un solo lugar
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // Acciones reutilizables de la pantalla
  async goto() {
    await this.page.goto('https://saucedemo.com');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
