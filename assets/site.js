const menu=document.querySelector('#menu-button');
const navigation=document.querySelector('#site-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);});
const input=document.querySelector('#search-input');
const panel=document.querySelector('#project-results');
const list=document.querySelector('#search-links');
const status=document.querySelector('#search-status');
function search(){
 const term=input.value.trim().toLowerCase();list.replaceChildren();
 if(!term){panel.hidden=true;status.textContent='';return;}
 const words=term.split(/\s+/);const matches=(window.PROJECTS||[]).filter(p=>words.every(word=>(p.title+' '+p.text).toLowerCase().includes(word)));
 matches.sort((a,b)=>Number(b.title.toLowerCase().includes(term))-Number(a.title.toLowerCase().includes(term)));
 panel.hidden=false;status.textContent=matches.length?`${matches.length} matching page${matches.length===1?'':'s'}`:'No matching projects. Try FPGA, reconstruction, camera or LSTM.';
 for(const p of matches){const li=document.createElement('li');const a=document.createElement('a');a.href=p.id+'.html';a.textContent=p.title;const desc=document.createElement('p');desc.textContent=p.description;li.append(a,desc);list.append(li);}
}
input.addEventListener('input',search);input.addEventListener('focus',()=>{if(input.value.trim())search();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;menu.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');}if(e.key==='ArrowDown'&&document.activeElement===input&&!panel.hidden){e.preventDefault();list.querySelector('a')?.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.portfolio-search'))panel.hidden=true;});
