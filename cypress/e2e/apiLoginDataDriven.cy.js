describe('API Login → Open Profile', () => {

  it('Login via API and open profile page', () => {

    const requestBody = {
      userName: "Lockie1216",
      password: "L8341246431@a"
    }

    // Step 1: Login using API
    cy.request('POST', '/Account/v1/Login', requestBody)
      .then((response) => {

        // Validate response
        expect(response.status).to.eq(200)

        const token = response.body.token

        // Step 2: Visit profile page with token in localStorage
        cy.visit('/profile', {
          onBeforeLoad(win) {
            win.localStorage.setItem('token', token)
          }
        })

        // Step 3: Validate successful navigation
        cy.url().should('include', '/profile')
      })

  })

})
