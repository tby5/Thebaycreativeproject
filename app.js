
const d=document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const EMAIL='TheBayCreative@gmail.com';
const pick=(n,v)=>$(`#f input[value="${n}"]`).checked=v;

if($('#have')){
const pts={Website:30,Marketing:30,Branding:15,'Business Tools':15},rows=$$('#rank li');
function sim(){
const s=$$('#have input:checked').reduce((a,i)=>a+pts[i.value],10);
rows[3].dataset.s=s;
[...rows].sort((a,b)=>b.dataset.s-a.dataset.s).forEach((li,i)=>{li.style.transform=`translateY(${i*60}px)`;li.firstElementChild.textContent=i+1});
$('#meter').style.width=s+'%';
$('#say').textContent=s>75?'You’re the easy choice.':s>35?'You’re in the running.':'Customers may never get to you.';
}
$('#have').onchange=sim;sim();
$('#bn').oninput=e=>$('#me').textContent=e.target.value||'Your business';
$('#fix').onclick=e=>{const q=new URLSearchParams({biz:$('#bn').value});$$('#have input:not(:checked)').forEach(i=>q.append('need',i.value));e.target.href='contact.html?'+q};}

if($('#panel')){
const S={Website:['Made For Phones','Built To Show Up In Search','One Tap To Call, Book Or Buy'],Branding:['Logos With Character','Graphics That Match','Print That Gets Kept'],Marketing:['Social Media And Email','Search Listings And Reviews','Ads With Plain Reporting'],'Business Tools':['Easy Payments','Simple Booking','Software That Works Together']};
function tab(k){
$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));
const p=$('#panel');
p.innerHTML=`<ul>${S[k].map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html?need=${encodeURIComponent(k)}">Ask About This</a>`;
p.style.animation='none';p.offsetWidth;p.style.animation='';
}
$$('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.k));tab('Website')}

$$('.gal button').forEach(b=>b.onclick=b.onmouseenter=b.onfocus=()=>$$('.gal button').forEach(x=>x.classList.toggle('on',x===b)));

if('IntersectionObserver'in window){
const io=new IntersectionObserver(es=>es.forEach(({isIntersecting,target:t})=>{
if(!isIntersecting)return;io.unobserve(t);t.classList.add('in');
const n=+t.dataset.n;if(!n||calm)return;
let t0;requestAnimationFrame(function f(now){t0??=now;const k=Math.min((now-t0)/1400,1);t.textContent=Math.round(n*(1-(1-k)**3))+'%';if(k<1)requestAnimationFrame(f)});
}),{threshold:.4});
$$('.num,.steps').forEach(e=>io.observe(e));
}else $$('.steps').forEach(e=>e.classList.add('in'));

addEventListener('scroll',()=>{
$('#bar').style.width=100*scrollY/(d.documentElement.scrollHeight-innerHeight||1)+'%';
if(!calm&&$('.hero'))$('.hero').style.backgroundPositionY=`calc(50% + ${scrollY*.3}px)`;
},{passive:true});

if($('#f')){
const q=new URLSearchParams(location.search);$$('#f [name=need]').forEach(i=>i.checked=q.getAll('need').includes(i.value));$('#f [name=biz]').value=q.get('biz')||'';
$('#mail').textContent=EMAIL;$('#mail').href='mailto:'+EMAIL;
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(EMAIL);b.textContent='Email Copied'}catch{b.textContent='Select the address above to copy'}};
$('#f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Free audit request: '+f.get('biz'))}&body=${encodeURIComponent(`Name: ${f.get('name')}\nBusiness: ${f.get('biz')}\nEmail: ${f.get('email')}\nHelp with: ${f.getAll('need').join(', ')||'Not sure yet'}\n\n${f.get('msg')}`)}`;
$('#st').textContent='Your email app should open with the message ready. Press send there to reach us.'};
}
