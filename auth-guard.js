/* Guardia de acceso para index.html: exige sesión de Supabase y que el correo esté en la tabla `accesos`.
   Sin configuración (auth-config.js vacío) no hace nada. Claves de localStorage nuevas: 'stellar-access' (marcador para uso sin conexión). */
(()=>{const C=window.STELLAR_AUTH;if(!C||!C.url||!C.key)return;
  const root=document.documentElement,show=()=>{root.style.visibility=''},go=()=>{location.replace('login.html')};
  root.style.visibility='hidden';
  const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  s.onerror=()=>{try{localStorage.getItem('stellar-access')==='ok'?show():go()}catch(e){go()}};
  s.onload=async()=>{
    try{
      const sb=supabase.createClient(C.url,C.key);window.stellarSB=sb;
      const {data:{session}}=await sb.auth.getSession();
      if(!session)return go();
      const {data,error}=await sb.from('accesos').select('email').eq('email',(session.user.email||'').toLowerCase()).maybeSingle();
      if(error)throw error;
      if(!data){try{localStorage.removeItem('stellar-access')}catch(e){}return go()}
      try{localStorage.setItem('stellar-access','ok')}catch(e){}
      window.stellarSalir=async()=>{try{localStorage.removeItem('stellar-access')}catch(e){}await sb.auth.signOut();location.href='inicio.html'};
      show();
    }catch(e){try{localStorage.getItem('stellar-access')==='ok'?show():go()}catch(_){go()}}
  };
  document.head.appendChild(s);
})();
