const $=(s,root=document)=>root.querySelector(s)
const $$=(s,root=document)=>[...root.querySelectorAll(s)]
const site=(()=>{try{return JSON.parse($('#site-data').textContent)}catch(error){console.error(error);return {boards:{},form:null}}})()

function el(tag,props={},...children){
 const node=document.createElement(tag)
 for(const [key,value] of Object.entries(props)){
  if(key in node)node[key]=value
  else node.setAttribute(key,value)
 }
 node.append(...children.filter(child=>child!=null))
 return node
}

// 신청 양식: 항목은 관리자에서 바꾼 그대로 그린다.
const choose=(()=>{
 const form=$('#form'),notice=$('#notice'),result=$('#result'),data=site.form
 if(!data){notice.textContent='지금은 온라인 신청을 받지 않습니다. 전화로 문의해 주세요.';return ()=>{}}
 const name=field=>field.label+(field.required?'':' (선택)')
 const pickers=new Map()
 const picker=field=>{
  const hidden=el('input',{type:'hidden',name:field.key})
  const buttons=field.options.map(option=>el('button',{type:'button','aria-pressed':'false',textContent:option,onclick:()=>set(hidden.value===option&&!field.required?'':option)}))
  const set=value=>{hidden.value=value;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===value)));form.dispatchEvent(new Event('input'))}
  pickers.set(field.key,value=>{if(field.options.includes(value))set(value)})
  return el('div',{className:'pick',role:'group','aria-label':field.label},el('span',{textContent:name(field)}),el('div',{},...buttons),hidden)
 }
 const text=field=>{
  const input=el(field.type==='textarea'?'textarea':'input',{name:field.key,required:field.required})
  if(field.type==='textarea')input.rows=3
  else input.type=field.type
  return el('label',{className:field.type==='textarea'?'write wide':'write'},el('span',{textContent:name(field)}),input)
 }
 $('#fields').replaceChildren(...data.fields.map(field=>field.type==='select'?picker(field):text(field)))
 $('#consent+span').textContent=data.consentText
 form.hidden=false
 let key=crypto.randomUUID()
 form.addEventListener('input',()=>{key=crypto.randomUUID();result.textContent=''})
 form.addEventListener('submit',async event=>{
  event.preventDefault()
  const values=Object.fromEntries(new FormData(form))
  const missing=data.fields.find(field=>field.type==='select'&&field.required&&!values[field.key])
  if(missing){result.textContent=`'${missing.label}'에서 하나를 골라 주세요.`;return}
  const button=$('button[type=submit]',form)
  button.disabled=true
  result.textContent='보내는 중입니다.'
  try{
   const res=await fetch('/api/cms/v1/forms/consultation/submissions',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({version:data.version,consent:$('#consent').checked,values})})
   if(!res.ok||!(await res.json()).ok)throw Error('submit '+res.status)
   form.reset()
   $$('.pick input',form).forEach(input=>{input.value=''})
   $$('.pick button',form).forEach(b=>b.setAttribute('aria-pressed','false'))
   key=crypto.randomUUID()
   result.textContent=form.dataset.done
  }catch(error){
   console.error(error)
   result.textContent='접수됐는지 확인하지 못했습니다. 내용을 확인하고 다시 보내 주세요.'
  }finally{button.disabled=false}
 })
 return (field,value)=>pickers.get(field)?.(value)
})()

