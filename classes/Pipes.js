class Pipe {
    constructor(obj) {
        this.pos = createVector(obj.x, obj.y);

        this.pipeWidth = obj.pipeWidth;
        this.pipeHeight = obj.pipeHeight; 
        this.pipeGap = obj.pipeGap ?? 150;
        this.pipeColor = obj.pipeColor;

        this.capHeight = 15; 
        this.speed = obj.speed ?? 2;

        this.scored = false;
    }

    render() {
        fill(this.pipeColor);

        // Top pipe
        rect(this.pos.x, 0, this.pipeWidth, this.pipeHeight);
        // Top pipe cap
        rect(this.pos.x - 5, this.pipeHeight - this.capHeight, this.pipeWidth + 10, this.capHeight);

        // Bottom pipe
        rect(this.pos.x, this.pipeHeight + this.pipeGap, this.pipeWidth, height - (this.pipeHeight + this.pipeGap));
        // Bottom pipe cap
        rect(this.pos.x - 5, this.pipeHeight + this.pipeGap, this.pipeWidth + 10, this.capHeight);
    }

    move() {
        // Moves the pipe horizontally
        this.pos.x -= this.speed;

        // Resets pipe position and randomize height when it moves off-screen
        if (this.pos.x + this.pipeWidth < 0) {
            this.pos.x = width; 
            this.pipeHeight = random(150, height - this.pipeGap - 50); 
            this.scored = false; 
        }
    }

    //generatePipes() {
    //    console.log('Generating pipes...');
    //}
}