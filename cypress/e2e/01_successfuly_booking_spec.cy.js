/// <reference types="cypress" />

import { buildBooking } from "../support/factories/bookingFactory"
import { mergeObjects } from "../support/helpers/mergeObjects"


describe('Should validate successfully CRUD operations on booking APIs', () => {
    const bookingdates = {}

    before(() => {
        const today = new Date()
        bookingdates.checkin = new Date(today.setDate(today.getDate() + 3)).toISOString().split('T')[0]
        bookingdates.checkout = new Date(today.setDate(today.getDate() + 10)).toISOString().split('T')[0]
    })

    beforeEach(() => {
        cy.fixture("booking").as("bookingModel")
    })

    it("Should create booking successfully", () => {
        cy.get("@bookingModel").then(bookingModel => {
            const payload = buildBooking({
                firstname: "Joseph",
                lastname: "Falcone",
                bookingdates
            }, bookingModel)

            cy.createBooking(payload)
                .its("body.bookingid")
                .should("be.a", "number")
        })
    })

    it("Should list created bookings", () => {
        cy.get("@bookingModel").then(bookingModel => {
        const payload = buildBooking({
            firstname: "Olivia",
            lastname: "Smith",
            bookingdates
        }, bookingModel)
        
        cy.createBooking(payload).its("body.bookingid").then((bookingId) => {
            cy.getBooking()
                .its("body")
                .then((bookingList) => {
                    expect(bookingList.some(item => item.bookingid === bookingId)).to.be.true
                })
            })
        })
    })

    it("Should get booking by id", () => {
        cy.get("@bookingModel").then(bookingModel => {
            const payload = buildBooking({
                firstname: "Charlotte",
                lastname: "Johnson",
                bookingdates
            }, bookingModel)

            cy.createBooking(payload)
                .its("body.bookingid")
                .then(bookingid => {
                    cy.getBookingById(bookingid)
                        .its("body")
                        .should("deep.equal", payload)
                })
        })
    })

    it("Should get booking by firstname", () => {
        cy.get("@bookingModel").then(bookingModel => {
        const payload = buildBooking({
            firstname: "Liam",
            lastname: "Wilson",
            bookingdates
        }, bookingModel)
        
        cy.createBooking(payload).its("body.bookingid").then((bookingId) => {
            const queryParam = {firstname: payload.firstname}
            cy.getBookingByQueryParameter(queryParam)
                .its("body")
                .should((bookingList) => {
                    expect(bookingList.some(item => item.bookingid === bookingId)).to.be.true
                })
            })
        })
    })

    it("Should get booking by lastname", () => {
        cy.get("@bookingModel").then(bookingModel => {
        const payload = buildBooking({
            firstname: "Noah",
            lastname: "Taylor",
            bookingdates
        }, bookingModel)
        
        cy.createBooking(payload).its("body.bookingid").then((bookingId) => {
            const queryParam = {firstname: payload.firstname}
            cy.getBookingByQueryParameter(queryParam)
                .its("body")
                .should((bookingList) => {
                    expect(bookingList.some(item => item.bookingid === bookingId)).to.be.true
                })
            })
        })
    })

    it("Should get booking by firstname and lastname", () => {
        cy.get("@bookingModel").then(bookingModel => {
        const payload = buildBooking({
            firstname: "Oliver",
            lastname: "Lee",
            bookingdates
        }, bookingModel)
        
        cy.createBooking(payload).its("body.bookingid").then((bookingId) => {
            const queryParam = {firstname: payload.firstname, lastname: payload.lastname}
            cy.getBookingByQueryParameter(queryParam)
                .its("body")
                .should((bookingList) => {
                    expect(bookingList.some(item => item.bookingid === bookingId)).to.be.true
                })
            })
        })
    })
    

    it("Should update booking by id", () => {
        cy.get("@bookingModel").then(bookingModel => {        
            const payload = buildBooking({
                firstname: "Amelia",
                lastname: "Williams",
                bookingdates
            }, bookingModel)

            cy.createBooking(payload)
                .its('body.bookingid')
                .then(bookingid => {
                    payload.totalprice = 315
                    payload.depositpaid = false
                    const updatedPayload = buildBooking(payload, bookingModel)

                    cy.updateBooking(bookingid, updatedPayload)
                        .its("body")
                        .should("deep.equal", updatedPayload)
                })
        })
    })

    it("Should make partial update on a booking by id", () => {  
        cy.get("@bookingModel").then(bookingModel => {              
            const payload = buildBooking({
                firstname: "Sophia",
                lastname: "Jones",
                bookingdates
            }, bookingModel)

            cy.createBooking(payload)
                .its('body.bookingid')
                .then(bookingid => {
                    const partialUpdatePayload = {
                        additionalneeds: "Large bowls on breakfast",
                        lastname: "Turner"
                    }
                    
                    const totalUpdatedBookingPayload = mergeObjects(payload, partialUpdatePayload)
                    cy.partialUpdateBooking(bookingid, partialUpdatePayload)
                        .its("body")
                        .should("deep.equal", totalUpdatedBookingPayload)
                })
        })
    })

    it("Should delete booking by id", () => {
        cy.get("@bookingModel").then(bookingModel => {
            const payload = buildBooking({
                firstname: "Mia",
                lastname: "Davis",
                bookingdates
            }, bookingModel)

            cy.createBooking(payload)
                .its("body.bookingid")
                .then(bookingid => {
                    cy.deleteBooking(bookingid)
                        .its("status")
                        .should("be.equal", 201) // I do not agree with this status code!
                })
        })
    })
})
