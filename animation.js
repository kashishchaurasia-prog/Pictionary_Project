// Canvas setup
const canvas = document.getElementById('animationCanvas');
const ctx = canvas.getContext('2d');

// Animation state
let animationFrame;
let isPlaying = false;
let currentScene = 0;
let sceneProgress = 0;
const sceneDuration = 45; // frames per scene (30 seconds total / 10 scenes * 60fps = ~18 frames, using 45 for 3 sec each)

// Scene descriptions
const sceneDescriptions = [
    "Little Emma is helping mom by dusting the living room...",
    "She reaches up to dust near the beautiful vase on the shelf...",
    "Oh no! Her elbow accidentally bumps the vase!",
    "The vase falls and shatters on the floor...",
    "Emma is shocked and worried about what happened.",
    "Mom hears the crash and comes to see what's wrong.",
    "Mom sees Emma is safe and they talk about the accident.",
    "Together, they carefully clean up the pieces.",
    "Mom hugs Emma and reminds her that accidents happen.",
    "The End - Remember: Things can be replaced, but people are precious!"
];

// Button controls
document.getElementById('playBtn').addEventListener('click', play);
document.getElementById('pauseBtn').addEventListener('click', pause);
document.getElementById('restartBtn').addEventListener('click', restart);

function play() {
    if (!isPlaying) {
        isPlaying = true;
        animate();
    }
}

function pause() {
    isPlaying = false;
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
}

function restart() {
    currentScene = 0;
    sceneProgress = 0;
    updateSceneText();
    if (!isPlaying) {
        drawScene();
    }
}

function updateSceneText() {
    document.getElementById('sceneText').textContent = sceneDescriptions[currentScene] || sceneDescriptions[sceneDescriptions.length - 1];
}

// Main animation loop
function animate() {
    if (!isPlaying) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawScene();
    
    sceneProgress++;
    
    if (sceneProgress >= sceneDuration) {
        sceneProgress = 0;
        currentScene++;
        updateSceneText();
        
        if (currentScene >= sceneDescriptions.length) {
            currentScene = sceneDescriptions.length - 1;
            pause();
            return;
        }
    }
    
    animationFrame = requestAnimationFrame(animate);
}

// Drawing functions
function drawScene() {
    // Background - living room
    drawBackground();
    
    switch(currentScene) {
        case 0:
            drawScene1(); // Emma dusting
            break;
        case 1:
            drawScene2(); // Emma reaching near vase
            break;
        case 2:
            drawScene3(); // Bumping the vase
            break;
        case 3:
            drawScene4(); // Vase falling and breaking
            break;
        case 4:
            drawScene5(); // Emma worried
            break;
        case 5:
            drawScene6(); // Mom entering
            break;
        case 6:
            drawScene7(); // Mom and Emma talking
            break;
        case 7:
            drawScene8(); // Cleaning together
            break;
        case 8:
            drawScene9(); // Hugging
            break;
        case 9:
            drawScene10(); // The end
            break;
    }
}

function drawBackground() {
    // Floor
    ctx.fillStyle = '#d4a574';
    ctx.fillRect(0, 450, 800, 150);
    
    // Wall
    ctx.fillStyle = '#e8d5b7';
    ctx.fillRect(0, 0, 800, 450);
    
    // Window
    ctx.fillStyle = '#87ceeb';
    ctx.fillRect(550, 80, 180, 160);
    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 4;
    ctx.strokeRect(550, 80, 180, 160);
    ctx.beginPath();
    ctx.moveTo(640, 80);
    ctx.lineTo(640, 240);
    ctx.moveTo(550, 160);
    ctx.lineTo(730, 160);
    ctx.stroke();
    
    // Sun through window
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(640, 130, 25, 0, Math.PI * 2);
    ctx.fill();
}

function drawShelf() {
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(100, 200, 250, 15);
    
    // Shelf support
    ctx.fillRect(130, 215, 10, 30);
    ctx.fillRect(310, 215, 10, 30);
}

