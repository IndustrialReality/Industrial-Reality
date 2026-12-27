const el=id=>document.getElementById(id), modal=el('entry'), search=el('search');
const repo='https://github.com/IndustrialReality/Industrial-Reality';
const groups=[
 ['Alle','All',[]],
 ['Produktion','Production',['mining','processing','thermal','fluids','metallurgy','logistics']],
 ['Einstieg','Getting started',['core','guide','recipes','inventory','survival','tools']],
 ['Welt','World',['worldgen','nature','resources','structures','loot','chunks']],
 ['Werksbau','Factory',['construction','mechanics','storage']],
 ['Fortschritt','Progress',['quests','research','achievements','teams']],
 ['System','System',['administration','insight','visuals','earlywindow','diagnostics']]
];
const rooms=[
 ['q-a','Fragen & Hilfe','Questions & help','Hilfe beim Aufbau und Betrieb','Get help building and operating machinery'],
 ['show-and-tell','Werkschau','Factory showcase','Zeige deine Anlagen und Baupläne','Share your layouts and blueprints'],
 ['ideas','Ideen','Ideas','Schlage Maschinen und Verbesserungen vor','Propose machines and improvements'],
 ['announcements','Neuigkeiten','News','Ankündigungen des Projektteams','Announcements from the project team'],
 ['polls','Umfragen','Polls','Stimme über offene Fragen ab','Vote on open questions'],
 ['general','Treffpunkt','General','Tausche Erfahrungen mit anderen aus','Compare notes with other players']
];
const params=new URLSearchParams(location.search);
let en=params.get('lang')==='en',current=0,group=0;
const nodes=[...document.querySelectorAll('[data-en]')];nodes.forEach(n=>n.dataset.de=n.textContent);
const tr=(de,eng)=>en?eng:de;
const picture=id=>'assets/'+id+(id==='diagnostics'?'.svg':'.png');
const bug=()=>repo+'/issues/new?template=bug-'+tr('de','en')+'.yml';
function address(id){
 const u=new URL(location.href);u.searchParams.set('lang',tr('de','en'));
 if(id){u.searchParams.set('module',id);u.hash='wiki'}else u.searchParams.delete('module');
 history.replaceState(null,'',u)
}
function openChapter(i){
 current=i;const [pic,de,eng]=chapters[i],[name,topic,text,tip]=en?eng:de;
 el('body').innerHTML='<div class="kicker">Wiki / ir_'+pic+'</div><h2 id="title">'+name+'</h2><img src="'+picture(pic)+'" alt=""><h3>'+topic+'</h3><p>'+text+'</p><strong>'+tr('Praxistipp','Field tip')+'</strong><p>'+tip+'</p>';
 const list=matches();const next=list[(list.indexOf(i)+1)%list.length];
 el('next').hidden=list.length<2;
 el('next').textContent=chapters[next][en?2:1][0]+' →';
 el('next').onclick=()=>openChapter(next);
 el('articleBug').textContent=tr('Fehler melden ↗','Report a bug ↗');
 el('articleBug').href=bug()+'&title='+encodeURIComponent('[ir_'+pic+'] ');
 if(!modal.open)modal.showModal();modal.scrollTop=0;address(pic)
}
function matches(){
 const q=search.value.toLowerCase().trim();
 return chapters.flatMap(([id,de,eng],i)=>(!group||groups[group][2].includes(id))&&['ir_'+id,...(en?eng:de)].join(' ').toLowerCase().includes(q)?[i]:[])
}
function cards(){
 const list=matches();el('cards').replaceChildren();
 for(const i of list){
 const [pic,de,eng]=chapters[i],data=en?eng:de;
 const b=document.createElement('button');b.innerHTML='<img loading="lazy" width="100" style="height:auto;aspect-ratio:1" alt="" src="'+picture(pic)+'"><div><b>'+data[0]+'</b><span>'+data[1]+'</span></div><i aria-hidden="true">↗</i>';
 b.onclick=()=>openChapter(i);el('cards').append(b)
 }
 el('count').textContent=list.length+tr(' von ',' of ')+chapters.length+tr(' Modulen',' modules');
 el('empty').hidden=!!list.length;
 [...el('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
}
function render(){
 document.documentElement.lang=tr('de','en');nodes.forEach(n=>n.textContent=n.dataset[en?'en':'de']);
 el('lang').textContent=tr('EN','DE');el('lang').ariaLabel=tr('Switch to English','Auf Deutsch wechseln');
 el('close').ariaLabel=tr('Schließen','Close');search.ariaLabel=search.placeholder=tr('Wiki durchsuchen','Search the wiki');search.value='';
 el('filters').ariaLabel=tr('Modulgruppen','Module groups');el('filters').replaceChildren();
 groups.forEach(([de,eng],i)=>{const b=document.createElement('button');b.textContent=tr(de,eng);b.onclick=()=>{group=i;cards()};el('filters').append(b)});
 el('rooms').replaceChildren();for(const [slug,de,eng,info,explain] of rooms){
 const a=document.createElement('a');a.href=repo+'/discussions/categories/'+slug;
 a.innerHTML='<b>'+tr(de,eng)+'</b><span>'+tr(info,explain)+'</span>';el('rooms').append(a)}
 el('report').href=bug();cards()
}
el('lang').onclick=()=>{en=!en;render();address()};search.oninput=cards;el('close').onclick=()=>modal.close();
modal.onclose=()=>address();
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};render();
const entryIndex=chapters.findIndex(([id])=>id===params.get('module'));if(entryIndex>=0)openChapter(entryIndex);
function fitTitle(){
 const title=document.querySelector('h1'),range=document.createRange();range.selectNodeContents(title.firstChild);
 const width=range.getBoundingClientRect().width,available=title.clientWidth*(innerWidth<=760?1:.49);
 title.style.transformOrigin='left';title.style.transform='scaleX('+Math.min(1,available/width)+')'
}
window.addEventListener('resize',()=>{document.querySelector('h1').style.transform='none';fitTitle()});fitTitle();
