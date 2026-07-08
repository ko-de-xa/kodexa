// --- Kodexa: Configuración de Supabase ---
// 1. Ve a tu proyecto en https://supabase.com/dashboard
// 2. "Project Settings" → "API"
// 3. Copia "Project URL" y pégalo abajo en SUPABASE_URL
// 4. Copia la llave "anon public" y pégala abajo en SUPABASE_ANON_KEY
//    (la llave "anon" es SEGURA de exponer en el cliente — está diseñada
//    para esto, siempre que las políticas RLS de tus tablas estén activas,
//    como ya vienen configuradas en supabase-schema.sql)

const SUPABASE_URL = 'https://toopfxsgxxbsffwdxijy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_rhPOYegTxZ8awOWR8naM9Q_S55P903v';

// No toques nada de aquí para abajo.
const kodexaSupabase = (SUPABASE_URL.includes('TU-PROYECTO') || SUPABASE_ANON_KEY.includes('TU-LLAVE'))
  ? null // Aún no configurado: la app sigue funcionando 100% local (sin login ni nube)
  : window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

if (!kodexaSupabase) {
  console.warn('⚠️ Kodexa: Supabase no está configurado todavía. Edita supabase-config.js con tus llaves para activar login, nube y perfiles públicos. Mientras tanto, la app funciona normalmente en modo local.');
}
