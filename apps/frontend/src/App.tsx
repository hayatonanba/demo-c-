import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL as string;

function App() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetch(`${API}/api/messages`)
      .then((r) => r.json())
      .then(setMessages)
      .catch(console.error);
  }, []);

  const addMessage = async () => {
    const res = await fetch(`${API}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      alert("送信失敗");
      return;
    }
    const list = await res.json();
    setMessages(list);
    setInput("");
  };

  return (
    <div style={{ padding: 24, maxWidth: 640, margin: "0 auto" }}>
      <h1>Monorepo Demo: React + C# API</h1>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="メッセージを入力"
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={addMessage}>送信</button>
      </div>
      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
