class Clouds {
    constructor(obj) {
        this.pos = createVector(
            obj.x,
            obj.y
        );
        this.numClouds = obj.numClouds ?? 15;
        this.areaWidth = obj.areaWidth ?? width;
        this.areaHeight = obj.areaHeight ?? height * 0.6;
        this.clouds = [];
        this.speed = obj.speed ?? .3;
        this.generateClouds();
    }

    render() {
        this.clouds.forEach(cloud => {
            push();
            translate(cloud.pos.x, cloud.pos.y);
            
            noStroke();
            fill(255, 255, 255, cloud.opacity);
            
            ellipse(0, 0, cloud.size, cloud.size * 0.6);
            ellipse(-cloud.size * 0.3, cloud.size * 0.2, cloud.size * 0.7, cloud.size * 0.5);
            ellipse(cloud.size * 0.3, cloud.size * 0.2, cloud.size * 0.7, cloud.size * 0.5);
            
            pop();
        });
    }

    generateClouds() {
        for (let i = 0; i < this.numClouds; i++) {
            this.clouds.push({
                pos: createVector(
                    random(0, this.areaWidth),  
                    random(20, this.areaHeight)
                ),
                size: random(50, 150),
                opacity: random(180, 220)
                
            });
        }
    }
    move() {
        this.clouds.forEach(cloud => {
            cloud.pos.x -= this.speed;

            if (cloud.pos.x + cloud.size < 0) {
                cloud.pos.x = this.areaWidth + cloud.size; 
                cloud.pos.y = random(20, this.areaHeight);
            }
        });
    }
}