export const HOTEL_INFO = {
  name: 'Hotel Mayurvan',
  location: 'Baripada, Mayurbhanj',
  region: 'Odisha, India',
  address: '14 Takhatpur Road, Near Jubilee Library, Baripada 757001',
  email: 'reservations@hotelmayurvan.in',
  phone: '+91 6792 254 810',
  checkInTime: '14:00',
  checkOutTime: '11:00'
};

export const ROOMS = [
  {
    id: 'salgrove-veranda-suite',
    featured: true,
    category: 'Signature Suite',
    name: 'The Salgrove Veranda Suite',
    area: '720 sq ft',
    occupancy: 'Up to 3 Guests',
    maxGuests: 3,
    bed: 'King Bed · Sal Wood',
    rate: 9400,
    image: '/images/suite-ocean.jpg',
    summary:
      'Our corner residence opens onto a shaded laterite veranda overlooking the neem courtyard and the distant Simlipal ridge.',
    description:
      'Designed around morning light and cross-ventilation, The Salgrove Veranda Suite pairs hand-dressed Baripada laterite walls with custom sal-wood joinery, unbleached Odisha handloom linen, and a separate reading alcove.',
    amenities: [
      'Private shaded veranda',
      'Hand-loomed Sambalpuri & Mayurbhanj textiles',
      'Deep stone soaking tub',
      'Complimentary morning breakfast',
      'Dedicated Simlipal safari concierge',
      'Artisanal tea & filter coffee bar'
    ]
  },
  {
    id: 'takhatpur-courtyard',
    featured: false,
    category: 'Garden Room',
    name: 'The Takhatpur Courtyard Room',
    area: '440 sq ft',
    occupancy: 'Up to 2 Guests',
    maxGuests: 2,
    bed: 'Queen Bed · Handloom Linen',
    rate: 5800,
    image: '/images/urban-room.jpg',
    summary:
      'Quiet ground- and first-floor rooms opening toward the central courtyard, built for unhurried rest after forest trails.',
    description:
      'Clean architectural proportions meet tactile local craft. Includes a solid teak writing desk, rain shower, acoustic shutters, and direct access to the garden library.',
    amenities: [
      'Courtyard garden aspect',
      'Teak writing desk & fast Wi-Fi',
      'Walk-in rain shower',
      'Complimentary breakfast',
      'Organic cotton bathrobes',
      '24-hour front desk'
    ]
  },
  {
    id: 'budhabalanga-pavilion',
    featured: false,
    category: 'Pavilion',
    name: 'The Budhabalanga Pavilion',
    area: '580 sq ft',
    occupancy: 'Up to 2 Guests',
    maxGuests: 2,
    bed: 'King Bed · Private Terrace',
    rate: 7600,
    image: '/images/spa-sanctuary.jpg',
    summary:
      'Elevated pavilion featuring warm stone floors, an indoor-outdoor bathing alcove, and golden-hour views over the trees.',
    description:
      'Named after the river that winds past Baripada, this tranquil pavilion balances cool stone surfaces with warm brass fixtures, curated books on Mayurbhanj history, and an expansive lounging terrace.',
    amenities: [
      'Private sunset terrace',
      'Indoor-outdoor stone bath',
      'Curated regional library',
      'Complimentary breakfast & evening tea',
      'Evening turndown with herbal incense',
      'Private airport transfer option'
    ]
  }
];

export const DINING_SCHEDULE = [
  {
    service: 'Morning Veranda',
    hours: '07:00 – 10:30',
    note: 'Wood-fired millet flatbreads, warm chhena poda tart, wild Simlipal forest honey, and single-estate filter coffee.'
  },
  {
    service: 'Courtyard Tea',
    hours: '16:00 – 18:00',
    note: 'Mayurbhanj spiced Assam tea, roasted local cashews, and crisp seasonal pithas served beneath the neem canopy.'
  },
  {
    service: 'Evening Table',
    hours: '19:30 – 22:30',
    note: 'Clay-pot river fish, slow-braised coastal curries, wild forest mushrooms, and heirloom rice from Mayurbhanj farms.'
  }
];

export const EXPERIENCES = [
  {
    number: '01',
    title: 'Simlipal Dawn Dispatch',
    timing: 'Departs 05:30 · Full Day',
    detail: 'Private 4×4 excursion through sal forests to Barehipani and Joranda waterfalls with packed veranda breakfast.'
  },
  {
    number: '02',
    title: 'Dokra & Chhau Atelier',
    timing: 'Afternoon · 3 Hours',
    detail: 'Guided studio visit with Baripada’s lost-wax brass artisans and traditional Mayurbhanj Chhau mask makers.'
  },
  {
    number: '03',
    title: 'Stone & Herbal Bath',
    timing: 'Daily · 16:00 – 21:00',
    detail: 'Restorative warm-stone bodywork and eucalyptus steam ritual designed for guests returning from the reserve.'
  }
];