function drawVase(x, y, rotation = 0, broken = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    
    if (!broken) {
        // Intact vase
        ctx.fillStyle = '#4169e1';
        ctx.beginPath();
        ctx.moveTo(-15, -40);
        ctx.quadraticCurveTo(-25, -30, -25, 0);
        ctx.lineTo(-20, 40);
        ctx.lineTo(20, 40);
        ctx.lineTo(25, 0);
        ctx.quadraticCurveTo(25, -30, 15, -40);
        ctx.closePath();
        ctx.fill();
        
        // Vase pattern
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        for (let i = -30; i < 40; i += 15) {
            ctx.beginPath();
            ctx.arc(0, i, 10, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    
    ctx.restore();
}

function drawBrokenVase(x, y) {
    ctx.fillStyle = '#4169e1';
    
    // Broken pieces
    const pieces = [
        {x: x - 20, y: y + 10, w: 25, h: 15, rot: -0.3},
        {x: x + 15, y: y + 5, w: 30, h: 20, rot: 0.4},
        {x: x - 5, y: y + 25, w: 20, h: 15, rot: 0.1},
        {x: x + 25, y: y + 30, w: 15, h: 18, rot: -0.2}
    ];
    
    pieces.forEach(piece => {
        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rot);
        ctx.fillRect(-piece.w/2, -piece.h/2, piece.w, piece.h);
        ctx.restore();
    });
}

function drawChild(x, y, armAngle = 0, expression = 'normal') {
    // Body
    ctx.fillStyle = '#ff69b4';
    ctx.fillRect(x - 15, y, 30, 50);
    
    // Head
    ctx.fillStyle = '#ffd0a8';
    ctx.beginPath();
    ctx.arc(x, y - 10, 20, 0, Math.PI * 2);
    ctx.fill();
    
    // Hair
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.arc(x, y - 15, 22, Math.PI, 2 * Math.PI);
    ctx.fill();
    
    // Ponytail
    ctx.fillRect(x - 25, y - 5, 8, 25);
    
    // Eyes
    ctx.fillStyle = '#000';
    if (expression === 'worried') {
        // Worried eyes (curved)
        ctx.beginPath();
        ctx.arc(x - 7, y - 8, 3, 0, Math.PI * 2);
        ctx.arc(x + 7, y - 8, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Worried eyebrows
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 15);
        ctx.lineTo(x - 4, y - 13);
        ctx.moveTo(x + 4, y - 13);
        ctx.lineTo(x + 12, y - 15);
        ctx.stroke();
    } else {
        // Normal eyes
        ctx.beginPath();
        ctx.arc(x - 7, y - 8, 3, 0, Math.PI * 2);
        ctx.arc(x + 7, y - 8, 3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Mouth
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (expression === 'worried') {
        ctx.arc(x, y + 3, 8, 0.2 * Math.PI, 0.8 * Math.PI); // Sad mouth
    } else {
        ctx.arc(x, y, 8, 0, Math.PI); // Smile
    }
    ctx.stroke();
    
    // Arms
    ctx.strokeStyle = '#ffd0a8';
    ctx.lineWidth = 8;
    
    // Left arm
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 10);
    ctx.lineTo(x - 35, y + 25);
    ctx.stroke();
    
    // Right arm (animated)
    ctx.save();
    ctx.translate(x + 15, y + 10);
    ctx.rotate(armAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(20, 15);
    ctx.stroke();
    ctx.restore();
    
    // Legs
    ctx.strokeStyle = '#ff69b4';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 50);
    ctx.lineTo(x - 8, y + 80);
    ctx.moveTo(x + 8, y + 50);
    ctx.lineTo(x + 8, y + 80);
    ctx.stroke();
    
    // Shoes
    ctx.fillStyle = '#000';
    ctx.fillRect(x - 15, y + 80, 14, 8);
    ctx.fillRect(x + 1, y + 80, 14, 8);
}

function drawMother(x, y, expression = 'caring') {
    // Body
    ctx.fillStyle = '#9370db';
    ctx.fillRect(x - 20, y, 40, 60);
    
    // Head
    ctx.fillStyle = '#ffd0a8';
    ctx.beginPath();
    ctx.arc(x, y - 15, 25, 0, Math.PI * 2);
    ctx.fill();
    
    // Hair
    ctx.fillStyle = '#654321';
    ctx.beginPath();
    ctx.arc(x, y - 20, 27, Math.PI, 2 * Math.PI);
    ctx.fill();
    ctx.fillRect(x - 27, y - 20, 54, 15);
    
    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x - 9, y - 13, 3, 0, Math.PI * 2);
    ctx.arc(x + 9, y - 13, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Caring smile
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 5, 10, 0, Math.PI);
    ctx.stroke();
    
    // Arms
    ctx.strokeStyle = '#ffd0a8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(x - 20, y + 15);
    ctx.lineTo(x - 45, y + 35);
    ctx.moveTo(x + 20, y + 15);
    ctx.lineTo(x + 45, y + 35);
    ctx.stroke();
    
    // Legs
    ctx.strokeStyle = '#9370db';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 60);
    ctx.lineTo(x - 10, y + 95);
    ctx.moveTo(x + 10, y + 60);
    ctx.lineTo(x + 10, y + 95);
    ctx.stroke();
    
    // Shoes
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(x - 18, y + 95, 16, 8);
    ctx.fillRect(x + 2, y + 95, 16, 8);
}

function drawDuster(x, y, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    // Handle
    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -30);
    ctx.stroke();
    
    // Duster head
    ctx.fillStyle = '#ffeb3b';
    ctx.beginPath();
    ctx.arc(0, -35, 8, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
}

// Individual scene drawings
function drawScene1() {
    drawShelf();
    drawVase(225, 180);
    
    const armAngle = Math.sin(sceneProgress * 0.1) * 0.3;
    drawChild(300, 350, armAngle);
    drawDuster(340, 340, armAngle);
}

function drawScene2() {
    drawShelf();
    drawVase(225, 180);
    drawChild(250, 350, -0.5);
    drawDuster(290, 320, -0.5);
}

function drawScene3() {
    drawShelf();
    const vaseRotation = Math.min(sceneProgress * 0.02, 0.3);
    drawVase(225 + sceneProgress * 0.2, 180, vaseRotation);
    drawChild(250, 350, -0.3);
    drawDuster(290, 320, -0.3);
}

function drawScene4() {
    drawShelf();
    
    if (sceneProgress < 30) {
        const fallProgress = sceneProgress / 30;
        const vaseY = 180 + fallProgress * 300;
        const vaseRotation = fallProgress * Math.PI * 2;
        drawVase(250, vaseY, vaseRotation);
    } else {
        drawBrokenVase(250, 480);
    }
    
    drawChild(250, 350, 0, 'worried');
}

function drawScene5() {
    drawShelf();
    drawBrokenVase(250, 480);
    drawChild(250, 350, 0, 'worried');
    
    // Hands on face
    ctx.fillStyle = '#ffd0a8';
    ctx.beginPath();
    ctx.arc(240, 330, 8, 0, Math.PI * 2);
    ctx.arc(260, 330, 8, 0, Math.PI * 2);
    ctx.fill();
}

function drawScene6() {
    drawShelf();
    drawBrokenVase(250, 480);
    drawChild(250, 370, 0, 'worried');
    
    const motherX = 600 - Math.min(sceneProgress * 2, 150);
    drawMother(motherX, 350);
}

function drawScene7() {
    drawShelf();
    drawBrokenVase(250, 480);
    drawChild(250, 370, 0, 'worried');
    drawMother(450, 350);
    
    // Speech bubble for mom
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(480, 250, 180, 60, 10);
    ctx.fill();
    ctx.stroke();
    
    // Speech bubble tail
    ctx.beginPath();
    ctx.moveTo(500, 310);
    ctx.lineTo(480, 330);
    ctx.lineTo(520, 310);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    ctx.fillStyle = '#000';
    ctx.font = '14px Arial';
    ctx.fillText("Are you okay?", 495, 270);
    ctx.fillText("Accidents happen,", 490, 290);
    ctx.fillText("sweetie!", 520, 305);
}

function drawScene8() {
    drawShelf();
    drawChild(220, 380, 0.5);
    drawMother(350, 370);
    
    // Broom
    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(280, 480);
    ctx.lineTo(280, 400);
    ctx.stroke();
    
    ctx.fillStyle = '#d2b48c';
    ctx.fillRect(275, 480, 10, 20);
    
    // Dustpan with pieces
    ctx.fillStyle = '#c0c0c0';
    ctx.beginPath();
    ctx.moveTo(400, 490);
    ctx.lineTo(430, 490);
    ctx.lineTo(425, 500);
    ctx.lineTo(405, 500);
    ctx.closePath();
    ctx.fill();
    
    // Broken pieces in dustpan
    ctx.fillStyle = '#4169e1';
    ctx.fillRect(408, 492, 8, 6);
    ctx.fillRect(418, 493, 6, 5);
}

function drawScene9() {
    drawShelf();
    
    // Mom hugging child
    ctx.fillStyle = '#9370db';
    ctx.fillRect(380, 350, 40, 60);
    
    ctx.fillStyle = '#ffd0a8';
    ctx.beginPath();
    ctx.arc(400, 335, 25, 0, Math.PI * 2);
    ctx.fill();
    
    // Hair
    ctx.fillStyle = '#654321';
    ctx.beginPath();
    ctx.arc(400, 330, 27, Math.PI, 2 * Math.PI);
    ctx.fill();
    
    // Child in front
    ctx.fillStyle = '#ff69b4';
    ctx.fillRect(385, 380, 30, 40);
    
    ctx.fillStyle = '#ffd0a8';
    ctx.beginPath();
    ctx.arc(400, 370, 20, 0, Math.PI * 2);
    ctx.fill();
    
    // Happy eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(393, 368, 2, 0, Math.PI * 2);
    ctx.arc(407, 368, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Smile
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(400, 373, 8, 0, Math.PI);
    ctx.stroke();
    
    // Mom's arms around child
    ctx.strokeStyle = '#ffd0a8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(380, 365);
    ctx.quadraticCurveTo(350, 390, 380, 410);
    ctx.moveTo(420, 365);
    ctx.quadraticCurveTo(450, 390, 420, 410);
    ctx.stroke();
    
    // Heart above
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.moveTo(400, 290);
    ctx.bezierCurveTo(400, 280, 410, 275, 415, 285);
    ctx.bezierCurveTo(420, 275, 430, 280, 430, 290);
    ctx.bezierCurveTo(430, 300, 415, 310, 400, 320);
    ctx.bezierCurveTo(385, 310, 370, 300, 370, 290);
    ctx.bezierCurveTo(370, 280, 380, 275, 385, 285);
    ctx.bezierCurveTo(390, 275, 400, 280, 400, 290);
    ctx.fill();
}

function drawScene10() {
    // Clear background with gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 600);
    gradient.addColorStop(0, '#ffeaa7');
    gradient.addColorStop(1, '#74b9ff');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // "The End" text
    ctx.fillStyle = '#2d3436';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('The End', 400, 250);
    
    // Moral
    ctx.font = '24px Arial';
    ctx.fillText('Remember:', 400, 320);
    ctx.fillText('Things can be replaced,', 400, 360);
    ctx.fillText('but people are precious!', 400, 395);
    
    // Happy family silhouette
    ctx.fillStyle = '#636e72';
    ctx.beginPath();
    ctx.arc(350, 500, 30, 0, Math.PI * 2);
    ctx.arc(400, 480, 25, 0, Math.PI * 2);
    ctx.arc(450, 500, 30, 0, Math.PI * 2);
    ctx.fill();
}

// Initialize
updateSceneText();
drawScene();
