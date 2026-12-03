export const BOOKING_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  REJECTED: 'REJECTED',
  CANCELLED: 'CANCELLED',
  CANCELLATION_REQUESTED: 'CANCELLATION_REQUESTED'
};

export const STATUS_META = {
  PENDING: {
    label: 'Pending',
    classes: 'border-amber-300 bg-amber-50 text-amber-800',
    dot: 'bg-amber-500'
  },
  CONFIRMED: {
    label: 'Confirmed',
    classes: 'border-emerald-300 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-500'
  },
  REJECTED: {
    label: 'Not Accepted',
    classes: 'border-red-300 bg-red-50 text-red-800',
    dot: 'bg-red-500'
  },
  CANCELLED: {
    label: 'Cancelled',
    classes: 'border-hairline bg-stone text-muted',
    dot: 'bg-muted'
  },
  CANCELLATION_REQUESTED: {
    label: 'Cancellation Requested',
    classes: 'border-orange-300 bg-orange-50 text-orange-800',
    dot: 'bg-orange-500'
  }
};
