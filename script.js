class box {
  constructor(posX, posY, direction) {
    // tọa độ x, y, phương hướng di chuyển(lên, xuống, trái, phải),
    // giao diện của khối trên trang
    this.posX = posX;
    this.posY = posY;
    this.direction = direction;
    this.step = 10; // bước nhảy

    // tạo khối box trên trang, xác định tọa độ, và thêm nó vào trong khối container
    this.interface = document.createElement("div");
    this.interface.setAttribute("class", "box");
    this.interface.style.left = this.posX + "px";
    this.interface.style.top = this.posY + "px";
    container.append(this.interface);
  }

  move() {
    if (this.direction === "up") this.posY -= this.step;
    else if (this.direction === "down") this.posY += this.step;
    else if (this.direction === "left") this.posX -= this.step;
    else if (this.direction === "right") this.posX += this.step;

    this.interface.style.left = this.posX + "px"; // cập nhập vị trí tọa độ x trên container
    this.interface.style.top = this.posY + "px"; // cập nhập vị trí tọa độ y trên container
  }
}

const container = document.getElementById("container");
// const containerWidth = container.clientWidth;
// const containerHeight = container.clientHeight;
let run = true;
let snake = [];
let food = new box(Random(), Random(), "");

snake.push(new box(100, 100, "right"));
snake.push(new box(90, 100, ""));
snake.push(new box(80, 100, ""));
food.interface.style.backgroundColor = "red";


document.addEventListener("keydown", function (event) {
  let key = event.key.toLowerCase();
  if (key === "r") run = true;
  if (key === "w" || key === "s" || key === "a" || key === "d") {
    switch (key) {
      case "w":
        if (snake[0].direction !== "down") snake[0].direction = "up";
        break;
      case "s":
        if (snake[0].direction !== "up") snake[0].direction = "down";
        break;
      case "a":
        if (snake[0].direction !== "right") snake[0].direction = "left";
        break;
      case "d":
        if (snake[0].direction !== "left") snake[0].direction = "right";
        break;
    }
  }
});

// Random các số chia hết cho 10 từ 0 đến 390, vd: 10, 20,.. 390
function Random() {
  let step = 10;
  let max = 390;
  let stepsCount = max / step + 1; // = 40
  let randomIndex = Math.floor(Math.random() * stepsCount); // random từ 0 đến 39
  return randomIndex * step;
}

function eat_event() {
  if (snake[0].posX === food.posX && snake[0].posY === food.posY) {
    snake.push(
      new box(snake[snake.length - 1].posX, snake[snake.length - 1].posY, "")
    );
    food.posX = Random();
    food.posY = Random();
    food.move();
  }
}

function over_limit() {
  if (
    snake[0].posX < 0 ||
    snake[0].posX > 390 ||
    snake[0].posY < 0 ||
    snake[0].posY > 390
  )
    return true;
  return false;
}

function eat_body() {
  for (let i = 1; i < snake.length; i++) {
    if (snake[0].posX === snake[i].posX && snake[0].posY === snake[i].posY) {
      return true;
    }
  }
  return false;
}

function gameover_event() {
  if (over_limit() || eat_body()) {
    if (run) {
      alert(`GAME OVER.
your score: ${snake.length - 3}.`);
    }
    run = false;
    location.reload();
  }
}


function main() {
  if (snake.length > 1) {
    for (let i = snake.length - 1; i >= 1; i--) {
      snake[i].posX = snake[i - 1].posX;
      snake[i].posY = snake[i - 1].posY;
    }
  }
  for (let i = 0; i < snake.length; i++) {
    snake[i].move();
  }
  gameover_event();
  eat_event();
}

alert(`
----GAME SNAKE----
Move: w, s, a, d.
Start?
`);
window.onload = function () {
  if (run) setInterval(main, 100);
};
