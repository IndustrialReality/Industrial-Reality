const chapters=[
['mining',['Bergbau','Vom Stollen zum Erzlager','Plane für jede Abbaustelle einen Weg zum ersten Lager. Von dort aus kann die Aufbereitung Material entnehmen, während du im Stollen weiterarbeitest.','Verfolge eine einzelne Erzlieferung. Kommt sie im Lager an, aber nicht am Brecher, liegt der Engpass auf dem zweiten Teil der Strecke.'],['Mining','From the mine to ore storage','Plan a route from each mining area to a first stockpile. Processing can draw from it while you keep working underground.','Follow one delivery. If it reaches storage but never arrives at the crusher, check the second leg of the route.']],
['processing',['Aufbereitung','Erz für den Ofen vorbereiten','Der Backenbrecher zerkleinert das Erz. Plane neben der Versorgung mit Rohmaterial auch genügend Platz für den Abtransport des gebrochenen Materials ein.','Prüfe zuerst den Ausgang. Wenn das nächste Lager voll ist, hilft ein zweiter Brecher nicht weiter.'],['Processing','Prepare ore for the furnace','A jaw crusher breaks down the ore. Leave room both for incoming raw material and for removing the crushed output.','Check the output first. Adding a second crusher will not help if the next storage unit is full.']],
['thermal',['Wärme','Zwei Kreisläufe, ein Wärmetauscher','Ein Wärmetauscher überträgt Energie zwischen zwei getrennten Kreisläufen. Die Flüssigkeiten bleiben auf ihrer jeweiligen Seite. Vergleiche Ein- und Austrittstemperatur auf beiden Seiten.','Bleibt die kalte Seite kalt? Prüfe, ob beide Kreise durchströmt werden und ob die Anschlüsse für Ein- und Ausgang stimmen.'],['Heat','Two circuits, one heat exchanger','A heat exchanger moves energy between two separate circuits. The fluids stay on their respective sides. Compare inlet and outlet temperatures on both sides.','If the cold side stays cold, check that fluid flows through both circuits and that the inlet and outlet connections are correct.']],
['fluids',['Rohrleitungen','Ventile und Durchfluss','Ein Absperrventil trennt einen Leitungsabschnitt vom restlichen Netz. Am Mischventil kommen warme und kalte Flüssigkeit zusammen, um die Zieltemperatur zu erreichen.','Bei blockiertem Durchfluss die Strecke vom Tank bis zum Verbraucher prüfen. Im internen Stand 0.34.9 kannst du beim Schleichen mit dem Schraubenschlüssel per Rechtsklick Rohrseiten öffnen oder sperren.'],['Pipes','Valves and flow','A shutoff valve isolates part of a pipe network. A mixing valve combines hot and cold fluid to reach a target temperature.','Trace a blockage from the tank to the consumer. In internal build 0.34.9, sneak and right-click with the wrench to open or block individual pipe connections.']],
['metallurgy',['Metallurgie','Koks, Heißwind und Roheisen','Die Kokerei liefert Koks, der Winderhitzer erwärmt die Luft für den Hochofen. Erz, Koks und Heißwind müssen zusammenkommen, bevor du Roheisen weiterverarbeiten kannst.','Ist genug Erz vorhanden, prüfe als Nächstes Koks und Heißwind. Plane für den Abstich einen freien Weg zur Weiterverarbeitung ein.'],['Metallurgy','Coke, hot blast and iron','The coke oven supplies coke. The hot blast stove heats air for the blast furnace. Ore, coke and hot air come together to produce iron for further processing.','If ore is plentiful, check coke and the hot air supply next. Leave a clear route from the tapping point to the next stage.']],
['logistics',['Logistik','Was tun, wenn das Band steht?','Ein Zwischenlager gleicht kurze Pausen zwischen zwei Maschinen aus. Produziert die erste Maschine dauerhaft schneller als die zweite, wird auch ein großes Lager irgendwann voll.','Beginne am Ziel und gehe rückwärts. Schaffe Platz im Lager und beobachte, welcher Abschnitt zuerst wieder anläuft. So grenzt du den Stau ein.'],['Logistics','Why has the conveyor stopped?','A buffer absorbs short pauses between machines. If the first machine consistently outpaces the second, even a large buffer eventually fills up.','Start at the destination and work backwards. Free some storage space and watch which section starts moving first to locate the bottleneck.']]
];
const el=id=>document.getElementById(id), modal=el('entry'), search=el('search');
let en=new URLSearchParams(location.search).get('lang')==='en',current=0;
const nodes=[...document.querySelectorAll('[data-en]')];nodes.forEach(n=>n.dataset.de=n.textContent);
function openChapter(i){
 current=i;const [pic,de,eng]=chapters[i],[name,topic,text,tip]=en?eng:de;
 el('body').innerHTML='<div class="kicker">Wiki / 0'+(i+1)+'</div><h2 id="title">'+name+'</h2><img src="assets/'+pic+'.png" alt=""><h3>'+topic+'</h3><p>'+text+'</p><strong>'+(en?'Field tip':'Praxistipp')+'</strong><p>'+tip+'</p>';
 el('next').textContent=chapters[(i+1)%chapters.length][en?2:1][0]+' →';
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function cards(){
 const q=search.value.toLowerCase().trim();el('cards').replaceChildren();
 chapters.forEach(([pic,de,eng],i)=>{
 const data=en?eng:de;if(!data.join(' ').toLowerCase().includes(q))return;
 const b=document.createElement('button');b.innerHTML='<img loading="lazy" width="100" style="height:auto" alt="" src="assets/'+pic+'.png"><div><b>'+data[0]+'</b><span>'+data[1]+'</span></div><i aria-hidden="true">↗</i>';
 b.onclick=()=>openChapter(i);el('cards').append(b)
 });el('empty').hidden=!!el('cards').children.length
}
function render(){
 document.documentElement.lang=en?'en':'de';nodes.forEach(n=>n.textContent=n.dataset[en?'en':'de']);
 el('lang').textContent=en?'DE':'EN';el('lang').ariaLabel=en?'Auf Deutsch wechseln':'Switch to English';
 el('close').ariaLabel=en?'Close':'Schließen';search.ariaLabel=search.placeholder=en?'Search the wiki':'Wiki durchsuchen';search.value='';cards()
}
el('lang').onclick=()=>{en=!en;render()};search.oninput=cards;el('close').onclick=()=>modal.close();el('next').onclick=()=>openChapter((current+1)%chapters.length);
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};render()
function fitTitle(){
 const title=document.querySelector('h1'),range=document.createRange();range.selectNodeContents(title.firstChild);
 const width=range.getBoundingClientRect().width,available=title.clientWidth*(innerWidth<=760?1:.49);
 title.style.transformOrigin='left';title.style.transform='scaleX('+Math.min(1,available/width)+')'
}
window.addEventListener('resize',()=>{document.querySelector('h1').style.transform='none';fitTitle()});fitTitle();
