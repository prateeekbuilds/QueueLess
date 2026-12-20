import { Server as SocketIOServer } from 'socket.io';
import { corsOriginCallback } from '../config/env.js';

let io = null;

// Room ids are cuids; reject anything else so clients can't spam arbitrary room names.
const isValidId = (id) => typeof id === 'string' && /^[a-z0-9]{10,40}$/i.test(id);

/**
 * Broadcast payloads go to a PUBLIC room (customers watch queues anonymously), so they must
 * never carry personal data. Clients only use these events as a "refetch now" signal.
 */
const sanitize = (payload = {}) => {
  const { entry, queue, ...rest } = payload;
  return {
    ...rest,
    ...(entry && { entry: { tokenNumber: entry.tokenNumber, status: entry.status } }),
    ...(queue && { queue: { id: queue.id, status: queue.status } }),
  };
};

/**
 * Initialize Socket.io instance with the HTTP server.
 * @param {import('http').Server} httpServer
 * @returns {SocketIOServer}
 */
export const initializeSocket = (httpServer) => {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: corsOriginCallback,
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  io.on('connection', (socket) => {

    // Join a specific queue room
    socket.on('join-queue-room', (queueId) => {
      if (isValidId(queueId)) {
        const roomName = `queue:${queueId}`;
        socket.join(roomName);
      }
    });

    // Leave a specific queue room
    socket.on('leave-queue-room', (queueId) => {
      if (isValidId(queueId)) {
        const roomName = `queue:${queueId}`;
        socket.leave(roomName);
      }
    });

    socket.on('disconnect', (reason) => {
    });
  });

  return io;
};

/**
 * Retrieve current Socket.io instance.
 * @returns {SocketIOServer|null}
 */
export const getIO = () => {
  return io;
};

/**
 * Emit an update to all sockets subscribed to `queue:{queueId}`.
 * @param {string} queueId
 * @param {object} payload
 */
export const emitQueueUpdate = (queueId, payload) => {
  if (io && queueId) {
    const roomName = `queue:${queueId}`;
    io.to(roomName).emit('queue:updated', sanitize(payload));
  }
};

/**
 * Emit a targeted entry update to the queue room.
 * @param {string} queueId
 * @param {object} payload
 */
export const emitEntryUpdate = (queueId, payload) => {
  if (io && queueId) {
    const roomName = `queue:${queueId}`;
    io.to(roomName).emit('entry:updated', sanitize(payload));
  }
};

export default {
  initializeSocket,
  getIO,
  emitQueueUpdate,
  emitEntryUpdate,
};
