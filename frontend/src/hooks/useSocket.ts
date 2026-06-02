import { useEffect, useMemo } from 'react';
import { io, Socket } from 'socket.io-client';
import { tokenStorage } from '../api/http';
import { VehicleLocationUpdateEvent } from '../types/tracking';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

interface UseSocketProps {
  onVehicleLocationUpdate: (payload: VehicleLocationUpdateEvent) => void;
  enabled?: boolean;
}

export function useSocket({ onVehicleLocationUpdate, enabled = true }: UseSocketProps) {
  const socket = useMemo<Socket | null>(() => {
    if (!enabled) {
      return null;
    }

    const token = tokenStorage.getAccessToken();
    if (!token) {
      return null;
    }

    return io(`${SOCKET_URL}/tracking`, {
      transports: ['websocket'],
      auth: {
        token,
      },
    });
  }, [enabled]);

  useEffect(() => {
    if (!socket) {
      return;
    }

    socket.on('vehicle:location:update', onVehicleLocationUpdate);

    return () => {
      socket.off('vehicle:location:update', onVehicleLocationUpdate);
      socket.disconnect();
    };
  }, [socket, onVehicleLocationUpdate]);

  return socket;
}
