export const buildBooking = (testData) => {
  return cy.fixture('booking').then((bookingModel) => {
    return {
      ...bookingModel,
      ...testData,
      bookingdates: {
        ...bookingModel.bookingdates,
        ...testData.bookingdates
      }
    }
  })
}