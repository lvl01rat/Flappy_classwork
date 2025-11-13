//Uppercase p for the class name, lowercase for file name.
//This class draws the pipe obstacle on the screen.
export class PipeObstacle {

    x = 300;
    y = 200;
    height = 500;
    canvas;
    pencil;
    speed = 10
    gap = 150;
    //pipe parts
    topPipeTopLeft;
    topPipeBottomRight;
    bottomPipeTopLeft;
    bottomPipeBottomRight;

    constructor(canvas, pencil) {
        this.pencil = pencil;
        this.canvas = canvas;

        this.height = canvas.height;
    }

    draw() {

        this.topPipeTopLeft = {
            x : this.x + this.width,
            y : this.y - this.height + this.height
        }

        this.topPipeBottomRight = {
            x : this.x + this.width,
            y : this.y - this.height + this.height
        }
    
        this.bottomPipeTopLeft = {
            x : this.x,
            y : this.y + this.gap + this.height
        }

   

        //top pipe
        this.pencil.fillStyle = 'blue'; // Set the fill color
        this.pencil.fillRect(this.x, this.y - (this.height), 100, this.height); // x, y, w, h

        //bottom pipe
        this.pencil.fillStyle = 'green'; // Set the fill color
        this.pencil.fillRect(this.x, this.y + this.gap, 100, this.height); // x, y, w, h
    }
    
    move() {
    this.x -= this.speed;
        //check if we need to recycle
        if(this.x < - 100 ){
            this.x = this.canvas.width;
            this.y = Math.random() * this.canvas.height;
        }

    }
    


}