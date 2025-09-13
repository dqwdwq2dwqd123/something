// The full love letter text (customize freely)
const FULL_TEXT = `Hey Poopdicorn,\n\nI want to start by saying I'm sorry, I've done nothing this whole day other than ponder poop and reflect, on my mistakes and how to correct them, It's not fair on you darling.\n\nYou are my escape darling, I want to be yours, I want to make you feel good and make you feel better about yourself. I want to be there for you always, when you aren't feeling 100% poop I will be that remaining percent. I will charge you up and refuel you after a long day, you're my person darling, my everything, my ride or die poop, it's always been you darling, now and forever.\n\nI want us darling, We are in this for the long haul poop, it's me and you till the end of time and nothing will ever change that,\n\nI just want to bake it up to you and make this right.\n\nI don't expect everything to be fixed by words alone, but I pinky promise to do better. To listen, to learn, and to show you every day that you are my priority and that you deserve the world beautiful.\n\nI want to spend the rest of my days, making you smile darling, taking care of you, making you feel loved, seen, and understood.\n\nWe are going to take this darling and toss it into the bottom of the ocean/volcanoe/into space, we will get through this beautiful, together.\n\nI'm sorry poop.\n\nI love you more than anything ever darling.\n\n— Your Squishy 🤍.`;

const openBtn = document.getElementById('openBtn');
const letter = document.getElementById('loveLetter');
const typedEl = document.getElementById('typed');
const letterInner = document.querySelector('.letter-inner');

let typingInProgress = false;

function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

async function typeText(target, text){
  typingInProgress = true;
  target.textContent = '';
  letter.classList.add('show');
  for (let i=0;i<text.length;i++){
    const ch = text[i];
    target.textContent += ch;
    if (ch === '\n') await sleep(220);
    else if (ch === ',' || ch === '-') await sleep(40 + Math.random()*90);
    else if (ch === '.' || ch === '!' || ch === '?') await sleep(120 + Math.random()*200);
    else await sleep(18 + Math.random()*28);
  }
  typingInProgress = false;
  letterInner.animate([
    { transform: 'translateY(0) scale(1)' },
    { transform: 'translateY(-6px) scale(1.01)' },
    { transform: 'translateY(0) scale(1)' }
  ],{ duration: 900, easing: 'ease-out' });
}

openBtn.addEventListener('click', async function(){
  if (typingInProgress) return;
  openBtn.disabled = true;
  openBtn.textContent = 'Writing...';
  await sleep(300);
  await typeText(typedEl, FULL_TEXT);
  openBtn.textContent = 'Done';
  setTimeout(()=>{openBtn.style.opacity = '.7'}, 600);
  try{ createTinyConfetti(); }catch(e){}
});

function createTinyConfetti(){
  const w=window.innerWidth,h=window.innerHeight;
  const cvs = document.createElement('canvas');
  cvs.style.position='fixed';cvs.style.left=0;cvs.style.top=0;cvs.style.pointerEvents='none';cvs.width=w;cvs.height=h;document.body.appendChild(cvs);
  const ctx=cvs.getContext('2d');
  const pieces=[];
  const colors=['#ff4d6d','#ff94af','#ffc1d9','#ffe5ec','#ffd6e0'];
  for(let i=0;i<80;i++){
    pieces.push({x:Math.random()*w,y:-Math.random()*h*0.2,vx:(Math.random()-0.5)*3,vy:2+Math.random()*4,size:2+Math.random()*4,angle:Math.random()*Math.PI*2, color:colors[Math.floor(Math.random()*colors.length)]})
  }
  let t=0;
  function render(){
    ctx.clearRect(0,0,w,h);
    for(const p of pieces){
      p.x+=p.vx;p.y+=p.vy;p.angle+=0.1;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.angle);
      ctx.fillStyle=p.color;
      ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
      ctx.restore();
    }
    t++;
    if(t<220) requestAnimationFrame(render); else cvs.remove()
  }
  render();
}

document.addEventListener('keydown', (e)=>{
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === openBtn) {
    e.preventDefault(); openBtn.click();
  }
});
