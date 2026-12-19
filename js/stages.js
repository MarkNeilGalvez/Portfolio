/* stages */
let cur=0,img=0;const L=$('#stlist'),D=$('#detail');
L.innerHTML=P.map((p,i)=>`<button class="stg" role="tab" data-i="${i}" aria-selected="${i===0}">STAGE ${i+1}<br>${p.n}<small>${p.t}</small></button>`).join('');
function show(i,k=0){cur=i;img=k;const p=P[i];$$('.stg').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 const link=(u,t,c='')=>u?`<a class="btn ${c}" href="${u}" target="_blank" rel="noopener">${t} ↗</a>`:'';
 D.innerHTML=`<div class="dt"><div><div class="sw"><img src="${imgUrl(p.s[k])}" alt="${p.n} screenshot ${k+1}"></div>${p.s.length>1?`<div class="th">${p.s.map((s,j)=>`<img data-k="${j}" class="${j===k?'on':''}" src="${imgUrl(s)}" alt="Screenshot ${j+1}">`).join('')}</div>`:''}</div><div><h3>${p.n}</h3><p>${p.d}</p><p><span class="lb">ROLE</span><br>${p.r}</p><div class="lb">TECH</div><div class="tags">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div><div>${p.gh?link(p.gh,p.gh2?'FRONTEND':'GITHUB','sm'):'<span class="btn sm dim">PRIVATE REPO</span>'} ${link(p.gh2,'BACKEND','sm')} ${p.demo?link(p.demo,p.dl||'LIVE DEMO','alt'):'<span class="btn sm dim">DEMO ON REQUEST</span>'}</div></div></div>`}
show(0);
L.addEventListener('click',e=>{const b=e.target.closest('.stg');if(b){show(+b.dataset.i);blip(740);bonus+=250}});
L.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=(cur+(e.key==='ArrowDown'?1:P.length-1))%P.length;show(n);$$('.stg')[n].focus();blip(600)}});
D.addEventListener('click',e=>{const t=e.target.closest('.th img');if(t){show(cur,+t.dataset.k);blip(900)}});
