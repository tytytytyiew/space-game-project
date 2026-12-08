const SingleGame = {
  canvas: null,
  ctx: null,
  player: null,
  keys: {},
  animation: null,
  async start(name) {
    const result = await API.createSingle(name);
    const config = result.game.map;
    GameMap.load(config);
    this.player = new Player(result.game.player.name, result.game.player.x, result.game.player.y);
    document.getElementById("soloName").textContent = this.player.name;
    document.getElementById("homeScreen").classList.add("hidden");
    document.getElementById("lobbyScreen").classList.add("hidden");
    document.getElementById("singleScreen").classList.remove("hidden");
    this.canvas = document.getElementById("singleCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.loop();
  },
  loop() {
    const frame = () => {
      if (!this.player) return;
      let dx = (this.keys.ArrowRight || this.keys.d ? 1 : 0) - (this.keys.ArrowLeft || this.keys.a ? 1 : 0);
      let dy = (this.keys.ArrowDown || this.keys.s ? 1 : 0) - (this.keys.ArrowUp || this.keys.w ? 1 : 0);
      if (dx || dy) {
        const length = Math.hypot(dx, dy);
        this.player.move(dx / length * this.player.speed, dy / length * this.player.speed);
      }
      GameMap.draw(this.ctx);
      this.player.draw(this.ctx);
      this.animation = requestAnimationFrame(frame);
    };
    cancelAnimationFrame(this.animation);
    frame();
  },
  stop() {
    cancelAnimationFrame(this.animation);
    this.player = null;
  }
};
