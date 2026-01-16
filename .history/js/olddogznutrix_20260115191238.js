var picker;
var image1;
var image2;
var image3;
var image4;
var image5;
var image6;
var image7;
var image8;
var image9;
var image10;
var image11;
var image12;
var image13;
var image14;
var image15;
var image16;
var image16a;
var savez;
var cuonthefloor;
var myCanvas;

function preload() {
	image1 = loadImage("./1.gif");
	image2 = loadImage("./2.gif");
	image3 = loadImage("./3.gif");
	image4 = loadImage("./4.gif");
	image5 = loadImage("./5.gif");
	image6 = loadImage("./6.gif");
	image7 = loadImage("./7.gif");
	image8 = loadImage("./8.gif");
	image9 = loadImage("./9.gif");
	image10 = loadImage("./10.gif");
	image11 = loadImage("./11.gif");
	image12 = loadImage("./12.gif");
	image13 = loadImage("./13.gif");
	image14 = loadImage("./14.gif");
	image15 = loadImage("./15.gif");
	image16 = loadImage("./16.gif");
	image16a = loadImage("./16a.gif");
	savez = loadImage("./savez.gif");
	cuonthefloor = loadImage("./cuonthefloor.gif");
}

function setup() {

	myCanvas = createCanvas(windowWidth, windowHeight);
	myCanvas.parent('myContainer');
	noStroke();
	fill(255, 204, 255);
	rect(0, 0, width, height);

	picker=round(random(1, 15));

}

function draw() {

	console.log(windowWidth, windowHeight);
	console.log(width, height);

	imageMode(CORNER);
	image(savez, 0, height-(width/11), width/6, width/11);
	noStroke();
	fill(255, 100, 200);
	rect((width/6)*5, 0, width/6, height);//sidebar

	fill(100, 50, 255);//picker circles
	ellipse((width/12)*11, (height/16)*3, (width/24)*3, (width/24)*3);//top circle
	ellipse((width/12)*11, (height/16)*13, (width/24)*3, (width/24)*3);//bottom circle

	stroke(255);//arrows
	strokeWeight(10);
	noFill();

	line((width/24)*21, (height/16)*3, (width/24)*22, ((height/16)*3)-(width/48));//top arrow
	line((width/24)*22, ((height/16)*3)-(width/48), (width/24)*23, (height/16)*3);

	line((width/24)*21, (height/16)*13, (width/24)*22, ((height/16)*13)+(width/48));//bottom arrow
	line((width/24)*22, ((height/16)*13)+(width/48), (width/24)*23, (height/16)*13);

	imageMode(CENTER);
	//sidebar (picker) images
	if  (picker == 1) {
		image(image1, width/12*11, height/2, (width/8)*0.4, width/8);
	}else if(picker == 2) {
		image(image2, width/12*11, height/2, width/8, (width/8)*0.5);
	}else if(picker == 3) {
		image(image3, width/12*11, height/2, width/8, (width/8)*1.15);
	}else if(picker == 4) {
		image(image4, width/12*11, height/2, width/8, (width/8)*0.3);
	}else if(picker == 5) {
		image(image5, width/12*11, height/2, width/8, (width/8)*1.2);
	}else if(picker == 6) {
		image(image6, width/12*11, height/2, width/8, width/8);
	}else if(picker == 7) {
		image(image7, width/12*11, height/2, width/8, width/8);
	}else if(picker == 8) {
		image(image8, width/12*11, height/2, width/8, (width/8)*0.75);
	}else if(picker == 9) {
		image(image9, width/12*11, height/2, width/8, (width/8)*(5/7));
	}else if(picker == 10) {
		image(image10, width/12*11, height/2, width/8, (width/8)*1.11);
	}else if(picker == 11) {
		image(image11, width/12*11, height/2, width/8, (width/8)*1.11);
	}else if(picker == 12) {
		image(image12, width/12*11, height/2, width/8, (width/8)*0.75);
	}else if(picker == 13) {
		image(image13, width/12*11, height/2, width/8, (width/8)*0.8);
	}else if(picker == 14) {
		image(image14, width/12*11, height/2, width/8, (width/8)*0.95);
	}else if(picker == 15) {
		image(image15, width/12*11, height/2, width/8, width/8);
	}else {
		image(image16, width/12*11, height/2, width/20, width/20);
	}

}

