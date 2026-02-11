describe("DemoQA Navigation Test", () => {

  beforeEach(() => {
    cy.visit('/')
    cy.contains('Elements').click()
  })

  it("Fill Text Box then go to Check Box", () => {

    // Open Text Box
    cy.contains('Text Box').click()

    cy.get('#userName').type('lokesh')
    cy.get('#userEmail').type('lockie1216@gmail.com')
    cy.get('#currentAddress').type('kphb')
    cy.get('#permanentAddress').type('narasapuram')
    cy.get('#submit').click()

    cy.url().should('include', '/text-box')

    //  Expand Elements menu again
    cy.contains('Elements').click()

    // Now click Check Box
    cy.contains('Check Box').click()
    cy.get('#tree-node > ol > li > span > button > svg').click()
    cy.get('#tree-node > ol > li > ol > li:nth-child(1) > span > button > svg').click()
    cy.get('#tree-node > ol > li > ol > li:nth-child(2) > span > button > svg').click()
    cy.get('#tree-node > ol > li > ol > li:nth-child(3) > span > button > svg').click()

    

    cy.url().should('include', '/checkbox')

  })

})
