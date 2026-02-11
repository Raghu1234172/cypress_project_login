import Login from "../page/pom"

describe("OrangeHRM Login Function", () => {

  const logininfo = new Login()
  let testData

  // once run before all test cases
  before(() => {
    cy.fixture("data").then((data) => {
      testData = data
    })
  })

  // Visit before each test
  beforeEach(() => {
    cy.visit(Cypress.env("host") + Cypress.env("baseurl"))
  })





//after one test case complete this block execuite
  afterEach(() => {
    cy.log("IT block completed")
  })




//after all it blocks completed it will be execuite
  after(() => {
    cy.log("All negative and positive test cases are completed")
  })





  it("Wrong username and correct password", () => {

    const req = testData.wrongUsername         //const variable= json dataset from fixtures/data.json

    logininfo.login(req.username, req.password) 

    logininfo.errorMessage().should("be.visible") //error message display

  })

  it("Correct username and wrong password", () => {

    const req = testData.wrongPassword

    logininfo.login(req.username, req.password)

    logininfo.errorMessage().should("be.visible")

  })

  it("Wrong username and wrong password", () => {

    const req = testData.bothWrong

    logininfo.login(req.username, req.password)

    logininfo.errorMessage().should("be.visible")

  })

  it("Both credentials are correct", () => {

    const req = testData.validUser

    logininfo.login(req.username, req.password)

    cy.location("pathname")
      .should("include", "/dashboard/index")

  })

})
