const Lobby = {
  socket: null,
  code: null,
  playerId: null,
  players: [],
  canvas: null,
  ctx: null,
  localPlayer: null,
  keys: {},
  animation: null,

  async create(name) {
    const result = await API.createLobby(name);
    this.enter(result);
  },
  async join(code, name) {
    const result = await API.joinLobby(code, name);
    this.enter(result);
  },
  enter(result) {
    this.code = result.lobby.code;
    this.playerId = result.player.id;
    this.players = result.lobby.players;
    document.getElementById("homeScreen").classList.add("hidden");
    document.getElementById("singleScreen").classList.add("hidden");
    document.getElementById("lobbyScreen").classList.remove("hidden");
    document.getElementById("lobbyCode").textContent = this.code;
    this.canvas = document.getElementById("multiCanvas");
    this.ctx = this.canvas.getContext("2d");
    const me = this.players.find(p => p.id === this.playerId);
    this.localPlayer = new Player(me.name, me.x, me.y, "#8c9aff");
    this.renderPlayers();
    this.socket = io();
    this.socket.emit("lobby:join", { code: this.code, playerId: this.playerId });
    this.socket.on("lobby:update", lobby => {
      this.players = lobby.players;
      this.renderPlayers();
    });
    this.socket.on("players:update", players => {
      this.players = players;
      const mine = players.find(p => p.id === this.playerId);
      if (mine) { this.localPlayer.x = mine.x; this.localPlayer.y = mine.y; }
      this.renderPlayers();
    });
    this.socket.on("lobby:error", data => alert(data.message));
    this.startLoop();
  },
  renderPlayers() {
    document.getElementById("playerCount").textContent = `${this.players.length} / 5`;
    const list = document.getElementById("playersList");
    list.innerHTML = "";
    this.players.forEach((player, index) => {
      const row = document.createElement("div");
      row.className = "player-row";
      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.textContent = player.name.slice(0, 1).toUpperCase();
      const name = document.createElement("span");
      name.textContent = player.name + (player.id === this.playerId ? " (вы)" : "");
      row.append(avatar, name);
      list.append(row);
    });
    for (let i = this.players.length; i < 5; i++) {
      const row = document.createElement("div");
      row.className = "player-row empty-slot";
      row.textContent = "Свободное место";
      list.append(row);
    }
  },
  startLoop() {
    const frame = () => {
      if (!this.code || !this.ctx) return;
      const dx = (this.keys.ArrowRight || this.keys.d ? 1 : 0) - (this.keys.ArrowLeft || this.keys.a ? 1 : 0);
      const dy = (this.keys.ArrowDown || this.keys.s ? 1 : 0) - (this.keys.ArrowUp || this.keys.w ? 1 : 0);
      if (dx || dy) {
        const length = Math.hypot(dx, dy);
        this.localPlayer.move(dx / length * this.localPlayer.speed, dy / length * this.localPlayer.speed);
        this.socket.emit("player:move", { x: this.localPlayer.x, y: this.localPlayer.y });
      }
      GameMap.draw(this.ctx);
      this.players.forEach((p, i) => {
        const current = p.id === this.playerId ? this.localPlayer : new Player(p.name, p.x, p.y, ["#8c9aff","#ffb86b","#6ee7c2","#e68cff","#ff7d9c"][i]);
        current.draw(this.ctx);
      });
      this.animation = requestAnimationFrame(frame);
    };
    cancelAnimationFrame(this.animation);
    frame();
  },
  async leave() {
    if (!this.code) return;
    const code = this.code;
    if (this.socket) this.socket.disconnect();
    cancelAnimationFrame(this.animation);
    try { await API.leaveLobby(code, this.playerId); } catch {}
    this.code = null;
    this.socket = null;
    document.getElementById("lobbyScreen").classList.add("hidden");
    document.getElementById("homeScreen").classList.remove("hidden");
  }
};
