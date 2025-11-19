import { useEffect, useRef, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storageKeys';
import { SEAT_LOCK_DURATION, SEAT_STATUS } from '../utils/constants';
import { isLockExpired } from '../utils/seatHelpers';

export const useSeatLock = (updateSeatStatus, removeSelectedSeat) => {
  const [locks, setLocks] = useLocalStorage(STORAGE_KEYS.SEAT_LOCKS, {});
  const timersRef = useRef({});
  const intervalRef = useRef(null);

  const lockSeat = useCallback(
    (seatId) => {
      const expiresAt = Date.now() + SEAT_LOCK_DURATION;

      setLocks((prevLocks) => ({
        ...prevLocks,
        [seatId]: expiresAt
      }));

      updateSeatStatus(seatId, SEAT_STATUS.SELECTED);

      const timerId = setTimeout(() => {
        unlockSeat(seatId);
      }, SEAT_LOCK_DURATION);

      timersRef.current[seatId] = timerId;
    },
    [updateSeatStatus, setLocks]
  );

  const unlockSeat = useCallback(
    (seatId) => {
      if (timersRef.current[seatId]) {
        clearTimeout(timersRef.current[seatId]);
        delete timersRef.current[seatId];
      }

      setLocks((prevLocks) => {
        const newLocks = { ...prevLocks };
        delete newLocks[seatId];
        return newLocks;
      });

      updateSeatStatus(seatId, SEAT_STATUS.AVAILABLE);

      removeSelectedSeat(seatId);
    },
    [updateSeatStatus, removeSelectedSeat, setLocks]
  );

  const getTimeRemaining = useCallback(
    (seatId) => {
      const expiresAt = locks[seatId];
      if (!expiresAt) return 0;

      const remaining = expiresAt - Date.now();
      return Math.max(0, remaining);
    },
    [locks]
  );

  const isLocked = useCallback(
    (seatId) => {
      return !!locks[seatId] && !isLockExpired(locks[seatId]);
    },
    [locks]
  );

  useEffect(() => {
    const restoreTimers = () => {
      Object.entries(locks).forEach(([seatId, expiresAt]) => {
        if (isLockExpired(expiresAt)) {
          unlockSeat(seatId);
        } else {
          const timeRemaining = expiresAt - Date.now();
          const timerId = setTimeout(() => {
            unlockSeat(seatId);
          }, timeRemaining);

          timersRef.current[seatId] = timerId;
        }
      });
    };

    restoreTimers();

    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      Object.entries(locks).forEach(([seatId, expiresAt]) => {
        if (isLockExpired(expiresAt)) {
          unlockSeat(seatId);
        }
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [locks, unlockSeat]);

  return {
    lockSeat,
    unlockSeat,
    getTimeRemaining,
    isLocked,
    locks
  };
};
