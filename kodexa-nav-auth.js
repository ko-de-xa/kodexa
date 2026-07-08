// --- Kodexa: Widget de sesión para la barra de navegación ---
// Se inyecta solo (sin tocar el HTML de cada página) al final del primer
// <nav> que encuentre — o dentro de ".nav-cta" si la página ya tiene ese
// contenedor de botones de "Iniciar sesión" / "Registrarse" (ej. index.html),
// para no duplicar botones. Si Supabase no está configurado todavía, no hace
// nada — la app sigue funcionando igual que antes de esta fase.

(function () {
  if (typeof KodexaAuth === 'undefined' || !KodexaAuth.isReady()) return;

  const nav = document.querySelector('nav');
  if (!nav) return;

  const style = document.createElement('style');
  style.textContent = `
    .kx-auth-widget { margin-left: auto; position: relative; font-family: 'Inter', sans-serif; display: flex; align-items: center; gap: 0.75rem; }
    .kx-auth-login-link {
      color: #94A3B8; text-decoration: none; font-size: 0.85rem; font-weight: 600;
      display: flex; align-items: center; gap: 0.35rem; white-space: nowrap;
    }
    .kx-auth-login-link:hover { color: #F8FAFC; }
    .kx-auth-register-link {
      background: #3B82F6; color: #fff; text-decoration: none; font-size: 0.85rem; font-weight: 600;
      padding: 0.5rem 1.1rem; border-radius: 8px; white-space: nowrap;
    }
    .kx-auth-register-link:hover { background: #2563EB; }
    .kx-auth-avatar-wrap { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
    .kx-auth-avatar {
      width: 34px; height: 34px; border-radius: 50%; background: #243047; border: 1px solid rgba(59,130,246,0.3);
      display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;
    }
    .kx-sync-dot { width: 8px; height: 8px; border-radius: 50%; background: #22C55E; flex-shrink: 0; transition: background 0.3s; }
    .kx-sync-dot[data-status="syncing"] { background: #EAB308; animation: kxPulse 1s infinite; }
    .kx-sync-dot[data-status="error"] { background: #FB7185; }
    @keyframes kxPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
    .kx-auth-menu {
      position: absolute; top: 44px; right: 0; background: #1E293B; border: 1px solid rgba(59,130,246,0.2);
      border-radius: 12px; padding: 0.4rem; min-width: 200px; display: none; z-index: 500;
      box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    }
    .kx-auth-menu.show { display: block; }
    .kx-auth-menu-user { padding: 0.5rem 0.7rem; border-bottom: 1px solid rgba(59,130,246,0.15); margin-bottom: 0.3rem; }
    .kx-auth-menu-name { font-size: 0.85rem; color: #F8FAFC; font-weight: 600; }
    .kx-auth-menu-handle { font-size: 0.75rem; color: #94A3B8; }
    .kx-auth-menu a, .kx-auth-menu button {
      display: block; width: 100%; text-align: left; background: none; border: none; color: #F8FAFC;
      padding: 0.5rem 0.7rem; border-radius: 8px; font-size: 0.85rem; cursor: pointer; text-decoration: none; font-family: inherit;
    }
    .kx-auth-menu a:hover, .kx-auth-menu button:hover { background: #243047; }
    .kx-auth-menu button.danger { color: #FB7185; }
  `;
  document.head.appendChild(style);

  // Si la página ya trae un contenedor ".nav-cta" (ej. index.html con los
  // botones "Iniciar sesión" / "Registrarse"), lo reutilizamos en vez de
  // agregar un widget nuevo al lado, para no duplicar botones.
  const ctaContainer = nav.querySelector('.nav-cta');
  const widget = ctaContainer || document.createElement('div');
  widget.classList.add('kx-auth-widget');
  if (!ctaContainer) nav.appendChild(widget);

  function renderLoggedOut() {
    widget.innerHTML = `
      <a href="login.html" class="kx-auth-login-link">Iniciar sesión</a>
      <a href="login.html?mode=register" class="kx-auth-register-link">Registrarse</a>
    `;
  }

  async function renderLoggedIn() {
    const profile = await KodexaAuth.getCurrentProfile();
    const emoji = (profile && profile.avatar_emoji) || '🧑‍💻';
    const avatarUrl = profile && profile.avatar_url;
    const avatarInner = avatarUrl
      ? `<img src="${avatarUrl}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
      : emoji;
    const username = (profile && profile.username) || 'tú';
    const displayName = (profile && profile.display_name) || username;
    const isAdmin = !!(profile && profile.is_admin);

    widget.innerHTML = `
      <div class="kx-auth-avatar-wrap" id="kxAuthAvatarBtn">
        <div class="kx-auth-avatar">${avatarInner}</div>
        <span class="kx-sync-dot" id="kxSyncDot" data-status="synced" title="Sincronizado con la nube"></span>
      </div>
      <div class="kx-auth-menu" id="kxAuthMenu">
        <div class="kx-auth-menu-user">
          <div class="kx-auth-menu-name">${escapeHtml(displayName)}</div>
          <div class="kx-auth-menu-handle">@${escapeHtml(username)}</div>
        </div>
        <a href="dashboard.html">📊 Mi Dashboard</a>
        <a href="perfil-publico.html?u=${encodeURIComponent(username)}">🌐 Ver mi perfil público</a>
        <a href="certificados.html">📜 Mis certificados</a>
        ${isAdmin ? '<a href="admin.html">🛠️ Panel de Administración</a>' : ''}
        <button id="kxAuthLogoutBtn" class="danger">🚪 Cerrar sesión</button>
      </div>
    `;

    const avatarBtn = document.getElementById('kxAuthAvatarBtn');
    const menu = document.getElementById('kxAuthMenu');
    avatarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.classList.toggle('show');
    });
    document.addEventListener('click', () => menu.classList.remove('show'));

    document.getElementById('kxAuthLogoutBtn').addEventListener('click', async () => {
      await KodexaAuth.logout(); // ya limpia KodexaState, el caché de sync y detiene el auto-sync
      window.location.href = 'login.html';
    });

    if (typeof KodexaSync !== 'undefined' && KodexaSync.onStatusChange) {
      KodexaSync.onStatusChange((status) => {
        const dot = document.getElementById('kxSyncDot');
        if (!dot) return;
        dot.dataset.status = status;
        dot.title = status === 'syncing' ? 'Sincronizando…'
          : status === 'error' ? 'Error al sincronizar (se reintentará)'
          : 'Sincronizado con la nube';
      });
    }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ─── Nota sobre el punto clave de la corrección de aislamiento por usuario ───
  // Este widget YA NO decide nada sobre qué progreso usar ni cuándo
  // sincronizar — eso ahora vive por completo en kodexa-session.js
  // (KodexaSession.bootstrap()), que cada página debe esperar ANTES de
  // renderizar. Aquí solo se refleja el resultado: si hay sesión, se
  // muestra el perfil (ya correcto, porque bootstrap() ya resolvió la
  // llave de almacenamiento y trajo los datos reales de Supabase); si no
  // hay sesión, se muestra "Iniciar sesión".
  async function refresh() {
    const user = await KodexaAuth.getCurrentUser();
    if (user) {
      await renderLoggedIn();
    } else {
      renderLoggedOut();
    }
  }

  // Si la página todavía no llamó a KodexaSession.bootstrap() (por ejemplo,
  // páginas simples como index.html que no muestran datos personales),
  // el widget lo hace por su cuenta para que el menú de sesión sea correcto
  // en cualquier página. En páginas que ya hicieron bootstrap() esto no
  // repite trabajo (bootstrap() está memoizado).
  (async function init() {
    if (typeof KodexaSession !== 'undefined') await KodexaSession.bootstrap();
    await refresh();
  })();

  KodexaAuth.onAuthChange(() => refresh());

  // Se expone para que otras páginas (ej. el modal "Editar perfil" del
  // dashboard) puedan refrescar el widget justo después de guardar cambios
  // de nombre/usuario, sin esperar a que cambie el estado de auth.
  window.KodexaNavAuth = { refresh };
})();
