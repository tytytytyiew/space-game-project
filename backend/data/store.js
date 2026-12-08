const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname);
const filePath = path.join(dataDir, "lobbies.json");

function readLobbies() {
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return [];
  }
}

function writeLobbies(lobbies) {
  fs.writeFileSync(filePath, JSON.stringify(lobbies, null, 2), "utf8");
}

module.exports = { readLobbies, writeLobbies };
