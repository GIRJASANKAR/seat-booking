import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storageKeys';
import { SEAT_STATUS } from '../utils/constants';
import seatsData from '../data/seats.json';

export const useSeatData = () => {
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeatsStorage] = useLocalStorage(
    STORAGE_KEYS.SELECTED_SEATS,
    []
  );

  useEffect(() => {
    const initialSeats = seatsData.map((seat) => {
      const isSelected = selectedSeats.some((s) => s.id === seat.id);

      return {
        ...seat,
        status: isSelected ? SEAT_STATUS.SELECTED : seat.status
      };
    });

    setSeats(initialSeats);
  }, []);

  const updateSeatStatus = (seatId, newStatus) => {
    setSeats((prevSeats) =>
      prevSeats.map((seat) =>
        seat.id === seatId ? { ...seat, status: newStatus } : seat
      )
    );
  };

  const getSeatById = (seatId) => {
    return seats.find((seat) => seat.id === seatId);
  };

  const getSeatsByStatus = (status) => {
    return seats.filter((seat) => seat.status === status);
  };

  const addSelectedSeat = (seat) => {
    setSelectedSeatsStorage((prev) => {
      if (prev.some((s) => s.id === seat.id)) {
        return prev;
      }
      return [...prev, seat];
    });
  };

  const removeSelectedSeat = (seatId) => {
    setSelectedSeatsStorage((prev) => prev.filter((s) => s.id !== seatId));
  };

  const clearSelectedSeats = () => {
    setSelectedSeatsStorage([]);
  };

  return {
    seats,
    selectedSeats,
    updateSeatStatus,
    getSeatById,
    getSeatsByStatus,
    addSelectedSeat,
    removeSelectedSeat,
    clearSelectedSeats
  };
};
