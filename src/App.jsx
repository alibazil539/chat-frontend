
import { useEffect, useState } from "react";
import socket from "./utils/socketio";
import { FaDoorOpen } from "react-icons/fa"; // 🚪 Leave icon

function App() {
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const [joined, setJoined] = useState(false);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Messages receive karna
  useEffect(() => {
    socket.on("chat message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("chat message");
    };
  }, []);

  // Join group
  const handleJoin = () => {
    if (name.trim() && group.trim()) {
      socket.emit("join", { name, group });
      setJoined(true);
    }
  };

  // Leave group
  const handleLeave = () => {
    socket.emit("leave", { name, group });
    setJoined(false);
    setMessages([]);
    setGroup("");
  };

  // Send message
  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("chat message", {
        name,
        group,
        text: input,
      });
      setInput("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      {!joined ? (
        <div>
          <h2>Join Chat 🚀</h2>
          <input
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <input
            placeholder="Enter group name"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
          />
          <br />
          <button onClick={handleJoin}>Join</button>
        </div>
      ) : (
        <div>
          <h2>
            Group: {group}{" "}
            <button onClick={handleLeave} style={{ marginLeft: 10 }}>
              <FaDoorOpen /> Leave
            </button>
          </h2>

          <ul>
            {messages.map((m, i) => (
              <li key={i}>
                <strong>{m.name}:</strong> {m.text}
              </li>
            ))}
          </ul>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      )}
    </div>
  );
}

export default App;
