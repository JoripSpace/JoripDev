import {patterns} from './patterns.js'
import {startGame} from './game.js'

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16)
const INK=[27,22,48],PAPER=[255,255,255]

// 작업물 창의 그림: 밝기를 계산한 뒤 점의 많고 적음으로만 표현한다.
const arts=[...document.querySelectorAll('[data-art]')].map((canvas,i)=>{
 const context=canvas.getContext('2d'),{width:w,height:h}=canvas
 return {win:canvas.closest('.win'),context,w,h,image:context.createImageData(w,h),shade:patterns[Number(canvas.dataset.art)%patterns.length](w,h)}
})
function draw({context,w,h,image,shade},t){
 const {data}=image,light=shade(t)
 for(let y=0,p=0;y<h;y++)for(let x=0;x<w;x++,p+=4){
  const c=light(x,y)>BAYER[(y&3)*4+(x&3)]?PAPER:INK
  data[p]=c[0];data[p+1]=c[1];data[p+2]=c[2];data[p+3]=255
 }
 context.putImageData(image,0,0)
}
arts.forEach((a,i)=>draw(a,1.5+i*.4))

const game=startGame(document.querySelector('#game'),document.querySelector('#score'))
let last=0,running=false
function loop(now){
 const shown=arts.filter(a=>a.win&&!a.win.hidden),play=!document.querySelector('#w-game').hidden
 if(document.hidden||(!shown.length&&!play)){running=false;return}
 if(play)game.step(now)
 if(!calm&&now-last>80){last=now;shown.forEach(a=>draw(a,now/1000))}
 requestAnimationFrame(loop)
}
function wake(){if(!running){running=true;requestAnimationFrame(loop)}}
addEventListener('os',event=>{if(event.detail.id==='game'&&!event.detail.open)game.pause();wake()})
document.addEventListener('visibilitychange',wake)
