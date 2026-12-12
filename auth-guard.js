/* Guardia de acceso para index.html: exige sesión de Supabase y que el correo esté en la tabla `accesos`.
   Sin configuración (auth-config.js vacío) no hace nada. Claves de localStorage nuevas: 'stellar-access' y 'stellar-cursos' (marcadores para uso sin conexión). Columna accesos.cursos: vacío o 'todos' = todos los cursos; si no, lista separada por comas (tegumentario,pm,nervioso,pb1). */
(()=>{const C=window.STELLAR_AUTH;if(!C||!C.url||!C.key)return;
  let _sr;window.stellarReady=new Promise(r=>{_sr=r});
  const root=document.documentElement,show=()=>{root.style.visibility='';_sr()},go=to=>{_sr();location.replace(to||'login.html')};
  const parse=t=>{t=(t||'').toLowerCase().replace(/\s/g,'');return(!t||t==='todos')?null:t.split(',').filter(Boolean)};
  const saved=()=>{try{const v=localStorage.getItem('stellar-cursos');return v==null?null:parse(v)}catch(e){return null}};
  root.style.visibility='hidden';
  const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  s.onerror=()=>{try{if(localStorage.getItem('stellar-access')==='ok'){window.stellarCursos=saved();show()}else go()}catch(e){go()}};
  s.onload=async()=>{
    try{
      const sb=supabase.createClient(C.url,C.key);window.stellarSB=sb;
      const {data:{session}}=await sb.auth.getSession();
      if(!session){let ya=false;try{ya=localStorage.getItem('stellar-access')==='ok'}catch(e){}return go(ya?'login.html':'inicio.html')}
      const {data,error}=await sb.from('accesos').select('email,cursos').eq('email',(session.user.email||'').toLowerCase()).maybeSingle();
      if(error)throw error;
      if(!data){try{localStorage.removeItem('stellar-access');localStorage.removeItem('stellar-cursos')}catch(e){}return go()}
      /* Máximo 3 dispositivos por cuenta (RPC registrar_dispositivo). Si la función no existe o falla, no bloquea. Clave nueva: 'stellar-dev'. */
      try{let d=localStorage.getItem('stellar-dev');if(!d){d=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2));localStorage.setItem('stellar-dev',d)}
        const r=await sb.rpc('registrar_dispositivo',{p_device:d,p_ua:navigator.userAgent.slice(0,200)});
        if(!r.error&&r.data===false){try{localStorage.removeItem('stellar-access');localStorage.removeItem('stellar-cursos')}catch(e){}await sb.auth.signOut();_sr();location.replace('login.html?limite=1');return}}catch(e){}
      window.stellarCursos=parse(data.cursos);try{localStorage.setItem('stellar-access','ok');localStorage.setItem('stellar-cursos',data.cursos||'todos')}catch(e){}
      window.stellarSalir=async()=>{try{localStorage.removeItem('stellar-access')}catch(e){}await sb.auth.signOut();location.href='inicio.html'};
      show();
    }catch(e){try{if(localStorage.getItem('stellar-access')==='ok'){window.stellarCursos=saved();show()}else go()}catch(_){go()}}
  };
  document.head.appendChild(s);
})();
