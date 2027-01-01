const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icons={moon:'M20.7 13A9 9 0 1 1 11 3a7 7 0 0 0 9.7 10Z',sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',menu:'M3 6h18M3 12h18M3 18h18',bookmark:'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4Z',spark:'M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6',search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',compare:'M9 4H3v15h6zM15 6h6v15h-6z',sort:'M4 5h12M4 10h9M4 15h6M18 10v11l-3-3m3 3 3-3',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',cap:'M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5m4-2v7',bag:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',lab:'M9 3h6m-5 0v7L3 20q0 1 2 1h14q2 0 2-1l-7-10V3M8 14h8',date:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m3 0h2',close:'M5 5l14 14M19 5 5 19',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',copy:'M9 8h12v13H9zM5 16H3V3h12v2'};
function icon(n){return '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'}
all('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const flag=c=>'<span aria-hidden="true" class="flag"><svg viewBox="0 0 20 14">'+(({
'Vengriya':'<path fill="#cf3346" d="M0 0h20v5H0z"/><path fill="#fff" d="M0 5h20v4H0z"/><path fill="#397551" d="M0 9h20v5H0z"/>',
'AQSh':'<path fill="#fff" d="M0 0h20v14H0z"/><path stroke="#be3041" stroke-width="1.15" d="M0 .5h20M0 2.65h20M0 4.8h20M0 7h20M0 9.15h20M0 11.3h20M0 13.5h20"/><path fill="#284687" d="M0 0h9v7.5H0z"/><path stroke="white" stroke-dasharray="1 1" d="M1 1.5h7M1 3.5h7M1 5.5h7"/>',
'Shveytsariya':'<path fill="#e52932" d="M0 0h20v14H0z"/><path stroke="white" stroke-width="2.8" d="M10 2v10M5 7h10"/>',
'Buyuk Britaniya':'<path fill="#203a79" d="M0 0h20v14H0z"/><path stroke="white" stroke-width="3" d="M0 0l20 14M20 0 0 14"/><path stroke="#e22943" d="M0 0l20 14M20 0 0 14"/><path stroke="white" stroke-width="5" d="M0 7h20M10 0v14"/><path stroke="#d32641" stroke-width="3" d="M0 7h20M10 0v14"/>'})[c]||'<circle cx="10" cy="7" r="6" fill="none" stroke="currentColor"/><path d="M4 7h12M10 1q-6 6 0 12m0-12q6 6 0 12" fill="none" stroke="currentColor"/>')+'</svg></span>';
const norm=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’‘ʻ'ʼ`]/g,'').replace(/shveysariya/g,'shveytsariya').replace(/bakalavriat/g,'bakalavr').replace(/[^a-z0-9]+/g,' ').trim();
const countries=p=>[p.country,...(p.extra||[])],cats=['Barchasi','Grantlar','Amaliyotlar','Yozgi maktablar','Tadqiqotlar','Konferensiyalar','Kongresslar','Camplar','Almashinuv','Tanlovlar','Fellowshiplar','Yetakchilik','Trening va kurslar'],levels=['Maktab','Bakalavr','Magistratura','Doktorantura','Bitiruvchi','Mutaxassis'],states=['Rejada','Hujjat tayyorlayapman','Ariza topshirdim','Qabul qilindim','Rad javobi oldim'];
const inCat=(p,c)=>p.kind===c||(p.categories||[]).includes(c),catIcon=c=>({Barchasi:'grid',Grantlar:'cap',Amaliyotlar:'bag','Yozgi maktablar':'book',Tadqiqotlar:'lab',Konferensiyalar:'user',Kongresslar:'user',Camplar:'pin',Almashinuv:'pin',Tanlovlar:'spark',Fellowshiplar:'cap',Yetakchilik:'spark','Trening va kurslar':'book'})[c]||'grid';
const byId=id=>programs.find(p=>p.id===id),unique=a=>[...new Set(a)];
const end=p=>Date.parse(p.end||p.date+'T23:59:59+05:00'),closed=p=>p.date&&Date.now()>end(p);
const deadlineLabel=p=>p.ongoing?'Doimiy / rasmiy sahifa':dateStr(p.date);
const dateStr=d=>d?Number(d.slice(8))+'-'+['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'][+d.slice(5,7)-1]+' '+d.slice(0,4):'Joylar to‘lguncha';
const status=p=>closed(p)?'Qabul yopilgan':p.id==='millennium'?'Qabul holatini tekshiring':p.ongoing?'Doimiy / ochiq':p.rolling?'Joylar bo‘lsa ochiq':'Qabul ochiq';
function audit(list){
 const keys=new Map(),errors=[];
 for(const p of list){
 const k=norm(p.title).replace(/ (programme|program) /,' '),u=p.url?.split(/[?#]/)[0].replace(/\/$/,'').replace(/20\d\d$/,'year');
 const prev=keys.get(k)||keys.get(u);
 if(prev)errors.push(p.title+(prev.date!==p.date||!!prev.rolling!==!!p.rolling?' — muddatlar zid':' — takroriy e’lon'));
 keys.set(k,p);keys.set(u,p);
 if(!p.date&&!p.rolling||p.date&&p.rolling||p.date&&!Number.isFinite(end(p)))errors.push(p.title+' — muddatni tekshiring');
 if(!/^https:\/\//.test(p.url)||!p.money||!p.country)errors.push(p.title+' — manba yoki tafsilotlar yetarli emas');
 if(p.fund==='Bepul'&&(/£|\$|€|CHF/.test(p.money)||/\d/.test(p.fee||'')))errors.push(p.title+' — to‘lovni tekshiring');
 }return errors
}
let personal={saved:[],compare:[],progress:{},docs:{},dark:false};
try{const stored=JSON.parse(localStorage.getItem('eduhub-v1')||'{}');if(stored&&typeof stored==='object'&&!Array.isArray(stored))Object.assign(personal,stored)}catch{}
for(let key of ['saved','compare'])personal[key]=unique((Array.isArray(personal[key])?personal[key]:[]).filter(byId));
personal.compare=personal.compare.slice(0,3);for(const key of ['progress','docs'])if(!personal[key]||typeof personal[key]!=='object'||Array.isArray(personal[key]))personal[key]={};personal.dark=personal.dark===true;
const modal=$('#dialog');let timer;
function notify(msg){let el=modal.open?$('#feedback'):$('#toast');el.hidden=false;el.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,3100)}
function persist(){try{localStorage.setItem('eduhub-v1',JSON.stringify(personal))}catch{notify('Brauzer saqlashga ruxsat bermadi. O‘zgarishlar vaqtincha saqlanadi.')}}
function theme(){document.body.classList.toggle('dark',personal.dark);$('[data-act=theme]').innerHTML=icon(personal.dark?'sun':'moon')}theme();
const fields={country:['Davlat',unique(programs.flatMap(countries)).sort()],level:['Ta’lim bosqichi',levels],fund:['Moliyalashtirish',unique(programs.map(p=>p.fund))],fee:['Ariza to‘lovi',['Bepul','Pullik','Aniqlashtirish kerak']],status:['Qabul holati',['Ochiq','Yopilgan','Aniqlashtirish kerak']],date:['Ariza muddati',['30 kun ichida','60 kun ichida','Joylar to‘lguncha']]};
let f={},savedOnly=false;
function readUrl(){let u=new URLSearchParams(location.search);f={};for(let k of Object.keys(fields))if(fields[k][1].includes(u.get(k)))f[k]=u.get(k);
for(let k of ['ielts','match'])if(u.get(k)==='1')f[k]='1';
if(+u.get('age')>0&&+u.get('age')<101)f.age=String(+u.get('age'));
if(cats.slice(1).includes(u.get('cat')))f.cat=u.get('cat');if(['name','date'].includes(u.get('sort')))f.sort=u.get('sort');if(u.get('q'))f.q=u.get('q').slice(0,160);savedOnly=false;$('#q').value=f.q||'';$('#sort').value=f.sort||''}
function sync(){const url=new URL(location.href);url.search=new URLSearchParams(Object.entries(f).filter(([,v])=>v)).toString();try{history.replaceState(null,'',url)}catch{}}
function tokens(x){return norm(x).split(' ').filter(Boolean).map(t=>t.replace(/(dagi|dan|lari|lar|ga|ni|da)$/,'')).filter(t=>t.length>1&&!['uchun','menga','kerak','istayman','top','ber','qil','men'].includes(t))}
const corpus=programs.map(p=>[p.title,p.org,...countries(p),...p.level,p.tags,p.fund,p.kind,...(p.categories||[]),p.text,p.noIELTS?'ielts siz':''].join(' '));
const words=corpus.map(tokens);
function rank(p,query){
 const i=programs.indexOf(p),a=words[i];
 return tokens(query).reduce((score,t)=>{if(t==='ieltssiz')return score+(p.noIELTS?5:0);let hit=w=>w===t||(t.length>2&&w.startsWith(t));let count=words.filter(s=>s.some(hit)).length;return score+Math.log(1+programs.length/(1+count))*Math.min(3,a.filter(hit).length)},0)
}
function feeType(p){return !p.fee?'Aniqlashtirish kerak':p.fee==='Bepul'?'Bepul':'Pullik'}
function results(){
 let a=programs.filter(p=>(!savedOnly||personal.saved.includes(p.id))&&(!f.country||countries(p).includes(f.country))&&(!f.cat||inCat(p,f.cat))&&(!f.level||p.level.includes(f.level))&&(!f.fund||p.fund===f.fund)&&(!f.fee||feeType(p)===f.fee)&&(!f.status||(closed(p)?'Yopilgan':p.id==='millennium'?'Aniqlashtirish kerak':'Ochiq')===f.status)&&(!f.ielts||p.noIELTS)&&(!f.age||!p.min||(+f.age>=p.min&&+f.age<=p.max))&&(!f.date||(f.date==='Joylar to‘lguncha'?p.rolling:(!closed(p)&&end(p)-Date.now()<=parseInt(f.date)*864e5)))&&(!f.q||(f.match?rank(p,f.q)>0:norm(corpus[programs.indexOf(p)]).includes(norm(f.q))||norm(f.q).split(' ').every(w=>norm(corpus[programs.indexOf(p)]).includes(w)))));

 if(f.sort==='date')a.sort((x,y)=>Number(!!closed(x))-Number(!!closed(y))||((end(x)||Infinity)-(end(y)||Infinity))||x.title.localeCompare(y.title));else if(f.sort==='name')a.sort((x,y)=>x.title.localeCompare(y.title));else if(f.match&&f.q)a.sort((x,y)=>rank(y,f.q)-rank(x,f.q));return a
}
function card(p){const id=p.id,s=personal.saved.includes(id);return `<article><div class="photo ${p.poster?'branded-photo':''}">${p.poster?`<img src="${esc(p.poster)}" alt="${esc(p.title)} - EduHub rasmi" loading="lazy" decoding="async">`:p.pic?`<img src="assets/${p.pic}.jpg" alt="" loading="lazy" decoding="async">`:`<div class="category-art" aria-hidden="true">${icon(catIcon(p.kind))}<span>${esc(p.kind)}</span></div>`}${p.poster?'':`<span class="tag">${flag(p.country)}${p.country}</span>`}<button class="icon ${s?'saved':''}" aria-label="${esc(p.title)} — saqlash" aria-pressed="${s}" data-act="save" data-id="${id}">${icon('bookmark')}</button></div><div class="detail">${p.poster?`<div class="meta poster-country">${flag(p.country)}${esc(p.country)}</div>`:''}<div class="meta">${icon('date')}${deadlineLabel(p)}<span class="tag ${closed(p)?'closed':p.fund==='Pullik'?'pay':''}">${p.fund}</span></div><div class="status-line ${closed(p)?'expired':''}">${status(p)} · ${esc(p.kind)}</div><h3><button class="link-title" data-act="detail" data-id="${id}">${p.title}</button></h3><div class="meta">${p.level.join(' · ')}</div></div><div class="bottom"><label class="pick"><input type="checkbox" data-pick="${id}" ${personal.compare.includes(id)?'checked':''}>Taqqoslash</label><button data-act="detail" data-id="${id}">Batafsil</button></div></article>`}
function render(){
 const heroCounts={"#hero-total":programs.length,"#hero-open":programs.filter(p=>["Qabul ochiq","Doimiy / ochiq"].includes(status(p))).length,"#hero-expired":programs.filter(closed).length};for(const [k,v] of Object.entries(heroCounts)){const el=$(k);if(el)el.textContent=v}const hp=$("#hero-pending"),pending=heroCounts["#hero-total"]-heroCounts["#hero-open"]-heroCounts["#hero-expired"];if(hp)hp.textContent=pending?pending+" ta dasturda qabulni rasmiy sahifadan aniqlashtiring.":"";
 sync();const a=results();$('#title').textContent=savedOnly?'Saqlanganlar':f.match?'Qiziqishga mos natijalar':f.q?'Qidiruv natijalari':f.cat||'Barcha dasturlar';$('#count').textContent=a.length;
 $('#categories').innerHTML=cats.map((c,i)=>`<button data-act="category" data-id="${i}" class="${(f.cat||cats[0])===c?'on':''}" aria-pressed="${(f.cat||cats[0])===c}">${icon(catIcon(c))}${c}<small class="cat-count">${i?programs.filter(p=>inCat(p,c)).length:programs.length}</small></button>`).join('');
 $('#badge').hidden=!personal.saved.length;$('#badge').textContent=personal.saved.length;$('#ct').textContent='Taqqoslash'+(personal.compare.length?' ('+personal.compare.length+')':'');
 const active=Object.keys(f).filter(k=>!['sort','cat','q','match'].includes(k)&&f[k]);$('#ft').textContent='Filtrlar'+(active.length?' ('+active.length+')':'');
 const chip=k=>k==='ielts'?'IELTS shart emas':k==='age'?f.age+' yosh':k==='fee'?'Ariza · '+f[k]:f[k];
 $('#applied').innerHTML=active.map(k=>`<button data-act="remove" data-id="${k}" class="chip">${esc(chip(k))} ×</button>`).join('')+((active.length||f.q||f.match||savedOnly)?'<button class="chip" data-act="catalog">Barchasini ko‘rish</button>':'')+(location.protocol!=='file:'&&!savedOnly&&(f.cat||active.length||f.q||f.sort)?'<button class="chip" data-act="share">'+icon('copy')+' Havola</button>':'');
 $('#grid').innerHTML=a.map(card).join('')||'<div class="empty"><h3>'+(savedOnly&&!personal.saved.length?'Hali dastur saqlanmadi':'Mos dastur topilmadi')+'</h3><p>'+(savedOnly&&!personal.saved.length?'Dastur rasmidagi xatcho‘pni bosing.':'Boshqa kalit so‘zni sinang yoki filtrlarni kamaytiring.')+'</p><button class="blue" data-act="catalog">Barcha dasturlar</button></div>';
}
function show(title,content,wide=false){
 modal.className=wide?'wide':'';modal.innerHTML='<div class="split"><h2 id="modal-title">'+esc(title)+'</h2><button class="icon" aria-label="Yopish" data-act="close">'+icon('close')+'</button></div>'+content+'<div role="status" class="feedback" id="feedback" hidden></div>';if(!modal.open)modal.showModal();modal.scrollTop=0
}
const button=(act,label,id='',cls='outline')=>`<button type="button" data-act="${act}" data-id="${id}" class="${cls}">${label}</button>`;
const ext=(url,label,cls='')=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${esc(label)}</a>`;
function select(name,items,selected){return `<select name="${name}">${items.map(x=>'<option '+(x===selected?'selected':'')+' value="'+esc(x)+'">'+(x||'Barchasi')+'</option>').join('')}</select>`}
function filters(match){
 show(match?'Menga mos dasturlar':'Filtrlar',`<form id="filters" data-mode="${match?'match':'filters'}">${match?'<p>Kalit so‘zlarga asoslangan dastlabki qidiruv. Bu ariza berish huquqini aniqlamaydi. Fuqarolik, yosh, ta’lim va boshqa talablarni rasmiy sahifada tekshiring.</p><label class="field">Qiziqish yoki soha<input name="q" maxlength="160" placeholder="Masalan, IT yoki matematika" value="'+esc(f.q)+'"></label>'+'<br>':''}<div class="fields">${Object.entries(fields).map(([k,[label,options]])=>'<label>'+label+select(k,['',...options],f[k])+'</label>').join('')}<label>Yosh<input name="age" type="number" min="1" max="100" placeholder="Ixtiyoriy" value="${esc(f.age)}"></label><label class="pick" style="display:flex;align-self:end;padding-bottom:10px"><input style="width:18px;flex:none" type="checkbox" name="ielts" value="1" ${f.ielts?'checked':''}>IELTS shart emas</label></div><p>Yosh cheklovi aniq berilgan dasturlargagina yosh filtri qo‘llanadi; boshqa natijalar moslik kafolati emas. Har bir dastur tafsilotidagi yoshni hisoblash sanasini tekshiring.</p><div class="btns">${button('clear','Tozalash')}<button class="blue">${match?'Mosini topish':'Filtrni qo‘llash'}</button></div></form>`)
}
const dateDetail=p=>deadlineLabel(p)+(p.end?' · '+p.time+'<br>Toshkentda '+dateStr(new Date(end(p)+18e6).toISOString().slice(0,10))+' · '+new Date(end(p)+18e6).toISOString().slice(11,16):'');
function details(p){
 const saved=personal.saved.includes(p.id);
 show(p.title,`<div class="meta">${flag(p.country)} ${countries(p).join(' / ')} · ${p.org}</div><p>${p.text}</p><div class="panel"><div class="fact"><span>Toifa</span><b>${esc([p.kind,...(p.categories||[])].join(" · "))}</b></div>${p.event?'<div class="fact"><span>O‘tkazilish vaqti / joyi</span><b>'+esc(p.event)+'</b></div>':""}<div class="fact"><span>Qabul holati</span><b>${status(p)}</b></div><div class="fact"><span>Ariza muddati</span><b>${dateDetail(p)}</b></div><div class="fact"><span>Ariza to‘lovi</span><b>${p.fee||'Ko‘rsatilmagan'}</b></div>${p.note?'<p>'+p.note+'</p>':''}</div><h3>Moliyalashtirish · ${p.fund}</h3><p>${p.money}</p><h3>Til talabi</h3><p>${p.lang}</p><h3>Hujjatlar</h3><p>${p.docs}</p><p>${ext(p.url,'Rasmiy manba')} · ${p.checked?'Manba tekshiruvi: '+dateStr(p.checked):'Oxirgi ko‘rib chiqish: 29-dekabr 2026'}</p>${p.photoSources?.length?'<p class="photo-credit">Surat: '+esc(p.photoLabel||'Mavzuli tasvir')+' · '+esc(p.photoLicense||'')+' · '+p.photoSources.map((u,i)=>ext(u,'Surat manbasi'+(i?' '+(i+1):''))).join(' · ')+'</p>':''}<p class="source-warning">Qabul shartlari o‘zgarishi mumkin. Ariza topshirishdan oldin rasmiy sayt va mamlakatingizga tegishli talablarni tekshiring.</p><div class="options">${ext(p.apply||p.url,'Dastur sahifasi','blue')}${button('toggle',saved?'Saqlangan':'Saqlash',p.id)}${button('toggleCmp',personal.compare.includes(p.id)?'Taqqoslashdan olish':'Taqqoslash',p.id)}${p.date&&!closed(p)?button('calendar','Taqvimga qo‘shish',p.id):''}${button('detailLink',location.protocol==='file:'?'Manbani ulashish':'Havolani olish',p.id)}${saved?button('cabinet','Kabinetim'):''}</div>`)
}
function compare(){
 const a=personal.compare.map(byId);
 const rows=[['Toifa',p=>p.kind],['Davlat',p=>countries(p).join(', ')],['Tadbir vaqti',p=>p.event||'Rasmiy saytda'],['Bosqich',p=>p.level.join(', ')],['Qabul',status],['Muddat',dateDetail],['Ariza to‘lovi',p=>p.fee||'Ko‘rsatilmagan'],['Xarajat',p=>p.money],['Til',p=>p.lang],['Talablar',p=>p.text],['Hujjatlar',p=>p.docs],['Manba',p=>ext(p.url,'Rasmiy sahifa')]];
 show('Dasturlarni taqqoslash',(a.length<2?'<p>Taqqoslash uchun ikkita yoki uchta dastur tanlang.</p>':'')+'<div class="options">'+programs.map(p=>'<label class="pick"><input type="checkbox" data-pick="'+p.id+'" '+(a.includes(p)?'checked':'')+'>'+p.title+'</label>').join('')+'</div>'+(a.length>=2?'<div class="scroller"><table><tr><th>Mezon</th>'+a.map(p=>'<th>'+p.title+'</th>').join('')+'</tr>'+rows.map(([k,fn])=>'<tr><th>'+k+'</th>'+a.map(p=>'<td>'+fn(p)+'</td>').join('')+'</tr>').join('')+'</table></div>':'')+'<div class="btns">'+button('clearCmp','Tanlovni tozalash')+button('close','Tayyor','','blue')+'</div>',true)
}
function cabinet(){
 show('Kabinetim',`<p>Arizalar va belgilangan hujjatlar faqat shu brauzerda saqlanadi.</p>${personal.saved.map(byId).map(p=>`<div class="panel"><button class="link-title" data-act="detail" data-id="${p.id}">${p.title}</button><p>${dateStr(p.date)} · ${status(p)}</p><label class="field">Arizam holati${select(p.id,states,personal.progress[p.id])}</label><h3>Hujjatlarim</h3>${p.docs.replace(/\.$/,'').split(/, | va /).map((doc,i)=>'<label class="pick"><input type="checkbox" data-doc="'+p.id+i+'" '+(personal.docs[p.id+i]?'checked':'')+'>'+doc+'</label>').join('')}<div class="options">${p.date&&!closed(p)?button('calendar','Taqvimga qo‘shish',p.id):''}${button('unSave','Saqlanganlardan olish',p.id)}</div></div>`).join('')||'<div class="panel">Arizalarni kuzatish uchun dastur kartasidagi xatcho‘pni bosing.</div>'}<div class="btns">${button('catalog','Dasturlarni ko‘rish','','blue')}</div>`)
}
function calendar(p){
 const utc=d=>new Date(d).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const when=p.end?utc(end(p)):'',day=p.date.replaceAll('-',''),next=new Date(Date.parse(p.date)+864e5).toISOString().slice(0,10).replaceAll('-','');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//EduHub//UZ//UZ','BEGIN:VEVENT','UID:'+p.id+'-'+day+'@eduhub.local','DTSTAMP:'+utc(Date.now()),when?'DTSTART:'+when:'DTSTART;VALUE=DATE:'+day,when?'DTEND:'+utc(end(p)+6e5):'DTEND;VALUE=DATE:'+next,'SUMMARY:Ariza muddati - '+p.title,'URL:'+p.url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Ariza muddatini tekshiring','TRIGGER:-P3D','END:VALARM','END:VEVENT','END:VCALENDAR',''];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));a.download=p.id+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);notify('Yuklangan faylni taqvimga kiriting. Eslatma 3 kun oldin beriladi.')
}
function toggleSet(key,id){let a=personal[key];if(a.includes(id))a.splice(a.indexOf(id),1);else if(key==='compare'&&a.length>=3){notify('Ko‘pi bilan 3 ta dasturni taqqoslash mumkin.');return false}else a.push(id);persist();render();return true}
function jump(){modal.close();$('#catalog').scrollIntoView({block:'start'})}
function reset(){f={};savedOnly=false;$('#q').value='';$('#sort').value='';render()}
async function share(id){let url=new URL(location.href);if(id)url.search='';url.hash=id||'';try{if(url.protocol==='file:'){if(id){show('Rasmiy manbani ulashish','<label class="field">Havola<input readonly value="'+esc(byId(id).url)+'"></label>');modal.querySelector('input').select();return}throw Error();}await navigator.clipboard.writeText(url.href);notify('Havola nusxalandi')}catch{if(url.protocol==='file:'){notify('Havola sayt internetda ochilganda ishlaydi.');return}show('Havolani nusxalang','<label class="field">Havola<input readonly value="'+esc(url.href)+'"></label>');modal.querySelector('input').select()}}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-act]');if(!target)return;const {act,id}=target.dataset,p=byId(id);
 const opened=act==='menu'&&!$('#nav').classList.contains('open');$('#nav').classList.toggle('open',opened);$('[data-act=menu]').setAttribute('aria-expanded',opened);
 switch(act){
 case 'theme':personal.dark=!personal.dark;theme();persist();break;
 case 'close':modal.close();break;
 case 'catalog':reset();jump();break;
 case 'saved':reset();savedOnly=true;render();jump();break;
 case 'filter':case 'match':filters(act==='match');break;
 case 'clear':$('#filters').querySelectorAll('select,input').forEach(el=>{if(el.type==='checkbox')el.checked=false;else el.value=''});break;
 case 'navcat':reset();f.cat=cats[+id]||'';render();jump();break;
 case 'category':f.cat=cats[+id]==='Barchasi'?'':cats[+id];render();break;
 case 'remove':delete f[id];render();break;
 case 'detail':details(p);break;
 case 'save':case 'toggle':case 'unSave':toggleSet('saved',id);if(act==='toggle')details(p);else if(act==='unSave')cabinet();else notify(personal.saved.includes(id)?'Kabinetga saqlandi':'Saqlanganlardan olindi');break;
 case 'toggleCmp':if(toggleSet('compare',id))details(p);break;
 case 'compare':compare();break;
 case 'clearCmp':personal.compare=[];persist();render();compare();break;
 case 'cabinet':cabinet();break;
 case 'calendar':calendar(p);break;
 case 'detailLink':case 'share':share(id);break;
 case 'mentor':if(modal.open)modal.close();$('#mentorlik').scrollIntoView({block:'start'});break;
 case 'check':{const errors=audit(programs);show('Katalog tekshiruvi','<p>'+programs.length+' ta e’lon · '+programs.filter(p=>!closed(p)).length+' ta qabul ochiq yoki joyga bog‘liq · '+programs.filter(closed).length+' ta yopilgan.</p><div class="panel">'+(errors.map(esc).join('<br>')||'Takroriy manba, bir xil sarlavha, bo‘sh muddat yoki bepul deb ko‘rsatilgan pullik e’lon aniqlanmadi.')+'</div><p>Tekshiruv katalog ichidagi ma’lumotlarni solishtiradi. Tashkilotlarning saytlari avtomatik kuzatilmaydi. Har bir dastur tafsilotida oxirgi tekshiruv sanasi ko‘rsatiladi. 2027-yil 1-yanvarda muddat va narxlar qayta ko‘rib chiqildi.</p>');break}
 case 'sources':show('Manbalar',programs.map(p=>'<p>'+ext(p.url,p.title)+'</p>').join('')+'<h3>Suratlar</h3>'+programs.flatMap(p=>(p.photoSources||[]).map(u=>'<p>'+ext(u,p.photoLabel||p.title)+' · '+esc(p.photoLicense||'')+'</p>')).join(''));break;
 }
});
document.addEventListener('change',e=>{let el=e.target;if(el.id==='sort'){f.sort=el.value;render()}else if(el.dataset.pick){if(!toggleSet('compare',el.dataset.pick))el.checked=false;else if(modal.open)compare()}else if(el.dataset.doc){personal.docs[el.dataset.doc]=el.checked;persist()}else if(el.tagName==='SELECT'&&byId(el.name)){personal.progress[el.name]=el.value;persist();notify('Ariza holati saqlandi')}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='search'){f.q=$('#q').value.trim().slice(0,160);delete f.match;savedOnly=false}else if(e.target.id==='filters'){let data=Object.fromEntries(new FormData(e.target));let match=e.target.dataset.mode==='match';f={...data,sort:f.sort,cat:match?'':f.cat,match:match?'1':'',q:match?data.q.trim():f.q};if(match)savedOnly=false;$('#q').value=f.q||'';
}render();jump()});
$('#q').addEventListener('input',e=>{f.q=e.target.value.trim().slice(0,160);delete f.match;savedOnly=false;render()});
modal.addEventListener('close',()=>{if(location.hash&&byId(location.hash.slice(1)))history.replaceState(null,'',location.href.split('#')[0])});
function init(){readUrl();render();const p=byId(location.hash.slice(1));if(p)details(p)}
const consultTopic=$('#consult-topic'),consultLink=$('#consult-link');if(consultTopic&&consultLink){const updateConsult=()=>{const topic=consultTopic.value||'Dastur tanlash';consultLink.href='https://t.me/Rasulbek_Hasanov?text='+encodeURIComponent('Assalomu alaykum! EduHub sayti orqali onlayn konsultatsiya so‘ramoqchiman. Mavzu: '+topic+'. Iltimos, vaqt va xizmat narxi haqida ma’lumot bersangiz.');};consultTopic.addEventListener('change',updateConsult);updateConsult()}
window.addEventListener('popstate',init);window.addEventListener('hashchange',()=>{const p=byId(location.hash.slice(1));if(p)details(p)});init();

