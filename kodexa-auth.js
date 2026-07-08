// --- Kodexa: Autenticación (Supabase Auth) ---
// Envuelve las llamadas de Supabase para registro/login/logout y expone
// el estado de sesión de forma sencilla al resto de la app.
// Si supabase-config.js no está configurado todavía (kodexaSupabase === null),
// todas las funciones devuelven un error controlado en vez de romper la página.

const KodexaAuth = (function () {
  const NOT_CONFIGURED_ERROR = 'Kodexa aún no está conectado a Supabase. Configura supabase-config.js con tus llaves para activar cuentas.';

  function isReady() {
    return typeof kodexaSupabase !== 'undefined' && kodexaSupabase !== null;
  }

  // ─── Registro ───
  // Crea el usuario en Supabase Auth y, si tiene éxito, su fila en `profiles`.
  async function register(email, password, username, fullName, gender) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    if (!username || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      return { error: 'El nombre de usuario debe tener 3-20 caracteres (letras, números o guion bajo), sin espacios.' };
    }

    const { data, error } = await kodexaSupabase.auth.signUp({
      email, password,
      options: { data: { username: username.toLowerCase(), full_name: fullName || '', gender: gender || '' } } // se guarda en el usuario aunque no haya sesión todavía
    });
    if (error) return { error: translateAuthError(error.message) };

    // Solo podemos crear la fila de `profiles` si YA hay una sesión activa
    // (auth.uid() debe coincidir con el id para pasar la política de seguridad).
    // Si Supabase exige confirmar el correo, data.session viene vacío aquí —
    // en ese caso el perfil se crea automáticamente en el primer login (ver login()).
    if (data.session && data.user) {
      const { error: profileError } = await kodexaSupabase.from('profiles').insert({
        id: data.user.id,
        username: username.toLowerCase(),
        display_name: username,
        full_name: fullName || '',
        gender: gender || null
      });
      if (profileError) {
        if (profileError.code === '23505') return { error: 'Ese nombre de usuario ya está en uso. Elige otro.' };
        return { error: 'Cuenta creada, pero hubo un problema configurando tu perfil: ' + profileError.message };
      }
    }

    return {
      data,
      needsEmailConfirmation: !data.session
    };
  }

  // Crea la fila de `profiles` si todavía no existe para este usuario.
  // Se llama tras cada login exitoso, por si el perfil no se pudo crear
  // durante el registro (porque el correo aún no estaba confirmado).
  async function ensureProfileExists(user) {
    const { data: existing } = await kodexaSupabase.from('profiles').select('id').eq('id', user.id).maybeSingle();
    if (existing) return { ok: true };

    const desiredUsername = (user.user_metadata && user.user_metadata.username) || user.email.split('@')[0];
    const metaFullName = (user.user_metadata && user.user_metadata.full_name) || '';
    const metaGender = (user.user_metadata && user.user_metadata.gender) || null;
    let username = desiredUsername;
    let attempt = 0;

    while (attempt < 5) {
      const { error } = await kodexaSupabase.from('profiles').insert({
        id: user.id, username, display_name: username, full_name: metaFullName, gender: metaGender
      });
      if (!error) return { ok: true, username };
      if (error.code === '23505') { // nombre de usuario ya tomado: agrega un sufijo y reintenta
        attempt++;
        username = `${desiredUsername}${Math.floor(Math.random() * 10000)}`;
        continue;
      }
      return { ok: false, error: error.message };
    }
    return { ok: false, error: 'No se pudo generar un nombre de usuario disponible.' };
  }

  // ─── Inicio de sesión ───
  async function login(email, password) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const { data, error } = await kodexaSupabase.auth.signInWithPassword({ email, password });
    if (error) return { error: translateAuthError(error.message) };

    if (data.user) await ensureProfileExists(data.user);

    return { data };
  }

  // ─── Cerrar sesión ───
  // Además de cerrar la sesión en Supabase, esto es lo que garantiza que el
  // SIGUIENTE usuario que inicie sesión en este navegador nunca vea ni un
  // rastro del progreso/perfil de quien acaba de salir: se detiene la
  // sincronización, se limpia la caché de "qué ya se subió" y se regresa
  // KodexaState al modo invitado.
  async function logout() {
    if (typeof KodexaSync !== 'undefined') KodexaSync.stopAutoSync();
    if (typeof KodexaState !== 'undefined') KodexaState.useGuestKey();
    if (typeof KodexaSync !== 'undefined') KodexaSync.resetPushCache();
    try { sessionStorage.removeItem('kx_resolved_uid'); } catch {}

    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const { error } = await kodexaSupabase.auth.signOut();
    return { error: error ? error.message : null };
  }

  // ─── Cambiar nombre de usuario (el "@handle" público, distinto del
  // nombre para mostrar que se edita en "Editar perfil") ───
  async function updateUsername(newUsername) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    if (!newUsername || !/^[a-zA-Z0-9_]{3,20}$/.test(newUsername)) {
      return { error: 'El nombre de usuario debe tener 3-20 caracteres (letras, números o guion bajo), sin espacios.' };
    }
    const user = await getCurrentUser();
    if (!user) return { error: 'No hay sesión activa.' };

    const { error } = await kodexaSupabase.from('profiles')
      .update({ username: newUsername.toLowerCase() }).eq('id', user.id);
    if (error) {
      if (error.code === '23505') return { error: 'Ese nombre de usuario ya está en uso. Elige otro.' };
      return { error: error.message };
    }
    return { ok: true, username: newUsername.toLowerCase() };
  }

  // ─── Recuperación de contraseña ───
  // Paso 1: se pide el correo y Supabase manda un link mágico que trae de
  // vuelta a login.html con un token de recuperación en la URL.
  async function requestPasswordReset(email) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const redirectTo = window.location.origin + window.location.pathname.replace(/[^/]*$/, 'login.html');
    const { error } = await kodexaSupabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) return { error: translateAuthError(error.message) };
    return { ok: true };
  }

  // Paso 2: con la sesión temporal que Supabase crea a partir de ese link,
  // se define la contraseña nueva.
  async function updatePassword(newPassword) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    if (!newPassword || newPassword.length < 6) {
      return { error: 'La contraseña debe tener al menos 6 caracteres.' };
    }
    const { error } = await kodexaSupabase.auth.updateUser({ password: newPassword });
    if (error) return { error: translateAuthError(error.message) };
    return { ok: true };
  }

  // Cambio de contraseña DESDE el perfil (el usuario ya tiene sesión activa,
  // pero igual pedimos su contraseña actual como confirmación de identidad
  // antes de aplicar la nueva — se verifica reautenticando con Supabase).
  async function changePassword(currentPassword, newPassword) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    if (!newPassword || newPassword.length < 6) {
      return { error: 'La contraseña nueva debe tener al menos 6 caracteres.' };
    }
    const user = await getCurrentUser();
    if (!user || !user.email) return { error: 'No has iniciado sesión.' };

    const { error: verifyError } = await kodexaSupabase.auth.signInWithPassword({
      email: user.email, password: currentPassword
    });
    if (verifyError) return { error: 'Tu contraseña actual no es correcta.' };

    const { error } = await kodexaSupabase.auth.updateUser({ password: newPassword });
    if (error) return { error: translateAuthError(error.message) };
    return { ok: true };
  }

  // ─── Sesión actual ───
  async function getCurrentUser() {
    if (!isReady()) return null;
    const { data } = await kodexaSupabase.auth.getUser();
    return data?.user || null;
  }

  async function getCurrentProfile() {
    if (!isReady()) return null;
    const user = await getCurrentUser();
    if (!user) return null;
    const { data } = await kodexaSupabase.from('profiles').select('*').eq('id', user.id).single();
    return data || null;
  }

  // ─── Escuchar cambios de sesión (login/logout en cualquier pestaña) ───
  function onAuthChange(callback) {
    if (!isReady()) return;
    kodexaSupabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
  }

  function translateAuthError(msg) {
    const map = {
      'Invalid login credentials': 'Correo o contraseña incorrectos.',
      'User already registered': 'Ya existe una cuenta con ese correo.',
      'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
      'Email not confirmed': 'Debes confirmar tu correo antes de iniciar sesión. Revisa tu bandeja de entrada.'
    };
    return map[msg] || msg;
  }

  // ─── Administración ───
  // Todo esto depende de las políticas de seguridad de Supabase (ver
  // supabase-migration-v3-admin.sql) — si quien llama esto no es admin de
  // verdad, la base de datos simplemente no devuelve nada o rechaza el
  // cambio, sin importar lo que diga este código del lado del cliente.
  async function isCurrentUserAdmin() {
    const profile = await getCurrentProfile();
    return !!(profile && profile.is_admin);
  }

  async function searchUsers(query) {
    if (!isReady()) return [];
    const { data } = await kodexaSupabase.from('profiles')
      .select('id, username, display_name, full_name, gender, bio, avatar_emoji, avatar_url, points, streak, achievements_count, hours_studied, is_admin, created_at, github_url, linkedin_url, twitter_url, website_url')
      .ilike('username', `%${query}%`)
      .order('points', { ascending: false })
      .limit(50);
    return data || [];
  }

  async function listUsers(limit, offset) {
    if (!isReady()) return [];
    const { data } = await kodexaSupabase.from('profiles')
      .select('id, username, display_name, full_name, gender, bio, avatar_emoji, avatar_url, points, streak, achievements_count, hours_studied, is_admin, created_at, github_url, linkedin_url, twitter_url, website_url')
      .order('created_at', { ascending: false })
      .range(offset || 0, (offset || 0) + (limit || 50) - 1);
    return data || [];
  }

  // ─── Correo del usuario (solo para administradores) ───
  // El correo vive en auth.users, invisible para el cliente normal — esta
  // función pasa por el RPC que valida del lado del servidor que quien
  // pregunta ya es administrador.
  async function getUserEmail(userId) {
    if (!isReady()) return null;
    const { data, error } = await kodexaSupabase.rpc('admin_get_user_email', { target_user_id: userId });
    if (error) { console.error('Error obteniendo correo:', error.message); return null; }
    return data;
  }

  // ─── Desglose de progreso por curso (para el detalle del admin) ───
  async function getUserCourseBreakdown(userId) {
    if (!isReady()) return [];
    const { data } = await kodexaSupabase.from('course_progress')
      .select('mode, course, data')
      .eq('user_id', userId);
    return data || [];
  }

  async function setUserAdmin(userId, isAdmin) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const { error } = await kodexaSupabase.from('profiles').update({ is_admin: isAdmin }).eq('id', userId);
    return { error: error ? error.message : null };
  }

  // ─── Nombre completo (para certificados) — separado del username y del
  // "nombre para mostrar" casual, que sigue siendo display_name ───
  async function updateFullName(fullName) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const user = await getCurrentUser();
    if (!user) return { error: 'No has iniciado sesión.' };
    const { error } = await kodexaSupabase.from('profiles').update({ full_name: fullName }).eq('id', user.id);
    return { error: error ? error.message : null };
  }

  // ─── Foto de perfil (subida desde el dispositivo) ───
  // Sube el archivo al bucket "avatars" (una carpeta por usuario, para que
  // las políticas de seguridad puedan verificar que cada quien solo toque
  // su propia foto) y guarda la URL pública resultante en el perfil.
  async function uploadAvatarPhoto(file) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const user = await getCurrentUser();
    if (!user) return { error: 'No has iniciado sesión.' };

    if (!file.type.startsWith('image/')) return { error: 'El archivo debe ser una imagen.' };
    if (file.size > 3 * 1024 * 1024) return { error: 'La imagen no debe pesar más de 3MB.' };

    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const path = `${user.id}/avatar.${ext}`;

    const { error: uploadError } = await kodexaSupabase.storage
      .from('avatars')
      .upload(path, file, { upsert: true, cacheControl: '3600' });
    if (uploadError) return { error: uploadError.message };

    const { data: urlData } = kodexaSupabase.storage.from('avatars').getPublicUrl(path);
    const avatarUrl = `${urlData.publicUrl}?t=${Date.now()}`; // evita caché vieja al reemplazar la foto

    const { error: updateError } = await kodexaSupabase.from('profiles').update({ avatar_url: avatarUrl }).eq('id', user.id);
    if (updateError) return { error: updateError.message };

    return { error: null, url: avatarUrl };
  }

  async function removeAvatarPhoto() {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const user = await getCurrentUser();
    if (!user) return { error: 'No has iniciado sesión.' };
    const { error } = await kodexaSupabase.from('profiles').update({ avatar_url: null }).eq('id', user.id);
    return { error: error ? error.message : null };
  }

  // ─── Redes sociales del perfil público ───
  async function updateSocialLinks({ github, linkedin, twitter, website, labels }) {
    if (!isReady()) return { error: NOT_CONFIGURED_ERROR };
    const user = await getCurrentUser();
    if (!user) return { error: 'No has iniciado sesión.' };

    // Normaliza: si el usuario pega la URL completa o solo su @usuario,
    // ambas formas terminan guardadas como URL completa y usable.
    function normalize(value, prefix) {
      if (!value) return null;
      value = value.trim();
      if (!value) return null;
      if (value.startsWith('http://') || value.startsWith('https://')) return value;
      return prefix + value.replace(/^@/, '');
    }

    const payload = {
      github_url: normalize(github, 'https://github.com/'),
      linkedin_url: normalize(linkedin, 'https://linkedin.com/in/'),
      twitter_url: normalize(twitter, 'https://x.com/'),
      website_url: website && website.trim() ? (website.trim().startsWith('http') ? website.trim() : 'https://' + website.trim()) : null,
      social_labels: labels || {}
    };

    const { error } = await kodexaSupabase.from('profiles').update(payload).eq('id', user.id);
    return { error: error ? error.message : null };
  }

  return {
    isReady, register, login, logout, getCurrentUser, getCurrentProfile, ensureProfileExists, onAuthChange,
    updateUsername, requestPasswordReset, updatePassword, changePassword,
    isCurrentUserAdmin, searchUsers, listUsers, setUserAdmin, getUserEmail, getUserCourseBreakdown,
    updateFullName, uploadAvatarPhoto, removeAvatarPhoto, updateSocialLinks
  };
})();
