// Date helpers. All dates are plain "YYYY-MM-DD" strings in the guest's local time.
// (Avoid toISOString() for this: it converts to UTC and can show yesterday's date in India.)

export const toISODate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const parseISODate = (value) => {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const nightsBetween = (checkIn, checkOut) => {
  const diff = (parseISODate(checkOut) - parseISODate(checkIn)) / 86400000;
  return Number.isFinite(diff) ? Math.round(diff) : 0;
};
