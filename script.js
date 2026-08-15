const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let W;
let H;
let cx;
let cy;
let scale;

let points = [];
let lineNumber = 0;

// Number of lines in final heart
const TOTAL_LINES = 1200;

// Exactly ONE new line per frame
const LINES_PER_FRAME = 1;


// =====================================
// SETUP
// =====================================

function setup() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    W = window.innerWidth;
    H = window.innerHeight;

    canvas.width = W * dpr;
    canvas.height = H * dpr;

    canvas.style.width = W + "px";
    canvas.style.height = H + "px";

    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );

    cx = W / 2;
    cy = H / 2;

    scale = Math.min(W, H) * 0.018;

    createHeartPoints();

    lineNumber = 0;

    // Black background
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
}


// =====================================
// SAME MATHEMATICAL HEART
// =====================================

function heart(t) {

    const x =
        16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    return {
        x: cx + x * scale,
        y: cy - y * scale
    };
}


// =====================================
// CREATE HEART EDGE POINTS
// =====================================

function createHeartPoints() {

    points = [];

    for (let i = 0; i < TOTAL_LINES; i++) {

        const t =
            (Math.PI * 2 * i) /
            TOTAL_LINES;

        points.push(
            heart(t)
        );
    }
}


// =====================================
// DRAW ONE LINE
// =====================================

function drawOneLine(point) {

    ctx.beginPath();

    // Every line starts from center
    ctx.moveTo(cx, cy);

    // Every line ends at next heart point
    ctx.lineTo(point.x, point.y);

    ctx.strokeStyle =
        "rgba(255, 40, 165, 0.55)";

    ctx.lineWidth = 0.8;

    ctx.shadowColor =
        "#ff1493";

    ctx.shadowBlur = 5;

    ctx.stroke();

    ctx.shadowBlur = 0;
}


// =====================================
// CENTER GLOW
// =====================================

function drawCenter() {

    const glow =
        ctx.createRadialGradient(
            cx,
            cy,
            0,
            cx,
            cy,
            20
        );

    glow.addColorStop(
        0,
        "rgba(255, 80, 190, 1)"
    );

    glow.addColorStop(
        0.4,
        "rgba(255, 20, 147, 0.5)"
    );

    glow.addColorStop(
        1,
        "rgba(255, 20, 147, 0)"
    );

    ctx.fillStyle = glow;

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        20,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


// =====================================
// ANIMATION
// =====================================

function animate() {

    /*
       IMPORTANT:
       Canvas is NOT cleared here.

       Therefore:
       Line 1 stays.
       Line 2 gets added.
       Line 3 gets added.
       Line 4 gets added.
       ...
    */

    if (lineNumber < points.length) {

        // ONLY ONE LINE
        drawOneLine(
            points[lineNumber]
        );

        lineNumber++;
    }

    drawCenter();

    if (lineNumber < points.length) {

        requestAnimationFrame(animate);

    } else {

        // Finished heart stays visible
        drawCenter();
    }
}


// =====================================
// START
// =====================================

setup();
animate();


// =====================================
// RESIZE
// =====================================

window.addEventListener(
    "resize",
    () => {
        setup();
        animate();
    }
);
          
