import { SEAT_STATUS, SEAT_TYPE } from '../utils/constants';

const Seat = ({ seat, onClick, isDisabled }) => {
  const { id, number, status, type } = seat;

  const getSeatStyles = () => {
    const baseStyles = 'w-10 h-10 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer hover:scale-110';

    if (isDisabled) {
      return `${baseStyles} bg-gray-800 text-gray-600 cursor-not-allowed opacity-50`;
    }

    switch (status) {
      case SEAT_STATUS.SELECTED:
        return `${baseStyles} bg-primary text-white border-2 border-primary-hover shadow-lg`;

      case SEAT_STATUS.OCCUPIED:
        return `${baseStyles} bg-gray-700 text-gray-500 cursor-not-allowed`;

      case SEAT_STATUS.AVAILABLE:
      default:
        if (type === SEAT_TYPE.PREMIUM) {
          return `${baseStyles} bg-gray-800 text-gray-300 border-2 border-purple-500 hover:bg-gray-700`;
        }
        return `${baseStyles} bg-gray-800 text-gray-300 hover:bg-gray-700`;
    }
  };

  const handleClick = () => {
    if (!isDisabled && status !== SEAT_STATUS.OCCUPIED) {
      onClick(seat);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      className={getSeatStyles()}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      disabled={isDisabled || status === SEAT_STATUS.OCCUPIED}
      aria-label={`Seat ${id} - ${status} - ${type}`}
      tabIndex={status === SEAT_STATUS.OCCUPIED ? -1 : 0}
    >
      {number}
    </button>
  );
};

export default Seat;
