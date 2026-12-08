const path = require("path");
const http = require("http");
const express = require("express");
const { Server } = require("socket.io");
const lobbyRoutes = require("./routes/lobby.routes");
const gameRoutes = require("./routes/game.routes");
const { registerSocketHandlers } = require("./sockets/game.socket");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/api/lobbies", lobbyRoutes);
app.use("/api", gameRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Space Game API" });
});

registerSocketHandlers(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Space Game запущена: http://localhost:${PORT}`);
});
