import { useRef, useState } from "react";
import type { ServerResponse } from "./types/server-response.types";

function App() {
  const [phone, setPhone] = useState("");
  const [fin, setFin] = useState("");
  const [error, setError] = useState("");

  const socketRef = useRef<WebSocket | null>(null);

  const handleSend = () => {
    setError("");

    const socket = new WebSocket("ws://localhost:3001");

    socketRef.current = socket;

    socket.onopen = () => {
      socket.send(
        JSON.stringify({
          type: "LOGIN",
          phone: phone,
          fin: fin
        })
      );
    };

    socket.onmessage = (event) => {
      const data: ServerResponse = JSON.parse(event.data);

      if (data.type === "SUCCESS") {
        window.location.href = "/order";
      }

      if (data.type === "ERROR") {
        setError(data.message);
      }
    };

    socket.onerror = () => {
      setError("Connection error");
    };
  };

  return (
    <>
      
    </>
  );
}

export default App;