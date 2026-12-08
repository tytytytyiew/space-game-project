const { randomUUID } = require("crypto");
const { readLobbies, writeLobbies } = require("../data/store");

const MAX_PLAYERS = 5;

function publicLobby(lobby) {
  return {
    code: lobby.code,
    status: lobby.status,
    maxPlayers: MAX_PLAYERS,
    players: lobby.players.map(({ id, name, x, y }) => ({ id, name, x, y }))
  };
}

function createLobby(playerName) {
  const lobbies = readLobbies();
  let code;
  do {
    code = Math.random().toString(36).slice(2, 7).toUpperCase();
  } while (lobbies.some((lobby) => lobby.code === code));

  const player = {
    id: randomUUID(),
    name: cleanName(playerName),
    x: 100,
    y: 100
  };

  const lobby = {
    code,
    status: "waiting",
    createdAt: new Date().toISOString(),
    players: [player]
  };

  lobbies.push(lobby);
  writeLobbies(lobbies);
  return { lobby: publicLobby(lobby), player };
}

function joinLobby(code, playerName) {
  const lobbies = readLobbies();
  const lobby = lobbies.find((item) => item.code === String(code).toUpperCase());

  if (!lobby) {
    const error = new Error("Комната не найдена.");
    error.code = "LOBBY_NOT_FOUND";
    throw error;
  }

  if (lobby.players.length >= MAX_PLAYERS) {
    const error = new Error("Комната заполнена. Максимум 5 игроков.");
    error.code = "LOBBY_FULL";
    throw error;
  }

  const player = {
    id: randomUUID(),
    name: cleanName(playerName),
    x: 100 + lobby.players.length * 35,
    y: 100
  };

  lobby.players.push(player);
  writeLobbies(lobbies);
  return { lobby: publicLobby(lobby), player };
}

function leaveLobby(code, playerId) {
  const lobbies = readLobbies();
  const index = lobbies.findIndex((item) => item.code === String(code).toUpperCase());
  if (index === -1) return null;

  lobbies[index].players = lobbies[index].players.filter((player) => player.id !== playerId);
  if (lobbies[index].players.length === 0) {
    lobbies.splice(index, 1);
    writeLobbies(lobbies);
    return null;
  }

  const lobby = lobbies[index];
  writeLobbies(lobbies);
  return publicLobby(lobby);
}

function getLobby(code) {
  const lobby = readLobbies().find((item) => item.code === String(code).toUpperCase());
  return lobby ? publicLobby(lobby) : null;
}

function listLobbies() {
  return readLobbies().map(publicLobby);
}

function updatePlayerPosition(code, playerId, x, y) {
  const lobbies = readLobbies();
  const lobby = lobbies.find((item) => item.code === String(code).toUpperCase());
  if (!lobby) return null;

  const player = lobby.players.find((item) => item.id === playerId);
  if (!player) return null;

  player.x = Math.max(25, Math.min(775, Number(x) || 25));
  player.y = Math.max(25, Math.min(475, Number(y) || 25));
  writeLobbies(lobbies);
  return publicLobby(lobby);
}

function cleanName(value) {
  const name = String(value || "Игрок").trim().slice(0, 16);
  return name || "Игрок";
}

module.exports = {
  MAX_PLAYERS,
  createLobby,
  joinLobby,
  leaveLobby,
  getLobby,
  listLobbies,
  updatePlayerPosition
};
