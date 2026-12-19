/* inventory */
$('#inv').innerHTML=INV.map(i=>`<div class="slot"><i style="background:${i[2]}"></i>${i[0]}<small>${i[1]}</small></div>`).join('');
$$('.slot').forEach(s=>s.addEventListener('click',()=>{blip(520+Math.random()*400);bonus+=50}));
