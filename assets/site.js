const $=x=>document.querySelector(x),all=x=>[...document.querySelectorAll(x)],menu=$('#menu'),nav=$('#nav'),dlg=$('dialog');
menu.hidden=false; $('#search').hidden=false;
function toggle(b){menu.setAttribute('aria-expanded',String(b));nav.classList.toggle('open',b)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)});
$('#search').onclick=()=>{toggle(false);dlg.showModal();$('dialog input').focus()};
$('#close').onclick=()=>dlg.close();
function filter(input,what,empty){input.oninput=()=>{let n=0;all(what).forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(input.value.trim().toLowerCase());if(!a.hidden)n++});$(empty).hidden=!!n}}
filter($('dialog input'),'dialog a','dialog p');
if($('#filter')){
 filter($('#filter'),'.provider','#none');
 const term=new URLSearchParams(location.search).get('search');
 if(['NHS','Egg','Freezing','IVF','ICSI','Male','PGT-A','IUI'].includes(term))$('#intent').textContent='Looking for '+(term==='Male'?'male fertility services':term==='Egg'||term==='Freezing'?'egg freezing':term)+'? Confirm availability directly with each provider. All locations are shown below.';
}
all('.print').forEach(b=>{b.hidden=false;b.onclick=()=>window.print()});
if($('.compare')){
 const update=()=>{const values=all('select').map(s=>s.value);all('.compare div:first-of-type').filter(d=>d.parentElement.matches('.compare')).forEach((d,i)=>d.innerHTML=profiles[values[i]]);$('#same').textContent=values[0]===values[1]?'Choose different providers to compare.':''};
 all('select').forEach(s=>s.onchange=update);update()
}
function live(f,update){f.oninput=update;f.onreset=()=>setTimeout(update,0);f.onsubmit=e=>e.preventDefault();update()}
if($('.list'))live($('.list'),()=>$('.list output').textContent=all('.list input:checked').length+' of '+all('.list input').length+' covered');
if($('#quotes')){
 const money=n=>'£'+n.toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
 live($('#quotes'),()=>{
 const totals=all('fieldset').map(f=>{
 const inputs=[...f.querySelectorAll('input')],bad=inputs.some(a=>!a.validity.valid),missing=inputs.filter(a=>!a.value).length,total=inputs.reduce((n,a)=>n+Math.round(Number(a.value)*100),0)/100;
 f.querySelector('output').textContent=bad?'Use non-negative amounts up to 99,999,999 with at most two decimal places.':money(total)+(missing?' subtotal · '+missing+' unknown':' total');
 return bad||missing?null:total});
 const [a,b]=totals;$('.delta').textContent=totals.includes(null)?'Complete both quotes for a difference.':a===b?'The quotes have the same total.':'Quote '+(a<b?'A':'B')+' is lower by '+money(Math.abs(a-b));
 });
}
const key='fs-measure';let enabled=false;
try{enabled=localStorage.getItem(key)==='yes'}catch{}
if($('#choice'))$('#choice').textContent=enabled?'Analytics enabled':'Analytics off';
all('[data-pick]').forEach(b=>b.onclick=()=>{
 try{localStorage.setItem(key,b.dataset.pick)}catch{$('#choice').textContent='Storage unavailable. Analytics remains off.';return}
 if(b.dataset.pick==='no'){window['ga-disable-G-GC6624Q0QW']=true;document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga($|_)/.test(n)).forEach(n=>['',';Domain='+location.hostname,';Domain=fertilityscotland.com'].forEach(d=>document.cookie=n+'=;Max-Age=0;Path=/'+d))}
 location.reload()
});
if(enabled&&location.hostname==='www.fertilityscotland.com'&&location.pathname==='/'&&!location.search&&!location.hash){
 window.dataLayer=[];function track(){dataLayer.push(arguments)}
 track('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 track('js',new Date());track('config','G-GC6624Q0QW',{page_location:'https://www.fertilityscotland.com/',page_title:'Fertility Scotland',page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id=G-GC6624Q0QW';document.head.append(tag);
}
if($('#stage')){
 const generate=()=>{
 const byPerson=[['Which investigations can we arrange here?','Who will follow up if I have no appointment letter?'],['What alternatives are available and what changes if we wait?','Who coordinates care with my GP?'],['What preparation do I need before my next visit?','Who can I contact outside clinic hours?']];
 const byGoal=[['Where will the referral go?','Is anything outstanding before it can be sent?'],['What does this result mean for my options?','Would repeating the test change the next step?'],['What costs are excluded from this estimate?','What would we owe if treatment stopped early?']];
 $('#suggest').replaceChildren(...[...byPerson[$('#person').selectedIndex],...byGoal[$('#goal').selectedIndex]].map(q=>{const item=document.createElement('li');item.textContent=q;return item}))
 };
 $('#generate').onsubmit=e=>{e.preventDefault();generate()};
 $('#generate').onchange=()=>$('#suggest').replaceChildren();
 const plans=[['List your concerns and any previous tests. Arrange a GP appointment and ask about the local referral process.','/knowledge-hub/how-referrals-work-scotland','Read the referral guide'],['Note test dates and ask when results are expected. Check which service has received your referral.','/knowledge-hub/ivf-waiting-times-scotland','Understand waiting times'],['Compare the services, visit locations and costs. Check funding with your NHS team before making a private booking.','/compare-clinics','Compare clinics'],['Confirm the visit schedule, travel arrangements and urgent contact details. Save a copy of your clinic instructions.','/appointment-planner','Open the checklist']];
 $('#stage').onchange=()=>{let [note,url,label]=plans[$('#stage').selectedIndex];$('#plan').innerHTML='<p>'+note+'</p><a href="'+url+'">'+label+' →</a>'};$('#stage').onchange()
}
if($('#region')){
 const r=$('#region'),q=new URLSearchParams(location.search).get('region'),f=$('#filter');
 if([...r.options].some(o=>o.value===q))r.value=q;
 r.onchange=f.oninput=()=>{let n=0;all('.directory .provider').forEach(a=>{a.hidden=(!!r.value&&!a.dataset.area.split(' ').includes(r.value))||!a.textContent.toLowerCase().includes(f.value.trim().toLowerCase());if(!a.hidden)n++});$('#none').hidden=!!n;$('#amount').textContent=n+' service'+(n===1?'':'s')+' shown'};
 r.onchange()
}
