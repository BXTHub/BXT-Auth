// Drop lib/react/src/bxtauth.ts (or dist/bxtauth.js) into your React project.
// Example React login component using BXTAuth:

import React, { useState } from "react";
import BXTAuth from "./dist/bxtauth";

const bxtAuth = new BXTAuth({
  name: "your_app_name",
  ownerid: "your_owner_id",
});

export default function LoginExample() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const initRes = await bxtAuth.init();
    if (!initRes.success) {
      setStatus("Init failed: " + initRes.message);
      return;
    }

    const res = await bxtAuth.login(username, password);
    if (res.success) {
      setStatus("Welcome, " + bxtAuth.user_data?.username);
    } else {
      setStatus("Login failed: " + res.message);
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <button type="submit">Login</button>
      <p>{status}</p>
    </form>
  );
}
