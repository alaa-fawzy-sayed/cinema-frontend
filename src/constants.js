// Business rules from the SRS / UML diagrams, in one place.
export const LOCK_SECONDS = 10 * 60; // seats are held 10 minutes while the customer pays
export const MAX_ATTEMPTS = 3; // max payment attempts before the booking is cancelled
export const MAX_SEATS = 6; // max seats in one booking
