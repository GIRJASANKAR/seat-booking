import Seat from './Seat';

const SeatRow = ({ row, seats, onSeatClick }) => {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 text-center font-semibold text-gray-400">
        {row}
      </div>

      <div className="flex gap-2">
        {seats.map((seat) => (
          <Seat
            key={seat.id}
            seat={seat}
            onClick={onSeatClick}
            isDisabled={false}
          />
        ))}
      </div>

      <div className="w-8 text-center font-semibold text-gray-400">
        {row}
      </div>
    </div>
  );
};

export default SeatRow;
