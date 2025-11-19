export const SEAT_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  SELECTED: 'selected'
};

export const SEAT_TYPE = {
  REGULAR: 'regular',
  PREMIUM: 'premium'
};

export const SEAT_PRICES = {
  [SEAT_TYPE.REGULAR]: 12,
  [SEAT_TYPE.PREMIUM]: 18
};

export const SEAT_LOCK_DURATION = 10 * 60 * 1000;

export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const SEATS_PER_ROW = 12;

export const MOVIE_DETAILS = {
  title: 'The Midnight Chronicles',
  screen: 'Screen 3',
  time: '7:30 PM',
  date: 'Friday, Nov 1'
};
