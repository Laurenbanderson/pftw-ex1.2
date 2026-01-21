function setup(){
    createCanvas (windowWidth, windowHeight);
}
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function draw() {
    if (mouseIsPressed) {
        fill(255, 0, 255);
        stroke(0, 0, 128);
    } else {
        fill(57, 255, 20);
        stroke(0, 0, 128);
    }
    ellipse(mouseX, mouseY,80,80);
}