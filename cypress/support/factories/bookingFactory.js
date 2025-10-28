import { mergeObjects } from "../helpers/mergeObjects"

export const buildBooking = (testData = {}, bookingModel = {}) => {
    const booking = mergeObjects(bookingModel, testData)
    booking.bookingdates = mergeObjects(bookingModel.bookingdates, testData.bookingdates)
    return booking
}