// ── 컴퓨터 ─────────────────────────────────────────────
const hero=$('#hero'),os=$('#os'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
document.documentElement.classList.add('live')
const inside=()=>hero.classList.contains('on')
let layer=10,opened=0
let toured=false
function enter(tour){if(inside())return;hero.classList.add('on');if(scrollY)scrollTo({top:0,behavior:calm?'auto':'smooth'})
 if(tour&&!toured&&innerWidth>900){toured=true;[3,0].forEach((id,i)=>setTimeout(()=>{if(inside())openWin(id,$(`[data-open="${id}"]`,os))},1100+i*420))}}
function leave(){hero.classList.remove('on');$$('.win:not(.hello)',os).forEach(w=>{w.hidden=true});dispatchEvent(new CustomEvent('os',{detail:{}}))}
$('#enter').addEventListener('click',()=>enter(true))
$('#leave').addEventListener('click',leave)
os.addEventListener('click',e=>{if(!inside()&&!e.target.closest('a,button'))enter(true)})

const clock=$('#clock'),tick=()=>{clock.textContent=new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'})}
tick();setInterval(tick,20000)

// 창 열기: 아이콘에서 창 자리까지 점선 네모가 커진다.
function trace(from,to){
 if(calm||!from||!os.animate)return
 const base=os.getBoundingClientRect(),k=base.width/os.offsetWidth||1,a=from.getBoundingClientRect(),b=to.getBoundingClientRect()
 for(let i=0;i<5;i++){
  const box=el('i',{className:'trace'});os.append(box)
  const at=r=>({left:(r.left-base.left)/k+'px',top:(r.top-base.top)/k+'px',width:r.width/k+'px',height:r.height/k+'px'})
  box.animate([at(a),at(b)],{duration:260,delay:i*34,easing:'steps(7)',fill:'both'}).onfinish=()=>box.remove()
 }
}
function openWin(id,from){
 const win=$('#w-'+id);if(!win)return false
 enter()
 const fresh=win.hidden
 win.hidden=false;win.style.zIndex=++layer
 if(fresh){
  if(!win.style.left&&os.offsetWidth>900){
   const n=opened++%5,free=os.offsetWidth-win.offsetWidth-250
   win.style.left=Math.round(220+Math.max(0,free)*(.92-n*.17))+'px'
   win.style.top=Math.round(74+n*38)+'px'
  }
  trace(from,win)
 }
 dispatchEvent(new CustomEvent('os',{detail:{id,open:true}}))
 if(id==='term')$('#line').focus({preventScroll:true})
 if(id==='game')$('#game').focus({preventScroll:true})
 return true
}
$$('[data-open]',os).forEach(b=>b.addEventListener('click',()=>openWin(b.dataset.open,b)))
$$('.x',os).forEach(b=>b.addEventListener('click',()=>{const w=b.closest('.win');w.hidden=true;dispatchEvent(new CustomEvent('os',{detail:{id:w.id.slice(2),open:false}}))}))
$$('.win',os).forEach(win=>{
 win.addEventListener('pointerdown',()=>{win.style.zIndex=++layer})
 const cap=$('.cap',win)
 cap.addEventListener('pointerdown',event=>{
  if(!inside()||event.target.closest('button'))return
  const x=event.clientX-win.offsetLeft,y=event.clientY-win.offsetTop
  cap.setPointerCapture(event.pointerId)
  const move=e=>{win.style.left=Math.max(60-win.offsetWidth,Math.min(os.offsetWidth-60,e.clientX-x))+'px';win.style.top=Math.max(44,Math.min(os.offsetHeight-50,e.clientY-y))+'px';win.style.right='auto';win.style.bottom='auto'}
  const stop=()=>{cap.removeEventListener('pointermove',move);cap.removeEventListener('pointerup',stop);cap.removeEventListener('pointercancel',stop)}
  cap.addEventListener('pointermove',move);cap.addEventListener('pointerup',stop);cap.addEventListener('pointercancel',stop)
 })
})
addEventListener('keydown',event=>{if(event.key==='Escape'&&inside()){const shown=$$('.win:not(.hello):not([hidden])',os).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];shown?$('.x',shown).click():leave()}})

// 터미널
const log=$('#log'),line=$('#line'),works=(site.boards.works||[]).slice(0,6),info=site.boards.info?.[0]
const say=(...rows)=>{log.append(...rows.map(r=>el('p',{textContent:r})));log.scrollTop=log.scrollHeight}
const jump=id=>{leave();$(id).scrollIntoView({behavior:calm?'auto':'smooth'})}
const COMMANDS={
 도움말:()=>say('작업 · 작업물 목록을 보여 줍니다','열기 1 · 1번 작업물을 엽니다','경력 · 지나온 일을 보여 줍니다','연락 · 연락처를 보여 줍니다','게임 · 벽돌 깨기를 켭니다','의뢰 · 일 의뢰서로 갑니다','지우기 · 화면을 비웁니다'),
 작업:()=>say(...works.map((w,i)=>`${i+1}. ${w.title}`),'열기 다음에 번호를 적어 보세요.'),
 경력:()=>say(...(site.boards.career||[]).map(c=>`${c.fields.period}  ${c.title}`)),
 연락:()=>say(info?.fields.email||'',info?.fields.phone||''),
 게임:()=>openWin("game"),
 의뢰:()=>jump('#apply'),
 지우기:()=>log.replaceChildren(),
}
const ALIAS={help:'도움말','?':'도움말',ls:'작업',works:'작업',작업물:'작업',career:'경력',contact:'연락',연락처:'연락',game:'게임',hire:'의뢰',clear:'지우기',exit:'끄기',나가기:'끄기'}
function command(raw){
 const text=raw.trim();if(!text)return
 say('> '+text)
 const [head,arg]=text.split(/\s+/),key=ALIAS[head.toLowerCase()]||head
 if(key==='열기'||key==='open'){const i=Number(arg)-1;if(!works[i]||!openWin(i))say(`1부터 ${works.length} 사이의 번호를 적어 주세요.`);return}
 if(key==='끄기'){leave();return}
 COMMANDS[key]?COMMANDS[key]():say(`'${head}'은(는) 모르는 명령입니다. 도움말을 쳐 보세요.`)
}
say(`${info?.title||''}의 컴퓨터입니다. 도움말을 쳐 보세요.`)
$('#cmd').addEventListener('submit',event=>{event.preventDefault();command(line.value);line.value=''})
$('#keys').append(...['도움말','작업','열기 1','경력','게임'].map(c=>el('button',{type:'button',textContent:c,onclick:()=>command(c)})))

// 책상 위 키보드와 마우스는 방문자의 키보드와 마우스를 따라 움직인다.
const ROWS=['`1234567890-=⌫','⇥qwertyuiop[]\\','⇪asdfghjkl;\'⏎','⇧zxcvbnm,./⇧'],WIDE={'⌫':1.7,'⇥':1.4,'⇪':1.7,'⏎':2,'⇧':2.3,'\\':1.3}
const board=$('#keyboard'),caps={}
board.append(...ROWS.map(r=>el('div',{},...[...r].map(k=>{const n=el('i');n.style.flexGrow=WIDE[k]||1;(caps[k]??=[]).push(n);return n}))),el('div',{},...[1.3,1.3,7,1.3,1.3].map((w,i)=>{const n=el('i');n.style.flexGrow=w;if(i===2)caps[' ']=[n];return n})))
const CODE={Backspace:'⌫',Tab:'⇥',CapsLock:'⇪',Enter:'⏎',ShiftLeft:'⇧',ShiftRight:'⇧',Space:' ',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backquote:'`'}
const keyOf=code=>caps[CODE[code]||code.replace(/^Key|^Digit/,'').toLowerCase()]
const tap=(nodes,down)=>nodes?.forEach(n=>n.classList.toggle('dn',down))
addEventListener('keydown',e=>tap(keyOf(e.code),true));addEventListener('keyup',e=>tap(keyOf(e.code),false))
const mouse=$('#mouse')
hero.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||inside())return
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 mouse.style.transform=`translate(${x*46}px,${y*34}px) rotate(${x*8-6}deg)`
 hero.style.setProperty('--rx',(-y*3).toFixed(2)+'deg');hero.style.setProperty('--ry',(x*5).toFixed(2)+'deg')
})
hero.addEventListener('pointerdown',()=>mouse.classList.add('dn'));addEventListener('pointerup',()=>mouse.classList.remove('dn'))

