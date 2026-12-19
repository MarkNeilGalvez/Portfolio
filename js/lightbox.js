/* lightbox */
const lb=$('#lb');document.addEventListener('click',e=>{const i=e.target.closest('.sw img,.ph img,.cert');if(i){lb.firstElementChild.src=i.src;lb.firstElementChild.alt=i.alt;lb.classList.add('on')}else if(lb.classList.contains('on'))lb.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
