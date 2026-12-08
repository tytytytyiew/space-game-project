const GameMap = {
  width: 800,
  height: 500,
  walls: [],
  load(config) {
    this.width = config.width;
    this.height = config.height;
    this.walls = config.walls;
  },
  draw(ctx) {
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.fillStyle = "#0b1428";
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.strokeStyle = "rgba(100,130,190,.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= this.width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, this.height); ctx.stroke();
    }
    for (let y = 0; y <= this.height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.width, y); ctx.stroke();
    }
    for (const wall of this.walls) {
      ctx.fillStyle = "#34466c";
      ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
      ctx.strokeStyle = "#7185c7";
      ctx.strokeRect(wall.x, wall.y, wall.width, wall.height);
    }
  },
  collides(x, y, radius = 12) {
    if (x - radius < 0 || y - radius < 0 || x + radius > this.width || y + radius > this.height) return true;
    return this.walls.some(w =>
      x + radius > w.x && x - radius < w.x + w.width &&
      y + radius > w.y && y - radius < w.y + w.height
    );
  }
};
