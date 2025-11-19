import { useCallback } from 'react';
import SeatGrid from '../../components/SeatGrid';
import SummaryPanel from '../../components/SummaryPanel';
import Legend from '../../components/Legend';
import { useSeatData } from '../../hooks/useSeatData';
import { useSeatLock } from '../../hooks/useSeatLock';
import { SEAT_STATUS, MOVIE_DETAILS } from '../../utils/constants';

const SelectSeatsPage = () => {
  const {
    seats,
    selectedSeats,
    updateSeatStatus,
    addSelectedSeat,
    removeSelectedSeat
  } = useSeatData();

  const { lockSeat, unlockSeat, getTimeRemaining } = useSeatLock(
    updateSeatStatus,
    removeSelectedSeat
  );

  const handleSeatClick = useCallback(
    (seat) => {
      if (seat.status === SEAT_STATUS.SELECTED) {
        unlockSeat(seat.id);
      } else if (seat.status === SEAT_STATUS.AVAILABLE) {
        lockSeat(seat.id);
        addSelectedSeat(seat);
      }
    },
    [lockSeat, unlockSeat, addSelectedSeat]
  );

  const handleCancelSeat = useCallback(
    (seatId) => {
      unlockSeat(seatId);
    },
    [unlockSeat]
  );

  const handleContinue = () => {
    alert(`Proceeding to payment for ${selectedSeats.length} seat(s)!`);
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Select Your Seats</h1>
          <div className="text-gray-400">
            <h2 className="text-xl font-semibold text-gray-300">
              {MOVIE_DETAILS.title}
            </h2>
            <p className="text-sm">
              {MOVIE_DETAILS.screen} • {MOVIE_DETAILS.time} • {MOVIE_DETAILS.date}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SeatGrid seats={seats} onSeatClick={handleSeatClick} />

            <Legend />
          </div>

          <div className="lg:col-span-1">
            <SummaryPanel
              selectedSeats={selectedSeats}
              onCancelSeat={handleCancelSeat}
              onContinue={handleContinue}
              getTimeRemaining={getTimeRemaining}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectSeatsPage;
