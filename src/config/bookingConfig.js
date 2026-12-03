// Single place to control how booking behaves. Change here, not inside components.

export const BOOKING_MODES = {
  REQUEST: 'request', // guest sends a request -> PENDING until the hotel confirms
  INSTANT: 'instant'  // available room -> CONFIRMED automatically
};

export const BOOKING_MODE = BOOKING_MODES.REQUEST;

// Display-only estimate. The real backend should own pricing and tax.
export const TAX_RATE = 0.12;

export const BOOKING_ID_PREFIX = 'MYV';
