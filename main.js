(()=>{
const ZAP="5543999090228",IG="https://www.instagram.com/vemprafoco.academia/";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches,D=window.FOCO;

/* WhatsApp com mensagem pronta; sem número, os botões levam ao Instagram */
const zap=(el,msg)=>{el.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`:IG;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,a.dataset.msg));
$("[data-ano]").textContent=new Date().getFullYear();

/* abertura: a logo entra em foco (~3 s); depois a figura respira devagar. Tocar na logo repete */
const bt=$(".topo__logo"),lg=$(".topo .logo");let tm;
const vivo=()=>lg.classList.add("vivo");
if(PARADO)vivo();else tm=setTimeout(vivo,3000);
bt.addEventListener("click",()=>{if(PARADO)return;clearTimeout(tm);lg.classList.remove("vivo");bt.classList.remove("entra");void bt.offsetWidth;bt.classList.add("entra");tm=setTimeout(vivo,3000)});

/* barra: logo pequena depois da logo grande; menu do celular */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu");
const barra=()=>{const r=lg.getBoundingClientRect();nav.classList.toggle("cheia",r.bottom<70||!menu.hidden)};
addEventListener("scroll",barra,{passive:true});addEventListener("resize",barra);barra();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";barra();if(v)$("a",menu).focus()};
ham.addEventListener("click",()=>abre(menu.hidden));
$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});
matchMedia("(min-width: 981px)").addEventListener("change",e=>{if(e.matches&&!menu.hidden)abre(false)});

/* entradas: uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));

/* horário do Google, no fuso de Apucarana. ?quando=2027-01-11T10:20 simula outra hora */
const H={0:[[9,12]],1:[[6,21]],2:[[6,21]],3:[[6,21]],4:[[6,21]],5:[[6,22]],6:[[9,12]]};
const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
function agora(){const q=new URLSearchParams(location.search).get("quando");
 if(q){const[d,t="12:00"]=q.split("T"),[Y,M,Dd]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,Dd)).getUTCDay(),h:h+m/60}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+ +p.minute/60}}
const hh=h=>{const m=Math.round((h%1)*60);return Math.floor(h)+"h"+(m?String(m).padStart(2,"0"):"")};
function status(){const{dia,h}=agora(),el=$("[data-status]"),hoje=H[dia];
 const aberto=hoje.find(([a,b])=>h>=a&&h<b);let txt;
 if(aberto)txt=`Aberta, até as ${hh(aberto[1])}`;
 else{const resto=hoje.find(([a])=>a>h);
  if(resto)txt=`Fechada, abre às ${hh(resto[0])}`;
  else for(let i=1;i<=7;i++){const d=(dia+i)%7;if(H[d].length){txt=`Fechada, abre ${i==1?"amanhã":NOME[d]} às ${hh(H[d][0][0])}`;break}}}
 el.innerHTML=`<span class="bola" aria-hidden="true"></span>${txt}`;el.classList.toggle("aberto",!!aberto);
 $$(".dia").forEach(r=>{const d=+r.dataset.d,t=$("[data-t]",r),fx=H[d];r.classList.toggle("hoje",d==dia);
  t.innerHTML=fx.map(([a,b],k)=>`<i style="left:${(a-5)/18*100}%;width:${(b-a)/18*100}%;--k:${d}"></i>`).join("")+(d==dia&&h>=5&&h<=23?`<b style="left:${(h-5)/18*100}%" title="agora"></b>`:"");
  $("[data-h]",r).textContent=fx.map(([a,b])=>`${hh(a)} às ${hh(b)}`).join(", ")})}
status();setInterval(status,60000);

})();
