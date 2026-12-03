const canvas = document.getElementById('playScreen');
const ctx = canvas.getContext('2d');
let elipse_locations = []; // list of elipses
let popupSpeed = 1000; // speed of new photo
let popuptimer; // variable to hold the interval ID
let staytimer = 3000; // time to display each photo



function drawEllipse(ctx, x, y, radiusX, radiusY) {
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, 2 * Math.PI);
    ctx.fill();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;  // Set canvas width to window width
    canvas.height = window.innerHeight;  // Set canvas height to window height
    let elipse_r_x = (canvas.width) / 14; // radiusX von elipse
    let elipse_r_y = ((canvas.width) / 14) / 2; //radiusY von elipse
    elipse_locations = [
        { x: canvas.width * 0.2, y: canvas.height * 0.2, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.2, y: canvas.height * 0.5, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.2, y: canvas.height * 0.8, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.5, y: canvas.height * 0.2, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.5, y: canvas.height * 0.5, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.5, y: canvas.height * 0.8, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.8, y: canvas.height * 0.2, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.8, y: canvas.height * 0.5, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
        { x: canvas.width * 0.8, y: canvas.height * 0.8, radiusX: elipse_r_x, radiusY: elipse_r_y, photo: null, timeleft: 0, color: null, points: 0 },
    ];
    drawGame();
}


function drawGame() {

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas
    for (let i = 0; i < elipse_locations.length; i++) {
        drawEllipse(ctx, elipse_locations[i].x, elipse_locations[i].y, elipse_locations[i].radiusX, elipse_locations[i].radiusY);
        if (elipse_locations[i].photo !== null) {
            if(elipse_locations[i].color !== null){
                ctx.shadowColor = elipse_locations[i].color
                ctx.shadowBlur = 20
            }
            ctx.drawImage(elipse_locations[i].photo, elipse_locations[i].x - 1.6 * elipse_locations[i].radiusX, elipse_locations[i].y - 4 * elipse_locations[i].radiusY, elipse_locations[i].radiusX * 3, elipse_locations[i].radiusX * 3);
            ctx.shadowBlur = 0
        }

    }
}

function randomBorder(i) {
    let r = Math.random();
    if (r > 0.45) {
        elipse_locations[i].color = null;
        elipse_locations[i].points = 1;
    }
    else if (r > 0.10) {
        elipse_locations[i].color = 'green';
        elipse_locations[i].points = 2;
    }
    else if (r > 0.025) {
        elipse_locations[i].color = 'purple';
        elipse_locations[i].points = 5;
    }
    else {
        elipse_locations[i].color = 'gold';
        elipse_locations[i].points = 10;
    }

}

function showRandomImage() {
    let empty = [];
    for (let i = 0; i < elipse_locations.length; i++){
        if(elipse_locations[i].photo == null){
            empty.push(i);
        }
    }

    let emptyposition = Math.floor(Math.random() * empty.length);
    let position = empty[emptyposition];
    elipse_locations[position].photo = images[Math.floor(Math.random() * images.length)];
    elipse_locations[position].timeleft = staytimer;
    if (mode == 2){
        randomBorder(position);
    }
    else {
        elipse_locations[position].color= null;
        elipse_locations[position].points = 1;
    }
    for (let i = 0; i < elipse_locations.length; i++) {
        if (elipse_locations[i].photo != null) {
            elipse_locations[i].timeleft = elipse_locations[i].timeleft - popupSpeed;
        }
    }
    for (let i = 0; i < elipse_locations.length; i++) {
        if (elipse_locations[i].timeleft <= 0) {
            elipse_locations[i].photo = null;
        }
    }
    drawGame();
}


// Images

let images = [];
let imageUrls = [
    'img/ucitelji/1.png',
    'img/ucitelji/2.png',
    'img/ucitelji/3.png',
    'img/ucitelji/4.png',
    'img/ucitelji/5.png',
    'img/ucitelji/6.png',
    'img/ucitelji/7.png',
    'img/ucitelji/8.png',
    'img/ucitelji/9.png',
    'img/ucitelji/10.png',
    'img/ucitelji/11.png',
    'img/ucitelji/12.png',
];

//load images

for (let i = 0; i < imageUrls.length; i++) {
    let img = new Image();
    img.src = imageUrls[i];
    images.push(img);

}


// start stopping the game

function startGame() {
    score = 0;
    clearInterval(popuptimer);
    popuptimer = setInterval(showRandomImage, popupSpeed);
    running = true;
}
function stopGame() {
    clearInterval(popuptimer);
    for (let i = 0; i < elipse_locations.length; i++) {
        elipse_locations[i].photo = null;
    }
    drawGame();
    running = false;
}

// Click

function onCanvasClick(event) {
    if (!running) {
        return; // If the game is not running, ignore clicks
    }
    //console.log(event.offsetX, event.offsetY);
    for (let i = 0; i < elipse_locations.length; i++) {
        if (elipse_locations[i].photo == null) {
            continue;
        }
        else {
            let imgsize = elipse_locations[i].radiusX * 3;
            let x1 = elipse_locations[i].x - 1.6 * elipse_locations[i].radiusX;  // levi rob
            let x2 = x1 + imgsize;                                                // desni rob
            let y1 = elipse_locations[i].y - 4 * elipse_locations[i].radiusY;     // zgornji rob
            let y2 = y1 + imgsize;                                                // spodnji rob
            if ((x1 < event.offsetX && event.offsetX < x2) && (y1 < event.offsetY && event.offsetY < y2)) {
                //console.log("Clicked in");
                elipse_locations[i].photo = null;
                score += elipse_locations[i].points;
                console.log(score);
                drawGame();
                updateHud();
                //console.log(elipse_locations[i].photo);

            }
        }
    }
}



resizeCanvas();
window.addEventListener('resize', resizeCanvas);
canvas.addEventListener('click', onCanvasClick);