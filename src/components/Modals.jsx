import React, { useEffect, useState } from 'react';
import { ROOMS } from '../data/hotelData';
import { BOOKING_MODE, BOOKING_MODES, TAX_RATE } from '../config/bookingConfig';
import { checkAvailability, createBooking } from '../services/bookingService';
import { nightsBetween } from '../utils/dates';
import StatusBadge from './StatusBadge';

export function RoomDetailModal({ room, onClose, onReserve }) {
  useEffect(() => {
    if (!room) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto bg-linen text-espresso">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-hairline bg-linen text-xl text-espresso hover:bg-stone"
        >
          &times;
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src={room.image}
              alt={room.name}
              className="h-64 w-full object-cover md:h-full"
            />
          </div>

          <div className="p-8 md:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
              {room.category}
            </p>
            <h3 id="room-modal-title" className="mt-1 font-serif text-3xl font-normal">
              {room.name}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">
              {room.area} · {room.occupancy} · {room.bed}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{room.description}</p>

            <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-hairline pt-5 text-xs text-espresso sm:grid-cols-2">
              {room.amenities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-terracotta">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
              <div>
                <span className="font-serif text-3xl font-medium">
                  &#8377;{room.rate.toLocaleString('en-IN')}
                </span>
                <span className="ml-1 text-xs text-muted">/ night</span>
              </div>
              <button
                type="button"
                onClick={() => onReserve(room.id)}
                className="bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-terracotta"
              >
                Reserve This Room
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookingModal({
  isOpen,
  selectedRoomId,
  checkIn,
  checkOut,
  guests,
  minDate,
  onChangeRoomId,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeGuests,
  onClose
}) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [requests, setRequests] = useState([]);
  const [confirmation, setConfirmation] = useState(null);
  const [availability, setAvailability] = useState({ status: 'idle', unitsLeft: null });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const SPECIAL_REQUESTS = [
    'Simlipal safari permit assistance',
    'Balasore station pickup',
    'Early morning check-in'
  ];

  const toggleRequest = (item) => {
    setRequests((prev) =>
      prev.includes(item) ? prev.filter((r) => r !== item) : [...prev, item]
    );
  };

  const activeRoom = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];
  const rawNights = nightsBetween(checkIn, checkOut);
  const nights = rawNights > 0 ? rawNights : 1;

  useEffect(() => {
    if (!isOpen) {
      setConfirmation(null);
      setError('');
      return;
    }
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Keep the guest count within the selected room's capacity.
  useEffect(() => {
    if (isOpen && guests > activeRoom.maxGuests) onChangeGuests(activeRoom.maxGuests);
  }, [isOpen, guests, activeRoom.maxGuests, onChangeGuests]);

  // Re-check availability whenever room, dates or guests change.
  useEffect(() => {
    if (!isOpen || confirmation) return undefined;
    let cancelled = false;
    setAvailability({ status: 'loading', unitsLeft: null });
    checkAvailability({ roomId: activeRoom.id, checkIn, checkOut, guests })
      .then((res) => {
        if (!cancelled) {
          setAvailability({
            status: res.available ? 'available' : 'unavailable',
            unitsLeft: res.unitsLeft
          });
        }
      })
      .catch(() => {
        if (!cancelled) setAvailability({ status: 'error', unitsLeft: null });
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, confirmation, activeRoom.id, checkIn, checkOut, guests]);

  if (!isOpen) return null;

  const subtotal = activeRoom.rate * nights;
  const gst = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal + gst;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const booking = await createBooking({
        roomId: activeRoom.id,
        checkIn,
        checkOut,
        guests,
        guest: {
          name: guestName.trim(),
          email: guestEmail.trim(),
          phone: guestPhone.trim()
        },
        specialRequests: requests
      });
      setConfirmation(booking);
    } catch (err) {
      setError(
        err.code === 'UNAVAILABLE'
          ? 'Sorry, this room is no longer available for these dates. Please try other dates or another room.'
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto bg-linen p-8 text-espresso">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-hairline bg-linen text-xl text-espresso hover:bg-stone"
        >
          &times;
        </button>

        {!confirmation ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Direct Reservation · Baripada
            </p>
            <h3 id="booking-modal-title" className="mt-1 font-serif text-3xl font-normal">
              Reserve Your Stay
            </h3>
            <p className="mt-1 text-sm text-muted">
              Includes morning breakfast at The Laterite Kitchen.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Room Selection
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => onChangeRoomId(e.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                >
                  {ROOMS.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} — &#8377;{room.rate.toLocaleString('en-IN')} / night
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    min={minDate}
                    onChange={(e) => onChangeCheckIn(e.target.value)}
                    required
                    className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => onChangeCheckOut(e.target.value)}
                    required
                    className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => onChangeGuests(Number(e.target.value))}
                    className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                  >
                    {Array.from({ length: activeRoom.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    required
                    className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Full Name
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ananya Mohanty"
                  required
                  className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Email Address
                </label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  required
                  className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Optional Arrangements
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SPECIAL_REQUESTS.map((req) => {
                    const active = requests.includes(req);
                    return (
                      <button
                        key={req}
                        type="button"
                        onClick={() => toggleRequest(req)}
                        className={`border px-3 py-1.5 text-[11px] transition-colors ${
                          active
                            ? 'border-espresso bg-espresso text-linen'
                            : 'border-hairline bg-white text-muted hover:border-espresso hover:text-espresso'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {req}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 border border-hairline bg-stone px-4 py-3.5 text-xs text-muted">
                <div className="flex justify-between">
                  <span>
                    &#8377;{activeRoom.rate.toLocaleString('en-IN')} &times; {nights}{' '}
                    {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span className="text-espresso">&#8377;{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST &amp; Hospitality Tax ({Math.round(TAX_RATE * 100)}%)</span>
                  <span className="text-espresso">&#8377;{gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-hairline pt-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Total Payable at Hotel
                  </span>
                  <strong className="font-serif text-2xl font-medium text-espresso">
                    &#8377;{grandTotal.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <p
                aria-live="polite"
                className={`text-xs ${
                  availability.status === 'unavailable' || availability.status === 'error'
                    ? 'text-terracotta'
                    : 'text-muted'
                }`}
              >
                {availability.status === 'loading' && 'Checking availability…'}
                {availability.status === 'available' &&
                  `Available for your dates${
                    availability.unitsLeft <= 2 ? ` · only ${availability.unitsLeft} left` : ''
                  }`}
                {availability.status === 'unavailable' &&
                  'Not available for these dates. Please choose other dates or another room.'}
                {availability.status === 'error' &&
                  'Could not check availability. Please try again.'}
              </p>

              {error && (
                <p
                  role="alert"
                  className="border border-terracotta bg-white px-3 py-2 text-xs text-terracotta"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || availability.status !== 'available'}
                className="w-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-espresso"
              >
                {submitting
                  ? 'Sending…'
                  : BOOKING_MODE === BOOKING_MODES.INSTANT
                  ? 'Confirm Reservation'
                  : 'Send Reservation Request'}
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="flex justify-center">
              <StatusBadge status={confirmation.status} />
            </div>
            <h3 className="mt-4 font-serif text-3xl font-normal">
              {confirmation.status === 'CONFIRMED'
                ? 'Your stay is confirmed.'
                : 'Your request has been received.'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Thank you, {confirmation.guest.name}.{' '}
              <span className="text-espresso">{confirmation.roomName}</span>,{' '}
              {confirmation.checkIn} to {confirmation.checkOut} (
              {confirmation.nights} {confirmation.nights === 1 ? 'night' : 'nights'},{' '}
              &#8377;{confirmation.totals.total.toLocaleString('en-IN')}).{' '}
              {confirmation.status === 'CONFIRMED'
                ? 'We will send the details to your email.'
                : 'Our Baripada front desk will review it and email you their decision.'}
            </p>
            <div className="my-6 border border-hairline bg-stone py-4">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Booking ID
              </span>
              <strong className="mt-1 block font-serif text-2xl tracking-wider text-espresso">
                {confirmation.id}
              </strong>
              <span className="mt-1 block text-[11px] text-muted">
                Please save this ID. You will need it to check your booking.
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:bg-terracotta"
            >
              Return to Hotel Mayurvan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
