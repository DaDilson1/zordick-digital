const slides=[...document.querySelectorAll(".slide")];
const dotsBox=document.querySelector(".dots");
let current=0,timer;
function show(i){if(!slides.length)return;current=(i+slides.length)%slides.length;
slides.forEach((s,j)=>{s.classList.toggle("active",j===current);s.setAttribute("aria-hidden",j!==current)});
[...dotsBox.children].forEach((d,j)=>d.classList.toggle("active",j===current));}
function restart(){clearInterval(timer);timer=setInterval(()=>show(current+1),5000);}
if(slides.length){slides.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label","Destaque "+(i+1));b.addEventListener("click",()=>{show(i);restart();});dotsBox.appendChild(b);});
document.querySelector(".prev").addEventListener("click",()=>{show(current-1);restart();});
document.querySelector(".next").addEventListener("click",()=>{show(current+1);restart();});
const c=document.querySelector(".carousel");c.addEventListener("mouseenter",()=>clearInterval(timer));c.addEventListener("mouseleave",restart);
let startX=null;c.addEventListener("touchstart",e=>startX=e.touches[0].clientX,{passive:true});
c.addEventListener("touchend",e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45)show(current+(dx<0?1:-1));startX=null;restart();},{passive:true});
show(0);restart();}
document.getElementById("year").textContent=new Date().getFullYear();
const form=document.getElementById("contact-form");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);
const subject=encodeURIComponent("Pedido de orçamento — "+d.get("seccao"));
const body=encodeURIComponent("Nome: "+d.get("nome")+"\nEmail: "+d.get("email")+"\nSecção: "+d.get("seccao")+"\n\n"+d.get("mensagem"));
// TODO: substituir pelo email oficial quando o domínio estiver registado.
location.href="mailto:geral@zordickdigital.pt?subject="+subject+"&body="+body;});}

if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));}
