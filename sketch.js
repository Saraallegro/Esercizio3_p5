let xMax = 400;
let yMax = 600;

let xRocket = xMax / 2;
let yRocket = yMax * 0.4;

let xEyeLeft = xRocket - 50;
let xEyeRight = xRocket + 50;
let yEye = yRocket - 10;

let pupilOffset = 0;
let pupilSpeed = 1;
let pupilDirection = 1;

let anglePupil = 0;

// ----------------------
// NUVOLE
let clouds = [];
let numClouds = 8;
let cloudSpeed = 0.3;

// SOLE
let sunBaseRadius = 40;
let sunPulseAmplitude = 15;
let sunPulseSpeed = 0.05;
let sunAngle = 0;

function setup() {
  createCanvas(xMax, 390);
  textSize(14);

  // Inizializza nuvole
  for (let i = 0; i < numClouds; i++) {
    let cx, cy;
    do {
      cx = random(width);
      cy = random(60, yRocket + 80); // Distribuzione anche in mezzo
    } while (cx < 120 && cy < 120); // Evita zona sole

    clouds.push({
      x: cx,
      y: cy,
      size: random(60, 100)
    });
  }
}

function draw() {
  background("#9acef9ff"); // cielo

  // ----------------------
  // SOLE che pulsa
  let sunRadius = sunBaseRadius + sin(sunAngle) * sunPulseAmplitude;
  sunAngle += sunPulseSpeed;

  fill("#FFD700"); // giallo sole
  noStroke();
  ellipse(60, 60, sunRadius * 2);

  // ----------------------
  // NUVOLE che traslano, sotto il ragno
  fill(255); // bianco pieno
  noStroke();
  for (let cloud of clouds) {
    drawCloud(cloud.x, cloud.y, cloud.size);
    cloud.x += cloudSpeed;

    if (cloud.x > width + 50) {
      cloud.x = -100;
      cloud.y = random(60, yRocket + 80);

      // Ricontrolla che non stia sul sole
      while (cloud.x < 120 && cloud.y < 120) {
        cloud.x = random(width);
        cloud.y = random(60, yRocket + 80);
      }

      cloud.size = random(60, 100);
    }
  }

  // ----------------------
  // Debug mouse
  fill(255);
  text("mouseX: " + mouseX + ", mouseY: " + mouseY, 20, 20);

  // ----------------------
  // Zampe ragno
  stroke(10);
  strokeWeight(5);
  noFill();
  curve(200, 100, 12, 190, 122, 206, 137, 1000);
  curve(240, 100, 12, 237, 110, 232, 137, 1000);
  curve(200, 310, 15, 273, 112, 282, 137, 1000);
  curve(200, 300, 30, 327, 119, 295, 200, 1000);
  curve(220, 10, 259, 206, 388, 190, 910, 1000);
  curve(350, 10, 292, 221, 387, 228, 910, 1000);
  curve(290, 10, 294, 252, 380, 272, 900, 1000);
  curve(290, 10, 283, 270, 372, 317, 900, 1000);

  // ----------------------
  // Corpo e occhi ragno
  push();
  fill(0);
  noStroke();
  ellipse(xRocket, yRocket, 200, 200);

  fill(255);
  ellipse(xEyeLeft, yEye, 70, 70);
  ellipse(xEyeRight, yEye, 70, 70);

  fill(0);
  let horizontalRange = 15;
  let radiusPupil = 7;

  let pupilLeftX = xEyeLeft + pupilOffset + cos(anglePupil) * radiusPupil;
  let pupilLeftY = yEye + sin(anglePupil) * radiusPupil;

  let pupilRightX = xEyeRight + pupilOffset + cos(anglePupil + PI) * radiusPupil;
  let pupilRightY = yEye + sin(anglePupil + PI) * radiusPupil;

  ellipse(pupilLeftX, pupilLeftY, 20, 20);
  ellipse(pupilRightX, pupilRightY, 20, 20);

  // Filo
  stroke(0);
  strokeWeight(2);
  line(xRocket, 0, xRocket, yRocket - 100);
  pop();

  // ----------------------
  // Movimento pupille
  anglePupil += 0.1;
  pupilOffset += pupilSpeed * pupilDirection;

  if (pupilOffset > horizontalRange || pupilOffset < -horizontalRange) {
    pupilDirection *= -1;
  }
}

// Disegna una nuvola composta da più ellissi
function drawCloud(x, y, size) {
  ellipse(x, y, size, size * 0.6);
  ellipse(x + size * 0.4, y - 10, size * 0.6, size * 0.4);
  ellipse(x - size * 0.4, y - 10, size * 0.6, size * 0.4);
}
