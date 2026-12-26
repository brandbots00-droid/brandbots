// Bloco "Seu plano" do painel: assinar, acompanhar e cancelar. O pagamento acontece na página do Mercado Pago.
const PL={solo:["Solo","R$ 197"],estudio:["Estúdio","R$ 247"]};
const dia=e=>{const t=new Date(e);return isNaN(t)?"":t.toLocaleDateString("pt-BR",{day:"numeric",month:"long"})};
const guarda=e=>{try{if(e===void 0)return sessionStorage.getItem("assinando");e?sessionStorage.setItem("assinando",e):sessionStorage.removeItem("assinando")}catch{}return""};
export const plano=(a,d)=>{
  let de=null,ass=null,vez=0;
  const el=(t,x,c)=>{const n=document.createElement(t);return x&&(n.textContent=x),c&&(n.className=c),n};
  const poe=(titulo,texto,...mais)=>{const p=el("p");p.append(el("b",titulo),"\u0020"+texto);a("asc").replaceChildren(p,...mais.filter(Boolean))};
  const cancela=()=>{
    const b=el("button","Cancelar a assinatura","tx");b.type="button";
    b.onclick=async()=>{
      if(!b.dataset.ok){b.dataset.ok=1,b.textContent="Toque de novo para cancelar";return}
      b.disabled=!0,b.textContent="Cancelando…";
      try{await d.assina({acao:"cancelar"}),ass=null,de=null;const q=d.quadro().plano;poe("Assinatura cancelada.","Não vai haver nova cobrança."+(PL[q]?" O plano continua até o fim do período que você já pagou.":""))}
      catch{b.disabled=!1,delete b.dataset.ok,b.textContent="Não deu agora. Tente de novo"}
    };
    return b
  };
  const escolhe=k=>{
    const [n,v]=PL[k],f=el("form"),l=el("label","E-mail da sua conta no Mercado Pago"),i=el("input"),m=el("p","","av"),b=el("button","Ir para o Mercado Pago","b m"),o=k=="solo"?"estudio":"solo",t=el("button","Prefiro o "+PL[o][0]+", "+PL[o][1],"tx");
    i.type="text",i.inputMode="email",i.autocomplete="email",i.value=d.eu.email||"",i.required=!0,l.append(i),t.type="button",t.onclick=()=>escolhe(o),m.setAttribute("role","status");
    const r=el("div","","ba");r.append(b,t),f.append(l,r,m);
    f.onsubmit=async e=>{
      e.preventDefault(),b.disabled=!0,b.textContent="Abrindo…",m.textContent="";
      try{const x=await d.assina({acao:"assinar",plano:k,email:i.value.trim()});guarda(d.eu.id);location.assign(x.ir);return}
      catch(x){
        if(x?.code=="fechado"){try{await d.quer(k)}catch{}poe("Anotado.","A assinatura ainda não está aberta. A gente avisa no seu e-mail. Nada foi cobrado.");return}
        if(x?.code=="ja"){de=null,mostra();return}
        m.textContent=x?.code=="email"?"Confira o e-mail.":x?.code=="rede"?"Sem internet agora. Tente de novo.":"O Mercado Pago não respondeu. Nada foi cobrado. Tente de novo em instantes."
      }
      b.disabled=!1,b.textContent="Ir para o Mercado Pago"
    };
    poe(`Plano ${n}, ${v} por mês.`,"A cobrança se repete todo mês até você cancelar aqui mesmo. Ela paga a ferramenta. A IA é paga à parte, na sua conta do OpenRouter, conforme o seu uso.",f)
  };
  const mostra=async()=>{
    const q=d.quadro(),eu=d.eu?.id;
    if(!eu||!q.meu||q.plano=="casa"||!q.plano){a("as").hidden=!0;return}
    a("as").hidden=!1;
    if(de!=eu){
      const n=++vez;let r=null;
      try{r=(await d.assina({acao:"estado"})).assinatura}catch{}
      if(n!=vez||d.eu?.id!=eu)return;
      de=eu,ass=r
    }else if(a("asc").firstChild)return;
    const p=PL[q.plano];
    if(p){guarda(null);const x=ass?.estado=="authorized"&&dia(ass.proxima);return poe(`Plano ${p[0]} ativo.`,ass?x?`Próxima cobrança em ${x}, ${p[1]}.`:"":"Ele vale até o fim do período que você já pagou.",ass&&cancela())}
    if(ass)return poe("Falta confirmar o pagamento.","O Mercado Pago ainda não confirmou a cobrança. Assim que confirmar, o plano abre aqui. Recarregue a página para conferir.",cancela());
    const r=el("div","","ba");
    for(const k in PL){const b=el("button",`Assinar o ${PL[k][0]}, ${PL[k][1]}`,k=="solo"?"b m":"b m s");b.type="button",b.onclick=()=>escolhe(k),r.append(b)}
    poe("Teste grátis.",guarda()==eu?"Se você concluiu o pagamento, a confirmação pode demorar um pouco. Recarregue a página para conferir antes de tentar de novo.":"São 2 criações, foto ou vídeo. No plano, as peças não têm limite, e a IA é paga à parte na sua conta do OpenRouter.",r)
  };
  return{mostra,zera:()=>{de=null,vez++,a("asc").replaceChildren(),a("as").hidden=!0},escolhe:k=>{vez++,de=d.eu?.id,a("as").hidden=!1,escolhe(k),a("as").scrollIntoView({block:"center",behavior:"smooth"})}}
};
