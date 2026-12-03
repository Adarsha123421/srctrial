// The ONLY file UI components import for booking data.
// Today it points at the demo mock. Later, point it at a real HTTP adapter
// that exposes the same four functions.

import * as api from './mock/mockBookingApi';

export const checkAvailability = (params) => api.checkAvailability(params);
export const createBooking = (payload) => api.createBooking(payload);
export const getBooking = (id, email) => api.getBooking(id, email);
export const requestCancellation = (id) => api.requestCancellation(id);
