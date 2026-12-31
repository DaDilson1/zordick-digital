
const state={tipo:"",objetivo:""};let step=1;const total=5;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const params=new URLSearchParams(location.search);
function showStep(){$$(".wizard-step").forEach(el=>el.hidden=+el.dataset.step!==step);
$("#wizardBar").style.width=(step/total*100)+"%";$("#wizardLabel").textContent=`Passo ${step} de ${total}`;
$("#btnBack").hidden=step===1;$("#btnNext").hidden=step===total;$("#btnSend").hidden=step!==total;$("#btnCopy").hidden=step!==total;
$("#wizardError").hidden=true;if(step===total)renderSummary();window.scrollTo({top:0,behavior:"smooth"});}
function error(msg){const e=$("#wizardError");e.textContent=msg;e.hidden=false;}
$$(".choice").forEach(b=>b.addEventListener("click",()=>{state[b.dataset.field]=b.dataset.value;
$$(`.choice[data-field="${b.dataset.field}"]`).forEach(x=>x.classList.toggle("selected",x===b));$("#wizardError").hidden=true;}));
function val(name){const el=document.querySelector(`[name="${name}"]`);return el?el.value.trim():"";}
function valid(){if(step===1&&!state.tipo)return error("Escolha Site ou App."),false;
if(step===2&&!state.objetivo)return error("Escolha o que precisa de nós."),false;
if(step===3&&!val("negocio"))return error("Indique o nome do negócio."),false;
if(step===5&&(!val("nome")||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val("email"))))return error("Indique o seu nome e um email válido."),false;
return true;}
$("#btnNext").addEventListener("click",()=>{if(valid()&&step<total){step++;showStep();}});
$("#btnBack").addEventListener("click",()=>{if(step>1){step--;showStep();}});
function summaryText(){const extras=$$('input[name="extras"]:checked').map(x=>x.value).join(", ")||"—";
return ["Pedido de orçamento — Zordick Digital",`Tipo: ${state.tipo}`,`Objetivo: ${state.objetivo}`,
`Negócio: ${val("negocio")}`,`Ramo: ${val("ramo")||"—"}`,`Localidade: ${val("localidade")||"—"}`,
`Site/app atual: ${val("linkAtual")||"—"}`,`Pacote/serviço: ${val("pacote")}`,`Prazo: ${val("prazo")}`,
`Incluir: ${extras}`,`Descrição: ${val("descricao")||"—"}`,"",`Nome: ${val("nome")}`,
`Email: ${val("email")}`,`Telefone/WhatsApp: ${val("telefone")||"—"}`,`Contacto preferido: ${val("contactoPreferido")}`].join("\n");}
function renderSummary(){$("#summary").innerHTML="<h3>Resumo do pedido</h3><pre></pre>";$("#summary pre").textContent=summaryText();}
$("#btnSend").addEventListener("click",()=>{if(!valid())return;renderSummary();
const subject=encodeURIComponent(`Pedido de orçamento — ${state.tipo} (${val("negocio")})`);
location.href=`mailto:geral@zordickdigital.pt?subject=${subject}&body=${encodeURIComponent(summaryText())}`;});
$("#btnCopy").addEventListener("click",async()=>{await navigator.clipboard.writeText(summaryText());$("#btnCopy").textContent="Resumo copiado";});
const pacote=params.get("pacote");if(pacote){const sel=document.querySelector('[name="pacote"]');
[...sel.options].forEach(o=>{if(o.text.toLowerCase().includes(pacote.toLowerCase()))sel.value=o.text;});}
showStep();

$$("#wizard input,#wizard select,#wizard textarea").forEach(el=>el.addEventListener("input",()=>{if(step===total)renderSummary();}));
