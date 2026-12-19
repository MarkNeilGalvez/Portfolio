/* enter = start */
addEventListener('keydown',e=>{if(e.key==='Enter'&&scrollY<innerHeight/2&&document.activeElement===document.body){blip(880);location.hash='player'}});
$('#go').addEventListener('click',()=>blip(880));
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el));
/* toast + achievement */
const T=$('#toast');function toast(m){T.innerHTML=m;T.classList.add('on');blip(988,.15);setTimeout(()=>T.classList.remove('on'),3200)}
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){bonus+=1000;toast('★ ACHIEVEMENT UNLOCKED<br>Educ-Tour completed');o.disconnect()}},{threshold:.5}).observe($('#cert'));
/* xp */
const xp=$('#xp');function score(){const h=document.documentElement.scrollHeight-innerHeight;const v=Math.round((scrollY/Math.max(h,1))*5000)+bonus;xp.textContent='XP '+String(v).padStart(6,'0')}
addEventListener('scroll',score,{passive:true});score();setInterval(score,500);
/* continue countdown */
let n=9;const cd=$('#cd');let vis=false;new IntersectionObserver(es=>vis=es[0].isIntersecting).observe($('#continue'));
if(!RM)setInterval(()=>{if(!vis)return;n=n?n-1:9;cd.textContent=n;blip(300+n*40,.05)},1000);
