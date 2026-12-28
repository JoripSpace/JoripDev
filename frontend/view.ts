import type {SiteData} from './data.ts'

export const esc=(value:string)=>String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const web=(value='')=>/^https?:\/\//.test(value)?value:''
const two=(n:number)=>String(n).padStart(2,'0')

export function view({boards,form}:SiteData){
 const info=boards.info?.[0],f=info?.fields??{},name=info?.title||'개발자',phone=f.phone||''
 const works=boards.works??[],icons=works.slice(0,6)
 const facts=(fields:Record<string,string>)=>[['기간',fields.period],['맡은 일',fields.role],['기술',fields.stack],['결과',fields.result]].filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')
 const link=(fields:Record<string,string>)=>web(fields.link)?`<a class="visit" href="${esc(fields.link)}" target="_blank" rel="noopener">직접 써 보기</a>`:''
 const slots:Record<string,string>={
  name:esc(name),phone:esc(phone),tel:esc(phone.replace(/[^\d+]/g,'')),email:esc(f.email),place:esc(f.place),open:esc(f.open),business:esc(f.business),
  intro:esc(info?.excerpt||''),notice:esc(form?.description||''),
  github:web(f.github)?`<div><dt>GitHub</dt><dd><a href="${esc(f.github)}" target="_blank" rel="noopener">${esc(f.github.replace(/^https?:\/\//,''))}</a></dd></div>`:'',
  icons:icons.map((w,i)=>`<button type="button" data-open="${i}"><i class="ico"></i><span>${esc(w.title)}</span></button>`).join(''),
  windows:icons.map((w,i)=>`<div class="win work" id="w-${i}" hidden><div class="cap"><span>${esc(w.title)}</span><button type="button" class="x" aria-label="${esc(w.title)} 닫기"></button></div><div class="in"><canvas width="168" height="126" data-art="${i}" aria-hidden="true"></canvas><p>${esc(w.excerpt)}</p><dl>${facts(w.fields)}</dl>${link(w.fields)}</div></div>`).join('\n'),
  works:works.map((w,i)=>`<li><h3><span>${two(i+1)}</span> ${esc(w.title)}</h3><canvas width="240" height="132" data-art="${i}" aria-hidden="true"></canvas><p>${esc(w.excerpt)}</p><dl>${facts(w.fields)}</dl>${link(w.fields)}</li>`).join(''),
  career:(boards.career??[]).map(c=>`<li><span>${esc(c.fields.period)}</span><h3>${esc(c.title)}</h3><b>${esc(c.fields.title)}</b><p>${esc(c.excerpt)}</p></li>`).join(''),
  skills:(boards.skills??[]).map(s=>{const years=Math.max(0,Math.min(20,Number(s.fields.years)||0));return `<li><h3>${esc(s.title)}</h3><span class="ink" style="--y:${years}"></span><b>${years}년</b><p>${esc(s.excerpt)}</p></li>`}).join(''),
  steps:(boards.steps??[]).map(s=>`<li><b>${esc(s.fields.time)}</b><h3>${esc(s.title)}</h3><p>${esc(s.excerpt)}</p></li>`).join(''),
 }
 const schema={'@type':'ProfilePage',name,mainEntity:{'@type':'Person',name,description:info?.excerpt||'',email:f.email||'',telephone:phone,jobTitle:'개발자',...(web(f.github)?{sameAs:[f.github]}:{})}}
 return {slots,schema}
}
