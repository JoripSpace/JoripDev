export function startGame(canvas,label){
 const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height,COLS=10,ROWS=5,BW=30,BH=12,PAD=48
 const COLORS=['#ffe14d','#ff9d7a','#fff','#b9aef5','#7ae0ff']
 let bricks,ball,paddle=W/2,score=0,state='ready',last=0,left=false,right=false
 const reset=()=>{bricks=Array.from({length:COLS*ROWS},(_,i)=>({x:10+(i%COLS)*BW,y:26+Math.floor(i/COLS)*(BH+3),c:COLORS[Math.floor(i/COLS)],on:true}));ball={x:W/2,y:H-40,vx:88,vy:-128};score=0}
 const paint=()=>{
  c.fillStyle='#1b1630';c.fillRect(0,0,W,H)
  bricks.forEach(b=>{if(b.on){c.fillStyle=b.c;c.fillRect(b.x+1,b.y,BW-2,BH)}})
  c.fillStyle='#fff';c.fillRect(Math.round(paddle-PAD/2),H-20,PAD,6);c.fillRect(Math.round(ball.x)-3,Math.round(ball.y)-3,7,7)
 }
 const start=()=>{if(state==='play')return;if(state!=='pause')reset();state='play';last=0;label.textContent=score+'점'}
 const end=text=>{state='over';label.textContent=text}
 const at=e=>{const r=canvas.getBoundingClientRect();paddle=Math.max(PAD/2,Math.min(W-PAD/2,(e.clientX-r.left)/r.width*W))}
 canvas.addEventListener('pointermove',at)
 canvas.addEventListener('pointerdown',e=>{at(e);canvas.setPointerCapture(e.pointerId);start()})
 canvas.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')left=true;else if(e.key==='ArrowRight')right=true;else if(e.key!==' '&&e.key!=='Enter')return
  e.preventDefault();start()
 })
 canvas.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')left=false;if(e.key==='ArrowRight')right=false})
 reset();paint()
 return {
  pause(){if(state==='play'){state='pause';label.textContent='화면을 눌러 이어서 하세요'}},
  step(now){
   if(state!=='play')return
   const d=Math.min(.033,(now-(last||now))/1000);last=now
   if(left)paddle=Math.max(PAD/2,paddle-260*d);if(right)paddle=Math.min(W-PAD/2,paddle+260*d)
   ball.x+=ball.vx*d;ball.y+=ball.vy*d
   if(ball.x<4){ball.x=4;ball.vx=Math.abs(ball.vx)}if(ball.x>W-4){ball.x=W-4;ball.vx=-Math.abs(ball.vx)}
   if(ball.y<4){ball.y=4;ball.vy=Math.abs(ball.vy)}
   if(ball.vy>0&&ball.y>H-24&&ball.y<H-12&&Math.abs(ball.x-paddle)<PAD/2+4){const s=Math.min(270,Math.hypot(ball.vx,ball.vy)*1.03),a=(ball.x-paddle)/(PAD/2)*1.05;ball.vx=Math.sin(a)*s;ball.vy=-Math.cos(a)*s}
   const hit=bricks.find(b=>b.on&&ball.x>b.x-3&&ball.x<b.x+BW+3&&ball.y>b.y-3&&ball.y<b.y+BH+3)
   if(hit){hit.on=false;score+=10;const side=Math.min(Math.abs(ball.x-hit.x),Math.abs(ball.x-hit.x-BW))<Math.min(Math.abs(ball.y-hit.y),Math.abs(ball.y-hit.y-BH));if(side)ball.vx*=-1;else ball.vy*=-1;label.textContent=score+'점'}
   if(bricks.every(b=>!b.on))end('모두 깼습니다! 화면을 누르면 다시 시작합니다')
   else if(ball.y>H+8)end(score+'점입니다. 화면을 누르면 다시 시작합니다')
   paint()
  },
 }
}
