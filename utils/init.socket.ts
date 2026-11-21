import { io, Socket } from "socket.io-client";

const backendUri = process.env.NEXT_PUBLIC_BACKEND_URI;

let socket: Socket | null = null;
let currUserId: string | null = null;

export const initSocket = (userId: string): Socket => {
  if (!backendUri) {
    throw new Error("Backend URI is not defined in environment variables");
  }

  if (!userId) {
    throw new Error("User ID is required to initialize Socket.IO");
  }

  // If a socket already exists for this user,
  // reuse the same socket.
  if (socket && currUserId === userId) {
    return socket;
  }

  // If another user is currently connected,
  // disconnect that socket first.
  if (socket && currUserId !== userId) {
    socket.disconnect();
    socket = null;
    currUserId = null;
  }

  socket = io(backendUri, {
    auth: {
      userId,
    },
    transports: ["websocket"],
  });

  currUserId = userId;

  socket.on("connect", () => {
    console.log("✅ Connected to Socket.IO:", socket?.id);
  });

  socket.on("disconnect", (reason) => {
    console.log("❌ Disconnected from Socket.IO:", reason);
  });

  socket.on("connect_error", (error) => {
    console.error("❌ Socket.IO connection error:", error.message);
  });

  return socket;
};

export const getSocket = (): Socket | null => {
  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
    currUserId = null;
  }
};
