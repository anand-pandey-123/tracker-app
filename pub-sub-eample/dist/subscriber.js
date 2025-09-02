import { subscriber } from "./index.js";
import WebSocket from "ws";
const ws = new WebSocket("ws://localhost:8080");
const consumeMessages = async () => {
    subscriber.subscribe("message", (err, count) => {
        if (err) {
            console.error("Failed to subscribe:", err);
        }
        else {
            console.log(`Subscribed to ${count} channel(s). Listening for updates...`);
        }
    });
};
subscriber.on("message", (channel, message) => {
    // console.log(JSON.parse(message));
    console.log(`Received message from ${channel}: ${message.toString()}`);
    const msg = message.toString();
    if (ws.readyState == ws.OPEN) {
        ws.send(msg);
    }
    else {
        ws.onopen = () => {
            console.log("connected to ws server");
        };
    }
});
consumeMessages();
//# sourceMappingURL=subscriber.js.map