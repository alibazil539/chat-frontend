import { io } from "socket.io-client";

// ✅ backend port 5001 pe chal raha hai
const socket = io("http://localhost:5001");
const Socket = io(import.meta.env.VITE_SERVER_URL);


export const joinGroup = (name, group) => {
  socket.emit("join", { name, group });
};

export const sendMessage = (name, group, text) => {
  socket.emit("message", { name, group, text });
};

export const onMessage = (callback) => {
  socket.on("message", callback);
};

export default socket;
