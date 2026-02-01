import {useEffect, useRef} from 'react';
import {socketService} from '../services/socketService';

export const useSocket = (onMatchUpdate?: (match: any) => void) => {
  const callbackRef = useRef(onMatchUpdate);

  useEffect(() => {
    callbackRef.current = onMatchUpdate;
  }, [onMatchUpdate]);

  useEffect(() => {
    const socket = socketService.connect();

    if (callbackRef.current) {
      socketService.onMatchUpdate((match) => {
        callbackRef.current?.(match);
      });
    }

    return () => {
      if (callbackRef.current) {
        socketService.offMatchUpdate(callbackRef.current);
      }
      socketService.disconnect();
    };
  }, []);
};
