import React, { useState } from 'react';
import { HOTEL_INFO } from '../data/hotelData';

const TRANSIT_ROUTES = [
  {
    from: 'Simlipal Pithabata Gate',
    distance: '18 km · 30 mins',
    note: 'Direct forest-edge approach; private 4×4 jeeps arranged from our gate.'
  },
  {
    from: 'Balasore Railway Station',
    distance: '58 km · 90 mins',
    note: 'Nearest major railhead on the Howrah–Chennai line. Chauffeur pickup available.'
  },
  {
    from: 'Bhubaneswar Airport (BBI)',
    distance: '235 km · 3.5 hrs',
    note: 'Smooth four-lane highway drive via NH-16 and Betnoti.'
  },
  {
    from: 'Kolkata (via NH-16)',
    distance: '245 km · 4 hrs',
    note: 'Popular weekend drive through Kharagpur and Jharpokharia.'
  }
];

export default function LocationPage({ onOpenBooking }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleInquiry = (e) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pt-[72px]">
      <section className="border-b border-hairline bg-linen py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Arrival &amp; Contact
          </p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="max-w-2xl font-serif text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
              Finding Baripada
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {HOTEL_INFO.address} — tucked along a quiet lane near Jubilee Library, 18 km east of Simlipal.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl font-normal text-espresso">
              Distances &amp; Transfers
            </h2>
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {TRANSIT_ROUTES.map((route) => (
                <div key={route.from} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl text-espresso">{route.from}</h3>
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-terracotta">
                      {route.distance}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">{route.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 border border-hairline bg-linen p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Direct Front Desk
              </p>
              <p className="mt-2 font-serif text-2xl text-espresso">{HOTEL_INFO.phone}</p>
              <p className="mt-1 text-sm text-muted">{HOTEL_INFO.email}</p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-5 bg-espresso px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-linen transition-colors hover:bg-terracotta"
              >
                Book Your Stay
              </button>
            </div>
          </div>

          <div className="border border-hairline bg-linen p-8 md:p-10 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Concierge Desk
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-espresso">
              Write to Us
            </h2>
            <p className="mt-2 text-sm text-muted">
              Ask about Simlipal safari permits, Balasore station pickups, or group courtyard stays.
            </p>

            <form onSubmit={handleInquiry} className="mt-6 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Subham Patnaik"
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="subham@example.com"
                  required
                  className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Message or Transfer Request
                </label>
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let us know your arrival train or Simlipal dates..."
                  required
                  className="mt-1.5 w-full border border-hairline bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-espresso focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:bg-terracotta"
              >
                Send Message
              </button>

              {sent && (
                <p className="text-xs font-medium text-terracotta">
                  Thank you. Our Baripada front desk will reply within a few hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
