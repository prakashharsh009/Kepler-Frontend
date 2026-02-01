import {io, Socket} from 'socket.io-client';

const SOCKET_URL = __DEV__
  ? 'http://localhost:3000'
  : 'https://your-api-domain.com';

let socket: Socket | null = null;

export const socketService = {
  connect: (): Socket => {
    if (!socket) {
      socket = io(SOCKET_URL, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });
    }
    return socket;
  },

  disconnect: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  onMatchUpdate: (callback: (match: any) => void) => {
    if (socket) {
      socket.on('match-update', callback);
    }
  },

  offMatchUpdate: (callback: (match: any) => void) => {
    if (socket) {
      socket.off('match-update', callback);
    }
  },

  getSocket: (): Socket | null => socket,
};
