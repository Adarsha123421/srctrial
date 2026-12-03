import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TheHouse from './components/TheHouse';
import GalleryCarousel from './components/GalleryCarousel';
import RoomsSection from './components/RoomsSection';
import DiningSection from './components/DiningSection';
import ExperiencesSection from './components/ExperiencesSection';
import ArrivalFooter from './components/ArrivalFooter';
import SideRail from './components/SideRail';
import { BookingModal, RoomDetailModal } from './components/Modals';
import RoomsPage from './pages/RoomsPage';
import DiningPage from './pages/DiningPage';
import HousePage from './pages/HousePage';
import LocationPage from './pages/LocationPage';
import { ROOMS } from './data/hotelData';
import { toISODate, parseISODate } from './utils/dates';

const formatDate = toISODate;

const VALID_PATHS = new Set(['/', '/rooms', '/dining', '/house', '/location']);

export default function App() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const defaultOut = new Date(tomorrow);
  defaultOut.setDate(tomorrow.getDate() + 2);

  const minDate = formatDate(today);
  const [checkIn, setCheckIn] = useState(formatDate(tomorrow));
  const [checkOut, setCheckOut] = useState(formatDate(defaultOut));
  const [guests, setGuests] = useState(2);

  const [detailRoom, setDetailRoom] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS[0].id);

  const [currentPath, setCurrentPath] = useState(() => {
    const p = window.location.pathname;
    return VALID_PATHS.has(p) ? p : '/';
  });

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      setCurrentPath(VALID_PATHS.has(p) ? p : '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    const target = VALID_PATHS.has(path) ? path : '/';
    if (target !== currentPath) {
      window.history.pushState({}, '', target);
      setCurrentPath(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (roomId) => {
    setDetailRoom(null);
    if (roomId) setSelectedRoomId(roomId);
    setBookingOpen(true);
  };

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val >= checkOut) {
      const next = parseISODate(val);
      next.setDate(next.getDate() + 1);
      setCheckOut(formatDate(next));
    }
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/rooms':
        return (
          <RoomsPage
            onSelectRoomDetail={(room) => setDetailRoom(room)}
            onReserveRoom={(roomId) => handleOpenBooking(roomId)}
          />
        );
      case '/dining':
        return <DiningPage onOpenBooking={() => handleOpenBooking()} />;
      case '/house':
        return <HousePage />;
      case '/location':
        return <LocationPage onOpenBooking={() => handleOpenBooking()} />;
      default:
        return (
          <>
            <Hero />
            <TheHouse />
            <GalleryCarousel />
            <RoomsSection
              onSelectRoomDetail={(room) => setDetailRoom(room)}
              onReserveRoom={(roomId) => handleOpenBooking(roomId)}
            />
            <DiningSection onOpenBooking={() => handleOpenBooking()} />
            <ExperiencesSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenBooking={() => handleOpenBooking()}
      />
      <SideRail
        onNavigate={navigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main>{renderPage()}</main>

      <ArrivalFooter
        onNavigate={navigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <RoomDetailModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onReserve={(roomId) => handleOpenBooking(roomId)}
      />

      <BookingModal
        isOpen={bookingOpen}
        selectedRoomId={selectedRoomId}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        minDate={minDate}
        onChangeRoomId={setSelectedRoomId}
        onChangeCheckIn={handleCheckInChange}
        onChangeCheckOut={setCheckOut}
        onChangeGuests={setGuests}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
