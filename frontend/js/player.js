class Player {
  constructor(name, x, y, color = "#8c9aff") {
    this.name = name;
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = 12;
    this.speed = 3;
  }
  move(dx, dy) {
    const nextX = this.x + dx;
    const nextY = this.y + dy;
    if (!GameMap.collides(nextX, this.y, this.radius)) this.x = nextX;
    if (!GameMap.collides(this.x, nextY, this.radius)) this.y = nextY;
  }
  draw(ctx, label = true) {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e3e8ff";
    ctx.lineWidth = 2;
    ctx.stroke();
    if (label) {
      ctx.fillStyle = "#e8edff";
      ctx.font = "12px Manrope, Arial";
      ctx.textAlign = "center";
      ctx.fillText(this.name, this.x, this.y - 20);
    }
  }
}
