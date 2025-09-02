import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let count = 0;
let users = [];
wss.on("connection", (ws) => {
    console.log("user connected", ++count);
    users.push(ws);
    ws.on("message", (message) => {
        const msg = message.toString();
        users.map((s) => {
            s.send(msg);
        });
        // const parsedMessage = JSON.parse(message);
        // console.log(parsedMessage);
    });
});
//# sourceMappingURL=ws-server.js.map