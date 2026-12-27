(()=>{
const box=document.getElementById('journal'),road=document.getElementById('milestones');
let data;
function add(root,tag,text){const n=document.createElement(tag);n.textContent=text;root.append(n);return n}
function paint(){
 if(!data)return;
 const lang=document.documentElement.lang,english=lang==='en';
 box.replaceChildren();road.replaceChildren();
 const stages=english?['Planned','In progress','Internally tested','Released']:['Geplant','In Arbeit','Intern geprüft','Veröffentlicht'];
 for(const row of data.road){
 const a=add(road,'article','');add(a,'strong',stages[row.stage]);const b=add(a,'div','');add(b,'h3',row[lang]);
 const progress=add(b,'progress','');progress.max=4;progress.value=row.stage+1;progress.setAttribute('aria-label',row[lang]+' · '+stages[row.stage]);add(a,'small',(row.stage+1)+' / 4')
 }
 for(const row of data.entries){
 const a=add(box,'article','');a.id='v'+row.version;add(a,'strong',row.version);const b=add(a,'div','');add(b,'p',row[lang]);
 for(const id of row.modules){
 const ch=chapters.find(x=>x[0]===id);if(!ch)continue;
 const l=add(b,'a',ch[english?2:1][0]+' ↗');l.href='?lang='+lang+'&module='+id+'#wiki'
 }
 add(a,'small',english?'Internal build':'Interner Stand')
 }
}
function note(){
 if(!data||!modal.open)return;
 document.getElementById('moduleLog')?.remove();
 const rows=data.entries.filter(x=>x.modules.includes(chapters[current][0]));
 if(!rows.length)return;
 const el=add(document.getElementById('body'),'div','');el.id='moduleLog';
 add(el,'h3',en?'Version history':'Versionsverlauf');
 for(const r of rows)add(el,'div',r.version+' · '+r[en?'en':'de'])
}
document.getElementById('lang').addEventListener('click',paint);
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.tagName==='H2')))note()}).observe(document.getElementById('body'),{childList:true});
if(location.protocol!=='file:')fetch('history.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{data=d;paint();note()}).catch(()=>{box.textContent=en?'Archive unavailable.':'Archiv nicht erreichbar.'})
})();
