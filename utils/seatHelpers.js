import { SEAT_PRICES, SEAT_TYPE } from './constants';

export const calculateTotalPrice = (seats) => {
  return seats.reduce((total, seat) => {
    const price = SEAT_PRICES[seat.type] || SEAT_PRICES[SEAT_TYPE.REGULAR];
    return total + price;
  }, 0);
};

export const formatTimeRemaining = (milliseconds) => {
  if (milliseconds <= 0) return '00:00';

  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const groupSeatsByRow = (seats) => {
  return seats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {});
};

export const isLockExpired = (expiresAt) => {
  return Date.now() > expiresAt;
};
