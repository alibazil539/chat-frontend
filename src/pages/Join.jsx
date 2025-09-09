import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Join() {
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const nav = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !group.trim()) return alert("Please enter name and group");
    nav(`/chat?name=${encodeURIComponent(name)}&group=${encodeURIComponent(group)}`);
  }

  return (
    <div className="join-card">
      <h2>Join a Group</h2>
      <form onSubmit={handleSubmit} className="join-form">
        <label>
          Name
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        </label>
        <label>
          Group
          <input value={group} onChange={e => setGroup(e.target.value)} placeholder="Group name" />
        </label>
        <button type="submit">Join</button>
      </form>
    </div>
  );
}
