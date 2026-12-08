const lobbyService = require("../services/lobby.service");

function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    socket.on("lobby:join", ({ code, playerId }) => {
      const lobby = lobbyService.getLobby(code);
      if (!lobby || !lobby.players.some((player) => player.id === playerId)) {
        socket.emit("lobby:error", { message: "Не удалось войти в комнату через WebSocket." });
        return;
      }

      socket.data.code = String(code).toUpperCase();
      socket.data.playerId = playerId;
      socket.join(socket.data.code);
      io.to(socket.data.code).emit("lobby:update", lobby);
    });

    socket.on("player:move", ({ x, y }) => {
      if (!socket.data.code || !socket.data.playerId) return;
      const lobby = lobbyService.updatePlayerPosition(
        socket.data.code, socket.data.playerId, x, y
      );
      if (lobby) io.to(socket.data.code).emit("players:update", lobby.players);
    });

    socket.on("disconnect", () => {
      // Игрок покидает комнату через явную кнопку «Выйти».
    });
  });
}

module.exports = { registerSocketHandlers };
