let angle = 0;
let petals = [];
let orient, otarget;
let seedsOn = true;

function setup() {
	createCanvas(windowWidth, windowHeight, WEBGL);
	makePetals();
	orient = createVector(0, 0, 0);
	otarget = createVector(0, 0, 0);
	frameCount=-180;
}

function draw() {
	let b = map(angle, -1.7, 0, 0, 100);
	b = constrain(b, 0, 100);
	background(0, 0, b + 50);
	ambientLight(b+50);
	pointLight(b + 75, b + 75, b + 75, height / 8, -height, 0);
	pointLight(b + 75, b + 75, b + 75, 0, 0, height/2);
	if (mouseIsPressed) otarget.y += (mouseX - pmouseX) / 200;
	if (mouseIsPressed) otarget.x -= (mouseY - pmouseY) / 800;
	orient.lerp(otarget, 0.1);
	rotateY(-QUARTER_PI * cos(frameCount / 100) + orient.y);
	rotateX(orient.x);
	
	drawStem();
	rotateX((3 * PI / 8) + angle / 4);
	drawBase(height);
	scale(0.5);
	for (let p of petals) {
		p.show();
	}
	rotateX(HALF_PI);
	if(seedsOn) drawSeeds(height);
	angle = -PI / 2.2 + sin(frameCount / 100) * PI / 2.5;

}

function makePetals() {
	for (let a = 0; a < TWO_PI; a += TWO_PI / 42) {
		let col = color(255, random(185, 215), random(50, 100), random(150, 250));
		let r = random(height / 2.1, height / 2);
		let h = random(220, 280)*height/560;
		let w = random(40, 60)*height/560;
		let open;
		open = random(-PI / 8, 0);
		petals.push(new Petal(a, col, r, w, h, 0));
	}
	for (let a = 0; a < TWO_PI; a += TWO_PI / 36) {
		let col = color(30, random(60, 150), 20, random(150, 250));
		let r = random(height / 2, height /1.9);
		let h = random(180, 240)*height/560;
		let w = random(50, 70)*height/560;
		let open;
		open = random(PI / 6, PI / 3);
		petals.push(new Petal(a, col, r, w, h, open));
	}
}

function drawStem() {
	noStroke();
	ambientMaterial('darkgreen');
	push();
	translate(0, height, -height / 60);
	cylinder(height / 36, 2 * height);
	pop();
}

function drawBase(sz) {
	noStroke();
	ambientMaterial('darkgreen');
	ellipsoid(sz / 4, sz / 4, sz / 20);
	translate(0, 0, sz / 72);
	torus(height / 4, sz / 72)
	ambientMaterial(39, 25, 18);
	ellipsoid(sz / 3.9, sz / 3.9, sz / 20);
}

function drawSeeds(sz) {
	let r = 20*sz/560;
	for (let a = 0; a < 200 * PI; a += 2.399) {
		push();
		rotateY(a);
		let bend = map(r, 10, sz / 4, 0, QUARTER_PI);
		translate(r, (sz / 80) + (sz / 10) * cos(bend), 0);
		noStroke();
		ambientMaterial(125, 150-(r/3)*560/sz, 25);
		rotateX(a);
		sphere(20*sz/560);
		pop();
		r += 0.9*sz/560;
	}
}

function keyPressed(){
	if(keyCode==32) seedsOn=!seedsOn;
}