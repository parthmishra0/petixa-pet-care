/**
 * Solo launch switch. While this is false, the service tiles open a request form and the
 * Petixa team follows up by hand. The swipe, booking and partner directory code stays in place:
 * set it to true once enough partners are approved to bring booking back.
 */
export const BOOKINGS_OPEN: boolean = false;

/** Where "Book a service" buttons go. While bookings are paused, back to the service tiles. */
export const BOOK_HREF = BOOKINGS_OPEN ? '/bookings/new' : '/';
export const BOOK_LABEL = BOOKINGS_OPEN ? 'Book a service' : 'Request a service';
