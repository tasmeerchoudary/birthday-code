// ====== Customize name here ======
document.getElementById('name').textContent = "Madam";

// ====== Romantic Birthday Messages for Fiancée ======
const lines = [
  "Happy Birthday to the love of my life. 💖",
  "My dear madam, you are not just my today, but all of my tomorrows.",
  "On your special day, I pray that your heart is filled with endless joy, laughter, and love.",
  "Every moment with you is a blessing — and I can’t wait to spend forever with you. 💍"
];

const typeEl = document.getElementById('typewriter');
let typing;

function typeMessage(arr, el, speed = 35) {
  el.textContent = "";
  let line = 0, pos = 0;
  clearInterval(typing);
  typing = setInterval(() => {
    if (line >= arr.length) { clearInterval(typing); return; }
    const text = arr[line];
    el.textContent = arr.slice(0, line).join("\n\n") + (line ? "\n\n" : "") + text.slice(0, pos);
    pos++;
    if (pos > text.length) { pos = 0; line++; }
  }, speed);
}

// ====== Confetti ======
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [], W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize); resize();

function random(min,max){ return Math.random()*(max-min)+min }

function spawnConfetti(count=120) {
  for (let i=0;i<count;i++){
    particles.push({
      x: W/2, y: H/3,
      vx: random(-6,6), vy: random(-10,-2),
      size: random(6,12), color:`hsl(${random(0,360)},85%,60%)`,
      life: 120
    });
  }
  if (!anim) animate();
}

let anim;
function animate(){
  anim = requestAnimationFrame(animate);
  ctx.clearRect(0,0,W,H);
  for (let i=particles.length-1;i>=0;i--){
    const p=particles[i];
    p.vy+=0.2; p.x+=p.vx; p.y+=p.vy; p.life--;
    ctx.fillStyle=p.color;
    ctx.fillRect(p.x,p.y,p.size,p.size*0.6);
    if(p.life<=0||p.y>H)particles.splice(i,1);
  }
  if(particles.length===0){cancelAnimationFrame(anim);anim=null;}
}

// ====== Buttons ======
document.getElementById('celebrateBtn').addEventListener('click',()=>{
  typeMessage(lines,typeEl);
  spawnConfetti(150);
});

document.getElementById('playAgainBtn').addEventListener('click',()=>{
  typeEl.textContent="";
  typeMessage(lines,typeEl);
  spawnConfetti(100);
});
