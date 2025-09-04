const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let keys = {};
let level = 0;
let startTime = Date.now();
let player, gravity, controlsInverted, checkpoint;

const hudLevel = document.getElementById("level");
const hudTime = document.getElementById("time");

const levels = [
  [
    "################",
    "#              #",
    "#      X       #",
    "#    P      G  #",
    "################"
  ],
  [
    "################",
    "#          V   #",
    "#   C   P   G  #",
    "#   #######    #",
    "################"
  ],
  [
    "################",
    "#    I     T   #",
    "#   P      G   #",
    "#              #",
    "################"
  ]
];

function loadLevel(n) {
  let map = levels[n];
  player = {x: 2, y:2, dx:0, dy:0, w:1, h:1, onGround:false};
  gravity = 0.2;
  controlsInverted = false;
  checkpoint = null;
  hudLevel.textContent = n+1;
  startTime = Date.now();
  return map;
}

let map = loadLevel(level);

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  let size = 32;
  for (let y=0; y<map.length; y++) {
    for (let x=0; x<map[y].length; x++) {
      let tile = map[y][x];
      if (tile === "#") {
        ctx.fillStyle="gray";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "G") {
        ctx.fillStyle="lime";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "X") {
        ctx.fillStyle="red";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "C") {
        ctx.fillStyle="yellow";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "V") {
        ctx.fillStyle="cyan";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "I") {
        ctx.fillStyle="magenta";
        ctx.fillRect(x*size,y*size,size,size);
      }
      if (tile === "T") {
        ctx.fillStyle="white";
        ctx.fillRect(x*size,y*size,size,size);
      }
    }
  }
  ctx.fillStyle="orange";
  ctx.fillRect(player.x*size,player.y*size,size,size);
}

function update() {
  let size = 32;
  let left = keys["ArrowLeft"]||keys["a"];
  let right = keys["ArrowRight"]||keys["d"];
  let jump = keys["ArrowUp"]||keys["w"]||keys[" "];
  let moveSpeed = 0.1;

  if (controlsInverted) { [left,right] = [right,left]; }

  if (left) player.dx=-moveSpeed;
  if (right) player.dx=moveSpeed;

  player.dy += gravity;

  if (jump && player.onGround) {
    player.dy = -5*gravity*50;
    player.onGround=false;
  }

  player.x += player.dx;
  player.y += player.dy;

  if (player.dx>0) player.dx*=0.9;
  if (player.dx<0) player.dx*=0.9;

  player.onGround=false;

  for (let y=0; y<map.length; y++) {
    for (let x=0; x<map[y].length; x++) {
      let tile = map[y][x];
      if (tile!==" ") {
        let tx = x, ty = y;
        if (player.x < tx+1 && player.x+player.w > tx &&
            player.y < ty+1 && player.y+player.h > ty) {
          if (tile==="#") {
            player.y=ty-1;
            player.dy=0;
            player.onGround=true;
          }
          if (tile==="G") {
            level++;
            if (level>=levels.length) {
              alert("Você venceu!");
              level=0;
            }
            map=loadLevel(level);
          }
          if (tile==="X") {
            alert("Game Over!");
            if (checkpoint) { player.x=checkpoint.x; player.y=checkpoint.y; }
            else map=loadLevel(level);
          }
          if (tile==="C") {
            checkpoint={x:player.x,y:player.y};
          }
          if (tile==="V") {
            gravity*=-1;
          }
          if (tile==="I") {
            // invisível, não colide mas enganador
          }
          if (tile==="T") {
            player.x=1; player.y=1;
          }
        }
      }
    }
  }
}

function loop() {
  update();
  draw();
  hudTime.textContent = Math.floor((Date.now()-startTime)/1000);
  requestAnimationFrame(loop);
}

window.addEventListener("keydown",(e)=>{keys[e.key]=true;});
window.addEventListener("keyup",(e)=>{keys[e.key]=false;});
loop();
