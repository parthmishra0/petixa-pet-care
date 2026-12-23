/**
 * Solo launch switch. While this is false, the service tiles open a request form and the
 * Petixa team follows up by hand. The swipe, booking and partner directory code stays in place:
 * set it to true once enough partners are approved to bring booking back.
 */
export const BOOKINGS_OPEN: boolean = false;

/** Where "Book a service" buttons go. While bookings are paused, back to the service tiles. */
export const BOOK_HREF = BOOKINGS_OPEN ? '/bookings/new' : '/request-care';
/** Where "Find a partner" links go. While bookings are paused there is no partner directory, so they go to the service tiles. */
export const FIND_HREF = BOOKINGS_OPEN ? '/providers' : '/request-care';
export const FIND_LABEL = BOOKINGS_OPEN ? 'Find a partner' : 'Request a service';

export const BOOK_LABEL = BOOKINGS_OPEN ? 'Book a service' : 'Request a service';

/**
 * Verified foster homes Petixa works with that are not in the app yet (confirmed by Parth, Dec 13 2026).
 * The public stats box shows this number, or the app's own count once that is higher.
 */
export const FOSTER_HOMES_SHOWN = 65;
