const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const envelope=$('[data-landing-screenshot-id="invite-envelope"]'),audio=$('audio');
audio.src='assets/music.mp3';audio.loop=true;audio.volume=.45;
const music=document.createElement('button');music.className='music-control';music.type='button';music.setAttribute('aria-label','Play music');music.textContent='♫';document.body.append(music);
async function play(){try{await audio.play();music.classList.add('playing');music.setAttribute('aria-label','Pause music')}catch{music.setAttribute('aria-label','Play music')}}
music.onclick=()=>{if(audio.paused)play();else{audio.pause();music.classList.remove('playing');music.setAttribute('aria-label','Play music')}};
document.body.style.overflow='hidden';
$('a[href="?open=1"]',envelope).onclick=e=>{e.preventDefault();play();envelope.classList.add('opening');document.body.style.overflow='';setTimeout(()=>{envelope.remove();startAutoScroll()},1400)};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08});
$$('[data-showcase-root] > section').slice(1).forEach(s=>{s.classList.add('reveal');observer.observe(s)});
const countdown=$$('*').find(e=>e.children.length===0&&e.textContent==='Calculating...');
function tick(){const remaining=Math.max(0,new Date('2027-01-08T15:00:00+06:00')-Date.now());if(countdown)countdown.innerHTML=`<span class="countdown-grid">${[Math.floor(remaining/86400000),Math.floor(remaining/3600000)%24,Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60].map((n,i)=>`<span><strong>${String(n).padStart(2,'0')}</strong><small>${['Days','Hours','Minutes','Seconds'][i]}</small></span>`).join('')}</span>`}tick();setInterval(tick,1000);
const rsvp=document.createElement('dialog');rsvp.className='local-dialog';rsvp.innerHTML='<form><button type="button" class="close-dialog" aria-label="Close RSVP">×</button><h2>Confirm attendance</h2><p>We can’t wait to celebrate with you.</p><label>Your name<input name="name" required autocomplete="name"></label><label>Will you attend?<select name="attendance"><option>Joyfully accepts</option><option>Regretfully declines</option></select></label><label>Number of guests<input name="guests" type="number" min="1" max="20" value="1" required></label><p class="local-note">Template preview: your response is saved on this device.</p><button type="submit">Save response</button><p role="status"></p></form>';document.body.append(rsvp);
$$('button').find(e=>e.textContent.trim()==='CONFIRM ATTENDANCE').onclick=()=>rsvp.showModal();$('.close-dialog',rsvp).onclick=()=>rsvp.close();$('form',rsvp).onsubmit=e=>{e.preventDefault();localStorage.setItem('wedding-rsvp',JSON.stringify(Object.fromEntries(new FormData(e.target))));$('[role="status"]',rsvp).textContent='Your response has been saved on this device. Thank you!'};
$$('a[href*="chungdoi.com"]').forEach(a=>{a.removeAttribute('href');a.textContent='With love, Ripon & Jui'});

// Keep a fractional position: rounding a sub-pixel increment each frame can stall scrolling.
const scrollControl=document.createElement('button');
scrollControl.type='button';scrollControl.className='scroll-control';scrollControl.hidden=true;
scrollControl.setAttribute('aria-label','Pause automatic scrolling');
scrollControl.setAttribute('aria-pressed','false');scrollControl.textContent='Ⅱ Auto scroll';
document.body.append(scrollControl);
let autoScrolling=false,scrollFrame=0,previousTime=0,scrollPosition=0;
function stopAutoScroll(){
  autoScrolling=false;cancelAnimationFrame(scrollFrame);previousTime=0;
  scrollControl.textContent='▶ Auto scroll';
  scrollControl.setAttribute('aria-label','Resume automatic scrolling');
  scrollControl.setAttribute('aria-pressed','false');
}
function advanceScroll(time){
  if(!autoScrolling)return;
  if(document.hidden||document.querySelector('dialog[open]')){
    previousTime=0;scrollFrame=requestAnimationFrame(advanceScroll);return;
  }
  if(previousTime){
    const elapsed=Math.min(time-previousTime,64);
    const end=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    scrollPosition=Math.min(end,scrollPosition+elapsed*.028);
    window.scrollTo({top:scrollPosition,behavior:'instant'});
    if(scrollPosition>=end){stopAutoScroll();return;}
  }
  previousTime=time;scrollFrame=requestAnimationFrame(advanceScroll);
}
function startAutoScroll(){
  if(envelope.isConnected||autoScrolling)return;
  scrollControl.hidden=false;autoScrolling=true;previousTime=0;scrollPosition=window.scrollY;
  scrollControl.textContent='Ⅱ Auto scroll';
  scrollControl.setAttribute('aria-label','Pause automatic scrolling');
  scrollControl.setAttribute('aria-pressed','true');
  scrollFrame=requestAnimationFrame(advanceScroll);
}
scrollControl.onclick=()=>autoScrolling?stopAutoScroll():startAutoScroll();
window.addEventListener('wheel',stopAutoScroll,{passive:true});
window.addEventListener('touchstart',e=>{if(!e.target.closest('.scroll-control,.music-control'))stopAutoScroll()},{passive:true});
window.addEventListener('pointerdown',e=>{
  if(!envelope.isConnected&&!e.target.closest('.scroll-control,.music-control'))stopAutoScroll();
},{passive:true});
window.addEventListener('keydown',e=>{
  if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))stopAutoScroll();
});
