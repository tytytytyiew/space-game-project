const lobbyService = require("../services/lobby.service");

function handleError(error, res) {
  const status = error.code === "LOBBY_FULL" ? 409 :
    error.code === "LOBBY_NOT_FOUND" ? 404 : 400;
  res.status(status).json({ error: error.message, code: error.code || "BAD_REQUEST" });
}

function create(req, res) {
  try {
    const result = lobbyService.createLobby(req.body.name);
    res.status(201).json(result);
  } catch (error) {
    handleError(error, res);
  }
}

function join(req, res) {
  try {
    const result = lobbyService.joinLobby(req.params.code, req.body.name);
    res.status(200).json(result);
  } catch (error) {
    handleError(error, res);
  }
}

function list(req, res) {
  res.json({ lobbies: lobbyService.listLobbies() });
}

function get(req, res) {
  const lobby = lobbyService.getLobby(req.params.code);
  if (!lobby) return res.status(404).json({ error: "Комната не найдена." });
  res.json({ lobby });
}

function leave(req, res) {
  const lobby = lobbyService.leaveLobby(req.params.code, req.body.playerId);
  res.json({ lobby });
}

module.exports = { create, join, list, get, leave };
