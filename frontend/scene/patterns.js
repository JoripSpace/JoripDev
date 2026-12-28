// 각 그림은 (너비, 높이) → (시간) → (x, y) → 밝기 0~1
const clamp=v=>Math.max(0,Math.min(1,v))
const ball=(w,h)=>t=>{
 const r=h*.38,cx=w/2,cy=h*.47,lx=Math.cos(t*.7)*.75,ly=-.45,lz=Math.sin(t*.7)*.3+.55
 return (x,y)=>{
  const u=(x-cx)/r,v=(y-cy)/r,q=u*u+v*v
  if(q<1){const z=Math.sqrt(1-q);return clamp((u*lx+v*ly+z*lz)*.95+.06)}
  const s=((x-cx+lx*24)/(r*1.05))**2+((y-h*.93)/(r*.13))**2
  return y>h*.8?(s<1?.12:.72):.9-y/h*.25
 }
}
const hills=(w,h)=>t=>{
 const ridge=[0,1,2,3].map(k=>Float32Array.from({length:w},(_,x)=>h*(.38+k*.16)+Math.sin(x*.028*(1+k*.4)+t*(.12+k*.16)+k*2)*h*.07+Math.sin(x*.071+t*(.2+k*.2)+k)*h*.03))
 return (x,y)=>{
  for(let k=3;k>=0;k--)if(y>ridge[k][x])return clamp(.06+(3-k)*.2+(y-ridge[k][x])/h*.45)
  const d=Math.hypot(x-w*.7,y-h*.24);return d<h*.13?1:.72-y/h*.3
 }
}
const ripple=(w,h)=>t=>(x,y)=>{
 const a=Math.hypot(x-w*.32,(y-h*.4)*1.6),b=Math.hypot(x-w*.75,(y-h*.7)*1.6)
 return .5+Math.sin(a*.34-t*3)*22/(a+44)+Math.sin(b*.34-t*3)*22/(b+44)
}
const tunnel=(w,h)=>t=>(x,y)=>{
 const u=x-w/2-Math.sin(t*.6)*18,v=y-h/2-Math.cos(t*.5)*10,d=Math.hypot(u,v)+1,a=Math.atan2(v,u)
 return clamp((Math.sin(900/d+t*3.2)*Math.sin(a*8+t*.4)>0?.95:.25)*Math.min(1,d/46))
}
const cubes=(w,h)=>t=>{
 const R=21,W=R*Math.sqrt(3),H=R*1.5
 return (x,py)=>{
  const y=py+t*6;let near=1e9,dx=0,dy=0,id=0
  for(let row=Math.floor(y/H)-1;row<=Math.floor(y/H)+2;row++){
   const off=(row&1)*W/2,col=Math.round((x-off)/W)
   for(let c=col-1;c<=col+1;c++){const u=x-off-c*W,v=y-row*H,d=u*u+v*v;if(d<near){near=d;dx=u;dy=v;id=row*7+c*3}}
  }
  const a=Math.atan2(dy,dx),flip=Math.sin(id*2.1+t*.9)>.55?.22:0
  return a>-2.618&&a<-.5236?.97-flip:a>=-.5236&&a<1.5708?.08+flip:.52
 }
}
const city=(w,h)=>{
 const towers=Array.from({length:15},(_,i)=>({x:i*w/14-6,w:9+(i*37%9),h:h*(.28+(i*53%47)/100)}))
 return t=>(x,y)=>{
  for(let i=towers.length-1;i>=0;i--){const b=towers[i],u=x-b.x,v=h*.9-y;if(u>=0&&u<b.w&&v>=0&&v<b.h){const c=u>>2,r=v>>2;return (u&3)>1&&(v&3)>1&&Math.sin(i*91+c*37+r*61+Math.floor(t*.6+i))>.1?1:.08}}
  if(y>=h*.9)return (x+t*30)%34<16&&y>h*.95&&y<h*.97?1:.22
  return .35+y/h*.5+(Math.hypot(x-w*.2,y-h*.2)<11?1:0)
 }
}
export const patterns=[city,cubes,ball,tunnel,hills,ripple]
