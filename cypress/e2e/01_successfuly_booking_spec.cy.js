/// <reference types="cypress" />

import "../support/commands"
import {buildBooking} from "../support/factories/bookingFactory"

describe('Should validate bookins', () => {
    const bookingdates = {}

    before(() => {
        const today = new Date()
        bookingdates.checkin = new Date(today.setDate(today.getDate() + 3)).toISOString().split('T')[0]
        bookingdates.checkout = new Date(today.setDate(today.getDate() + 10)).toISOString().split('T')[0]
    })

    it("Should create booking successfully", () => {
        buildBooking({
            firstname: "Joseph",
            lastname: "Falcone",
            bookingdates
        }).then(payload => {
            cy.createBooking(payload)
                .its("body.bookingid")
                .should("be.a", "number")
        })
    })

    it("Should list created bookings", () => {
        buildBooking({
            firstname: "Olivia",
            lastname: "Smith",
            bookingdates
        })
        .then((payload) => cy.createBooking(payload).its("body.bookingid"))
        .then((bookingId) => {
            cy.getBooking()
            .its("body")
            .then((bookingList) => {
                expect(bookingList.some(item => item.bookingid === bookingId)).to.be.true
            })
        })
    })

    it("Should get booking by id", () => {        
        buildBooking({
            firstname: "Charlotte",
            lastname: "Johnson",
            bookingdates
        }).then(payload => {
            cy.createBooking(payload)
            .its("body.bookingid")
            .then(bookingid => {
                cy.getBookingById(bookingid)
                    .its("body")
                    .should("deep.equal", payload)
            })
        })
    })

    it("Should update booking by id", () => {        
        buildBooking({
            firstname: "Amelia",
            lastname: "Williams",
            bookingdates
        }).then(payload => {
            cy.createBooking(payload)
            .its('body.bookingid')
            .then(bookingid => {
                payload.totalprice = 315
                payload.depositpaid = false
                buildBooking(payload).then(updatedPayload => {
                    cy.updateBooking(bookingid, updatedPayload)
                        .its("body")
                        .should("deep.equal", updatedPayload)
                })
            })
        })
    })
})
