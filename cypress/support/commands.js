// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('apiLogin', (email, password) => {

  cy.request({
    method: 'POST',
    url: '/api/v1/login',   // 👈 change to your real login API
    body: {
      email: email,
      password: password
    }
  }).then((response) => {

    expect(response.status).to.eq(200)

    // If token based auth
    const token = response.body.token

    // Save token in localStorage
    window.localStorage.setItem('authToken', token)

    // OR if cookie based auth (optional)
    // cy.setCookie('token', token)

  })
})
