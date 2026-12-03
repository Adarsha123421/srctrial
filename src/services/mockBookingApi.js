// MOCK backend for the client demo. Stores bookings in this browser's localStorage.
// Nothing here is real. When the real backend exists, write a matching file
// (e.g. services/http/httpBookingApi.js) and switch it in services/bookingService.js.

import { ROOMS } from '../../data/hotelData';
import { BOOKING_MODE, BOOKING_MODES, BOOKING_ID_PREFIX, TAX_RATE } from '../../config/bookingConfig';
import { BOOKING_STATUS } from '../../config/bookingStatus';
import { nightsBetween } from '../../utils/dates';

const STORAGE_KEY = 'mayurvan_demo_bookings';
const LATENCY_MS = 600;

// How many rooms of each type the demo hotel has.
const INVENTORY = {
  'salgrove-veranda-suite': 2,
  'takhatpur-courtyard': 10,
  'budhabalanga-pavilion': 4
};

// Statuses that hold a room (REJECTED and CANCELLED free it).
const HOLDING = [
  BOOKING_STATUS.PENDING,
  BOOKING_STATUS.CONFIRMED,
  BOOKING_STATUS.CANCELLATION_REQUESTED
];

const wait = (ms = LATENCY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

const readAll = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const writeAll = (bookings) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    /* storage unavailable: demo keeps working for this session only */
  }
};

const fail = (code, message) => {
  const err = new Error(message);
  err.code = code;
  return err;
};

const makeId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I confusion
  let out = '';
  for (let i = 0; i < 6; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return `${BOOKING_ID_PREFIX}-${out}`;
};

const countHeld = (roomId, checkIn, checkOut) =>
  readAll().filter(
    (b) =>
      b.roomId === roomId &&
      HOLDING.includes(b.status) &&
      b.checkIn < checkOut &&
      b.checkOut > checkIn
  ).length;

export async function checkAvailability({ roomId, checkIn, checkOut, guests }) {
  await wait(350);
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room) throw fail('NOT_FOUND', 'Room not found');
  if (guests > room.maxGuests) return { available: false, unitsLeft: 0 };
  const unitsLeft = Math.max(0, (INVENTORY[roomId] ?? 0) - countHeld(roomId, checkIn, checkOut));
  return { available: unitsLeft > 0, unitsLeft };
}

export async function createBooking({ roomId, checkIn, checkOut, guests, guest, specialRequests }) {
  await wait();
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room) throw fail('NOT_FOUND', 'Room not found');

  const unitsLeft = (INVENTORY[roomId] ?? 0) - countHeld(roomId, checkIn, checkOut);
  if (unitsLeft <= 0) throw fail('UNAVAILABLE', 'Room not available');

  const nights = Math.max(1, nightsBetween(checkIn, checkOut));
  const subtotal = room.rate * nights;
  const tax = Math.round(subtotal * TAX_RATE);

  const booking = {
    id: makeId(),
    status: BOOKING_MODE === BOOKING_MODES.INSTANT ? BOOKING_STATUS.CONFIRMED : BOOKING_STATUS.PENDING,
    roomId,
    roomName: room.name,
    checkIn,
    checkOut,
    nights,
    guests,
    guest,
    specialRequests: specialRequests || [],
    totals: { subtotal, tax, total: subtotal + tax },
    createdAt: new Date().toISOString()
  };

  writeAll([...readAll(), booking]);
  return booking;
}

export async function getBooking(id, email) {
  await wait(400);
  const booking = readAll().find((b) => b.id.toUpperCase() === String(id).trim().toUpperCase());
  if (!booking) throw fail('NOT_FOUND', 'Booking not found');
  if (email && booking.guest.email.toLowerCase() !== String(email).trim().toLowerCase()) {
    throw fail('NOT_FOUND', 'Booking not found');
  }
  return booking;
}

export async function requestCancellation(id) {
  await wait();
  const all = readAll();
  const idx = all.findIndex((b) => b.id === id);
  if (idx === -1) throw fail('NOT_FOUND', 'Booking not found');
  const current = all[idx];
  if (![BOOKING_STATUS.PENDING, BOOKING_STATUS.CONFIRMED].includes(current.status)) {
    throw fail('NOT_ELIGIBLE', 'This booking cannot be cancelled');
  }
  const updated = { ...current, status: BOOKING_STATUS.CANCELLATION_REQUESTED };
  all[idx] = updated;
  writeAll(all);
  return updated;
}
