// volta da janela do Google: entrega a permissão para a aba do BrandBots e fecha
{const h=new URLSearchParams(location.hash.slice(1));history.replaceState(null,"",location.pathname);
if(h.get("state")){const c=new BroadcastChannel("drive");c.postMessage({state:h.get("state"),token:h.get("access_token")||"",scope:h.get("scope")||"",dura:h.get("expires_in")||0});c.close()}
setTimeout(()=>window.close(),150)}
