// Events: cards and filters
mount('events', `
<section id="events" class="alt"><div class="w"><div class="head fade"><h2>Events &amp; Workshops</h2><p>Upcoming and recent activities</p></div><div class="filters fade"><span class="events-pill" aria-hidden="true"></span><button class="btn" data-f="all" aria-pressed="true">All Events</button><button class="btn" data-f="up" aria-pressed="false">Upcoming</button><button class="btn" data-f="past" aria-pressed="false">Past Recaps</button></div><p class="empty" hidden>Next event coming soon.</p><div class="grid" id="evs"></div></div></section>
`);

{ // braces keep these names private to this file
const today=new Date().toLocaleDateString('en-CA'); // today as YYYY-MM-DD
// Newest first, then build one card per event
$('#evs').innerHTML=events.sort((a,b)=>b[0].localeCompare(a[0])).map(([d,n,v,desc,type,img])=>{
  const u=d>=today; // true if the event is upcoming
  // data-s is what the filter buttons check
  return `<article class="card fade" data-s="${u?'up':'past'}"><img src="${img}" alt=""><div class="pad"><div class="meta"><span>${new Date(d+'T00:00').toLocaleDateString('en-IN',{dateStyle:'medium'})}, ${v}</span><span>${u?'Upcoming':'Past'}</span></div><h3>${n}</h3><p>${desc}</p></div><div class="foot">${type}${u?'<a class="btn p" href="#join">Register</a>':''}</div></article>`;
}).join('');

// Sliding highlight pill behind the selected filter button
const pill=$('.events-pill');
let active=$('[data-f][aria-pressed="true"]');
function placePill(b,instant){
  if(!b)return;
  if(instant)pill.style.transition='none'; // snap without sliding on load/resize/font load
  pill.style.width=b.offsetWidth+'px';
  pill.style.height=b.offsetHeight+'px';
  pill.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;
  if(instant){void pill.offsetWidth;pill.style.transition=''} // re-enable sliding
}
placePill(active,true);
addEventListener('resize',()=>placePill(active,true));
document.fonts?.ready.then(()=>placePill(active,true)); // realign after web fonts load

// Filter buttons: All, Upcoming, Past
$$('[data-f]').forEach(b=>b.onclick=()=>{
  let n=0; // how many cards are visible
  active=b;
  $$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b)); // highlight the clicked one
  placePill(b,false);
  $$('[data-s]').forEach(c=>{
    c.hidden=b.dataset.f!=='all'&&c.dataset.s!==b.dataset.f; // hide cards that don't match
    if(!c.hidden)n++;
  });
  $('.empty').hidden=n>0; // show "coming soon" if nothing is left
});
}
