// Falar em vez de digitar: a voz vira texto no próprio navegador e segue como um pedido normal.
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,vi=document.getElementById("vi");
const ICONE='<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2.5" width="6" height="10.5" rx="3"/><path d="M4.5 10.5a6.5 6.5 0 0 0 13 0M11 17v2.5"/></svg>';
const CAMPO={ask:"new",fcv:"cvi"};
let s=null; // {form, card, rec, antes, dito, ouvindo, espera, aviso}
const form=()=>s&&document.getElementById(s.form),certo=()=>{const f=form();return f&&(f.dataset.id||"")==s.card?f:null};
const pinta=()=>{for(const id in CAMPO){const f=document.getElementById(id);if(!f)continue;let b=f.querySelector(".mic");if(!b){b=document.createElement("button");b.type="button";b.className="mic";b.innerHTML=ICONE;f.querySelector("#"+CAMPO[id]).after(b);const p=document.createElement("p");p.className="mics";p.setAttribute("role","status");id=="ask"?f.querySelector(".en").after(p):f.append(p)}
const meu=s?.form==id&&(f.dataset.id||"")==s.card,on=!!(meu&&s.ouvindo),t=meu?s.aviso:"",p=f.querySelector(".mics");b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Parar de ouvir e mandar":"Falar em vez de digitar");p.textContent!=t&&(p.textContent=t)}};
const avisa=t=>{s&&(s.aviso=t);pinta()},limpa=()=>{if(!s)return;clearTimeout(s.espera);clearTimeout(s.calma);const r=s.rec;s=null;try{r?.abort()}catch{}pinta()};
const manda=()=>{const f=certo();s=null;pinta();f?.requestSubmit()};
const ERRO={"not-allowed":"O microfone está bloqueado. Libere o microfone para este site no navegador e tente de novo.","service-not-allowed":"Este navegador não deixa usar a voz aqui. Escreva o pedido.","audio-capture":"Não achei um microfone neste aparelho.",network:"Sem internet para entender a voz. Tente de novo.","no-speech":"Não ouvi nada. Toque no microfone e fale de novo."};
const ouve=f=>{limpa();const c=document.getElementById(CAMPO[f.id]),rec=new SR,eu={form:f.id,card:f.dataset.id||"",rec,antes:c.value.trim(),dito:"",ouvindo:!0,aviso:"Pode falar. Toque de novo quando terminar."};s=eu;
rec.lang="pt-BR";rec.interimResults=!0;rec.continuous=!/Android/i.test(navigator.userAgent);
rec.onresult=e=>{if(s!=eu)return;const f=certo();if(!f)return limpa();eu.dito=[...e.results].map(r=>r[0].transcript.trim()).join(" ").trim();const c=document.getElementById(CAMPO[eu.form]);c.value=(eu.antes?eu.antes+" ":"")+eu.dito;c.value=c.value.slice(0,c.maxLength);c.scrollLeft=c.scrollWidth;clearTimeout(eu.calma);eu.calma=setTimeout(()=>rec.stop(),2500)};
rec.onerror=e=>{s==eu&&e.error!="aborted"&&(eu.erro=ERRO[e.error]||"A voz falhou agora. Tente de novo ou escreva.")};
rec.onend=()=>{if(s!=eu)return;clearTimeout(eu.calma);eu.ouvindo=!1;if(!eu.dito){avisa(eu.erro||ERRO["no-speech"]);return}avisa("Mandando para o time. Toque no texto se quiser corrigir antes.");eu.espera=setTimeout(()=>s==eu&&manda(),1800)};
try{rec.start()}catch{eu.ouvindo=!1;eu.aviso="A voz falhou agora. Tente de novo ou escreva."}pinta()};
if(SR&&vi){new MutationObserver(()=>document.getElementById("fcv")?.querySelector(".mic")||pinta()).observe(vi,{childList:!0,subtree:!0});pinta();
vi.addEventListener("click",e=>{const b=e.target.closest(".mic");if(!b)return;if(b.classList.contains("on")){s.rec.stop();return}ouve(b.form)});
// mexeu no texto: a pessoa quer corrigir, então não manda sozinho
for(const n of ["pointerdown","keydown"])vi.addEventListener(n,e=>{s&&e.target.id==CAMPO[s.form]&&(s.ouvindo?s.rec.stop():0,limpa())});
vi.addEventListener("submit",()=>s&&limpa(),!0);document.addEventListener("visibilitychange",()=>document.hidden&&s&&limpa())}
