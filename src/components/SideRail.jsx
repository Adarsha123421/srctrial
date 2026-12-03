import React from 'react';

export default function SideRail({ onOpenBooking, onNavigate }) {
  return (
    <aside
      aria-label="Quick booking and contact"
      className="fixed right-0 top-1/2 z-30 flex -translate-y-1/2 flex-col border border-r-0 border-hairline bg-linen shadow-md"
    >
      <button
        type="button"
        onClick={onOpenBooking}
        className="flex rotate-180 items-center justify-center gap-2 bg-espresso px-2 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-linen transition-colors [writing-mode:vertical-rl] hover:bg-terracotta sm:px-3 sm:py-5 sm:text-[11px]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
        <span>Booking</span>
      </button>

      <a
        href="/location"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/location');
        }}
        className="rotate-180 border-b border-hairline px-2 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors [writing-mode:vertical-rl] hover:bg-stone sm:px-3 sm:py-5 sm:text-[11px]"
      >
        Contact
      </a>
    </aside>
  );
}
