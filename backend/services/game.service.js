const { randomUUID } = require("crypto");

const mapConfig = {
  id: "default",
  width: 800,
  height: 500,
  spawn: { x: 80, y: 80 },
  walls: [
    { x: 170, y: 0, width: 22, height: 300 },
    { x: 330, y: 200, width: 22, height: 300 },
    { x: 500, y: 0, width: 22, height: 290 },
    { x: 650, y: 210, width: 22, height: 290 },
    { x: 192, y: 278, width: 138, height: 22 },
    { x: 352, y: 200, width: 148, height: 22 },
    { x: 522, y: 288, width: 128, height: 22 }
  ]
};

function getMap() {
  return mapConfig;
}

function createSingleGame(playerName) {
  return {
    sessionId: randomUUID(),
    mode: "single",
    player: {
      name: String(playerName || "Игрок").trim().slice(0, 16) || "Игрок",
      x: mapConfig.spawn.x,
      y: mapConfig.spawn.y
    },
    map: mapConfig
  };
}

module.exports = { getMap, createSingleGame };
