import { useRef, useState } from "react";
import type { ServerResponse } from "../../../../types/server-response.types";
import { useHomeSocketStyles } from "./home-socket.style";

export const HomeSocketComponent = () => {
    const [phone, setPhone] = useState("");
    const [fin, setFin] = useState("");
    const [error, setError] = useState("");

    const socketRef = useRef<WebSocket | null>(null);
    const styles = useHomeSocketStyles();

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
        <div>
            salam necesen
            <div style={{ padding: 20 }}>
                <h2>Enter Information</h2>

                <input
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="FIN"
                    value={fin}
                    onChange={(e) => setFin(e.target.value)}
                />

                <br /><br />

                <button onClick={handleSend}>
                    Gonder
                </button>

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}
            </div>
        </div>
    )
};