// 켜지면 인사말이 한 글자씩 찍히고, 그때마다 키보드가 눌린다.
const title=$('#hello h1')
if(!calm){
 const full=title.textContent,letters=[...full],keys=Object.keys(caps).filter(k=>/[a-z]/.test(k))
 title.setAttribute('aria-label',full)
 const shown=el('span',{'aria-hidden':'true'}),rest=el('span',{'aria-hidden':'true',className:'rest',textContent:full})
 title.replaceChildren(shown,rest);hero.classList.add('boot')
 let i=0
 const type=()=>{
  if(i>=letters.length){title.classList.add('done');return}
  i++;shown.textContent=letters.slice(0,i).join('');rest.textContent=letters.slice(i).join('')
  const k=letters[i-1]===' '?' ':keys[(letters[i-1].codePointAt(0)*7+i)%keys.length]
  tap(caps[k],true);setTimeout(()=>tap(caps[k],false),90)
  setTimeout(type,letters[i-1]===' '?120:70)
 }
 setTimeout(type,1300)
}

// 용지는 화면에 들어올 때 한 줄씩 인쇄된다.
if(!calm&&'IntersectionObserver' in window){
 const seen=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ink-on');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
 $$('main h2,main li,main #notice').forEach(n=>{n.classList.add('pr');seen.observe(n)})
}
