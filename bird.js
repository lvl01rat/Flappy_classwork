export class Bird {
    
    x = 50;
    y = 50;
    width = 50;
    height = 50;
    canvas;
    pencil;

    ySpeed = 1;
    maximumYSpeed = 20;

    constructor(canvas, pencil) {
        this.canvas = canvas;
        this.pencil = pencil;
    }

    draw() {
        //top pipe
        this.pencil.fillStyle = 'black'; // Set the fill color
        this.pencil.fillRect(
            this.x, 
            this.y, 
            this.width, 
            this.height
        ); // x, y, w, h
    }

    flap() {
        console.log("Flapped!")
        this.ySpeed = -15;
    }

    gravity() {
        this.y += this.ySpeed
        this.ySpeed += 2;

        if(this.ySpeed > this.maximumYSpeed) {
            this.ySpeed = this.maximumYSpeed;
        }

    }

    isHitByPipe(pipeObstacle) {
        let isFarEnoughRight = this.x >pipeObstacle.topPipeTopLeft.x
        let isLowEnough = this.y > pipeObstacle.topPipeTopLeft.y
        
        if(this.x > pipeObstacle.topPipeTopLeft.x)
            return true;
        if(this.y > pipeObstacle.topPipeTopLeft.y)
            return true;
        if(this.x < pipeObstacle.topPipeBottomRight.x)
            return true;
        if(this.y < pipeObstacle.topPipeBottomRight.y)
            return true;


    }


}