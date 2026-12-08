const gameService = require("../services/game.service");

function getMap(req, res) {
  res.json({ map: gameService.getMap() });
}

function createSingle(req, res) {
  res.status(201).json({ game: gameService.createSingleGame(req.body.name) });
}

module.exports = { getMap, createSingle };