function mouseReleased() {//arrow clicking
	// imageMode(CENTER);
	// if (mouseX >(width/6)*5 && mouseY > ((height/16)*3)-((width/24)*3) && mouseY < ((height/16)*3)+((width/24)*3)) {
	// 	if (picker < 16) {
	// 		picker++;
	// 	}else{
	// 		picker = 1;
	// 	}
	// }else if (mouseX >(width/6)*5 && mouseY < ((height/16)*13)+((width/24)*3) && mouseY > ((height/16)*13)-((width/24)*3)){
	// 	if (picker > 1) {
	// 		picker= picker-1;
	// 	}else{
	// 		picker = 16;
	// 	}
	// }else if (mouseX < width/6 && mouseY > height-(width/11)) {
		
	// 	noStroke();
	// 	fill(100, 50, 255);
	// 	rect((width/6)*5, 0, width/6, height);
	// 	textSize(32);
	// 	fill(255, 204, 255);
	// 	imageMode(CORNER);
	// 	image(cuonthefloor, 0, height-(width/11), width/6, width/11);
	// 	text('shout outt,;,' , (width/6)*5.1, height*0.5, (width/6)*5.8,  height/4);
	// 	text('<3 frm' , (width/6)*5.1, height*0.62, (width/6)*5.8,  height/4);
	// 	text('OldDogzNuTrix', (width/6)*5.1, height*0.75, (width/6)*5.8,  height/4);
	// 	save("Old-DogzNu_trixxx_we_luv_u.jpg");
	// 	fill(255, 204, 255);
	// 	rect(0, height-(width/11), width/6, width/11);
	// 	imageMode(CENTER);
	// }else{//off-arrow clicking
	// 	if  (picker == 1) {
	// 		image(image1, mouseX, mouseY, 80, 170);
	// 	}else if(picker == 2) {
	// 		image(image2, mouseX, mouseY, 200, 100);
	// 	}else if(picker == 3) {
	// 		image(image3, mouseX, mouseY, 100, 115);
	// 	}else if(picker == 4) {
	// 		image(image4, mouseX, mouseY, 300, 90);
	// 	}else if(picker == 5) {
	// 		image(image5, mouseX, mouseY, 100, 120);
	// 	}else if(picker == 6) {
	// 		image(image6, mouseX, mouseY, 300, 300);
	// 	}else if(picker == 7) {
	// 		image(image7, mouseX, mouseY, 300, 300);
	// 	}else if(picker == 8) {
	// 		image(image8, mouseX, mouseY, 200, 150);
	// 	}else if(picker == 9) {
	// 		image(image9, mouseX, mouseY, 140, 100);
	// 	}else if(picker == 10) {
	// 		image(image10, mouseX, mouseY, 100, 111);
	// 	}else if(picker == 11) {
	// 		image(image11, mouseX, mouseY, 100, 111);
	// 	}else if(picker == 12) {
	// 		image(image12, mouseX, mouseY, 100, 75);
	// 	}else if(picker == 13) {
	// 		image(image13, mouseX, mouseY, 100, 80);
	// 	}else if(picker == 14) {
	// 		image(image14, mouseX, mouseY, 100, 95);
	// 	}else if(picker == 15) {
	// 		image(image15, mouseX, mouseY, 300, 300);
	// 	}else {
	// 		image(image16a, mouseX, mouseY, 10, 10);
	// 	}
	// }
}

function mouseDragged () {//painting (dragging)

	imageMode(CENTER);
	if  (picker == 1) {
		image(image1, mouseX, mouseY, 80, 170);
	}else if(picker == 2) {
		image(image2, mouseX, mouseY, 200, 100);
	}else if(picker == 3) {
		image(image3, mouseX, mouseY, 100, 115);
	}else if(picker == 4) {
		image(image4, mouseX, mouseY, 300, 90);
	}else if(picker == 5) {
		image(image5, mouseX, mouseY, 100, 120);
	}else if(picker == 6) {
		image(image6, mouseX, mouseY, 300, 300);
	}else if(picker == 7) {
		image(image7, mouseX, mouseY, 300, 300);
	}else if(picker == 8) {
		image(image8, mouseX, mouseY, 200, 150);
	}else if(picker == 9) {
		image(image9, mouseX, mouseY, 140, 100);
	}else if(picker == 10) {
		image(image10, mouseX, mouseY, 100, 111);
	}else if(picker == 11){
		image(image11, mouseX, mouseY, 100, 111);
	}else if(picker == 12){
		image(image12, mouseX, mouseY, 100, 75);
	}else if(picker == 13){
		image(image13, mouseX, mouseY, 100, 80);
	}else if(picker == 14){
		image(image14, mouseX, mouseY, 100, 95);
	}else if(picker == 15) {
		image(image15, mouseX, mouseY, 300, 300);
	}else {
		image(image16a, mouseX, mouseY, 10, 10);
	}

}

function windowResized() {

	 resizeCanvas(windowWidth, windowHeight);  
	 noStroke();
	fill(255, 204, 255);
	rect(0, 0, width, height);
}