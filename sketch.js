//declared variables
let clouds;
let pipes = [];
let player;
let gameOver = false;
let score = 0;
let highScore = 0;


function setup() {
    createCanvas(1250, 600);

    highScore = parseInt(localStorage.getItem('highScore')) || 0;

    //reset game is called in setup so everything is loaded before reset game function is called
    resetGame();
}
    
function draw() {
 
    // sky background
    background(135, 206, 235);
   
    //rendering clouds
    clouds.render();
    clouds.move();

    //score is displayed on the screen before if game over to count the score before the function gameover is called
    textSize(32);
    fill(0);
    textAlign(CENTER, TOP);
    text(`Score: ${score}`, width/2, 20);

    //checks if the game is running and updates the player and pipes
    if (!gameOver) {
        player.render();
        player.checkPos();
        player.update();
        player.jump();

        //for each loop controls pipe functions
    pipes.forEach((pipe) => {
        pipe.render();
        pipe.move();  
        //pipe.generatePipes(); 
        player.checkCollision(pipe);

        //checks if the pipes right edge is behind the players x position
        //if the pipe being passed is true increase the score by 1 each time a pipe is passed
        if (!pipe.scored && pipe.pos.x + pipe.pipeWidth < player.pos.x) {
            pipe.scored = true;
            score++;
        }
        
    })
 
}  else {

    //game over text is displayed when the game is over
    textSize(64);
    fill(255, 0, 0);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, height / 2);
    textSize(24);
    text("Press R to restart", width / 2, height / 2 + 50);

    //highscore updates if the current score is greater than the highscore
    //highscore is stored
    if (score > highScore) {
        highScore = score;
    }

    //final score displays the total score at the end of the game
    text(`Final Score: ${score}`, width / 2, height / 2 + 90);
    text(`High Score: ${highScore}`, width / 2, height / 2 + 130);

    }
}
 
function keyPressed() {
    //if the game is not over and the space bar is pressed the player jumps up 65 pixels
    if (!gameOver && keyCode === 32) {
        player.pos.y -= 65;
    }

    //if the game is over and the r key is pressed the game resets
    if (gameOver && (key === 'r' || key === 'R')) {
        resetGame();
    }
}

function resetGame() {
    //resetting the game variables to their initial state
    gameOver = false;
    score = 0;


    player = new Player({
        x: 100,
        y: height / 2,
        width: 25,
        height: 30
    });

    clouds = new Clouds({
        numClouds: 15,
        areaHeight: height * 0.7
    });

    //pipes are reset to an empty array and new pipes are created
    pipes = [];

    let pipe1 = new Pipe({
        x: 1000,
        y: 0,
        pipeWidth: 50,
        pipeHeight: random(100, height - 200), 
        pipeGap: 150,
        pipeColor: [0, 255, 0],
        pipeTopWidth: 50,
        pipeTopHeight: 180,
        speed: 3
    });

    let pipe2 = new Pipe({
        x: 750,
        y: 0,
        pipeWidth: 50,
        pipeHeight: 180,
        pipeGap: 150,
        pipeColor: [0, 255, 0],
        pipeTopWidth: 50,
        pipeTopHeight: 180,
        speed: 3
    });

    let pipe3 = new Pipe({
        x: 500,
        y: 0,
        pipeWidth: 50,
        pipeHeight: 180,
        pipeGap: 150,
        pipeColor: [0, 255, 0],
        pipeTopWidth: 50,
        pipeTopHeight: 180,
        speed: 3
    });

    let pipe4 = new Pipe({
        x: 250,
        y: 0,
        pipeWidth: 50,
        pipeHeight: 180,
        pipeGap: 150,
        pipeColor: [0, 255, 0],
        pipeTopWidth: 50,
        pipeTopHeight: 180,
        speed: 3
    });

    let pipe5 = new Pipe({
        x: 1250,
        y: 0,
        pipeWidth: 50,
        pipeHeight: 180,
        pipeGap: 150,
        pipeColor: [0, 255, 0],
        pipeTopWidth: 50,
        pipeTopHeight: 180,
        speed: 3
    });

    pipes.push(pipe1, pipe2, pipe3, pipe4, pipe5);
}
