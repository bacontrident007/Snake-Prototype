
const game = document.querySelector(".game");

const snake = document.createElement("div");
const points = document.getElementById("highscore");

let direction;
let xPosition = 50;
let yPosition = 50;
let velocity = 10;

let xFuturePosition;
let yFuturePosition;

let berry;
let xBerry;
let yBerry;
let xBerryRandom;
let yBerryRandom;

let point = 0;

game.appendChild(snake);
snake.classList.add("snake");

document.addEventListener("keydown", (event) => {
    const keyPressed = event.key;
    if (keyPressed === "ArrowLeft"){
        direction = "left";
    } else if (keyPressed === "ArrowRight") {
        direction = "right";
    } else if (keyPressed === "ArrowUp") {
        direction = "up";
    } else if (keyPressed === "ArrowDown") {
        direction = "down";
    }
})

function move() {
    colider();
    if (direction === "right") {
        xPosition += velocity;
    } else if (direction === "left") {
        xPosition -= velocity;
    } else if (direction === "down") {
        yPosition += velocity;
    } else if (direction === "up") {
        yPosition -= velocity;
    }

    snake.style.marginLeft = xPosition + "px";
    snake.style.marginTop = yPosition + "px";
    
    yFuturePosition = yPosition + velocity;
    xFuturePosition = xPosition + velocity;
}

function colider() {

    if (yFuturePosition >= 380 && direction === "down") {
        yPosition -=10;
    }
    if (yFuturePosition <= 10 && direction === "up"){
        yPosition += 10;
    }
    if (xFuturePosition >= 900 && direction === "right") {
        xPosition -= 10;
    }
    if (xFuturePosition <= 10 && direction === "left") {
        xPosition += 10;
    }
};

function spawnBerries() {
    berry = document.createElement("div");
    game.appendChild(berry);
    berry.classList.add("berry");
    xBerryRandom = Math.floor(Math.random()*892);
    yBerryRandom = Math.floor(Math.random()*372);
    xBerry = xBerryRandom - xBerryRandom%10;
    yBerry = yBerryRandom - yBerryRandom%10;
    berry.style.marginLeft = xBerry + "px";
    berry.style.marginTop = yBerry + "px";
    return berry
}

function berryColider(){
    if (xPosition+10 >= xBerry-10 && yPosition+10 >= yBerry-10 && xPosition-10 <= xBerry + 10 && yPosition-10 <= yBerry + 10) {
        berry.style.backgroundColor = "yellow";
        berry.remove();
        addPoint();
        spawnBerries();
    }
}

function addPoint() {
    point += 1;
    points.textContent = point;
}


spawnBerries()
setInterval(move, 100);
setInterval(berryColider,100);
