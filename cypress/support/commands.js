/// <reference types="cypress" />
// ***********************************************
// https://on.cypress.io/custom-commands
// ***********************************************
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


Cypress.Commands.add("createAuthToken", () => {
    cy.request({
        url: "/auth",
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: {
            username : Cypress.env("adminUser"),
            password : Cypress.env("adminPwd")
        }
    }).then((response) => response.body.token)
})

Cypress.Commands.add('createBooking', (payload) => {
    cy.request({
        method: "POST",
        url: "/booking",
        body: payload,
        headers: { "Content-Type": "application/json"}
    }).then(response => response)
})

Cypress.Commands.add('getBooking', () => {
    cy.request({
        method: "GET",
        url: "/booking",
        headers: { "Content-Type": "application/json"}
    }).then(response => response)
})

Cypress.Commands.add("getBookingById", (id) => {
    cy.request({
        method: "GET",
        url: `/booking/${id}`,
        headers: { "Accept": "application/json"}
    }).then(response => response)
})

Cypress.Commands.add("getBookingByQueryParameter", (queryString) => {
    cy.request({
        method: "GET",
        url: "/booking",
        headers: { "Accept": "application/json"},
        qs: queryString
    }).then(response => response)
})

Cypress.Commands.add("updateBooking", (id, payload) => {
    cy.createAuthToken().then(token => {
        cy.request({
            method: "PUT",
            url: `/booking/${id}`,
            body: payload,
            headers: { "Content-Type": "application/json", Cookie: `token=${token}`}
        }).then(response => response)
    })
})

Cypress.Commands.add("partialUpdateBooking", (id, payload) => {
    cy.createAuthToken().then(token => {
        cy.request({
            method: "PATCH",
            url: `/booking/${id}`,
            body: payload,
            headers: { "Content-Type": "application/json", Cookie: `token=${token}`}
        }).then(response => response)
    })
})

Cypress.Commands.add("deleteBooking", (id, payload) => {
    cy.createAuthToken().then(token => {
        cy.request({
            method: "DELETE",
            url: `/booking/${id}`,
            headers: { Cookie: `token=${token}`}
        }).then(response => response)
    })
})