const ring=document.querySelector('.ring'), image=ring.querySelector('img');
const modes=[...document.querySelectorAll('.modes button')];
const apps=['Safari','Terminal','Notes','Finder','Calendar','Mail','Photos','Music'];
let style='Classic', selected=0;
function show(name,i){
  style=name; selected=i;
  image.src='img/v3/'+name.replaceAll(' ','')+'-'+i+'.webp';
  image.alt=name+' · '+apps[i];
  modes.forEach(b=>b.setAttribute('aria-pressed',b.textContent===name));
  ring.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
modes.forEach(b=>b.onclick=()=>show(b.textContent,selected));
apps.forEach((app,i)=>{
  const b=document.createElement('button'), a=i*Math.PI/4;
  b.setAttribute('aria-label',app);
  b.style.left=(50+35*Math.sin(a))+'%';
  b.style.top=(50-35*Math.cos(a))+'%';
  b.onpointerenter=b.onclick=b.onfocus=()=>{if(i!==selected)show(style,i)};
  ring.append(b);
});
const requested=new URLSearchParams(location.search).get('style');
show(modes.some(b=>b.textContent===requested)?requested:style,selected);

const launchHelp=document.getElementById('launch');
function revealHelp(){
  if(location.hash==='#launch') launchHelp.open=true;
}
window.addEventListener('hashchange',revealHelp);
document.querySelector('a[href="#launch"]').addEventListener('click',()=>{launchHelp.open=true});
revealHelp();
