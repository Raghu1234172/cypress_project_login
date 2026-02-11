// Ignore third-party JavaScript errors (ads, analytics etc.)
// This prevents Cypress from failing the test due to external scripts
Cypress.on('uncaught:exception', () => false)

describe('Backend Login → Open Frontend UI + Console Logs', () => {

  it('Login via API and Open Profile Dashboard', () => {

    // Step 1: Define login request body (API payload)
    const requestBody = {
      userName: "Lockie1216",
      password: "L8341246431@a"
    }

    // Step 2: Send POST request to Login API
    cy.request('POST', '/Account/v1/Login', requestBody)

      // Step 3: Handle API response
      .then(({ status, body, headers }) => {

        // Step 4: Validate API response status
        expect(status).to.eq(200)

        // Step 5: Check if token exists in response
        expect(body).to.have.property('token')

        // Step 6: Extract JWT token from response body
        const token = body.token

        // Step 7: Log important values in Cypress runner
        cy.log(`Status: ${status}`)
        cy.log(`Token: ${token}`)

        // Step 8: Open profile page and inject token BEFORE page loads
        cy.visit('/profile', {
          onBeforeLoad(win) {

            // Store token in browser localStorage
            // This simulates logged-in user session
            win.localStorage.setItem('token', token)

            // Step 9: Print API details in browser console (DevTools)
            console.log("=== API LOGIN DETAILS ===")
            console.log("Request Body:", requestBody)
            console.log("Status Code:", status)
            console.log("Response Headers:", headers)
            console.log("Response Body:", body)
            console.log("Token:", token)
            console.log("Cookies:", win.document.cookie)
            console.log("=========================")
          }
        })

        // Step 10: Validate that Profile page opened successfully
        cy.url().should('include', '/profile')
      })

  })

})
