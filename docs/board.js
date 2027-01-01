'use strict';
(() => {
  const text = (tag, value) => {
    const el = document.createElement(tag);
    el.textContent = value;
    return el;
  };
  const story = document.getElementById('story');
  const more = document.getElementById('newsAll');
  const title = document.getElementById('bulletinTitle');
  const date = document.getElementById('day');
  const valid = p => p && typeof p.title==='string' && typeof p.body==='string'
    && /^\d{4}-\d\d-\d\d$/.test(p.day) && /^https:\/\//.test(p.url);
  let items = [];
  function openNews(entries) {
    show(entries.length===1?'E’lon':'Kunlik e’lonlar','<div id="news-list"></div>');
    const feed = document.getElementById('news-list');
    for(const p of entries) {
      const card = document.createElement('section');
      card.className='news-card';
      const when=text('time',dateStr(p.day));when.dateTime=p.day;
      card.append(when,text('h3',p.title));if(typeof p.image==='string'&&/^elon\/[a-f0-9]{16}\.png$/.test(p.image)){const img=document.createElement('img');img.className='news-poster';img.src=p.image+'?v=20270102-country3';img.alt=p.title+' — EduHub';img.loading='lazy';card.append(img)}card.append(text('p',p.body));
      const link=text('a','Rasmiy manba');
      link.href=p.url;link.rel='noopener noreferrer';link.target='_blank';
      if(/^[a-f0-9]{16}$/.test(p.slug)){
        const page=text('a','E’lon sahifasi');
        page.href='elon/'+p.slug+'.html';
        card.append(page);
      }
      card.append(link);
      if(p.channel && /^https:\/\/t\.me\/[A-Za-z0-9_]+\/\d+$/.test(p.channel)){
        const channel=text('a','Telegramda ko‘rish');
        channel.href=p.channel;channel.rel='noopener noreferrer';channel.target='_blank';card.append(channel);
      }
      feed.append(card);
    }
  }
  function update(news) {
    items=Array.isArray(news)?news.filter(valid).sort((a,b)=>b.day.localeCompare(a.day)):[];
    more.hidden=false;
    more.textContent=items.length===1?'Batafsil':'Barcha e’lonlar';
    if(items.length){
      const p=items[0];
      title.textContent='Kunlik e’lon';
      date.dateTime=p.day;date.textContent=dateStr(p.day);
      const thumb=document.getElementById('news-thumb');if(thumb){const validImage=typeof p.image==='string'&&/^elon\/[a-f0-9]{16}\.png$/.test(p.image);thumb.hidden=!validImage;if(validImage){thumb.src=p.image+'?v=20270102-country3';thumb.alt=p.title}}
      story.textContent=p.title;story.onclick=()=>{if(/^[a-f0-9]{16}$/.test(p.slug))location.href='elon/'+p.slug+'.html';else openNews([p])};
      more.onclick=()=>openNews(items);
    }else{
      const next=programs.filter(p=>p.date&&!closed(p)).sort((a,b)=>end(a)-end(b))[0];
      title.textContent=next?'Eng yaqin ariza muddati':'E’lonlar';
      date.textContent=next?dateStr(next.date):'';if(next)date.dateTime=next.date;else date.removeAttribute?.('datetime');
      story.textContent=next?next.title:'Yangi e’lonlar shu yerda chiqadi';
      story.disabled=!next;
      story.onclick=()=>{if(next)details(next)};
      more.onclick=()=>show('Kunlik e’lonlar','<div class="panel">Hozircha e’lonlar yo‘q. Yangi e’lonlar tasdiqlangach bu yerda ko‘rinadi.</div>');
    }
  }
  update(window.EDUHUB_NEWS);
  if(location.protocol==='https:'||location.protocol==='http:'){
    async function refresh(){
      if(document.hidden)return;
      try{
        const r=await fetch('news.js?v='+Math.floor(Date.now()/300000),{cache:'no-store'});
        if(!r.ok)return;
        const match=(await r.text()).trim().match(/^window\.EDUHUB_NEWS = (\[.*\]);$/s);
        if(match)update(JSON.parse(match[1]));
      }catch{}
    }
    refresh();setInterval(refresh,300000);
    document.addEventListener('visibilitychange',refresh);
  }
})();
