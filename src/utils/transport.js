import { io } from "socket.io-client";

export default function createTransport(room, { name }) {
  const socket = io("http://localhost:5000", { transports: ["websocket"] });
  const handlers = new Set();

  socket.on("connect", () => {
    socket.emit("join", { room, name });
  });

  function onMessage(fn) {
    const handler = (payload) => fn(payload);
    handlers.add(handler);
    socket.on("message", handler);
    return () => {
      socket.off("message", handler);
      handlers.delete(handler);
    };
  }

  function send(payload) {
    socket.emit("message", { room, ...payload });
  }

  function close() {
    for (const h of handlers) socket.off("message", h);
    handlers.clear();
    socket.disconnect();
  }

  return { onMessage, send, close };
}

