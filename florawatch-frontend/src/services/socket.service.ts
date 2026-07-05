import { io, Socket } from 'socket.io-client';
import { AUTH_TOKEN_KEY } from '../utils/constants';

export const SOCKET_EVENTS = {
  NEW_READING: 'reading:new',
  READING_DELETED: 'reading:deleted',
} as const;

let socket: Socket | null = null;

function resolveSocketUrl(): string {
  if (import.meta.env.VITE_SOCKET_URL) {
    return import.meta.env.VITE_SOCKET_URL;
  }
  // Fall back to the API URL with any trailing /api removed, e.g.
  // "http://localhost:5000/api" -> "http://localhost:5000"
  return import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '');
}

/**
 * Returns the shared socket, creating and connecting it on first use.
 * Safe to call repeatedly - reuses the existing connection instead of
 * opening a new one each time.
 */
export function connectSocket(): Socket {
  if (socket) {
    if (!socket.connected) socket.connect();
    return socket;
  }

  socket = io(resolveSocketUrl(), {
    autoConnect: true,
    transports: ['websocket'],
    auth: { token: localStorage.getItem(AUTH_TOKEN_KEY) },
  });

  return socket;
}

/** Closes the connection and clears the singleton. Called on logout. */
export function disconnectSocket(): void {
  socket?.disconnect();
  socket = null;
}
