import SeatRow from './SeatRow';
import { groupSeatsByRow } from '../utils/seatHelpers';
import { ROWS } from '../utils/constants';

const SeatGrid = ({ seats, onSeatClick }) => {
  const seatsByRow = groupSeatsByRow(seats);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 w-full max-w-3xl">
        <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-2"></div>
        <p className="text-center text-gray-400 text-sm uppercase tracking-wider">
          Screen
        </p>
      </div>

      <div className="space-y-1">
        {ROWS.map((row) => (
          <SeatRow
            key={row}
            row={row}
            seats={seatsByRow[row] || []}
            onSeatClick={onSeatClick}
          />
        ))}
      </div>
    </div>
  );
};

export default SeatGrid;
