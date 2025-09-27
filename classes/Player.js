class Player {
    constructor(obj) {
 
        //player properties
        this.pos = createVector(obj.x,obj.y);
 
        this.height = obj.height;
        this.width = obj.width;
        this.size = obj.size;  
 
        //physics properties
        this.gravity = 2.5;
        //this.lift = -15; 
        this.velocity = 0;
 
        this.bodyColor = [128, 128, 128];
        this.domeColor = [255, 255, 255];
 
        this.alert = false;
    }
 
    render() {
        push();
        fill(this.bodyColor);
        ellipse(this.pos.x, this.pos.y, this.width * 2, this.height);
        fill(this.domeColor);
        ellipse(this.pos.x, this.pos.y - this.height * 0.3, this.width, this.height * 0.6);
        pop();
    }
 
    update() {
        this.velocity = this.gravity;
        this.velocity = constrain(this.velocity, -20, 10);
        this.pos.y += this.velocity;
        this.checkPos();
    }
 
    checkPos(){
        if (this.pos.y > height) {
            this.pos.y = height;
            this.velocity = 0;
        } else if (this.pos.y < 0) {
            this.pos.y = 0;
            this.velocity = 0;
        }
    }

    checkCollision(pipe) {
        // Check horizontal overlap
        if (this.pos.x + this.width > pipe.pos.x && this.pos.x - this.width < pipe.pos.x + pipe.pipeWidth) {
            // Check vertical overlap with the top pipe
            if (this.pos.y - this.height / 2 < pipe.pipeHeight || 
                this.pos.y + this.height / 2 > pipe.pipeHeight + pipe.pipeGap) {
                gameOver = true; // End the game on collision
                console.log("Collision detected");
            }
        }
    }
    
    jump() {
        this.velocity = this.lift;
    }
 
}
 