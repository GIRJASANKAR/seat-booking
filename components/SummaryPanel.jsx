import { useState, useEffect } from 'react';
import { calculateTotalPrice, formatTimeRemaining } from '../utils/seatHelpers';

const SummaryPanel = ({ selectedSeats, onCancelSeat, onContinue, getTimeRemaining }) => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const totalPrice = calculateTotalPrice(selectedSeats);
  const hasSeats = selectedSeats.length > 0;

  return (
    <div className="bg-gray-900 rounded-lg p-6 shadow-xl border border-gray-800 sticky top-6">
      <h2 className="text-2xl font-bold mb-6">Booking Summary</h2>

      {hasSeats ? (
        <>
          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {selectedSeats.map((seat) => {
              const timeRemaining = getTimeRemaining(seat.id);
              const formattedTime = formatTimeRemaining(timeRemaining);

              return (
                <div
                  key={seat.id}
                  className="flex items-center justify-between bg-gray-800 p-3 rounded-lg border border-gray-700"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-white">
                      Seat {seat.id}
                    </div>
                    <div className="text-xs text-gray-400">
                      {seat.type === 'premium' ? 'Premium' : 'Regular'} - ${seat.type === 'premium' ? '18' : '12'}
                    </div>
                    <div className="text-xs text-primary mt-1">
                      Expires in: {formattedTime}
                    </div>
                  </div>

                  <button
                    onClick={() => onCancelSeat(seat.id)}
                    className="ml-3 text-gray-400 hover:text-red-500 transition-colors"
                    aria-label={`Cancel seat ${seat.id}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="border-t border-gray-700 pt-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Seats Selected:</span>
              <span className="font-semibold">{selectedSeats.length}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-primary">${totalPrice}</span>
            </div>
          </div>

          <button
            onClick={onContinue}
            className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Continue to Payment
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            Seats will be held for 10 minutes
          </p>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-8">No seats selected</p>
          <button
            disabled
            className="w-full bg-gray-800 text-gray-600 font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
          >
            Continue to Payment
          </button>
          <p className="text-xs text-gray-500 mt-4">
            Seats will be held for 10 minutes
          </p>
        </div>
      )}
    </div>
  );
};

export default SummaryPanel;
