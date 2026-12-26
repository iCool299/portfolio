/* text, film player and buttons. The 3D world is in world.js */
const $=i=>document.getElementById(i),by=Object.fromEntries(PROJECTS.map(p=>[p.id,p]));
const WORDS=['TALKING\nHEAD','REAL\nESTATE','MOTION','AI + 3D','DOCUMENTARY'];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const card=id=>({...by[CARDS[id].p],...CARDS[id],cover:id});
$('flat').innerHTML=GROUPS.map(([a,,ids])=>`<h2>${a}</h2><div>${ids.map(k=>`<button data-i="${k}"><img src="img/${k}.jpg" alt="" loading="lazy"><b>${card(k).title}</b></button>`).join('')}</div>`).join('');
$('seg').insertAdjacentHTML('beforeend',GROUPS.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join(''));
document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>show(card(b.dataset.i)));
const stop=()=>{const v=$('media').querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}$('media').innerHTML=''};
/* the film takes the height the text leaves, so the whole window fits the screen */
const fit=()=>{const d=$('dlg'),m=$('media').firstChild;if(!d.open||!m)return;m.style.maxHeight=d.classList.contains('tall')&&innerWidth>699?'':Math.max(innerHeight*.35,innerHeight-50-$('info').offsetHeight)+'px'};
addEventListener('resize',fit);
const open_=()=>{if(!$('dlg').open)$('dlg').showModal();fit();$('dlg').scrollTop=0};
/* one project, or one card's share of it. */
function show(p){
  $('dt').textContent=p.title;$('dx').textContent=p.text;$('go').href=p.url;$('go').textContent=/instagram/.test(p.url)?'See it on Instagram':'See it on Behance';
  $('cr').innerHTML=[[p.studio?'Studio':'Client',p.client],...p.credits].filter(c=>!/project|Social/.test(c[1])).map(([k,v])=>`<p><span>${k}</span>${v}</p>`).join('');
  const F=p.films||[],m=$('media'),s=$('strip');$('dlg').classList.toggle('tall',!!F.length&&!p.wide);$('note').hidden=!p.silent;
  s.innerHTML=F.length>1?F.map((f,i)=>`<button data-f="${i}" aria-label="Film ${i+1}"><img src="thumb/${f}.jpg" alt=""></button>`).join(''):'';
  const play=i=>{stop();m.innerHTML=`<video src="video/${F[i]}.mp4" poster="thumb/${F[i]}.jpg" controls playsinline autoplay></video>`;[...s.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));fit();m.firstChild.play?.().catch(()=>{})};
  s.onclick=e=>{const b=e.target.closest('button');if(b)play(+b.dataset.f)};
  if(F.length)play(0);else m.innerHTML=`<img src="img/${p.full||p.cover||p.id}.jpg" alt="${p.title}">`;
  open_();
}
$('x').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclose=()=>{stop();window.filmClosed?.()};
/* the address comes from projects.js */
$('mail').hidden=$('copy').hidden=!EMAIL;$('mail').textContent=EMAIL;if(EMAIL)$('mail').href='mailto:'+EMAIL;
$('wa').hidden=!WHATSAPP;$('wa').href='https://wa.me/'+WHATSAPP.replace(/\D/g,'');
$('copy').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText(EMAIL)}catch{ok=0}$('copy').textContent=ok?'Email copied':'Select the address above';setTimeout(()=>$('copy').textContent='Copy email',2200)};
/* without 3D the page is a normal scrolling page */
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>window.fly?fly(+b.dataset.go):document.body.classList.contains('on')?window.goTo=+b.dataset.go:$({0:'home',1:'flat',6:'about',7:'contact'}[b.dataset.go]).scrollIntoView({behavior:calm?'auto':'smooth'}));
