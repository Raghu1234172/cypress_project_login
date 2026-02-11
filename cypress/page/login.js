class LoginPage {

  email    = 'input[type="email"]'
  password = 'input[type="password"]'
  submit   = 'button[type="submit"]'

  login({ username, password }) {
    cy.get(this.email).clear().type(username)
    cy.get(this.password).clear().type(password)
    cy.get(this.submit).click()
  }
}

export default LoginPage
