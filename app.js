const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const envelope=$('[data-landing-screenshot-id="invite-envelope"]'),audio=$('audio');
audio.src='assets/music.mp3';audio.loop=true;audio.volume=.45;
const music=document.createElement('button');music.className='music-control';music.type='button';music.setAttribute('aria-label','Play music');music.textContent='♫';document.body.append(music);
async function play(){try{await audio.play();music.classList.add('playing');music.setAttribute('aria-label','Pause music')}catch{music.setAttribute('aria-label','Play music')}}
music.onclick=()=>{if(audio.paused)play();else{audio.pause();music.classList.remove('playing');music.setAttribute('aria-label','Play music')}};
document.body.style.overflow='hidden';
$('a[href="?open=1"]',envelope).onclick=e=>{
  e.preventDefault();
  play();
  envelope.classList.add('opening');
  document.body.style.overflow='';
  setTimeout(()=>{
    document.body.append($('.landing-stars',envelope));
    envelope.remove();
    startAutoScroll();
  },1400);
};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08});
$$('[data-showcase-root] > section').slice(1).forEach(s=>{s.classList.add('reveal');observer.observe(s)});
const countdown=$$('*').find(e=>e.children.length===0&&e.textContent==='Calculating...');
function tick(){const remaining=Math.max(0,new Date('2027-01-09T12:00:00+06:00')-Date.now());if(countdown)countdown.innerHTML=`<span class="countdown-grid">${[Math.floor(remaining/86400000),Math.floor(remaining/3600000)%24,Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60].map((n,i)=>`<span><strong>${String(n).padStart(2,'0')}</strong><small>${['Days','Hours','Minutes','Seconds'][i]}</small></span>`).join('')}</span>`}tick();setInterval(tick,1000);
$$('a[href*="chungdoi.com"]').forEach(a=>{a.removeAttribute('href');a.textContent='With love, Ripon & Jui'});

// Keep a fractional position: rounding a sub-pixel increment each frame can stall scrolling.
let autoScrolling=false,scrollFrame=0,previousTime=0,scrollPosition=0;
function stopAutoScroll(){
  autoScrolling=false;cancelAnimationFrame(scrollFrame);previousTime=0;
}
function advanceScroll(time){
  if(!autoScrolling)return;
  if(document.hidden){
    previousTime=0;scrollFrame=requestAnimationFrame(advanceScroll);return;
  }
  if(previousTime){
    const elapsed=Math.min(time-previousTime,64);
    const end=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    scrollPosition=Math.min(end,scrollPosition+elapsed*.038);
    window.scrollTo({top:scrollPosition,behavior:'instant'});
    if(scrollPosition>=end){stopAutoScroll();return;}
  }
  previousTime=time;scrollFrame=requestAnimationFrame(advanceScroll);
}
function startAutoScroll(){
  if(envelope.isConnected||autoScrolling)return;
  autoScrolling=true;previousTime=0;scrollPosition=window.scrollY;
  scrollFrame=requestAnimationFrame(advanceScroll);
}
// A tap or click on the invitation toggles scrolling without affecting its controls.
window.addEventListener('click',e=>{
  if(envelope.isConnected||e.target.closest('a,button,input,textarea,select,label,[role="button"],[contenteditable]'))return;
  autoScrolling?stopAutoScroll():startAutoScroll();
});
window.addEventListener('wheel',stopAutoScroll,{passive:true});
window.addEventListener('touchmove',stopAutoScroll,{passive:true});
window.addEventListener('keydown',e=>{
  if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))stopAutoScroll();
});
