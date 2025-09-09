import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import createTransport from "../utils/transport";

export default function Chat() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const name = searchParams.get("name") || "";
  const group = searchParams.get("group") || "";

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef();
  const transportRef = useRef(null);

  useEffect(() => {
    if (!name || !group) {
      navigate("/", { replace: true });
      return;
    }

    const transport = createTransport(group, { name });
    transportRef.current = transport;

    transport.onMessage((msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      transport.close();
    };
  }, [group, name, navigate]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  function sendMessage(e) {
    e.preventDefault();
    const txt = text.trim();
    if (!txt) return;
    transportRef.current.send({ name, text: txt });
    setText("");
  }

  return (
    <div className="chat-wrapper">
      <div className="chat-info">
        <div><strong>Group:</strong> {group}</div>
        <div><strong>You:</strong> {name}</div>
        <button onClick={() => navigate("/", { replace: true })} className="leave-btn">Leave</button>
      </div>

      <div className="messages" ref={listRef}>
        {messages.length === 0 && <div className="empty">No messages yet — say hi 👋</div>}
        {messages.map((m) => (
          <div key={m.id} className={`message ${m.name === name ? "mine" : ""}`}>
            <div className="meta">
              <span className="who">{m.name}</span>
              <span className="time">{new Date(m.ts).toLocaleTimeString()}</span>
            </div>
            <div className="text">{m.text}</div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="composer">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          autoFocus
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
