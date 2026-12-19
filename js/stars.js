/* stars */
(function(){const c=$('#stars'),x=c.getContext('2d');let W,H,S=[],mx=0,my=0;
 function fit(){W=c.width=innerWidth;H=c.height=innerHeight;S=Array.from({length:innerWidth<700?50:110},()=>({x:Math.random()*W,y:Math.random()*H,z:1+Math.random()*2|0,t:Math.random()*6,k:['#f4f1ff','#4dd8ff','#ffd23f','#ff4fa3'][Math.random()*4|0]}))}
 fit();addEventListener('resize',fit);addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
 let run=true;document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run&&!RM)draw()});
 function draw(t=0){x.clearRect(0,0,W,H);S.forEach(s=>{const o=RM?1:(Math.sin(t/600+s.t)>0?1:.35);x.globalAlpha=o;x.fillStyle=s.k;x.fillRect(Math.round(s.x+mx*s.z*14),Math.round((s.y+scrollY*.05*s.z)%H),s.z*2,s.z*2)});if(!RM&&run)requestAnimationFrame(draw)}
 draw()})();
