class Petal {
	constructor(ang, col, r, w, h, open) {
		this.open = open;
		this.bend = 0;
		this.ang = ang;
		this.col = col;
		this.h = h;
		this.w = w;
		this.r = r;
	}
	show() {
		push();
		rotateZ(this.ang);
		translate(0, -this.r, 0);
		rotateX(angle + this.open);
		this.bend = this.w * cos(angle + this.open);
		ambientMaterial(this.col);
		noStroke();
		beginShape();
		curveVertex(0, 0, 0);
		curveVertex(0, 0, 0);
		curveVertex(-this.w, -this.h/4, this.bend/2);
		curveVertex(-this.w/2, -this.h/1.5, this.bend);
		curveVertex(2*this.w * (0.5 - noise(this.r + frameCount / 50)), -this.h, 0);
		curveVertex(this.w/2, -this.h/1.5, this.bend);
		curveVertex(this.w, -this.h/4, this.bend/2);
		curveVertex(0, 0, 0);
		curveVertex(0, 0, 0);
		endShape();
		pop();
	}
}