
import { PipeObstacle } from "./pipes.js";
import { Bird } from "./bird.js";

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil


function gameLoop() {
    //erase the canvas
     pencil.clearRect(0, 0, canvas.width, canvas.height);

    testPipe.move();
    testPipe.draw();
    bird.draw();
    bird.gravity();

    bird.isHitByPipe(testPipe);
}

setInterval(gameLoop, 50);

let score = 0;

//score goes up every second
function raiseScore() {
    score += 1;
    let scoreElement = document.getElementById("scoreDisplay");
    scoreElement.innerHTML = score;
}
setInterval(raiseScore, 1000);

function detectClick() {
    console.log("Flapped")
    bird.flap();
}

function detectKey() {
    console.log("key pressed")
    bird.flap();
}

canvas.addEventListener("click", detectClick);
canvas.addEventListener("keydown", detectKey);
let testPipe = new PipeObstacle(canvas, pencil);
testPipe.draw();

let bird = new Bird(canvas, pencil);

