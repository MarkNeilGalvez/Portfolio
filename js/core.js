const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* image helper: imgUrl('name') -> assets/images/name.webp */
const imgUrl=n=>`assets/images/${n}.webp`;
/* sound (opt-in) */
let on=false,ac;function blip(f=660,d=.07){if(!on)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
$('#snd').onclick=e=>{on=!on;if(on&&!ac)ac=new(window.AudioContext||window.webkitAudioContext)();e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'SFX ON':'SFX OFF';blip(880)};
let bonus=0;
