// Conta, arquivos na nuvem e a ponte com os agentes. Finge ser o window.claude que o quadro já sabe usar.
import{createClient}from'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/+esm';
const U='https://whujclhkzyfvhwtibauz.supabase.co',db=createClient(U,'sb_publishable_CbXnWjQEilYJS-7D7L4aVg_yKdXa3fY');
export let eu=null;
const b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(b)});
const chama=async(o,signal)=>{const{data:{session:s}}=await db.auth.getSession();if(!s)throw{code:'login'};let r;try{r=await fetch(U+'/functions/v1/ia',{method:'POST',signal,headers:{Authorization:'Bearer '+s.access_token,'Content-Type':'application/json'},body:JSON.stringify(o)})}catch(x){throw signal?.aborted?x:{code:'rede'}}const j=await r.json().catch(()=>({}));if(!r.ok)throw{code:j.code||'ia'};return j};
const pede=async(p,o={})=>{const im=[];for(const b of o.images||[])im.push({t:b.type||'image/jpeg',d:await b64(b)});return chama({p,imagens:im,nivel:o.modelTier=='complex'?'complex':'default',web:!!o.webSearch},o.signal)};
const sample=async(p,o)=>({text:(await pede(p,o)).text});
sample.json=async(p,o)=>{const t=(await pede(p,o)).text,i=t.indexOf('{'),f=t.lastIndexOf('}');return JSON.parse(t.slice(i,f+1))};
sample.limits=async()=>({images:{maxCount:5},webSearch:true});
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}};
window.claude={use:async n=>n=='sample'?sample:n=='downloads'?downloads:null};
// arquivos do kit
export const arq={poe:async(id,b)=>{if(!eu)return;const{error}=await db.storage.from('kit').upload(eu.id+'/'+id,b,{upsert:true,contentType:/^image\/(png|jpeg|webp)$/.test(b.type)?b.type:'application/octet-stream'});if(error)throw error},tira:async id=>{if(eu)await db.storage.from('kit').remove([eu.id+'/'+id])},pega:async id=>{if(!eu)return null;const{data}=await db.storage.from('kit').download(eu.id+'/'+id);return data||null}};
// estado do painel
let rel,ult='';export const guarda=(S,ja)=>{if(!eu)return;clearTimeout(rel);const vai=async()=>{const t=JSON.stringify(S);if(t==ult)return;const{error}=await db.from('contas').upsert({id:eu.id,estado:JSON.parse(t),atualizado:new Date().toISOString()});if(!error)ult=t;document.dispatchEvent(new CustomEvent('salvo',{detail:!error}))};if(ja)return vai();rel=setTimeout(vai,900)};
export const carrega=async()=>{const{data,error}=await db.from('contas').select('estado').eq('id',eu.id).maybeSingle();if(error)throw error;return data?.estado?.v?data.estado:null};
export const quer=async plano=>{const{error}=await db.from('interesse').insert({plano});if(error&&error.code!='23505')throw error};
const DIZ={invalid_credentials:'E-mail ou senha não conferem.',user_already_exists:'Esse e-mail já tem conta. Toque em Entrar.',email_exists:'Esse e-mail já tem conta. Toque em Entrar.',weak_password:'Senha fraca. Use pelo menos 8 caracteres, com letra e número.',email_address_invalid:'Esse e-mail não parece válido.',over_request_rate_limit:'Muitas tentativas seguidas. Espere um minuto.',email_not_confirmed:'Falta confirmar o e-mail desta conta.'};
export const entra=async(novo,email,password)=>{const{data,error}=await db.auth[novo?'signUp':'signInWithPassword']({email,password});if(error)throw new Error(DIZ[error.code]||'Não deu para entrar agora. Tente de novo em instantes.');eu=data.session?.user||null;if(!eu)throw new Error('Conta criada. Confirme o e-mail e depois toque em Entrar.')};
export const sai=async()=>{await db.auth.signOut({scope:'local'});eu=null};
export const apagaConta=async()=>{await chama({acao:'apagar'});await sai()};
export const quem=async()=>{const{data:{session:s}}=await db.auth.getSession();eu=s?.user||null;return eu};
