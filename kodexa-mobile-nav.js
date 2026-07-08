// --- Kodexa: Navegación responsiva (menú hamburguesa en móvil) ---
// Se inyecta solo — no requiere tocar el HTML de cada página. Busca el
// primer <div> dentro de <nav> (el contenedor del logo + enlaces, sin
// importar si se llama .nav-links o es un div con estilo inline, como en
// niveles.html), separa el logo, y mueve el resto de los enlaces a un panel
// que en escritorio se ve exactamente igual que antes (gracias a
// `display: contents`, que hace que el contenedor "desaparezca" para efectos
// de layout) y en pantallas angostas se convierte en un menú desplegable
// activado con un botón ☰.

(function () {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const logo = nav.querySelector('.nav-logo');
  if (!logo) return;

  // El contenedor de "enlaces a colapsar" normalmente es el div que envuelve
  // al logo junto con los demás enlaces (dashboard.html, niveles.html, etc.).
  // Pero en algunas páginas (playground.html, index.html) el logo es hijo
  // DIRECTO de <nav>, separado del <div class="nav-links"> — en ese caso
  // hay que buscar ese div aparte y no hace falta excluir al logo de él.
  let linksContainer = logo.parentElement;
  let excludeLogo = true;
  if (linksContainer === nav) {
    linksContainer = nav.querySelector(':scope > div');
    excludeLogo = false;
  }
  if (!linksContainer) return;

  const linkChildren = Array.from(linksContainer.children).filter(el => excludeLogo ? el !== logo : true);
  if (linkChildren.length === 0) return; // nada que colapsar

  const style = document.createElement('style');
  style.textContent = `
    .kx-nav-toggle {
      display: none; background: none; border: none; color: #F8FAFC; font-size: 1.5rem;
      cursor: pointer; padding: 0.2rem 0.4rem; line-height: 1; margin-left: 0.3rem;
    }
    .kx-nav-dropdown { display: contents; }
    @media (max-width: 860px) {
      .kx-nav-toggle { display: inline-block; }
      .kx-nav-dropdown {
        display: none; position: fixed; top: 56px; left: 0; right: 0;
        background: #1E293B; border-bottom: 1px solid rgba(59,130,246,0.2);
        flex-direction: column; padding: 0.6rem; gap: 0.15rem; z-index: 9000;
        box-shadow: 0 12px 28px rgba(0,0,0,0.45); max-height: 75vh; overflow-y: auto;
      }
      .kx-nav-dropdown.show { display: flex; }
      .kx-nav-dropdown > a, .kx-nav-dropdown > .nav-back, .kx-nav-dropdown > .nav-link {
        width: 100%; padding: 0.75rem 0.9rem !important; border-radius: 10px;
        display: flex !important; align-items: center; gap: 0.5rem;
      }
      .kx-nav-dropdown > a:hover, .kx-nav-dropdown > .nav-back:hover, .kx-nav-dropdown > .nav-link:hover {
        background: #243047;
      }
    }
  `;
  document.head.appendChild(style);

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'kx-nav-toggle';
  toggleBtn.setAttribute('aria-label', 'Abrir menú');
  toggleBtn.textContent = '☰';

  const dropdown = document.createElement('div');
  dropdown.className = 'kx-nav-dropdown';
  linkChildren.forEach(el => dropdown.appendChild(el)); // los "muda" de contenedor; con display:contents no cambia nada visualmente en escritorio

  linksContainer.appendChild(toggleBtn);
  linksContainer.appendChild(dropdown);

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
    toggleBtn.textContent = dropdown.classList.contains('show') ? '✕' : '☰';
  });

  document.addEventListener('click', (e) => {
    if (dropdown.classList.contains('show') && !dropdown.contains(e.target) && e.target !== toggleBtn) {
      dropdown.classList.remove('show');
      toggleBtn.textContent = '☰';
    }
  });

  // Cerrar el menú automáticamente si la pantalla vuelve a ser ancha
  // (ej. al rotar el teléfono o cambiar el tamaño de una ventana de escritorio)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
      dropdown.classList.remove('show');
      toggleBtn.textContent = '☰';
    }
  });
})();
